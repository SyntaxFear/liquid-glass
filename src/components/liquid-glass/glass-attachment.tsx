'use client'

// GlassAttachment — a file or a picture that goes with something: with a message, with a question, with a
// note one is writing.
//
//   [▦] [▦] [ (PDF) Boarding pass, Ana…bon.pdf ✕ ]     pictures are tiles, files are rows, 64 px tall both
//           [       PDF · 312 KB                 ]
//
//   <GlassAttachmentGroup aria-label="Attachments">
//     {files.map((file) => (
//       <GlassAttachment key={file.id} file={file} status={file.status} progress={file.share} onRemove={() => remove(file)} onRetry={() => send(file)} />
//     ))}
//   </GlassAttachmentGroup>
//   <GlassAttachment file={{ name: 'Map.pdf', size: 2400000 }} href="/map.pdf" />
//
// `file` is a File of the browser's, or what your server knows of one: `{ name, type, size }`, with `src` for
// its picture. A picture is a `tile`, everything else a `row` with its name, cut in the middle, its kind and
// its size; `variant` says otherwise. `status` is where it is: `uploading`, with a ring over it (`progress`,
// from 0 to 1; without one it runs round), or `failed`, with Retry.
//
// In a group a press on a picture opens it in a GlassLightbox, where the others of the group are too. Put a
// GlassLightbox of your own around a whole conversation, and they are all in that one. A file is a link with
// `href`, a button with `onClick`. The group wraps, or is one line that scrolls sideways (`layout="strip"`,
// over a field); what comes and goes in it does so softly, and the rest closes up.
//
// It has no glass but the tooltip with its whole name, so it may lie in glass, or stand in a conversation by the hundred. How a file looks is
// glass-file.tsx's, as in GlassFileUpload, the ring is GlassProgressCircle's: they need UI SDK's packages.
// Under reduced motion they fade. COPY VERBATIM. MIT, see LICENSE.

import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { cloneElement, createContext, useContext, useEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent, type MouseEventHandler, type ReactElement, type ReactNode } from 'react'

import { useComings } from './glass-chip'
import { usePageLocale } from './glass-dates'
import { GlassFileName, GlassFileThumb, cutFileName, fileEnding, fileKind, formatFileSize, useFileUrl, type GlassFileLike } from './glass-file'
import { GlassLightbox, GlassLightboxImage, ShelfContext } from './glass-lightbox'
import { GlassMarkerAction } from './glass-marker'
import { DISC, FOCUS, givesWay, Glyph, mostly, onlyMost, PLATE, PRESS, TONE } from './glass-parts'
import { GlassProgressCircle } from './glass-progress-circle'
import { useRoving } from './glass-roving'
import { useSideFade } from './glass-side-fade'
import { GlassSoftButton } from './glass-soft-button'
import { GlassTooltipShared, createTooltipController } from './glass-tooltip'

export type GlassAttachmentSize = 'sm' | 'md' | 'lg'

export type GlassAttachmentProps = {
  /** The file: a File, or its name, type and size in bytes from your server. */
  file: GlassFileLike & { size?: number }
  /** Its picture, where it is not in the File itself: one on your server, the first page of a document. */
  src?: string
  /** For a picture: what it shows. Default: the file's name. */
  alt?: string
  /** For a picture: a line under it when it is open. */
  caption?: ReactNode
  /** `tile`: a square, the picture or the mark of its kind. `row`: with its name and size. Default: a tile for a picture, a row for a file. */
  variant?: 'tile' | 'row'
  /** Tiles of 48, 64 or 128 px, rows of 48, 64 or 64. Default `md`; in a group, the group's. */
  size?: GlassAttachmentSize
  /** On its way, or it did not get there. Default: it is there. */
  status?: 'uploading' | 'failed'
  /** How much of it is there, from 0 to 1. Without it, the ring runs round. */
  progress?: number
  /** Where a file leads: it is a link. */
  href?: string
  /** For a link: it is saved, not opened; a string is the name it is saved under. */
  download?: boolean | string
  /** Runs when it is pressed: without `href` it is a button. A picture in a group then no longer opens by itself. */
  onClick?: MouseEventHandler<HTMLElement>
  /** Takes it away: with it there is a cross on its corner, and Delete does the same. */
  onRemove?: () => void
  /** Sends one that failed again: with it there is a button. */
  onRetry?: () => void
  /** What a screen reader says for the ring, before the file's name. Default `Uploading`. */
  uploadingLabel?: string
  /** What it says when it failed; say why, if you know. Default `Not uploaded`: a row has no room for much more, and its tooltip says the whole. */
  errorLabel?: string
  /** The button that sends it again. Default `Retry`. */
  retryLabel?: string
  /** What a screen reader says for the cross, before the name. Default `Remove`. */
  removeLabel?: string
  /** The language of its size. Default: the page's. */
  locale?: string
  /** On the attachment: another size (`w-72`, `h-40 w-60`), its corners. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'onClick'>

export type GlassAttachmentGroupProps = {
  /** GlassAttachments. */
  children?: ReactNode
  /** `wrap`: as many lines as it takes. `strip`: one line, which scrolls sideways and fades where there is more. Default `wrap`. */
  layout?: 'wrap' | 'strip'
  /** The size of what is in it, where that gives none. Default `md`. */
  size?: GlassAttachmentSize
  /** Whether a press on a picture opens it. Default true. */
  lightbox?: boolean
  /** On the group: its margins, its gaps (`gap-*`, 8 px by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

type Size = [high: string, wide: string]
/** A tile: its size, its corners, how a file that is no picture stands in it (the mark, how far that goes up for the ending, and the ending under it), and how far round Retry a press on it counts: to the tile's edge. */
const TILE: Record<GlassAttachmentSize, { size: Size; round: string; mark: string; lift: string; kind: string; reach: string }> = {
  sm: { size: ['h-12', 'w-12'], round: 'rounded-[12px]', mark: '[&>svg]:size-6', lift: '', kind: 'sr-only', reach: 'before:absolute before:-inset-2!' },
  md: { size: ['h-16', 'w-16'], round: 'rounded-[16px]', mark: '[&>svg]:size-6', lift: '[&>svg]:-translate-y-2', kind: 'absolute inset-x-1 bottom-1.5 text-xs leading-4', reach: 'before:absolute before:-inset-4!' },
  lg: { size: ['h-32', 'w-32'], round: 'rounded-[20px]', mark: '[&>svg]:size-10', lift: '[&>svg]:-translate-y-2.5', kind: 'absolute inset-x-2 bottom-5 text-[13px] leading-5', reach: 'before:absolute before:-inset-12!' },
}
/** A row is as tall as a tile. Its corners and those of what is in it run round one centre: 16 px, less the 8 between them. */
const ROW_MD = { size: ['h-16', 'w-60'] as Size, round: 'rounded-[16px]', pad: 'gap-2.5 p-2 pe-4', thumb: 'size-12 rounded-[8px]', name: 'text-sm leading-5', second: 'text-[13px] leading-5' }
const ROW: Record<GlassAttachmentSize, typeof ROW_MD> = {
  sm: { size: ['h-12', 'w-48'], round: 'rounded-[12px]', pad: 'gap-2 p-1.5 pe-4', thumb: 'size-9 rounded-[6px]', name: 'text-[13px] leading-[18px]', second: 'text-xs leading-[18px]' },
  md: ROW_MD,
  lg: ROW_MD,
}
/** Over a picture whose ring turns, or that did not get there: light or dark by the page, and by the glass around it where there is any. */
const VEIL = 'bg-white/75 dark:bg-[#1c1d20]/75 [[data-glass-tone=light]_&]:bg-white/75 [[data-glass-tone=dark]_&]:bg-[#1c1d20]/75'
/** A row on the page, and a tile that has no picture, is a plate, as the message beside it is. On glass, where a plate would be a second pane, it is a soft fill. */
const ON_PAGE = `${PLATE} in-data-[glass-tone]:bg-current/10! in-data-[glass-tone]:shadow-none! in-data-[glass-tone]:ring-0!`
/** The mark in a tile lies on that plate, and brings no ground and no line of its own. */
const BARE_MARK = 'bg-transparent! [&>span:last-child]:inset-ring-0!'
const ON_PAGE_PRESSED = 'transition-[background-color,scale,filter]! hover:brightness-95 dark:hover:brightness-110 in-data-[glass-tone]:hover:bg-current/15! in-data-[glass-tone]:hover:brightness-100!'
/** A ring that is full is still seen for this long (ms), and then its veil goes. */
const FULL = 350

const Group = createContext<{ size: GlassAttachmentSize; lightbox: boolean; tips: ReturnType<typeof createTooltipController> } | null>(null)

/** The ring over it while it is on its way, and for a moment after. (`veiled`: sent once more, its veil was there already, and only the ring comes in.) */
function Ring({ uploading, progress, label, round, veiled = false }: { uploading: boolean; progress?: number; label: string; round: string; veiled?: boolean }) {
  const [there, setThere] = useState(uploading)
  const [again] = useState(veiled)
  if (uploading && !there) setThere(true)
  useEffect(() => {
    if (uploading || !there) return
    const timer = setTimeout(() => setThere(false), FULL + 200)
    return () => clearTimeout(timer)
  }, [uploading, there])
  if (!there) return null
  return (
    <span aria-hidden={uploading ? undefined : true} className={`pointer-events-none absolute inset-0 grid place-items-center transition-opacity duration-200 ${VEIL} ${round} ${uploading ? '' : 'opacity-0 delay-350'} ${again ? '' : 'starting:opacity-0'}`}>
      <GlassProgressCircle size="sm" className={again ? 'transition-opacity duration-200 starting:opacity-0' : ''} aria-label={label} value={uploading ? (progress ?? 0) * 100 : 100} indeterminate={uploading && progress === undefined} />
    </span>
  )
}

export function GlassAttachment({
  file,
  src,
  alt = file.name,
  caption,
  variant,
  size,
  status,
  progress,
  href,
  download,
  onClick,
  onRemove,
  onRetry,
  uploadingLabel = 'Uploading',
  errorLabel = 'Not uploaded',
  retryLabel = 'Retry',
  removeLabel = 'Remove',
  locale: given,
  className = '',
  onKeyDown,
  ...rest
}: GlassAttachmentProps) {
  const group = useContext(Group)
  const shelf = useContext(ShelfContext)
  const [alone] = useState(createTooltipController)
  const tips = group?.tips ?? alone
  const locale = usePageLocale(given)
  const picture = fileKind(file) === 'image'
  const tile = (variant ?? (picture ? 'tile' : 'row')) === 'tile'
  const step = size ?? group?.size ?? 'md'
  const s = ROW[step]
  const t = TILE[step]
  const own = useFileUrl(src === undefined && picture ? file : undefined)
  const url = src ?? own
  const failed = status === 'failed'
  const root = useRef<HTMLDivElement>(null)
  // (The button goes, and hands the focus on: in a group it would be another file's Retry that has it next.)
  const retry = () => {
    root.current?.focus({ preventScroll: true })
    onRetry?.()
  }
  const before = useRef(failed)
  useEffect(() => void (before.current = failed), [failed])
  const ending = fileEnding(file.name)
  // (Yours take the place of the default ones, each by itself.)
  const has = (what: string) => new RegExp(`(^|\\s)!?(${what})-`).test(className)
  const round = has('rounded') ? 'rounded-[inherit]' : (tile ? t : s).round
  const [high, wide] = (tile ? t : s).size
  const box = `${has('size|h') ? '' : high} ${has('size|w') ? '' : wide === 'w-60' && onlyMost(className) ? mostly(className, 'w-[min(15rem,100%)]') : wide} ${has('max-w') ? '' : 'max-w-full'}`

  const uploading = status === 'uploading'
  // (Of a file whose length is not known a share is not a number.)
  const share = progress !== undefined && Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : undefined
  // (The ring takes the place of a mark, and lies over a picture.)
  const thumb = <GlassFileThumb file={file} src={url} className={`${tile ? `size-full ${round} ${t.mark} ${!url && ending ? t.lift : ''} ${picture ? '' : BARE_MARK}` : s.thumb} ${uploading && !url ? '[&>svg]:opacity-0' : ''}`} />
  // (A row that nothing presses is a group with the file's name: what is seen of the name, cut in two, is not said besides.)
  const still = failed || (!href && !onClick)
  const face = tile ? (
    <>
      {thumb}
      {!url && ending && !uploading && <span className={`truncate text-center font-semibold uppercase opacity-70 ${t.kind}`}>{ending}</span>}
    </>
  ) : (
    <>
      <span className="relative shrink-0">
        {thumb}
        {!failed && <Ring uploading={uploading} progress={share} label={`${uploadingLabel} ${file.name}`} round={s.thumb} />}
      </span>
      <span className="block min-w-0 flex-1 text-start">
        <GlassFileName name={file.name} title={undefined} aria-hidden={still || undefined} className={`font-medium ${s.name}`} />
        {failed ? (
          <span className={`flex gap-2 whitespace-nowrap ${s.second}`}>
            <span className={`truncate ${TONE.red.text}`}>{errorLabel}</span>
            {onRetry && (
              <GlassMarkerAction aria-label={`${retryLabel}: ${file.name}`} onClick={retry}>
                {retryLabel}
              </GlassMarkerAction>
            )}
          </span>
        ) : (
          <span className={`block truncate tabular-nums opacity-70 ${s.second}`}>
            <bdi>{uploading && share !== undefined ? new Intl.NumberFormat(locale, { style: 'percent' }).format(share) : [ending.toUpperCase(), file.size !== undefined && formatFileSize(file.size, locale)].filter(Boolean).join(' · ')}</bdi>
          </span>
        )}
      </span>
    </>
  )
  const look = `relative flex size-full items-center overflow-hidden ${round} ${tile && picture ? '' : ON_PAGE} ${tile ? '' : s.pad}`
  const pressed = `cursor-pointer outline-offset-2 ${PRESS} ${FOCUS} ${tile && picture ? '' : ON_PAGE_PRESSED}`
  const called = { 'aria-label': tile ? alt : undefined }
  // (While it is on its way, or did not get there, there is nothing to open.)
  const opens = tile && picture && !!url && !!shelf && !status && !onClick && !href && group?.lightbox !== false

  const frame = {
    ref: root,
    tabIndex: -1,
    role: group ? 'listitem' : undefined,
    'data-glass-attachment': status ?? '',
    onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event)
      if (!onRemove || event.defaultPrevented || (event.key !== 'Delete' && event.key !== 'Backspace') || !(event.target === event.currentTarget || event.target instanceof HTMLButtonElement || event.target instanceof HTMLAnchorElement)) return
      event.preventDefault()
      onRemove()
    },
    className: `not-prose [:where(&)]:relative shrink-0 ${givesWay(className)} outline-offset-2 ${has('rounded') ? '' : round} ${FOCUS} ${box} ${className}`,
    ...rest,
  }
  // What says the whole name when the pointer rests on it is the part that has that name, and not the box around it: a screen reader has it once.
  const says = failed ? `${file.name}: ${errorLabel}` : file.name
  const named = (part: ReactElement<Record<string, unknown>>) => (
    <TooltipTrigger {...part.props} controller={tips} payload={says} render={({ 'aria-describedby': _, type: __, ...props }) => cloneElement(part, props)}>
      {part.props.children as ReactNode}
    </TooltipTrigger>
  )
  const inside = (
    <>
      {named((opens ? (
        <GlassLightboxImage src={url} alt={alt} caption={caption} aria-label={alt} className={`size-full ${round}`}>
          {thumb}
        </GlassLightboxImage>
      ) : href && !failed ? (
        <a href={href} download={download} data-glass-pick="" onClick={onClick} className={`${look} ${pressed}`} {...called}>
          {face}
        </a>
      ) : onClick && !failed ? (
        // All of the tile or the row is the button, with a picture or two lines in it
        <button type="button" data-glass-pick="" onClick={onClick} className={`${look} ${pressed}`} {...called}>
          {face}
        </button>
      ) : (
        <span role={tile ? 'img' : 'group'} aria-label={tile ? alt : file.name} className={look}>
          {face}
        </span>
      )) as ReactElement<Record<string, unknown>>)}
      {tile && !failed && <Ring uploading={uploading} progress={share} label={`${uploadingLabel} ${file.name}`} round={round} veiled={before.current} />}
      {failed && tile && (
        <span className={`pointer-events-none absolute inset-0 grid place-items-center inset-ring-2 inset-ring-[#ff383c] dark:inset-ring-[#ff4245] ${VEIL} ${round}`}>
          {onRetry ? (
            // (It is as large as the tile, and says what went wrong in its place.)
            named(
              <GlassSoftButton variant="destructive" iconOnly aria-label={`${retryLabel}: ${file.name}`} onClick={retry} className={`pointer-events-auto starting:opacity-0 ${t.reach}`}>
                <Glyph name="retry" />
              </GlassSoftButton>,
            )
          ) : (
            <Glyph name="error" className={`size-6 transition-opacity duration-150 starting:opacity-0 ${TONE.red.text}`} />
          )}
        </span>
      )}
      {/* (Once, when it happens. What is seen of it is words too, but in a row alone.) */}
      <span role="status" className="sr-only">
        {failed ? `${cutFileName(file.name)}: ${errorLabel}` : ''}
      </span>
      {onRemove && (
        // (22 px to see, 34 to press: on the corner, half out of it.)
        // Toast's cross, opaque and smaller than any soft button
        <button
          type="button"
          data-glass-pick=""
          aria-label={`${removeLabel} ${file.name}`}
          onClick={() => onRemove()}
          className={`absolute -end-1.5 -top-1.5 z-1 grid size-5.5 cursor-pointer place-items-center rounded-full before:absolute before:-inset-1.5 ${DISC} ${PRESS} ${FOCUS}`}
        >
          <Glyph name="close" strokeWidth={2.75} className="size-2.5!" />
        </button>
      )}
      {!group && <GlassTooltipShared controller={tips} />}
    </>
  )
  return <div {...frame}>{inside}</div>
}

export function GlassAttachmentGroup(props: GlassAttachmentGroupProps) {
  // (With a viewer around it or without, it is another row: the arrow keys are bound to it anew.)
  return <AttachmentRow key={`${props.lightbox !== false}`} {...props} />
}

function AttachmentRow({ children, layout = 'wrap', size = 'md', lightbox = true, className = '', ...rest }: GlassAttachmentGroupProps) {
  const row = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const strip = layout === 'strip'
  const [tips] = useState(createTooltipController)
  useRoving(row, ':is(button,a[href]):not(:disabled,[inert] *)')
  useComings(row, { folds: !strip })
  useSideFade(box, strip)
  // One that is added to a strip is brought into sight.
  useEffect(() => {
    const el = row.current
    const scroller = box.current
    if (!strip || !el || !scroller) return
    let count = el.childElementCount
    const watch = new MutationObserver(() => {
      const now = el.querySelectorAll(':scope>:not([inert])').length
      const end = getComputedStyle(el).direction === 'rtl' ? -scroller.scrollWidth : scroller.scrollWidth
      if (now > count) scroller.scrollTo({ left: end, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
      count = now
    })
    watch.observe(el, { childList: true })
    return () => watch.disconnect()
  }, [strip])

  const has = (what: string) => new RegExp(`(^|\\s)${what}-`).test(className)
  const around = useContext(ShelfContext)
  const list = (
    <div ref={row} role="list" data-glass-attachments="" className={`[:where(&)]:relative flex ${strip ? 'w-max' : 'flex-wrap items-end'} ${has('gap') ? '' : 'gap-2'} ${strip ? '' : className}`} {...rest}>
      <Group.Provider value={{ size, lightbox, tips }}>{children}</Group.Provider>
    </div>
  )
  // (The crosses, and the room to press them, stand out over the edge of the strip: it has that much room round it, and takes none.)
  const laid = strip ? (
    <div ref={box} className={`-m-3 max-w-[calc(100%+1.5rem)] overflow-x-auto p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}>
      {list}
    </div>
  ) : (
    list
  )
  // (Beside the list and not in it: it is no item, and what comes and goes there is counted.)
  const all = (
    <>
      {laid}
      <GlassTooltipShared controller={tips} />
    </>
  )
  return around || !lightbox ? all : <GlassLightbox>{all}</GlassLightbox>
}

export default GlassAttachment
