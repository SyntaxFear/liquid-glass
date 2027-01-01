'use client'

// GlassQuickLook — a look at a file without opening it: its picture, its first pages, its sound, its words,
// on a pane over the page, and the next file a press away.
//
//   <GlassQuickLook files={files}>
//     {files.map((file, i) => (
//       <GlassQuickLookItem key={file.name} index={i} />
//     ))}
//   </GlassQuickLook>
//
// `files` are Files of the browser's, or what your server knows of one: `{ name, size, src }`. What is
// shown goes by the kind of the file: a picture as a picture, a video and a sound in the kit's players, a
// PDF in the browser's own viewer, text and code as text. The rest, and what does not come, is said so,
// with a button that downloads it; `content` on a file is a view of your own in its place.
// GlassQuickLookItem is the file on the page: its mark and its name, or with children anything of yours;
// `asChild` puts it on your own button. Pressed, or with the space bar, it opens; the space bar and Escape
// close it again, and the left and right arrows go to the next file and the one before.
// In a list: `<GlassItem asChild title="Budget.csv"><GlassQuickLookItem index={0} /></GlassItem>`.
// `actions` stand beside the arrows: a GlassSoftButton to share it, to open it.
//
// Nothing is fetched before it is looked at. Of a text only the beginning is read. No file is ever run: a
// page of HTML is shown as its text. It is a GlassDialog, with its props, its pane and its motion, whose
// behaviour is UI SDK's: it needs @ui-sdk/core and @ui-sdk/react. Under reduced motion it fades. Without
// WebGL2 it is a plain frosted pane. COPY VERBATIM. MIT, see LICENSE.

import { createDialogController, DialogClose, DialogDescription } from '@ui-sdk/react/dialog'
import { cloneElement, createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ButtonHTMLAttributes, type KeyboardEvent, type MouseEvent, type ReactNode, type Ref } from 'react'

import { GlassImage } from './glass-aspect-ratio'
import { GlassAudioPlayer } from './glass-audio-player'
import { GlassCodeBlock } from './glass-code-block'
import { usePageLocale } from './glass-dates'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, type GlassDialogContentProps, type GlassDialogProps } from './glass-dialog'
import { GlassEmptyState, GlassEmptyStateAction } from './glass-empty-state'
import { fileEnding, fileKind, formatFileSize, GlassFileName, GlassFileThumb, useFileUrl, type GlassFileKind } from './glass-file'
import { FOCUS_INSIDE, Glyph, onlyChild, PRESS, QUIET_ON_GLASS, softButton, usePageBody } from './glass-parts'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import { GlassVideoPlayer } from './glass-video-player'

export { createDialogController }

export type GlassQuickLookFile = {
  /** Its name, with the ending: what it is goes by that. */
  name: string
  /** Its type (`image/png`), where the name has no ending. */
  type?: string
  /** How large it is, in bytes. */
  size?: number
  /** Where it is: an address, or the File itself. */
  src?: string | Blob
  /** A small picture of it for the page: its own, or the first page of a document. */
  thumbnail?: string
  /** What stands under its name, in place of its kind and its size. */
  description?: ReactNode
  /** A view of your own, in place of the one it would have. */
  content?: ReactNode
}

export type GlassQuickLookLabels = {
  close: string
  previous: string
  next: string
  /** Which one of them it is. */
  count: (position: number, count: number) => string
  loading: string
  /** A kind of file that cannot be shown. */
  unknown: string
  /** A file that does not come. */
  error: string
  download: string
  /** Under a text of which only the beginning is shown. */
  cut: string
}

const LABELS: GlassQuickLookLabels = {
  close: 'Close',
  previous: 'Previous',
  next: 'Next',
  count: (position, count) => `${position} of ${count}`,
  loading: 'Loading',
  unknown: 'There is no preview for this kind of file',
  error: 'This file cannot be shown',
  download: 'Download',
  cut: 'Only the beginning is shown',
}

export type GlassQuickLookProps = {
  /** The files, in the order they are looked through: Files of the browser's, or `{ name, size, src }`. */
  files: readonly (File | GlassQuickLookFile)[]
  /** Which one is shown, from 0: yours to keep, with `onIndexChange`. */
  index?: number
  /** The one it opens with where no item opens it. Default 0. */
  defaultIndex?: number
  /** Runs with the number of the file that is gone to. */
  onIndexChange?: (index: number) => void
  /** Beside the arrows: GlassSoftButtons, or a function that is given the file. */
  actions?: ReactNode | ((file: File | GlassQuickLookFile, index: number) => ReactNode)
  /** Its words, in the page's language; the ones you leave out are English. */
  labels?: Partial<GlassQuickLookLabels>
  /** The language the sizes and the times are written in. Default: the page's. */
  locale?: string
  /** Your page, with a GlassQuickLookItem for each file. */
  children?: ReactNode
  /** On the pane: its width and its height. */
  className?: string
} & Pick<GlassDialogContentProps, 'dim' | 'tint' | 'blur'> &
  Omit<Extract<GlassDialogProps, { alert?: false }>, 'children' | 'alert' | 'modal'>

export type GlassQuickLookItemProps = {
  /** Which of the files it is, from 0. */
  index: number
  /** What stands there in place of its mark and its name. */
  children?: ReactNode
  /** Put it on the single child element, a button of yours. Default false. */
  asChild?: boolean
  className?: string
  /** The button. */
  ref?: Ref<HTMLButtonElement>
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>

// ── What a file is ──────────────────────────────────────────────────────────

/** How much of a text is read (bytes): some two thousand lines. */
const READS = 100_000
/** Of what a word processor or a spreadsheet writes there is nothing to read; these are plain text. */
const PLAIN = /^(txt|md|log|csv|tsv)$/

/** The pane's tint: heavier than a Dialog's, since what is on it is looked at closely, and read. */
const TINT = 0.85

type Any = File | GlassQuickLookFile
const isBlob = (file: unknown): file is Blob => typeof Blob !== 'undefined' && file instanceof Blob
const sourceOf = (file: Any) => (isBlob(file) ? file : file.src)
/** An address that runs nothing. (`javascript:` is one too, and a name and an address may be a stranger's.) */
const safe = (url?: string) => {
  // (A browser reads over blanks and line breaks in it.)
  const scheme = /^([a-z][a-z\d+.-]*):/i.exec(url?.replace(/[\0- ]/g, '') ?? '')?.[1].toLowerCase()
  return url && (!scheme || /^(https?|blob|data)$/.test(scheme)) ? url : undefined
}
type View = Extract<GlassFileKind, 'image' | 'video' | 'audio' | 'pdf' | 'text' | 'code'> | 'none'
const viewOf = (file: Any): View => {
  const kind = fileKind(file)
  if (kind === 'text' || kind === 'sheet') return PLAIN.test(fileEnding(file.name)) || /^text\//.test(file.type ?? '') ? 'text' : 'none'
  // (A phone may have no viewer for a PDF in a page: it would show an empty box.)
  if (kind === 'pdf') return typeof navigator !== 'undefined' && navigator.pdfViewerEnabled === false ? 'none' : kind
  return kind === 'image' || kind === 'video' || kind === 'audio' || kind === 'code' ? kind : 'none'
}
const isSame = (a?: Any, b?: Any) => a === b || (!!a && !!b && !isBlob(a) && !isBlob(b) && a.name === b.name && a.src === b.src)
/** Where a file stands now. One whose address has come, or is another, is known by its name, where that is the only one of it. */
const whereIs = (file: Any | undefined, files: readonly Any[]) => {
  const at = files.findIndex((one) => isSame(file, one))
  if (at >= 0 || !file) return at
  const named = files.flatMap((one, i) => (one.name === file.name ? i : []))
  return named.length === 1 ? named[0] : -1
}
const detailsOf = (file: Any, locale?: string) => ('description' in file && file.description) || [fileEnding(file.name).toUpperCase(), file.size !== undefined && formatFileSize(file.size, locale)].filter(Boolean).join(' · ')

// ── The views ───────────────────────────────────────────────────────────────

/** An address of what a file holds. A PDF is given out as one whatever it calls itself, so that no page of a stranger's runs as yours. */
function useAddress(source: string | Blob | undefined, pdf: boolean) {
  const blob = useMemo(() => (isBlob(source) ? (pdf ? new Blob([source], { type: 'application/pdf' }) : source) : undefined), [source, pdf])
  const own = useFileUrl(blob)
  return isBlob(source) ? own : safe(source)
}

/** The letters of it, in UTF-8, in UTF-16 where it says so, or as older Windows wrote them. Nothing for what is no text. */
function lettersOf(bytes: Uint8Array, cut: boolean) {
  const [a, b] = bytes
  const wide = a === 0xff && b === 0xfe ? 'utf-16le' : a === 0xfe && b === 0xff ? 'utf-16be' : ''
  if (!wide && bytes.includes(0)) return
  try {
    // (Cut in the middle of a letter, that one is left out.)
    return new TextDecoder(wide || 'utf-8', { fatal: true }).decode(bytes, { stream: cut })
  } catch {
    return new TextDecoder('windows-1252').decode(bytes)
  }
}

/** The beginning of a text, and no more of it over the line than that. */
async function read(source: string | Blob, signal: AbortSignal) {
  let bytes: Uint8Array
  let cut: boolean
  if (isBlob(source)) {
    bytes = new Uint8Array(await source.slice(0, READS).arrayBuffer())
    cut = source.size > READS
  } else {
    const answer = await fetch(source, { signal })
    if (!answer.ok) throw new Error(`${answer.status}`)
    const reader = answer.body?.getReader()
    const parts: Uint8Array[] = []
    let length = 0
    for (let part; reader && length <= READS && !(part = await reader.read()).done; length += part.value.length) parts.push(part.value)
    cut = length > READS
    if (cut) void reader?.cancel().catch(() => {})
    const all = new Uint8Array(length)
    let at = 0
    for (const part of parts) {
      all.set(part, at)
      at += part.length
    }
    bytes = all.subarray(0, READS)
  }
  const text = lettersOf(bytes, cut)
  if (text === undefined) throw new Error('no text')
  return { text, cut }
}

type ViewProps = { file: Any; words: GlassQuickLookLabels; locale?: string }

function TextView({ file, source, words }: ViewProps & { source: string | Blob }) {
  const [got, setGot] = useState<{ text: string; cut: boolean } | 'failed'>()
  useEffect(() => {
    const way = new AbortController()
    read(source, way.signal).then(
      (text) => way.signal.aborted || setGot(text),
      () => way.signal.aborted || setGot('failed'),
    )
    return () => way.abort()
  }, [source])
  if (!got) return <GlassSpinner label={words.loading} className="m-auto" />
  if (got === 'failed') return <Nothing file={file} words={words} says={words.error} />
  return (
    <div className="flex size-full min-h-0 flex-col">
      {fileKind(file) === 'code' ? (
        <GlassCodeBlock variant="bare" copy={false} lineNumbers code={got.text} lang={fileEnding(file.name)} label={file.name} className="min-h-0 flex-1" />
      ) : (
        <div className="relative flex min-h-0 flex-1">
          {/* (Each line runs the way of its own letters, whichever way the page does.) */}
          <pre tabIndex={0} role="region" aria-label={file.name} className={`min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain rounded-[inherit] px-4 py-3 text-start font-mono text-[13px] leading-5 wrap-anywhere whitespace-pre-wrap [tab-size:4] [unicode-bidi:plaintext] ${FOCUS_INSIDE} ${NO_BARS}`}>
            {got.text}
          </pre>
          <GlassScrollBar />
        </div>
      )}
      {got.cut && <p className={`shrink-0 border-t border-current/15 px-4 py-2 text-center text-[13px] leading-[18px] ${QUIET_ON_GLASS}`}>{words.cut}</p>}
    </div>
  )
}

/** What cannot be shown: what it is, and a way to have it all the same. */
function Nothing({ file, words, says = words.unknown }: ViewProps & { says?: string }) {
  const url = useAddress(sourceOf(file), false)
  return (
    <GlassEmptyState
      size="sm"
      className="m-auto"
      art={<GlassFileThumb file={file} src={isBlob(file) ? undefined : file.thumbnail} className="size-24 rounded-3xl [@media(max-height:30rem)]:size-16" />}
      title={says}
      actions={
        url && (
          <GlassEmptyStateAction asChild variant="quiet">
            {/* (Where a site of another name does not let it be saved, it opens beside your page.) */}
            <a href={url} download={file.name} target="_blank" rel="noopener noreferrer">
              <Glyph name="download" />
              {words.download}
            </a>
          </GlassEmptyStateAction>
        )
      }
    />
  )
}

function Preview({ file, words, locale }: ViewProps) {
  const source = sourceOf(file)
  const [view] = useState(() => viewOf(file))
  const url = useAddress(source, view === 'pdf')
  const [failed, setFailed] = useState(false)
  if (!isBlob(file) && file.content !== undefined) return <>{file.content}</>
  if (view === 'none' || (typeof source === 'string' && !url)) return <Nothing file={file} words={words} />
  if (failed) return <Nothing file={file} words={words} says={words.error} />
  // (Yours to give a moment later.)
  if (!source) return <GlassSpinner label={words.loading} className="m-auto" />
  if (view === 'text' || view === 'code') return <TextView file={file} source={source} words={words} />
  // (An address of a File is there a moment later.)
  if (!url) return null
  const still = isBlob(file) ? undefined : file.thumbnail
  // A browser reads not every kind: a HEIC, an MKV. (The still of a film, or a sleeve, may fail by itself.)
  if (view !== 'pdf')
    return (
      <div className="grid size-full min-h-0 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]" onErrorCapture={({ target }) => (view === 'image' || target instanceof HTMLMediaElement) && setFailed(true)}>
        {view === 'image' ? (
          <GlassImage src={url} alt={file.name} errorLabel={words.error} draggable={false} className="size-full [--glass-fit:contain]" />
        ) : view === 'video' ? (
          <GlassVideoPlayer src={url} locale={locale} label={file.name} poster={still} className="size-full rounded-none" />
        ) : (
          <GlassAudioPlayer variant="card" src={url} locale={locale} title={file.name} cover={<GlassFileThumb file={file} src={still} className="size-full" />} className="m-auto w-[calc(100%-2rem)] max-w-md" />
        )}
      </div>
    )
  // kit-ok: the paper of a document is white, also where the page is dark
  return <iframe src={url} title={file.name} className="size-full border-0 bg-white" />
}

// ── The pane ────────────────────────────────────────────────────────────────

type Look = { files: readonly Any[]; open: (index: number, button: HTMLElement, event: Event) => void; items: Map<number, HTMLElement> }
const Looks = createContext<Look | null>(null)

/** What has keys of its own: they stay with it. */
const KEYED = 'input,textarea,select,[contenteditable=""],[contenteditable=true],[role=slider],[role=tab],[role=listbox],[role=grid],audio,video'

export function GlassQuickLook({ files, index, defaultIndex = 0, onIndexChange, actions, labels, locale: ownLocale, children, className = '', dim, tint = TINT, blur, controller: given, ...rest }: GlassQuickLookProps) {
  const words = { ...LABELS, ...labels }
  const locale = usePageLocale(ownLocale)
  const [own] = useState(createDialogController)
  const controller = given ?? own
  const [items] = useState(() => new Map<number, HTMLElement>())
  const body = usePageBody()
  const pane = useRef<HTMLDivElement>(null)

  // Which one it is: yours, or the one that was gone to, wherever that stands by now. (Files come and go while one is looked at.)
  const [kept, setKept] = useState<{ index: number; file?: Any }>({ index: defaultIndex, file: files[defaultIndex] })
  const count = files.length
  const moved = isSame(kept.file, files[kept.index]) ? kept.index : whereIs(kept.file, files)
  const at = Math.min(count - 1, Math.max(0, index ?? (moved < 0 ? kept.index : moved)))
  const file: Any | undefined = files[at]
  // (One that is gone leaves its place to the next, which is the one looked at from then on.)
  if (file && (kept.index !== at || !isSame(kept.file, file))) setKept({ index: at, file })
  const go = (next: number) => {
    if (!files[next]) return
    setKept({ index: next, file: files[next] })
    if (next !== at) onIndexChange?.(next)
  }

  // Nothing is left to look at.
  useEffect(() => {
    if (!count) void controller.close()
  }, [count, controller])
  // What had the focus may have gone with the file: the arrows go on from the pane.
  useLayoutEffect(() => {
    const now = document.activeElement
    if (pane.current && (!now || now === document.body)) pane.current.focus({ preventScroll: true })
  }, [file])

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const target = event.target as HTMLElement
    const root = event.currentTarget
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    // (What opens out of it lies in it, and has keys of its own.)
    if (!root.contains(target) || target.closest('[popover],dialog,[role=dialog]') !== root.closest('[popover],dialog,[role=dialog]') || target.closest(KEYED)) return
    if (event.key === ' ' && target === root) {
      event.preventDefault()
      if (!event.repeat) void controller.close()
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    // (A long line of code goes sideways with them.)
    if (target.scrollWidth > target.clientWidth + 1 && target !== root) return
    event.preventDefault()
    go(at + (event.key === 'ArrowRight' ? 1 : -1) * (getComputedStyle(root).direction === 'rtl' ? -1 : 1))
  }

  const latest = useRef(go)
  useLayoutEffect(() => void (latest.current = go))
  const look = useMemo<Look>(
    () => ({
      files,
      items,
      open: (index, button, event) => {
        latest.current(index)
        // (Safari gives a button that is pressed no focus, and it could not come back to it.)
        button.focus({ preventScroll: true })
        void controller.open({ reason: 'trigger-press', event })
      },
    }),
    [files, items, controller],
  )

  const arrow = (by: 1 | -1, label: string) => {
    const off = !files[at + by]
    return (
      // (Off, it keeps the focus: the way back is beside it.)
      <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={label} aria-disabled={off || undefined} onClick={() => go(at + by)}>
        <Glyph name={by > 0 ? 'chevron-right' : 'chevron-left'} className="rtl:-scale-x-100" />
      </GlassSoftButton>
    )
  }
  const details = file && detailsOf(file, locale)
  const place = count > 1 && words.count(at + 1, count)
  return (
    <GlassDialog controller={controller} {...rest}>
      <Looks.Provider value={look}>{children}</Looks.Provider>
      {file && (
        <GlassDialogContent
          ref={pane}
          // (Out of a form around it: a field in a view of yours is none of that form's.)
          container={body}
          dim={dim}
          tint={tint}
          blur={blur}
          initialFocus="content"
          // The one it was gone to has the focus after.
          finalFocus={() => items.get(at)}
          onKeyDown={onKeyDown}
          className={`${/(^|\s)!?(w|size)-/.test(className) ? '' : 'w-[min(52rem,calc(100%-2rem))]'} ${/(^|\s)!?(h|size)-/.test(className) ? '' : 'h-[44rem]'} gap-3! pt-3.5 focus-visible:outline-none! ${className}`}
        >
          <div className="-me-2 flex min-h-11 shrink-0 flex-wrap items-center justify-end gap-x-3">
            <div className="min-w-24 flex-1">
              <GlassDialogTitle className="flex">
                <GlassFileName name={file.name} />
              </GlassDialogTitle>
              {(details || place) && (
                <DialogDescription className={`truncate text-[13px] leading-[18px] ${QUIET_ON_GLASS}`}>
                  {/* (First, so that it is there however long the rest is.) */}
                  {place && <bdi>{place}</bdi>}
                  {details && place && ' · '}
                  {details && <bdi>{details}</bdi>}
                </DialogDescription>
              )}
            </div>
            <div className="flex max-w-full shrink-0 flex-wrap items-center justify-end">
              {typeof actions === 'function' ? actions(file, at) : actions}
              {count > 1 && (
                <>
                  {arrow(-1, words.previous)}
                  {arrow(1, words.next)}
                </>
              )}
              <DialogClose data-glass-pick="" aria-label={words.close} className={softButton('lg', 'bare', true)}>
                <Glyph name="close" />
              </DialogClose>
            </div>
          </div>
          <div className="relative isolate -mx-2 grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-clip rounded-[24px] bg-current/5">
            {/* (Each file is a view of its own: a film stops as it is left.) */}
            <Shown key={keyOf(file)} file={file} words={words} locale={locale} />
          </div>
          <Said words={`${file.name}${place ? `, ${place}` : ''}`} />
        </GlassDialogContent>
      )}
    </GlassDialog>
  )
}

const keys = new WeakMap<object, string>()
let made = 0
/** A name for each file: its address, or a number for a File. */
const keyOf = (file: Any) => {
  const source = sourceOf(file)
  if (!isBlob(source)) return `${file.name} ${source}`
  if (!keys.has(source)) keys.set(source, `file ${made++}`)
  return keys.get(source)
}

const Shown = (props: ViewProps) => (
  <>
    {/* (What has no scroll of its own scrolls here, where the window is low.) */}
    <div className={`grid grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-y-auto overscroll-contain opacity-100 transition-opacity duration-200 starting:opacity-0 ${NO_BARS}`}>
      <Preview {...props} />
    </div>
    <GlassScrollBar />
  </>
)

/** Says which file is gone to. (Not the first: the pane has its name.) */
function Said({ words }: { words: string }) {
  const [first] = useState(words)
  const [gone, setGone] = useState(false)
  if (!gone && words !== first) setGone(true)
  return (
    <span role="status" className="sr-only fixed!">
      {gone && words}
    </span>
  )
}

// ── The file on the page ────────────────────────────────────────────────────

/** Hands an element to a ref of yours, and gives back what empties it. */
function give(ref: Ref<HTMLButtonElement> | undefined, button: HTMLButtonElement) {
  if (typeof ref !== 'function') {
    if (ref) ref.current = button
    return () => void (ref && (ref.current = null))
  }
  const end = ref(button)
  return typeof end === 'function' ? end : () => void ref(null)
}

/** A file on the page that is looked at with a press or the space bar: its mark and its name, or what you put in it. */
export function GlassQuickLookItem({ index, children, asChild = false, className = '', onClick, ref, ...rest }: GlassQuickLookItemProps) {
  const look = useContext(Looks)
  if (!look) throw new Error('A GlassQuickLookItem goes in a GlassQuickLook.')
  const { files, items, open } = look
  const file = files[index] as Any | undefined
  const child = asChild ? onlyChild<ButtonHTMLAttributes<HTMLButtonElement> & { ref?: Ref<HTMLButtonElement> }>(children) : undefined
  // (Yours, and the one on your button, beside the one that the focus comes back by.)
  const theirs = child?.props.ref
  const hold = useCallback(
    (button: HTMLButtonElement | null) => {
      if (!button) return
      items.set(index, button)
      const off = [ref, theirs].map((one) => give(one, button))
      return () => {
        if (items.get(index) === button) items.delete(index)
        off.forEach((end) => end())
      }
    },
    [items, index, ref, theirs],
  )
  const own = {
    'aria-haspopup': 'dialog' as const,
    ref: hold,
    onClick: (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event)
      if (!event.defaultPrevented && file) open(index, event.currentTarget, event.nativeEvent)
    },
  }
  if (child) {
    const press = child.props.onClick
    return cloneElement(child, {
      ...rest,
      ...own,
      onClick: (event: MouseEvent<HTMLButtonElement>) => {
        press?.(event)
        own.onClick(event)
      },
      className: `${child.props.className ?? ''} ${className}`,
    } as object)
  }
  if (children == null && !file) return null
  // (In a GlassItem with `asChild` it is what is pressed, and looks as the row has it.)
  const inRow = 'data-glass-item-press' in rest
  return (
    // kit-ok: a picture over its name, which no button of the kit is
    <button type="button" data-glass-pick="" className={`cursor-pointer select-none disabled:cursor-not-allowed ${inRow ? '' : `rounded-2xl disabled:opacity-40 ${rest.disabled ? '' : PRESS} ${FOCUS_INSIDE}`} ${children == null ? 'flex w-26 shrink-0 flex-col items-center gap-2 p-2 text-[13px] leading-[18px] hover:bg-current/10' : ''} ${className}`} {...rest} {...own}>
      {children ?? (
        <>
          <GlassFileThumb file={file!} src={isBlob(file) ? undefined : (file!.thumbnail ?? (fileKind(file!) === 'image' && typeof file!.src === 'string' ? safe(file!.src) : undefined))} className="size-16 rounded-2xl" />
          <GlassFileName name={file!.name} />
        </>
      )}
    </button>
  )
}

export default GlassQuickLook
