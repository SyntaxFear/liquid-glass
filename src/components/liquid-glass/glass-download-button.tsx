'use client'

// GlassDownloadButton — a file, and how far it has come: the arrow turns into a ring that fills, the
// word into the percentage, and once the file is there a check draws itself in.
//
//   <GlassDownloadButton href="/files/map.pdf" />
//   <GlassDownloadButton href="/export?id=7" filename="Trip.csv" label="Export" successLabel="Exported" />
//   <GlassDownloadButton onDownload={async ({ signal, progress }) => { …; progress(0.4); …; return blob }} filename="Film.mp4" />
//   <GlassDownloadButton variant="soft" size="sm" iconOnly href={file.url} label={`Download ${file.name}`} />   // in a row
//
//   idle      [ ↓ Download ]       a press begins
//   pending   [ ◔ 42% ]            a press stops it; where the size is not known the ring runs round
//   success   [ ✓ Downloaded ]     a press fetches it again; `resetAfter` puts the arrow back by itself
//
// With `href` it fetches the file itself and saves it under `filename`, else under the name the server or the
// address gives it. A file of another site that lets no page read it is handed to the browser, which
// downloads it in its own way. With `onDownload` the work is yours: tell `progress` how far it is (0 to 1),
// stop at `signal`, and return the file to have it saved, or nothing.
// A file is held in memory until it is whole: for gigabytes give a plain link with `download`.
// One that comes within a moment goes straight to the check. One that fails shakes the button and says so.
// It is as wide as the longest thing it says, so nothing beside it moves. Needs @ui-sdk/core and
// @ui-sdk/react. Reduced motion only fades. Without WebGL2 it is a plain frosted button.
// COPY VERBATIM. MIT, see LICENSE.

import { Progress } from '@ui-sdk/react/progress'
import { createContext, isValidElement, useContext, useEffect, useImperativeHandle, useRef, useState, type ButtonHTMLAttributes, type MouseEvent, type ReactNode, type Ref } from 'react'

import { BUTTON_SQUARE, GlassButton, type GlassButtonProps } from './glass-button'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { GlassStyles, GlassSwap } from './glass-layer'
import { Glyph, ownWidth } from './glass-parts'
import { useRefusal } from './glass-pressed'
import { GlassProgressCircle } from './glass-progress-circle'
import { GlassSoftButton } from './glass-soft-button'

export type GlassDownloadButtonSize = 'sm' | 'md' | 'lg'

export type GlassDownload = {
  /** It is aborted when the download is stopped, or the button leaves the page. */
  signal: AbortSignal
  /** Tell how far it is, 0 to 1; `null` where that is not known. */
  progress: (share: number | null) => void
}

export type GlassDownloadButtonProps = {
  /** The address of the file. */
  href?: string
  /** The name it is saved under. Default: what the server says, else the end of the address. */
  filename?: string
  /** Your own work in place of `href`. Return the file (a Blob, a Response) to have it saved. */
  onDownload?: (download: GlassDownload) => Blob | Response | void | Promise<Blob | Response | void>
  /** Runs once the file is there. */
  onDownloaded?: () => void
  /** Runs with the reason when it could not be fetched. A download that was stopped is no error. */
  onDownloadError?: (error: unknown) => void
  /** What it says, and its name. Default `Download`. */
  label?: string
  /** What it says while it runs and how far it is is not known. Default `Downloading`. */
  pendingLabel?: string
  /** What it says once the file is there. Default `Downloaded`. */
  successLabel?: string
  /** What it says after a failure, until the next press. Default `Try again`. */
  errorLabel?: string
  /** Its name while it runs, when a press stops it. Default `Stop the download`. */
  cancelLabel?: string
  /** Milliseconds after which the arrow is back. Default 0: it goes on saying that the file is there. */
  resetAfter?: number
  /** The icon in place of the arrow. */
  icon?: ReactNode
  /** The icon alone, in a circle; the words are for a screen reader then. Default false. */
  iconOnly?: boolean
  /** The language of the percentage. Default: the page's. */
  locale?: string
  /** `glass`: a button on the page. `soft`: a GlassSoftButton, inside another surface. Default `glass`. */
  variant?: 'glass' | 'soft'
  /** 32, 40 or 48 px tall; `soft`, which stands inside something, 28, 32 or 40, as GlassSoftButton's. Default `md`. */
  size?: GlassDownloadButtonSize
  /** Dimmed; a download under way goes on. Default false. */
  disabled?: boolean
  ref?: Ref<HTMLButtonElement>
  /** On the button: its place, a width or corners of your own. */
  className?: string
} & Pick<GlassButtonProps, 'material' | 'surface' | 'tint' | 'pull'> &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'type'>

/** A file that is there sooner than this (ms) shows no ring; until then a second press is a double click, not a stop. */
const PATIENCE = 200

type Said = 'idle' | 'pending' | 'success' | 'failed'

/** Saved as a link with `download` saves it. */
function save(blob: Blob, filename: string) {
  const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: filename })
  link.click()
  // (A phone reads it only once one has said where to.)
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000)
}

/** The name in `Content-Disposition`: the one written in full, else the plain one. */
function nameOf(answer: Response) {
  const said = answer.headers.get('content-disposition') ?? ''
  const full = /filename\*\s*=\s*[\w-]*'[^']*'([^;]+)/i.exec(said)?.[1]
  try {
    if (full) return decodeURIComponent(full.trim())
  } catch {}
  return /filename\s*=\s*(?:"([^"]*)"|([^;]+))/i.exec(said)?.slice(1).find(Boolean)?.trim()
}
const endOf = (address: string) => {
  try {
    return decodeURIComponent(new URL(address, location.href).pathname.split('/').pop() ?? '')
  } catch {
    return ''
  }
}

/** The body of an answer, piece by piece. */
async function read(answer: Response, { signal, progress }: GlassDownload) {
  if (!answer.ok) throw new Error(`The server answered ${answer.status}.`)
  // (Packed for the way, it is longer here than the length it was sent with.)
  const length = answer.headers.get('content-encoding') ? 0 : Number(answer.headers.get('content-length'))
  if (!answer.body) return answer.blob()
  const pieces: Uint8Array<ArrayBuffer>[] = []
  let come = 0
  progress(length > 0 ? 0 : null)
  for (const reader = answer.body.getReader(); ; ) {
    const { done, value } = await reader.read()
    signal.throwIfAborted()
    if (done) break
    pieces.push(value as Uint8Array<ArrayBuffer>)
    come += value.length
    progress(length > 0 && come <= length ? come / length : null)
  }
  return new Blob(pieces, { type: answer.headers.get('content-type') ?? '' })
}

/** `null`: the browser has taken it over. */
async function fetchFile(href: string, download: GlassDownload) {
  let answer: Response
  try {
    answer = await fetch(href, { signal: download.signal })
  } catch (error) {
    download.signal.throwIfAborted()
    // (Another site that lets no page read its file, or no network: the first the browser can still fetch itself.)
    if (new URL(href, location.href).origin === location.origin || !navigator.onLine) throw error
    return null
  }
  return { blob: await read(answer, download), name: nameOf(answer) }
}

type Look = { said: Said; share: number | null; text: string; words: string; room: string[]; icon: ReactNode; iconOnly: boolean; tinted: boolean }
const Shown = createContext<Look | null>(null)

/** The same thing while it says the same, whatever your icon is made of anew. */
const same = (a: ReactNode, b: ReactNode) => (isValidElement(a) && isValidElement(b) ? a.key === b.key : Object.is(a, b))

function Mark() {
  const { said, share, icon, tinted } = useContext(Shown)!
  return (
    <GlassSwap same={same}>
      {said === 'pending' ? (
        // (The buttons give an svg in them a size of their own: the ring keeps its own. On a colour of yours it is drawn in that of the words.)
        <span key="pending" className={`inline-flex [&_svg]:size-full! ${tinted ? '[&_g>path:first-child]:stroke-current/30! [&_span]:text-inherit!' : ''}`}>
          <GlassProgressCircle size="xs" value={(share ?? 0) * 100} indeterminate={share === null} color={tinted ? 'currentColor' : undefined} aria-label="…">
            <span className="block size-1.5 rounded-[1.5px] bg-current" />
          </GlassProgressCircle>
        </span>
      ) : said === 'success' ? (
        // (The dash that draws it in is inherited by the glyph's path.)
        <span key="success" data-glass-draw="" className="inline-flex shrink-0">
          <Glyph name="check" />
        </span>
      ) : said === 'failed' ? (
        <Glyph key="failed" name="retry" />
      ) : (
        <span key="idle" className="inline-flex shrink-0">
          {icon}
        </span>
      )}
    </GlassSwap>
  )
}

const ROW = 'flex items-center justify-center gap-1.5'

/** The icon and the word. (By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else.) */
function Face() {
  const { said, share, text, words, room, iconOnly } = useContext(Shown)!
  return (
    <>
      <GlassStyles />
      {iconOnly ? (
        <span aria-hidden className="inline-flex">
          <Mark />
        </span>
      ) : (
        <span aria-hidden className="relative grid *:col-start-1 *:row-start-1">
          {/* (Unseen: as wide as the longest thing it says. What is seen takes no room: letters that come in one by one are a hair wider.) */}
          {room.map((words, i) => (
            <span key={i} className={`invisible ${ROW}`}>
              <span className={i === 1 ? 'size-5' : 'inline-flex'}>{i === 1 ? null : <Glyph name="check" />}</span>
              {words}
            </span>
          ))}
          <span className={`absolute inset-0 ${ROW}`}>
            <Mark />
            <span>
              <GlassSwap same={same}>
                {said === 'pending' && share !== null ? (
                  <span key="share" className="grid tabular-nums *:col-start-1 *:row-start-1">
                    <GlassCounter value={share * 100} text={text} follow className="inline-flex" />
                    <span className="invisible h-0">{room[2]}</span>
                  </span>
                ) : (
                  words
                )}
              </GlassSwap>
            </span>
          </span>
        </span>
      )}
    </>
  )
}

export function GlassDownloadButton({
  href,
  filename,
  onDownload,
  onDownloaded,
  onDownloadError,
  label = 'Download',
  pendingLabel = 'Downloading',
  successLabel = 'Downloaded',
  errorLabel = 'Try again',
  cancelLabel = 'Stop the download',
  resetAfter = 0,
  icon = <Glyph name="download" />,
  iconOnly = false,
  locale: ownLocale,
  variant = 'glass',
  size = 'md',
  material,
  surface,
  tint,
  pull,
  onClick,
  ref,
  className = '',
  ...rest
}: GlassDownloadButtonProps) {
  const locale = usePageLocale(ownLocale)
  const [said, setSaid] = useState<Said>('idle')
  const file = `${href} ${filename}`
  /** The file it speaks of: that of the last press. */
  const [spoken, setSpoken] = useState(file)
  // (Given another, it says nothing of the one before. One under way goes on, and is saved.)
  if (spoken !== file && (said === 'success' || said === 'failed')) setSaid('idle')
  // (In whole per cent, so that a thousand pieces are a hundred renders.)
  const [share, setShare] = useState<number | null>(null)
  const button = useRefusal(said === 'failed')
  useImperativeHandle(ref, () => button.current!, [button, variant])
  /** The download under way. */
  const running = useRef<AbortController>(undefined)
  useEffect(
    () => () => {
      const run = running.current
      running.current = undefined
      run?.abort()
      if (run) setSaid('idle')
    },
    [],
  )

  const start = async () => {
    const run = new AbortController()
    running.current = run
    const { signal } = run
    const mine = () => running.current === run
    setSpoken(file)
    setShare(null)
    const shows = setTimeout(() => mine() && setSaid('pending'), PATIENCE)
    const progress = (now: number | null) => {
      if (mine()) setShare(now === null || !Number.isFinite(now) ? null : Math.floor(Math.min(1, Math.max(0, now)) * 100) / 100)
    }
    try {
      const own = onDownload ? await onDownload({ signal, progress }) : undefined
      if (!mine()) return
      const got = onDownload ? own && (own instanceof Response ? { blob: await read(own, { signal, progress }), name: nameOf(own) } : { blob: own, name: own instanceof File ? own.name : undefined }) : href ? await fetchFile(href, { signal, progress }) : undefined
      if (!mine()) return
      if (got) save(got.blob, filename || got.name || (href ? endOf(href) : '') || 'download')
      if (got === null) {
        // Handed over: how it goes on is the browser's to show. (In a tab of its own, or a picture would take the place of this page.)
        Object.assign(document.createElement('a'), { href, download: filename ?? '', target: '_blank', rel: 'noopener' }).click()
        setSaid('idle')
      } else {
        setSaid('success')
        onDownloaded?.()
      }
    } catch (error) {
      if (!mine()) return
      setSaid('failed')
      onDownloadError?.(error)
    } finally {
      clearTimeout(shows)
      if (mine()) running.current = undefined
    }
  }
  const press = (event: MouseEvent<HTMLElement>) => {
    onClick?.(event as MouseEvent<HTMLButtonElement>)
    if (event.defaultPrevented) return
    const run = running.current
    if (!run) {
      // (The second click of a double one, for a file that was there at once.)
      if (event.detail > 1) return
      if (said !== 'idle') setSaid('idle')
      return void start()
    }
    // (Not seen to run yet: the second click of a double one.)
    if (said !== 'pending' || event.detail > 1) return
    running.current = undefined
    run.abort()
    setSaid('idle')
  }
  useEffect(() => {
    if (said !== 'success' || !resetAfter) return
    const id = setTimeout(() => setSaid('idle'), resetAfter)
    return () => clearTimeout(id)
  }, [said, resetAfter])

  const percent = (share: number) => new Intl.NumberFormat(locale, { style: 'percent' }).format(share)
  const words = { idle: label, pending: pendingLabel, success: successLabel, failed: errorLabel }[said]
  const alone = iconOnly && !ownWidth(className)
  const all = {
    ...rest,
    ref: button,
    disabled: rest.disabled || (!href && !onDownload),
    onClick: press,
    'data-state': said,
    // (`aria-label` of yours says which file: it stands while a press downloads it.)
    'aria-label': said === 'pending' ? cancelLabel : (rest['aria-label'] ?? (rest['aria-labelledby'] ? undefined : label)),
    'aria-labelledby': said === 'pending' ? undefined : rest['aria-labelledby'],
  }
  return (
    <Shown.Provider value={{ said, share, text: percent(share ?? 0), words, room: [label, pendingLabel, percent(1), successLabel, errorLabel], icon, iconOnly, tinted: variant === 'glass' && material === 'tinted' }}>
      {variant === 'soft' ? (
        <GlassSoftButton {...all} size={size} iconOnly={alone} className={className}>
          <Face />
        </GlassSoftButton>
      ) : (
        <GlassButton {...all} style={rest.style} size={size} material={material} surface={surface} tint={tint} pull={pull} className={`${alone ? BUTTON_SQUARE[size] : ''} ${className}`}>
          <Face />
        </GlassButton>
      )}
      {said === 'pending' && <Progress value={share === null ? null : share * 100} max={100} aria-label={rest['aria-label'] ?? label} className="sr-only fixed!" />}
      <span role="status" className="sr-only fixed! select-none">
        {said === 'idle' ? '' : words}
      </span>
    </Shown.Provider>
  )
}

export default GlassDownloadButton
