'use client'

// GlassFileUpload — files into the page: a well of frosted glass with a dashed line inside its edge.
// Carry a file over it and the glass swells and leans after the pointer while the line runs; let go,
// and the files stand under it as rows on a GlassPanel, each on its way by itself.
//
//   <GlassFileUpload multiple accept="image/*,.pdf" maxSize={10_000_000} hint="Pictures and PDF, up to 10 MB" upload={send} />
//   <GlassFileUpload name="tickets" multiple />                      // no `upload`: the form sends them
//   <GlassFileUpload variant="button">Add a file</GlassFileUpload>   // a GlassButton and the rows
//   <GlassFileUpload variant="avatar" src={me.picture} upload={send}>Change your picture</GlassFileUpload>
//
//   const send = async (file, { signal, onProgress }) => { … onProgress(0.4) … return id }
//
// The whole well is one button: press it, or Enter, for the browser's own picker. A file pasted while
// the focus is in it goes in too, and with `pasteTarget="document"` from anywhere on the page.
// `accept`, `maxSize`, `maxFiles` and `validate` say what goes in; what does not is named under the
// well with the reason. With `upload` three files are sent at a time and the rest wait: a row has a
// Progress, a button that stops it, and Retry when it failed. Taking a row away, or taking the whole
// of it off the page, aborts its `signal`. A row is GlassFileThumb and GlassFileName (glass-file.tsx).
//
// UI SDK's File Input owns the behaviour (the picker, drops and pastes, the checks, the native input
// a form reads, the keys of the list, what a screen reader is told); the kit's engine draws the glass
// and carries it. The glass is GlassInput's, so a well and a field are one material. Needs
// @ui-sdk/core and @ui-sdk/react. Under reduced motion nothing travels: the line takes its colour and
// the rows fade in. Without WebGL2 it is a plain frosted well.
// COPY VERBATIM. MIT, see LICENSE.

import { announce } from '@ui-sdk/core'
import { fileKey } from '@ui-sdk/core/renderer'
import { FileInput, FileInputDropzone, FileInputItem, FileInputItemRemove, FileInputTrigger, type FileInputDropzoneProps, type FileInputOptions, type FileRejection } from '@ui-sdk/react/file-input'
import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { memo, useCallback, useEffect, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type ComponentProps, type ReactNode, type RefObject } from 'react'

import { Progress } from './controls/Progress'
import { PULL, SPRINGS, clamp, getGlassEngine, stepSpring, type Spring } from './engine'
import { FOLD, GlassAlert, useFold } from './glass-alert'
import { GlassButton } from './glass-button'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { GlassFileName, GlassFileThumb, cutFileName, formatFileSize, useFileUrl } from './glass-file'
import { INPUT_GLASS, INPUT_SHAKE, useInputShake } from './glass-input'
import { GlassLayer, GlassSwap, lightGlass } from './glass-layer'
import { GlassPanel } from './glass-panel'
import { CORNER_DISC, EASE, FOCUS, FOCUS_INSIDE, Glyph, INK, PICKED, PRESS, QUIET, ROW_CORNERS, TONE, softButton, upTo } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { GlassTooltip, GlassTooltipContent, GlassTooltipShared, GlassTooltipTrigger, createTooltipController } from './glass-tooltip'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'

export { createFileInputController } from '@ui-sdk/react/file-input'

export type GlassFileUploadSize = 'sm' | 'md' | 'lg'

export type GlassFileUploadProps<Result = unknown> = {
  /** `well`: the glass files are dropped in. `button`: a GlassButton alone. `avatar`: a round well for one picture, which shows it. Default `well`. */
  variant?: 'well' | 'button' | 'avatar'
  /** A well of 64 px (one row), 160 or 224; a button of 32, 40 or 48; a picture of 64, 96 or 128. Default `md`. */
  size?: GlassFileUploadSize
  /** What the well or the button says; on an `avatar` only a screen reader does. Default `Drop a file here, or choose one` (`Drop files here, or choose them` with `multiple`), and `Choose a file` or `Choose files` on a button and where there is no mouse to drop with. */
  children?: ReactNode
  /** A quiet line under it: what may go in. */
  hint?: ReactNode
  /** An icon of yours in place of the arrow, or of an avatar's camera. */
  icon?: ReactNode
  /** `avatar`: the picture there is now, until another is chosen. */
  src?: string
  /** Show the files as rows. Default true (`avatar`: never); turn it off to show them yourself. */
  list?: boolean
  /** Sends one file. Tell `onProgress` how far it is (0 to 1), stop when `signal` aborts, and return a Promise: it settles when the file is there. A string it rejects with is the row's message. */
  upload?: (file: File, how: { signal: AbortSignal; onProgress: (share: number) => void }) => Promise<Result>
  /** Runs with what `upload` returned, once a file is there. */
  onUploaded?: (result: Result, file: File) => void
  /** Where drops are taken: the whole component, or `document`, anywhere on the page. Default `element`. */
  dropTarget?: FileInputDropzoneProps['target']
  /** Shake when a form is sent without the file it requires, and when a file cannot go in. Default true. */
  shake?: boolean
  /** Which glass: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** The language of sizes and percentages, as `en-GB`. Default: the page's (`<html lang>`). */
  locale?: string
  /** What the well says while files that fit are over it. Default `Let go to add`. */
  dropLabel?: string
  /** What it says while something is over it that does not go in. Default `This cannot go here`. */
  refuseLabel?: string
  /** Why a file was left out, in your words: `reason` is `file-type`, `file-too-large`, `file-too-small`, `too-many-files` or what your `validate` returned. Default: a short sentence in English. */
  rejectLabel?: (file: File, reason: string) => string
  /** The heading over those sentences, where there are several. Default `3 files were left out`. */
  rejectedLabel?: (count: number) => string
  /** The button that closes them. Default `Close`. */
  closeLabel?: string
  /** On a row whose turn has not come. Default `Waiting`. */
  waitingLabel?: string
  /** What a screen reader says for a row's bar, before the file's name. Default `Uploading`. */
  uploadingLabel?: string
  /** On a row that is there. Default `Uploaded`. */
  uploadedLabel?: string
  /** On a row that failed, unless `upload` says why. Default `Not uploaded`. */
  errorLabel?: string
  /** The button that sends it again. Default `Retry`. */
  retryLabel?: string
  /** What a screen reader says for the button that stops a file on its way, before its name. Default `Cancel`. */
  cancelLabel?: string
  /** The same for one that takes a file away. Default `Remove`. */
  removeLabel?: string
  /** On the whole of it: its width (24rem by default). */
  className?: string
  /** On the glass: its height (`h-64`) and its corners (`rounded-*`). */
  wellClassName?: string
} & Pick<FileInputDropzoneProps, 'pasteTarget'> &
  Omit<FileInputOptions, 'debug' | 'id'> &
  Omit<ComponentProps<typeof FileInput>, keyof FileInputOptions | 'children' | 'className' | 'render'>

type Words = Required<Pick<GlassFileUploadProps, 'waitingLabel' | 'uploadingLabel' | 'uploadedLabel' | 'errorLabel' | 'retryLabel' | 'cancelLabel' | 'removeLabel'>> & { locale?: string }

/** The well, and the same sizes as a button and as a picture (px across). The line lies `inset` from the edge, and the badge with its middle on an avatar's. */
const SIZE: Record<GlassFileUploadSize, { height: string; corners: string; well: string; inset: string; disc: string; title: string; avatar: number; camera: string; badge: string }> = {
  sm: { height: 'min-h-16', corners: 'rounded-[20px]', well: 'px-4 py-3 text-start', inset: 'inset-1.5', disc: 'size-8 [&_svg]:size-4', title: 'text-sm leading-5', avatar: 64, camera: '[&_svg]:size-5', badge: 'end-0 bottom-0' },
  md: { height: 'min-h-40', corners: 'rounded-[28px]', well: 'flex-col px-8 py-6 text-center', inset: 'inset-2', disc: 'size-10 [&_svg]:size-5', title: 'text-[15px] leading-5', avatar: 96, camera: '[&_svg]:size-7', badge: 'end-[3px] bottom-[3px]' },
  lg: { height: 'min-h-56', corners: 'rounded-[28px]', well: 'flex-col px-10 py-8 text-center', inset: 'inset-2', disc: 'size-12 [&_svg]:size-6', title: 'text-[17px] leading-6', avatar: 128, camera: '[&_svg]:size-8', badge: 'end-2 bottom-2' },
}

// ── The glass follows the file ──────────────────────────────────────────────

/** While a file is over it the well grows by this much on every side (px), a small one by this share at most, as a button does under a press; and it leans this far after a pointer at its edge (px). */
const OVER = { grow: 6, most: 0.08, lean: 8 }
/** Room in the glass's picture of the page for that, so it is not taken again on every frame. */
const SLACK = { x: OVER.grow + OVER.lean + 2, y: OVER.grow + OVER.lean + 2, fixedWidth: true }

/** The glass is shaded as a field of three lines is, however tall the well: its rim, its bend and its shadow would grow with it. */
const SHADE = 80

/** What is `moved` (the glass, and what lies on its edge) swells and leans after the pointer while `over`, and swings back when the file is let go or carried away: the engine's own pull (PULL), with a file in place of a press. */
function useLean(moved: RefObject<HTMLElement | null>, over: boolean) {
  const turn = useRef<(over: boolean) => void>(undefined)
  useEffect(() => {
    const el = moved.current
    if (!el) return
    const at: Record<'x' | 'y' | 'grow', Spring> = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, grow: { x: 0, v: 0 } }
    const to = { x: 0, y: 0, grow: 0 }
    let release: (() => void) | null = null
    const write = () => {
      const rest = !to.grow && !release
      el.style.translate = rest ? '' : `${at.x.x.toFixed(2)}px ${at.y.x.toFixed(2)}px`
      el.style.scale = rest ? '' : (1 + at.grow.x * Math.min(OVER.most, (2 * OVER.grow) / Math.max(el.offsetWidth, 1))).toFixed(4)
      el.querySelector('[data-glass-host]')?.dispatchEvent(new Event('glass-measure'))
    }
    const step = (dt: number) => {
      const t = Math.min(dt, 1 / 30)
      const size = Math.max(el.offsetWidth, el.offsetHeight)
      const pull = to.grow ? { omega: (2 * Math.PI) / (PULL.follow + PULL.followPerPx * size), zeta: 1 } : { omega: (2 * Math.PI) / PULL.release, zeta: 1 - PULL.releaseBounce }
      const moving = [stepSpring(at.x, to.x, pull, t), stepSpring(at.y, to.y, pull, t), stepSpring(at.grow, to.grow, SPRINGS.press, t)].some(Boolean)
      if (!moving) release = null
      write()
      return moving
    }
    const go = () => {
      const engine = getGlassEngine()
      if (engine) return void (release ??= engine.drive(step))
      // Without the engine it goes there at once, and CSS takes it there.
      el.style.transition = 'translate .25s cubic-bezier(0.2,0.8,0.2,1), scale .25s cubic-bezier(0.2,0.8,0.2,1)'
      for (const key of ['x', 'y', 'grow'] as const) at[key].x = to[key]
      write()
    }
    const follow = (event: DragEvent) => {
      const box = el.getBoundingClientRect()
      const share = (pointer: number, middle: number, half: number) => clamp((pointer - middle) / Math.max(half, 1), -1, 1) * OVER.lean
      to.x = share(event.clientX, box.left + box.width / 2 - at.x.x, box.width / 2)
      to.y = share(event.clientY, box.top + box.height / 2 - at.y.x, box.height / 2)
      go()
    }
    turn.current = (over) => {
      document.removeEventListener('dragover', follow)
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches
      if (over && !still) document.addEventListener('dragover', follow, { passive: true })
      if (still || (!over && !to.grow)) return
      to.grow = over ? 1 : 0
      if (!over) to.x = to.y = 0
      go()
    }
    return () => {
      document.removeEventListener('dragover', follow)
      release?.()
      el.style.translate = el.style.scale = el.style.transition = ''
    }
  }, [moved])
  useEffect(() => turn.current?.(over), [over])
}

/** One dash and one gap of the line (px). */
const DASH = 10
const RUN = `@keyframes glass-file-dashes{to{stroke-dashoffset:${-DASH}}}`

/** The dashed line inside the edge: whole dashes all the way round, and corners that run along the glass's. It runs while a file is over it. */
function Dashes({ className, running }: { className: string; running: boolean }) {
  const line = useRef<SVGRectElement>(null)
  useLayoutEffect(() => {
    const rect = line.current
    const box = rect?.ownerSVGElement?.parentElement
    const host = box?.parentElement
    if (!rect || !box || !host) return
    const fit = () => {
      // (A pill's corners are half its height, whatever its class says.)
      const corner = Math.min(parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0, host.offsetHeight / 2)
      rect.setAttribute('rx', String(Math.max(0, corner - (host.offsetHeight - box.offsetHeight) / 2)))
      rect.setAttribute('pathLength', String(Math.max(1, Math.round(rect.getTotalLength() / DASH)) * DASH))
    }
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    fit()
    return () => observer.disconnect()
  }, [])
  return (
    <span aria-hidden className={`pointer-events-none absolute transition-[color,opacity] duration-150 ${className}`}>
      <style href="glass-file-upload" precedence="default">
        {RUN}
      </style>
      <svg className="size-full overflow-visible">
        {/* A line that runs, for as long as a file is over it. */}
        <rect ref={line} width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="1.25" strokeDasharray={`${DASH / 2} ${DASH / 2}`} className={running ? 'motion-safe:animate-[glass-file-dashes_.5s_linear_infinite]' : ''} />
      </svg>
    </span>
  )
}

// ── Sending ─────────────────────────────────────────────────────────────────

/** How many files are on their way at a time; the rest wait for a place. */
const AT_ONCE = 3
/** How a file stands. `share`: how far it has come, null while nobody has said. */
type Job = { state: 'waiting' | 'sending' | 'sent' | 'failed'; share: number | null; message?: string }
const WAITING: Job = { state: 'waiting', share: null }

/** Sends the files that are held, in order, and stops those that are not held any more. */
export function useSending<Result>(files: readonly File[], upload: GlassFileUploadProps<Result>['upload'], onUploaded: GlassFileUploadProps<Result>['onUploaded'], tell: (file: File, sent: boolean) => void) {
  const [jobs, setJobs] = useState<ReadonlyMap<File, Job>>(new Map())
  const live = useRef(new Map<File, AbortController>())
  const latest = useRef({ upload, onUploaded, tell })
  latest.current = { upload, onUploaded, tell }
  const sends = !!upload

  useEffect(() => {
    const held = new Set(files)
    for (const [file, control] of live.current) {
      if (held.has(file) && sends) continue
      live.current.delete(file)
      control.abort()
    }
    // (A file that is taken away and comes again is sent again.)
    if ([...jobs.keys()].some((file) => !held.has(file))) setJobs((was) => new Map([...was].filter(([file]) => held.has(file))))
    if (!sends) return
    for (const file of files) {
      if (live.current.size >= AT_ONCE) break
      if (live.current.has(file) || (jobs.get(file) ?? WAITING).state !== 'waiting') continue
      const control = new AbortController()
      live.current.set(file, control)
      /** What a file that was taken away still says is not heard. */
      const say = (job: Job) => {
        if (live.current.get(file) !== control) return false
        if (job.state !== 'sending') live.current.delete(file)
        setJobs((was) => new Map(was).set(file, job))
        return true
      }
      say({ state: 'sending', share: null })
      const onProgress = (share: number) => void say({ state: 'sending', share: Number.isFinite(share) ? clamp(share) : null })
      new Promise<Result>((done) => done(latest.current.upload!(file, { signal: control.signal, onProgress }))).then(
        (result) => {
          if (!say({ state: 'sent', share: 1 })) return
          latest.current.tell(file, true)
          latest.current.onUploaded?.(result, file)
        },
        (error: unknown) => {
          if (say({ state: 'failed', share: null, message: typeof error === 'string' ? error : undefined })) latest.current.tell(file, false)
        },
      )
    }
  }, [files, jobs, sends])

  useEffect(() => {
    const all = live.current
    return () => {
      for (const control of all.values()) control.abort()
      all.clear()
    }
  }, [])

  const retry = useCallback((file: File) => setJobs((was) => new Map(was).set(file, WAITING)), [])
  /** How a file stands; nothing where there is no `upload`. */
  const jobOf = (file: File) => (sends ? (jobs.get(file) ?? WAITING) : undefined)
  return { jobOf, retry }
}

/** A file that has just arrived still shows its bar for a moment (ms), so that it is seen to fill. */
const FILLS = 350
function useShown(job: Job | undefined) {
  const [full, setFull] = useState(false)
  const sent = job?.state === 'sent'
  useEffect(() => {
    if (!sent) return setFull(false)
    const timer = setTimeout(() => setFull(true), FILLS)
    return () => clearTimeout(timer)
  }, [sent])
  return sent && !full ? 'sending' : job?.state
}

/** The well or the button a part of it belongs to: where the focus goes when that part is taken away. */
const controlOf = (part: Element) => part.closest('[data-slot=file-input]')?.querySelector<HTMLElement>('[data-slot=file-input-trigger]')

// ── The rows ────────────────────────────────────────────────────────────────

type RowProps = {
  file: File
  /** Taken away: it folds, and says so once it has. */
  gone: boolean
  /** It came while others were there: it unfolds. */
  lands: boolean
  job?: Job
  /** Its buttons are in reach of Tab. */
  current: boolean
  /** Nothing can be sent again or taken away. */
  off: boolean
  words: Words
  /** The tooltip the rows share: a name that was cut, whole. */
  tips: ReturnType<typeof createTooltipController>
  onCurrent: (file: File) => void
  onRetry: (file: File) => void
  onGone: (file: File) => void
}

const percentOf = (share: number, locale?: string) => new Intl.NumberFormat(locale, { style: 'percent' }).format(share)

const Row = memo(function Row({ file, gone, lands, job: given, current, off, words, tips, onCurrent, onRetry, onGone }: RowProps) {
  const inner = useRef<HTMLDivElement>(null)
  const [landed, setLanded] = useState(!lands)
  useLayoutEffect(() => setLanded(true), [])
  const { there, folded } = useFold(inner, landed && !gone)
  useEffect(() => {
    if (gone && !there) onGone(file)
  }, [gone, there, file, onGone])
  // (On its way out it stays as it was.)
  const last = useRef(given)
  if (!gone) last.current = given
  const job = last.current
  const state = useShown(job)

  // The focus goes on to the row in its place. (UI SDK sends it to the next one it knows, which may be on its way out too.)
  useLayoutEffect(() => {
    const row = inner.current?.firstElementChild
    if (!gone || !row?.contains(document.activeElement)) return
    const rows = [...(row.closest('[role=list]')?.querySelectorAll<HTMLElement>('[data-glass-file]') ?? [])]
    const at = rows.findIndex((other) => other === row)
    const alive = (other: HTMLElement) => other.dataset.glassFile !== 'gone'
    const next = [...rows.slice(at), ...rows.slice(0, at).reverse()].find(alive)
    ;(next ?? controlOf(row))?.focus()
  }, [gone])

  // (A name that has all its room says nothing more. Known before the pointer comes: the tooltip takes the words as it does.)
  const room = useRef<HTMLDivElement>(null)
  const [cut, setCut] = useState(false)
  useEffect(() => {
    const el = room.current
    if (!el) return
    const size = new ResizeObserver(() => setCut([...el.querySelectorAll('[data-slot=tooltip-trigger] > [aria-hidden]')].some((part) => part.scrollWidth > part.clientWidth)))
    size.observe(el)
    return () => size.disconnect()
  }, [there])
  /** The words of a failure, cut or not. */
  const fits = useRef<HTMLSpanElement>(null)
  if (!there) return null
  const size = formatFileSize(file.size, words.locale)
  const reach = current ? 0 : -1
  return (
    <div data-folded={folded ? '' : undefined} inert={folded} className={FOLD}>
      <div ref={inner} className="min-h-0 overflow-clip">
        <FileInputItem
          file={file}
          data-glass-file={gone ? 'gone' : ''}
          onFocus={() => onCurrent(file)}
          className={`relative flex items-center gap-3 p-2 focus-visible:bg-current/10 ${ROW_CORNERS} ${INK} ${FOCUS_INSIDE}`}
        >
          {/* (Its corners are the row's less the room between.) */}
          <GlassFileThumb file={file} className="rounded-[6px]" />
          <div ref={room} className="min-w-0 flex-1">
            <TooltipTrigger
              controller={tips}
              payload={cut ? file.name : ''}
              // (The label is for UI SDK, which finds no name in a `<span>` and would warn you.)
              render={({ 'aria-describedby': _, type: __, children: ___, ...props }) => <GlassFileName aria-label={file.name} {...(props as object)} name={file.name} title={undefined} className="text-sm leading-5 font-medium" />}
            />
            <div className={`flex h-5 items-center gap-2 text-[13px] leading-5 whitespace-nowrap ${QUIET}`}>
              <bdi className={`shrink-0 tabular-nums ${state === 'sending' ? 'min-w-12' : ''}`}>{size}</bdi>
              {state === 'sending' && job && (
                <>
                  <div className="min-w-0 flex-1 *:max-w-none">
                    <Progress size="sm" label="" ariaLabel={`${words.uploadingLabel} ${file.name}`} showValue={false} value={(job.share ?? 0) * 100} indeterminate={job.share === null} />
                  </div>
                  {/* (The bar says it to a screen reader.) */}
                  <span aria-hidden className="min-w-9 shrink-0 text-end tabular-nums">
                    {job.share !== null && <GlassCounter value={job.share} text={percentOf(job.share, words.locale)} follow />}
                  </span>
                </>
              )}
              {state === 'waiting' && <span className="truncate">{words.waitingLabel}</span>}
              {state === 'sent' && (
                <span data-glass-in="" className={`flex min-w-0 items-center gap-1 ${TONE.green.text}`}>
                  <Glyph name="check" className="size-3.5!" />
                  <span className="truncate">{words.uploadedLabel}</span>
                </span>
              )}
              {state === 'failed' && (
                // (Whole in a tooltip, where the row has no room for it. The words are on the page: a screen reader hears them there.)
                <GlassTooltip toggleable delay={200} onOpenChange={(open, details) => open && fits.current && fits.current.scrollWidth <= fits.current.clientWidth && details.cancel()}>
                  <GlassTooltipTrigger asChild>
                    <span ref={fits} data-glass-in="" dir="auto" aria-label={job?.message ?? words.errorLabel} className={`truncate select-none ${TONE.red.text}`}>
                      {job?.message ?? words.errorLabel}
                    </span>
                  </GlassTooltipTrigger>
                  <GlassTooltipContent side="bottom" aria-hidden>{job?.message ?? words.errorLabel}</GlassTooltipContent>
                </GlassTooltip>
              )}
            </div>
          </div>
          {state === 'failed' && <Retry file={file} words={words} off={off} tabIndex={reach} onRetry={onRetry} />}
          {/* (UI SDK leaves it to Backspace on the row. A key nobody is told of is not enough.) */}
          {/* UI SDK's part is the button. */}
          <FileInputItemRemove data-glass-pick="" render={<button type="button" tabIndex={reach} />} aria-label={`${job?.state === 'sending' || job?.state === 'waiting' ? words.cancelLabel : words.removeLabel} ${file.name}`} className={`-ms-2 ${softButton('sm', 'bare', true)}`}>
            <Glyph name="close" />
          </FileInputItemRemove>
        </FileInputItem>
      </div>
    </div>
  )
})

type Held = { file: File; gone: boolean; lands: boolean }

/** The files as rows: one that comes unfolds and one that goes folds, so what is under them never jumps. */
function Rows({ files, jobOf, off, words, onRetry }: { files: readonly File[]; jobOf: (file: File) => Job | undefined; off: boolean; words: Words; onRetry: (file: File) => void }) {
  const inner = useRef<HTMLDivElement>(null)
  const { there, folded } = useFold(inner, files.length > 0)
  const [rows, setRows] = useState<{ files: readonly File[]; held: Held[] }>(() => ({ files, held: files.map((file) => ({ file, gone: false, lands: false })) }))
  const [active, setActive] = useState<File>()
  const [tips] = useState(createTooltipController)
  if (rows.files !== files) {
    const known = new Set(rows.held.filter((row) => !row.gone).map((row) => row.file))
    const now = new Set(files)
    // (The first ones come with the list itself, and of a great many at once only the first dozen are seen to land.)
    let landing = known.size ? 12 : 0
    const held: Held[] = files.map((file) => ({ file, gone: false, lands: !known.has(file) && landing-- > 0 }))
    // One that is gone keeps its place while it folds.
    rows.held.forEach((row, i) => !now.has(row.file) && held.splice(i, 0, { ...row, gone: true }))
    setRows({ files, held })
  }
  const drop = useCallback((file: File) => setRows((was) => ({ ...was, held: was.held.filter((row) => row.file !== file || !row.gone) })), [])
  if (!there) return null
  const current = active && files.includes(active) ? active : files[0]
  return (
    <div data-folded={folded ? '' : undefined} inert={folded} className={`mt-3 ${FOLD}`}>
      {/* (Its room is the list's: a panel with room of its own would not fold to nothing.) */}
      <GlassPanel ref={inner} className="min-h-0 overflow-clip">
        <div role="list" className="p-1.5">
          {rows.held.map(({ file, gone, lands }) => (
            <Row key={fileKey(file)} file={file} gone={gone} lands={lands} job={jobOf(file)} current={file === current} off={off} words={words} tips={tips} onCurrent={setActive} onRetry={onRetry} onGone={drop} />
          ))}
        </div>
        <GlassTooltipShared controller={tips} />
      </GlassPanel>
    </div>
  )
}

// ── The whole ───────────────────────────────────────────────────────────────

/** The kit has no such mark. */
const CAMERA = 'M4 9a2 2 0 0 1 2-2h1.3a1.5 1.5 0 0 0 1.3-.75l.5-.9A1.7 1.7 0 0 1 10.6 4.5h2.8a1.7 1.7 0 0 1 1.5.85l.5.9a1.5 1.5 0 0 0 1.3.75H18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM15.2 13a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 0 1 6.4 0'
const Camera = ({ pen = 2 }: { pen?: number }) => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={pen} strokeLinecap="round" strokeLinejoin="round">
    <path d={CAMERA} />
  </svg>
)

/** Sends a file again. It goes as it is pressed: the focus is the row's then, or the picture's. */
function Retry({ file, words, off, tabIndex, onRetry }: { file: File; words: Words; off: boolean; tabIndex?: number; onRetry: (file: File) => void }) {
  return (
    <GlassSoftButton
      size="sm"
      disabled={off}
      tabIndex={tabIndex}
      aria-label={`${words.retryLabel}: ${file.name}`}
      onClick={({ currentTarget }) => {
        ;(currentTarget.closest<HTMLElement>('[data-glass-file]') ?? controlOf(currentTarget))?.focus()
        onRetry(file)
      }}
      className="starting:opacity-0"
    >
      {words.retryLabel}
    </GlassSoftButton>
  )
}

/** The rim of glass round an avatar's picture (px): the ring that fills it is a px thinner than the rim on either side. */
const RIM = 5

/** How far a picture is, as a ring in the rim of its glass. It runs round while nobody has said. */
function Ring({ px, job, label }: { px: number; job: Job; label: string }) {
  const { share } = job
  return (
    <svg
      role="progressbar"
      aria-label={label}
      aria-valuenow={share === null ? undefined : Math.round(share * 100)}
      viewBox={`0 0 ${px} ${px}`}
      fill="none"
      strokeWidth={RIM - 2}
      strokeLinecap="round"
      data-glass-spin={share === null ? '' : undefined}
      className="pointer-events-none absolute inset-0 text-[#0088ff] dark:text-[#0091ff]"
    >
      <circle
        cx={px / 2}
        cy={px / 2}
        r={(px - RIM) / 2}
        pathLength={1}
        stroke="currentColor"
        strokeDasharray={1}
        strokeDashoffset={1 - Math.max(share ?? 0.25, 0.02)}
        transform={`rotate(-90 ${px / 2} ${px / 2})`}
        className={`transition-[stroke-dashoffset] ${EASE}`}
      />
    </svg>
  )
}

type InsideProps<Result> = Pick<GlassFileUploadProps<Result>, 'children' | 'hint' | 'icon' | 'src' | 'upload' | 'onUploaded' | 'surface'> & {
  variant: NonNullable<GlassFileUploadProps['variant']>
  size: GlassFileUploadSize
  list: boolean
  /** One file at most. */
  one: boolean
  dropLabel: string
  refuseLabel: string
  words: Words
  wellClassName: string
  files: readonly File[]
  /** By itself, by the Field or by the fieldset around it. */
  off: boolean
  /** Files that fit are over it, or some that do not. */
  over: boolean
  refused: boolean
  /** What was left out and why: an alert between the control and the rows, or for an avatar one line under it. */
  left: ReactNode
}

/** What stands in the drop zone: the control, what was left out, and the rows. */
function Inside<Result>({ variant, size, children, hint, icon, src, list, one, upload, onUploaded, surface, dropLabel, refuseLabel, words, wellClassName, files, off, over, refused, left }: InsideProps<Result>) {
  const s = SIZE[size]
  const id = useId()
  const moved = useRef<HTMLDivElement>(null)
  useLean(moved, over)
  const { jobOf, retry } = useSending(files, upload, onUploaded, (file, sent) => announce(`${file.name}: ${sent ? words.uploadedLabel : words.errorLabel}`))
  const made = useGlassSurface(surface, DEFAULT_SURFACE)

  const has = (what: string) => new RegExp(`(^|\\s)!?(${what})-`).test(wellClassName)
  const look = `group/well [:where(&)]:relative flex cursor-pointer items-center justify-center select-none disabled:cursor-not-allowed disabled:opacity-40 ${INPUT_GLASS.fallback.clear} ${wellClassName}`
  // (Still under the pointer, as a field is: it is a file that moves it.)
  const glass = <GlassLayer surface={made} tint={INPUT_GLASS.tint} blur={INPUT_GLASS.blur} optics={INPUT_GLASS.optics} swell={false} slack={SLACK} restHeight={SHADE} />
  const line = <Dashes running={over} className={`${s.inset} ${over ? TINT.over : refused ? TINT.refused : TINT.rest}`} />
  const mark = over ? <Glyph name="plus" /> : refused ? <Glyph name="close" /> : null

  if (variant === 'avatar') {
    const file = files.at(0)
    const job = file && jobOf(file)
    const failed = job?.state === 'failed'
    const said = left ?? (failed ? (job.message ?? words.errorLabel) : hint)
    return (
      <>
        <Avatar {...{ size, file, src, job, words, look, glass, line, moved }} mark={mark ?? icon} plain={!mark} describedBy={said ? id : undefined} corners={has('rounded') ? '' : 'rounded-full'}>
          {children ?? 'Choose a picture'}
        </Avatar>
        {said && (
          <p id={id} role={left ? 'alert' : undefined} className={`mt-3 text-center text-[13px] leading-5 text-balance wrap-anywhere ${left || failed ? TONE.red.text : QUIET}`}>
            {said}
          </p>
        )}
        {!left && file && failed && (
          <div className={`mt-2 ${INK}`}>
            <Retry file={file} words={words} off={off} onRetry={retry} />
          </div>
        )}
      </>
    )
  }

  const choose = one ? 'Choose a file' : 'Choose files'
  return (
    <>
      {variant === 'button' ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <FileInputTrigger aria-describedby={hint ? id : undefined} render={<GlassButton size={size} icon={icon ?? <Glyph name="upload" />} iconPosition="start" className={wellClassName} />}>
            {children ?? choose}
          </FileInputTrigger>
          {hint && (
            <span id={id} className={`text-[13px] leading-5 ${QUIET}`}>
              {hint}
            </span>
          )}
        </div>
      ) : (
        <div ref={moved} className="relative">
          <FileInputTrigger data-glass-host="" className={`w-full gap-3 ${look} ${s.well} ${has('h|min-h') ? '' : s.height} ${has('rounded') ? '' : s.corners}`}>
            {/* The glass layer must be the host's first child. */}
            {glass}
            {line}
            <span className={`grid shrink-0 place-items-center rounded-full transition-colors duration-150 ${s.disc} ${over ? PICKED : refused ? TONE.red.solid : 'bg-current/8'}`}>
              <GlassSwap>{mark ?? icon ?? <Glyph name="upload" />}</GlassSwap>
            </span>
            <span className="min-w-0">
              <span className={`block font-semibold text-balance ${s.title}`}>
                <GlassSwap>
                  {over ? (
                    dropLabel
                  ) : refused ? (
                    refuseLabel
                  ) : (
                    <span>
                      {children ?? (
                        <>
                          <span className="pointer-coarse:hidden">{one ? 'Drop a file here, or choose one' : 'Drop files here, or choose them'}</span>
                          <span className="hidden pointer-coarse:inline">{choose}</span>
                        </>
                      )}
                    </span>
                  )}
                </GlassSwap>
              </span>
              {hint && <span className="mt-0.5 block text-[13px] leading-5 text-balance opacity-70">{hint}</span>}
            </span>
          </FileInputTrigger>
        </div>
      )}
      {left}
      {list && <Rows files={files} jobOf={jobOf} off={off} words={words} onRetry={retry} />}
    </>
  )
}

/** The dashed line: at rest the glass's own colour, a file over it Apple's blue, or red where it does not go in. */
const TINT = {
  rest: 'opacity-40 group-enabled/well:group-hover/well:opacity-60',
  over: 'text-[#0088ff] dark:text-[#0091ff]',
  refused: 'text-[#ff383c] dark:text-[#ff4245]',
}

type AvatarProps = Pick<InsideProps<unknown>, 'size' | 'src' | 'words' | 'children'> & {
  file?: File
  job?: Job
  /** What stands in the middle: the sign of a file over it, or an icon of yours. */
  mark: ReactNode
  /** No file is over it: a picture covers the mark. */
  plain: boolean
  look: string
  corners: string
  glass: ReactNode
  line: ReactNode
  moved: RefObject<HTMLDivElement | null>
  describedBy?: string
}

/** The round well for one picture, which stands in a rim of its glass. */
function Avatar({ size, file, src, job, words, children, mark, plain, look, corners, glass, line, moved, describedBy }: AvatarProps) {
  const { avatar: px, camera, badge } = SIZE[size]
  const well = useRef<HTMLButtonElement>(null)
  const own = useFileUrl(file)
  const url = own ?? src
  // (Not every picture can be shown: Chrome does not read a HEIC, and one on a server may be gone. The browser's torn page is never seen: a file then has the mark of its kind, as in a list, and without one the well is empty.)
  const [broken, setBroken] = useState<string>()
  const lost = !!url && broken === url
  const picture = lost && !file ? undefined : url
  const state = useShown(job)
  const busy = state === 'sending' || state === 'waiting'
  const edge = `${CORNER_DISC} ${badge}`
  return (
    <div ref={moved} className="relative">
      <FileInputTrigger ref={well} data-glass-host="" aria-describedby={describedBy} className={`${look} ${corners}`} style={{ width: px, height: px }}>
        {/* The glass layer must be the host's first child. */}
        {glass}
        {!picture && line}
        {picture && lost && file && <GlassFileThumb file={file} src={picture} className={`absolute! w-auto rounded-[inherit] transition-opacity duration-150 [&>svg]:size-2/5 ${plain ? '' : 'opacity-40'}`} style={{ inset: RIM }} />}
        {picture && !lost && (
          <img
            key={picture}
            // (One that the server wrote may have failed before anyone listens. A drawing with no size of its own has no width either, and is asked.)
            ref={(img) => void (img?.complete && !img.naturalWidth && img.decode().catch(() => img.isConnected && setBroken(picture)))}
            src={picture}
            alt=""
            draggable={false}
            onError={() => setBroken(picture)}
            className={`absolute rounded-[inherit] object-cover transition-opacity duration-150 ${plain ? '' : 'opacity-40'}`}
            style={{ inset: RIM, width: px - 2 * RIM, height: px - 2 * RIM }}
          />
        )}
        {(!picture || !plain) && (
          <span className={`relative grid place-items-center ${camera}`}>
            <GlassSwap>{mark ?? <Camera pen={1.6} />}</GlassSwap>
          </span>
        )}
        <span className="sr-only">{children}</span>
      </FileInputTrigger>
      {busy && job && <Ring px={px} job={job} label={words.uploadingLabel} />}
      {file ? (
        // (Pressed, it goes: the focus is the picture's then.)
        // UI SDK's part is the button.
        <FileInputItemRemove file={file} render={<button type="button" tabIndex={0} />} aria-label={`${busy ? words.cancelLabel : words.removeLabel} ${file.name}`} onClick={() => well.current?.focus()} className={`cursor-pointer before:absolute before:-inset-[11px] hover:text-neutral-900 dark:hover:text-white disabled:cursor-not-allowed disabled:opacity-40 ${edge} ${PRESS} ${FOCUS}`}>
          <Glyph name="close" strokeWidth={2.75} className="size-2.5!" />
        </FileInputItemRemove>
      ) : (
        picture && (
          <span aria-hidden className={`pointer-events-none ${edge}`}>
            <Camera />
          </span>
        )
      )}
    </div>
  )
}

/** So many reasons are written out; the heading over them counts them all. */
const REASONS = 5

const NONE: File[] = []

export function GlassFileUpload<Result = unknown>({
  variant = 'well',
  size = 'md',
  children,
  hint,
  icon,
  src,
  list = true,
  upload,
  onUploaded,
  value: given,
  onValueChange,
  onReject,
  accept = variant === 'avatar' ? 'image/*' : undefined,
  multiple = false,
  directory = false,
  maxFiles,
  maxSize,
  minSize,
  dropTarget,
  pasteTarget,
  shake = true,
  surface,
  locale: ownLocale,
  dropLabel = 'Let go to add',
  refuseLabel = 'This cannot go here',
  rejectLabel,
  rejectedLabel = (count) => `${count} files were left out`,
  closeLabel = 'Close',
  waitingLabel = 'Waiting',
  uploadingLabel = 'Uploading',
  uploadedLabel = 'Uploaded',
  errorLabel = 'Not uploaded',
  retryLabel = 'Retry',
  cancelLabel = 'Cancel',
  removeLabel = 'Remove',
  className = '',
  wellClassName = '',
  ref,
  ...rest
}: GlassFileUploadProps<Result>) {
  // (`null`, as a server says that there is none, is an empty one.)
  const value = given === null ? NONE : given
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => root.current as HTMLDivElement, [])
  useInputShake(root, shake)
  const well = () => root.current?.querySelector('[data-glass-host]')
  const avatar = variant === 'avatar'
  const one = avatar || !(multiple || directory)

  // What was left out last. (Closed, the alert still says it while it folds.)
  const [left, setLeft] = useState<{ open: boolean; files: FileRejection[] }>({ open: false, files: [] })
  const why = ({ file, reasons: [reason] }: FileRejection) => {
    if (rejectLabel) return rejectLabel(file, reason)
    const name = cutFileName(file.name)
    if (reason === 'file-type') return `${name} is not a kind of file that goes here.`
    if (reason === 'file-too-large') return `${name} is larger than ${formatFileSize(maxSize ?? 0, locale)}.`
    if (reason === 'file-too-small') return `${name} is smaller than ${formatFileSize(minSize ?? 0, locale)}.`
    if (reason === 'too-many-files') return one || maxFiles === 1 ? `${name}: only one file goes here.` : `${name}: there is room for ${maxFiles} files.`
    return `${name}: ${reason}`
  }
  const several = left.files.length > 1
  const closeLeft = () => {
    setLeft((was) => ({ ...was, open: false }))
    if (root.current) controlOf(root.current)?.focus()
  }
  const alert = (
    <GlassAlert className="mt-3" tone="red" dismissible closeLabel={closeLabel} open={left.open} onOpenChange={closeLeft} title={several ? rejectedLabel(left.files.length) : undefined}>
      {several ? (
        <ul>
          {left.files.slice(0, REASONS).map((rejection, i) => (
            <li key={i}>{why(rejection)}</li>
          ))}
          {left.files.length > REASONS && <li aria-hidden>…</li>}
        </ul>
      ) : (
        left.files.map(why)
      )}
    </GlassAlert>
  )

  // (One object for as long as it says the same: the rows are drawn again for a new one.)
  const words = useMemo<Words>(
    () => ({ waitingLabel, uploadingLabel, uploadedLabel, errorLabel, retryLabel, cancelLabel, removeLabel, locale }),
    [waitingLabel, uploadingLabel, uploadedLabel, errorLabel, retryLabel, cancelLabel, removeLabel, locale],
  )
  const width = upTo(className, avatar ? 'w-48' : 'w-96')
  return (
    <FileInput
      ref={root}
      {...{ value, accept, multiple: !one, directory: directory && !avatar, maxFiles, maxSize, minSize }}
      onValueChange={(next, details) => {
        onValueChange?.(next, details)
        if (!details.rejected.length) setLeft((was) => (was.open ? { ...was, open: false } : was))
        // What has landed lights the glass, as a choice in a list does.
        const host = details.added.length && (details.reason === 'drop' || details.reason === 'paste') && well()
        if (host) lightGlass(host)
      }}
      onReject={(files, details) => {
        onReject?.(files, details)
        setLeft({ open: true, files })
        if (shake && !matchMedia('(prefers-reduced-motion: reduce)').matches) well()?.animate(INPUT_SHAKE.x.map((x) => ({ transform: `translateX(${x}px)`, easing: INPUT_SHAKE.ease })), { duration: INPUT_SHAKE.ms })
      }}
      className={`${width} ${className}`}
      {...rest}
    >
      {({ value: files, disabled: off }) => (
        <FileInputDropzone target={dropTarget} pasteTarget={pasteTarget} className={`flex flex-col ${avatar ? 'items-center' : ''}`}>
          {({ dragAccept, dragReject }) => (
            <Inside<Result>
              {...{ variant, size, children, hint, icon, src, list, one, upload, onUploaded, surface, dropLabel, refuseLabel, words, wellClassName, files, off }}
              over={dragAccept}
              refused={dragReject}
              left={avatar ? (left.open ? left.files.slice(0, 1).map(why) : undefined) : alert}
            />
          )}
        </FileInputDropzone>
      )}
    </FileInput>
  )
}

export default GlassFileUpload
