'use client'

// GlassTrace — what an assistant did on the way to its answer: what it thought, looked for, read and ran.
//
//   Worked for 12s ⌄                                  one quiet line over the answer; a press opens it
//    ✦  Thought about the pass      4s ›
//    |
//    ⌕  Searched for the road       3s
//    |  ( ◍ georoad.ge ) ( ◍ meteo.gov.ge )
//    ▤  Read 3 files                1s ›
//
//   <GlassTrace
//     running={busy}
//     steps={[
//       { id: 'think', kind: 'think', title: 'Thought about the pass', duration: 4000, detail: thoughts },
//       { id: 'road', kind: 'search', title: 'Searched for the road', duration: 3000, sources },
//       { id: 'files', kind: 'read', title: 'Read 3 files', status: 'running' },
//     ]}
//   />
//
//   <GlassCitations sources={sources}>
//     <p>The road is open <GlassCitation n={1} />, and dry <GlassCitation n={2} />.</p>
//     <GlassTraceSources />
//   </GlassCitations>
//
// While it works it is open, and a light runs over what goes on right now. Once the work is done it folds into
// one line, "Worked for 12s", unless somebody has touched it: then it stays as they left it. The `detail` of a
// step does the same: thoughts can be read while they come, and are a line after that. It counts the time by
// itself while it is on the page; for an answer of yesterday, give it the `duration`.
//
// GlassTraceSources are the pages behind it, as chips, with a place for their icons. GlassCitation is a number in
// the text of the answer: rest on it and a GlassHoverCard says what stands there, the same card for every
// number in a GlassCitations. It is a link too, so a touch screen loses nothing.
//
// It is read, so it is plain, in the colour of the text around it: right on the page, on a panel and on glass.
// The folding is GlassCollapsible's and the card GlassHoverCard's, which need UI SDK's packages; the order of
// things is the kit's own. Under reduced motion nothing runs or slides. Without WebGL2 the card is a plain frosted
// panel. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { cloneElement, createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react'

import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from './glass-collapsible'
import { usePageLocale } from './glass-dates'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from './glass-hover-card'
import { followGlass } from './glass-layer'
import { EASE, FOCUS, Glyph, LINE, SOFT, TONE, softButton, useValue } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import { GlassStatusDot } from './glass-status-dot'
import { GlassTooltip, GlassTooltipContent, createTooltipController } from './glass-tooltip'

export type GlassSource = {
  /** What the page is called. */
  title: string
  /** Where it is. */
  url: string
  /** Who it is by, in a word or two. Default: the address without its `www.`. */
  site?: string
  /** Its icon, 16 px: an `<img>` of its favicon, say. Default a globe. */
  icon?: ReactNode
  /** The words the answer stands on. */
  excerpt?: ReactNode
}

export type GlassTraceStep = {
  /** Its own among the steps. */
  id: string
  /** What it did, or is doing: change the word with the `status` (Searching, Searched). */
  title: ReactNode
  /** Its mark: `think`, `search`, `read` or `tool`. Default a dot. */
  kind?: 'think' | 'search' | 'read' | 'tool'
  /** A mark of yours in its place. */
  icon?: ReactNode
  /** Default `done`. */
  status?: 'running' | 'done' | 'failed'
  /** How long it took, in ms. Left out, it is counted while the step runs on the page. */
  duration?: number
  /** More of it, folded under its line: thoughts, what a tool was given and gave back, why it failed. */
  detail?: ReactNode
  /** The pages it found, as chips under its line. */
  sources?: readonly GlassSource[]
}

/** The words of it. */
export type GlassTraceLabels = {
  /** While it works, and is open. (Folded, it says what the step at work is called.) */
  working: string
  /** Once it is done: `Worked for 12s`. */
  worked: (time: string) => string
  /** The same where no time is known: `3 steps`. */
  steps: (count: number) => string
  /** After the name of a step that failed. */
  failed: string
}

const LABELS: GlassTraceLabels = {
  working: 'Working',
  worked: (time) => `Worked for ${time}`,
  steps: (count) => `${count} ${count === 1 ? 'step' : 'steps'}`,
  failed: 'Failed',
}

export type GlassTraceProps = {
  /** What was done, in order. */
  steps: readonly GlassTraceStep[]
  /** It is still at work. Default: while one of the steps is. */
  running?: boolean
  /** How long all of it took, in ms. Left out, it is counted while it runs on the page. */
  duration?: number
  /** Whether the steps show, when that is yours to keep. */
  open?: boolean
  /** Whether they show at first; it then stays so until it is pressed. Default: open while it works, folded once it is done. */
  defaultOpen?: boolean
  /** Runs when it opens or folds, by hand or by itself. */
  onOpenChange?: (open: boolean) => void
  /** The language of the time, as `en-GB`. Default: the page's. */
  locale?: string
  /** Its words, in the page's language. */
  labels?: Partial<GlassTraceLabels>
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/** The marks the kit's glyphs do not have: a spark, a prompt, a globe. */
const OWN = {
  think: 'M11 4.5c.6 4.2 2.3 5.9 6.5 6.5-4.2.6-5.9 2.3-6.5 6.5-.6-4.2-2.3-5.9-6.5-6.5 4.2-.6 5.9-2.3 6.5-6.5M18.5 16v4M16.5 18h4',
  tool: 'm7.5 9.5 2.5 2.5-2.5 2.5M12.5 15h4M6 4.5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2',
  web: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3.5 12h17M12 3c2.6 2.6 3.7 5.6 3.7 9s-1.1 6.4-3.7 9c-2.6-2.6-3.7-5.6-3.7-9S9.4 5.6 12 3',
}
const Mark = ({ name, className = 'size-4' }: { name: keyof typeof OWN; className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
    <path d={OWN[name]} />
  </svg>
)
const KIND = { think: <Mark name="think" />, search: <Glyph name="search" />, read: <Glyph name="file" />, tool: <Mark name="tool" /> }

/** What is done stays in sight for a moment before it folds (ms). */
const REST = 800

/**
 * Open while it is at work, folded a moment after it is done. A press on its line, or anything done in what it
 * holds, is a hand on it: from then on it is as that hand leaves it.
 */
function useFolding(active: boolean, given?: boolean, first?: boolean, onOpenChange?: (open: boolean) => void) {
  const [open, setOpen] = useValue(given, first ?? active, onOpenChange)
  const touched = useRef(first !== undefined)
  const was = useRef(active)
  useEffect(() => {
    if (was.current === active) return
    was.current = active
    if (touched.current) return
    if (active) return setOpen(true)
    const timer = setTimeout(() => touched.current || setOpen(false), REST)
    return () => clearTimeout(timer)
  }, [active, setOpen])
  const touch = () => void (touched.current = true)
  return {
    root: {
      open,
      onOpenChange: (next: boolean) => {
        touch()
        setOpen(next)
      },
    },
    panel: { onPointerDown: touch, onFocus: touch },
  }
}

/** How long it has been at work: what it is given, or what is counted from when it was seen to begin. */
function useElapsed(running: boolean, given?: number) {
  const [counted, setCounted] = useState<number>()
  const counts = running && given === undefined
  useEffect(() => {
    if (!counts) return
    const from = performance.now()
    const count = () => setCounted(performance.now() - from)
    setCounted(0)
    const timer = setInterval(count, 1000)
    return () => {
      clearInterval(timer)
      count()
    }
  }, [counts])
  return given ?? counted
}

/** `0.4s`, `12s`, `1m 4s`, in the page's language. */
function timeOf(ms: number, locale: string) {
  const say = (n: number, unit: string, digits = 0) => new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'narrow', maximumFractionDigits: digits }).format(n)
  if (ms < 950) return say(Math.max(0.1, ms / 1000), 'second', 1)
  const seconds = Math.round(ms / 1000)
  const minutes = Math.floor(seconds / 60)
  return minutes ? [say(minutes, 'minute'), ...(seconds % 60 ? [say(seconds % 60, 'second')] : [])].join(' ') : say(seconds, 'second')
}

/**
 * Slide to Confirm's shimmer: the words are dim, and the same words lie lit under a band that crosses them.
 * The band and its words move against each other: two transforms, and nothing is painted for it.
 * (Two sets of keyframes: Safari plays one set and its `reverse` out of step, and the words show twice.)
 * (gradient-ok: a mask, the shape of the band.)
 */
const BAND = 'linear-gradient(90deg,#0000,#000,#0000) center / 45% 100% no-repeat'
const CSS = '@keyframes glass-trace{from{transform:translateX(-75%)}to{transform:translateX(75%)}}@keyframes glass-trace-back{from{transform:translateX(75%)}to{transform:translateX(-75%)}}'
const RUNS = 'motion-safe:[animation:glass-trace_2s_linear_infinite] rtl:motion-safe:[animation:glass-trace-back_2s_linear_infinite]'
const STAYS = 'motion-safe:[animation:glass-trace-back_2s_linear_infinite] rtl:motion-safe:[animation:glass-trace_2s_linear_infinite]'

function Shimmer({ children }: { children: ReactNode }) {
  return (
    // (The band goes past the end of the words, and at a phone's edge would make the page wider.)
    <span className="relative inline-block max-w-full overflow-x-clip">
      <style href="glass-trace" precedence="default">
        {CSS}
      </style>
      <span className="motion-safe:opacity-70">{children}</span>
      <span aria-hidden className={`absolute inset-0 overflow-clip motion-reduce:hidden ${RUNS}`} style={{ mask: BAND, WebkitMask: BAND }}>
        <span className={`absolute inset-0 ${STAYS}`}>{children}</span>
      </span>
    </span>
  )
}

/** Shut, it points to the side. */
const Fold = () => (
  <span className="flex h-5 items-center opacity-60">
    <Glyph name="chevron-down" className={`size-3.5! transition-[rotate] ${EASE} -rotate-90 rtl:rotate-90 [[data-open]>span>&]:rotate-0`} />
  </span>
)
/** A line one can press: as wide as its words, with 24 px and more to press. */
const PRESSED = `relative isolate flex min-w-0 max-w-full cursor-pointer items-start gap-1.5 text-start select-none before:absolute before:-inset-x-2 before:-inset-y-1.5 before:-z-1 before:rounded-[14px] before:transition-[background-color] before:duration-150 hover:before:bg-current/10 focus-visible:before:outline-2 focus-visible:before:outline-solid focus-visible:before:outline-[#3291FF] outline-none`

/** What stands under a step's line. While it is written only its last lines show, and the first of those fade. */
function Detail({ live, children }: { live: boolean; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [long, setLong] = useState(false)
  useLayoutEffect(() => {
    const el = box.current
    if (!live || !el) return setLong(false)
    const watch = new ResizeObserver(() => setLong(el.scrollHeight > el.clientHeight + 1))
    watch.observe(el.firstElementChild!)
    return () => watch.disconnect()
  }, [live])
  const fade = 'linear-gradient(#0000, #000 2lh)'
  return (
    // (Turned over, a box that scrolls begins at its end, and stays there as it gets longer.)
    <div ref={box} className={`text-sm leading-[22px] wrap-anywhere ${live ? 'flex max-h-[9lh] flex-col-reverse overflow-y-auto overscroll-contain [scrollbar-width:none]' : ''}`} style={long ? { mask: fade, WebkitMask: fade } : undefined}>
      <div>{children}</div>
    </div>
  )
}

function Step({ step, last, fresh, locale, labels }: { step: GlassTraceStep; last: boolean; fresh: boolean; locale: string; labels: GlassTraceLabels }) {
  const { title, kind, icon, status = 'done', duration, detail, sources } = step
  const running = status === 'running'
  const failed = status === 'failed'
  const time = useElapsed(running, duration)
  const { root, panel } = useFolding(running || failed)
  // What was open as it was written stays a few lines tall until it is opened anew.
  const [live, setLive] = useState(running)
  if (running && !live) setLive(true)
  // (Cut only on its way in: what a line shows round itself under the pointer stands out over its edge.)
  const [comes, setComes] = useState(fresh)
  const has = detail !== undefined && detail !== null && detail !== false && detail !== ''
  const line = (
    <>
      <span className="min-w-0 font-medium wrap-anywhere">{running ? <Shimmer>{title}</Shimmer> : title}</span>
      {failed && <span className={`shrink-0 font-medium ${TONE.red.text}`}>{labels.failed}</span>}
      {!running && time !== undefined && time > 0 && <span className="shrink-0 tabular-nums opacity-70">{timeOf(time, locale)}</span>}
    </>
  )
  return (
    // (One that comes makes room for itself; those that were there from the start are simply there.)
    <li
      onTransitionEnd={(event) => event.target === event.currentTarget && setComes(false)}
      className={`grid grid-cols-[minmax(0,1fr)] grid-rows-[1fr] ${comes ? `transition-[grid-template-rows,opacity] ${EASE} motion-safe:starting:grid-rows-[0fr] starting:opacity-0 motion-reduce:transition-opacity! motion-reduce:duration-150` : ''}`}
    >
      <div className={`min-h-0 ${comes ? 'overflow-clip' : ''}`}>
        <div className={`relative flex gap-2.5 ${last ? '' : 'pb-4'}`}>
          <span className={`flex h-5 w-4 shrink-0 items-center justify-center [&_img]:size-4 [&_svg]:size-4 ${failed ? TONE.red.text : running ? '' : 'opacity-70'}`}>
            {running ? <GlassSpinner size="sm" label="" /> : failed ? <Glyph name="error" /> : (icon ?? (kind ? KIND[kind] : <GlassStatusDot size="sm" />))}
          </span>
          {!last && <span aria-hidden className={`absolute start-[7.5px] top-[23px] bottom-[3px] w-px ${LINE}`} />}
          <div className="min-w-0 flex-1">
            {has ? (
              <GlassCollapsible
                {...root}
                onOpenChange={(next) => {
                  if (next && !running) setLive(false)
                  root.onOpenChange(next)
                }}
              >
                <GlassCollapsibleTrigger asChild>
                  {/* kit-ok: a line of text that is pressed, as wide as its words and on as many lines as they take */}
                  <button type="button" data-glass-pick="" className={PRESSED}>
                    {line}
                    <Fold />
                  </button>
                </GlassCollapsibleTrigger>
                {/* (Words step back. What is not words, a table or code, has quiet parts of its own, and would be dimmed twice.) */}
                <GlassCollapsibleContent className={`pt-1.5 pb-0.5 ${typeof detail === 'string' ? 'opacity-70' : ''}`} {...panel}>
                  <Detail live={live}>{detail}</Detail>
                </GlassCollapsibleContent>
              </GlassCollapsible>
            ) : (
              <div className="flex items-start gap-1.5">{line}</div>
            )}
            {sources && sources.length > 0 && <GlassTraceSources sources={sources} className="mt-2" />}
          </div>
        </div>
      </div>
    </li>
  )
}

export function GlassTrace({ steps, running: given, duration, open, defaultOpen, onOpenChange, locale: own, labels: words, className = '', ...rest }: GlassTraceProps) {
  const labels = { ...LABELS, ...words }
  const locale = usePageLocale(own)
  const now = steps.filter((step) => step.status === 'running').at(-1)
  const running = given ?? !!now
  const time = useElapsed(running, duration)
  const { root, panel } = useFolding(running, open, defaultOpen, onOpenChange)

  // Those that come later come in. What they push down may be glass: it follows.
  const [first] = useState(() => new Set(steps.map((step) => step.id)))
  const count = steps.length
  const had = useRef(count)
  useLayoutEffect(() => {
    if (had.current !== count) followGlass(document.body)
    had.current = count
  }, [count])

  const known = time !== undefined && time > 0
  return (
    <div className={`w-full text-sm leading-5 ${className}`} {...rest}>
      <GlassCollapsible {...root}>
        <GlassCollapsibleTrigger asChild>
          {/* kit-ok: a line of text that is pressed, as the lines of its steps are */}
          <button type="button" data-glass-pick="" className={`${PRESSED} w-fit`}>
            <span className={`min-w-0 font-medium wrap-anywhere ${running ? '' : 'opacity-70'}`}>
              {running ? <Shimmer>{(!root.open && now?.title) || labels.working}</Shimmer> : known ? labels.worked(timeOf(time, locale)) : labels.steps(count)}
            </span>
            {running && known && time >= 950 && <span className="shrink-0 tabular-nums opacity-70">{timeOf(time, locale)}</span>}
            <Fold />
          </button>
        </GlassCollapsibleTrigger>
        {/* (8 px of room on both sides, for what a line shows round itself under the pointer.) */}
        <GlassCollapsibleContent className="-mx-2 px-2 pt-3 pb-1.5" {...panel}>
          <ol>
            {steps.map((step, i) => (
              <Step key={step.id} step={step} last={i === count - 1} fresh={!first.has(step.id)} locale={locale} labels={labels} />
            ))}
          </ol>
        </GlassCollapsibleContent>
      </GlassCollapsible>
      {/* What it is at, for whoever cannot see it run. */}
      <span role="status" className="sr-only">
        {running && now?.title}
      </span>
    </div>
  )
}

// ── The pages behind it ─────────────────────────────────────────────────────

const Cited = createContext<readonly GlassSource[] | null>(null)

const siteOf = ({ site, url }: GlassSource) => {
  if (site) return site
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}
const iconOf = ({ icon }: GlassSource) => <span className="flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-[4px] [&_img]:size-full [&_svg]:size-4">{icon ?? <Mark name="web" className="opacity-70" />}</span>

export type GlassTraceSourcesProps = {
  /** The pages. Default: those of the GlassCitations around it, with their numbers. */
  sources?: readonly GlassSource[]
  /** How many show before the rest is asked for. Default 6. */
  max?: number
  /** The button for the rest: `4 more`. */
  moreLabel?: (count: number) => string
  /** What a screen reader calls the list. Default `Sources`. */
  label?: string
  className?: string
} & Omit<HTMLAttributes<HTMLUListElement>, 'children' | 'className'>

/** What the page of a chip is called: one tooltip for a list. Its pane is in the page once one of them was reached. */
function Tip({ controller }: { controller: ReturnType<typeof createTooltipController> }) {
  const [words, setWords] = useState<unknown>()
  return (
    <GlassTooltip controller={controller} type="description" onPayloadChange={setWords}>
      {words ? <GlassTooltipContent className="wrap-anywhere">{words as string}</GlassTooltipContent> : null}
    </GlassTooltip>
  )
}

/** The pages behind a step or an answer, as chips: an icon and whose page it is. Each is a link. */
export function GlassTraceSources({ sources: own, max = 6, moreLabel = (count) => `${count} more`, label = 'Sources', className = '', ...rest }: GlassTraceSourcesProps) {
  const cited = useContext(Cited)
  const sources = own ?? cited ?? []
  const [all, setAll] = useState(false)
  const [tips] = useState(createTooltipController)
  const list = useRef<HTMLUListElement>(null)
  // (One more than there is room for is simply shown.)
  const cut = !all && sources.length > max + 1
  const chip = `${softButton('sm')} max-w-full min-w-0 shrink! gap-1.5! [&_svg]:size-4!`
  // The button for the rest is gone once it is pressed: the first of the rest has the focus.
  useLayoutEffect(() => {
    if (all) list.current?.querySelectorAll('a')[max]?.focus()
  }, [all, max])
  if (!sources.length) return null
  const chips = (
    <ul ref={list} aria-label={label} className={`flex flex-wrap gap-1.5 pointer-coarse:gap-y-4 ${className}`} {...rest}>
      {(cut ? sources.slice(0, max) : sources).map((source, i) => {
        const link = (
          <a href={source.url} target="_blank" rel="noreferrer" data-glass-pick="" className={chip}>
            {!own && <span className="tabular-nums opacity-70">{i + 1}</span>}
            {iconOf(source)}
            <span className="min-w-0 truncate">{siteOf(source)}</span>
            <span className="sr-only">: {source.title}</span>
          </a>
        )
        return (
          <li key={`${source.url} ${i}`} className="flex max-w-full min-w-0">
            {own ? (
              // (The title is among the link's own words: a screen reader is not told it twice.)
              <TooltipTrigger controller={tips} payload={source.title} render={({ 'aria-describedby': _, type: __, children: ___, ...props }) => cloneElement(link, props as object)} />
            ) : (
              <GlassHoverCardTrigger asChild payload={source}>
                {link}
              </GlassHoverCardTrigger>
            )}
          </li>
        )
      })}
      {cut && (
        <li>
          <GlassSoftButton size="sm" onClick={() => setAll(true)}>
            {moreLabel(sources.length - max)}
          </GlassSoftButton>
        </li>
      )}
    </ul>
  )
  // (With numbers, the card of the GlassCitations around them says it.)
  if (!own) return chips
  return (
    <>
      {chips}
      <Tip controller={tips} />
    </>
  )
}

/** Around an answer: the pages it stands on, in the order of their numbers. All its numbers share one card. */
export function GlassCitations({ sources, children }: { /** The pages. The first is number 1. */ sources: readonly GlassSource[]; children?: ReactNode }) {
  return (
    <GlassHoverCard delay={250}>
      <Cited.Provider value={sources}>{children}</Cited.Provider>
      <GlassHoverCardContent className="w-80">
        {(source: GlassSource) => (
          <>
            <span className="flex items-center gap-2 text-[13px] leading-5">
              {iconOf(source)}
              <span className="min-w-0 truncate opacity-70">{siteOf(source)}</span>
            </span>
            <a href={source.url} target="_blank" rel="noreferrer" className={`mt-1.5 block rounded-[4px] font-semibold text-pretty hover:underline ${FOCUS}`}>
              {source.title}
            </a>
            {source.excerpt && <span className="mt-1.5 line-clamp-4 text-sm leading-5 text-pretty opacity-70">{source.excerpt}</span>}
          </>
        )}
      </GlassHoverCardContent>
    </GlassHoverCard>
  )
}

export type GlassCitationProps = {
  /** Which of the pages, from 1. */
  n: number
  /** What a screen reader says before the number. Default `Source`. */
  label?: string
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className' | 'href'>

/** The number of a page in the text of an answer, inside a GlassCitations: a link to it, and a card that says what stands there. */
export function GlassCitation({ n, label = 'Source', className = '', ...rest }: GlassCitationProps) {
  const source = useContext(Cited)?.[n - 1]
  // (While an answer is written its number may come before its page has.)
  const look = `relative -top-px mx-px inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 align-middle text-xs leading-none font-semibold whitespace-nowrap tabular-nums no-underline ${className}`
  if (!source) return <span className={`${look} bg-current/10`}>{n}</span>
  return (
    <GlassHoverCardTrigger asChild payload={source}>
      <a
        href={source.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`${label} ${n}: ${source.title}`}
        data-glass-pick=""
        className={`${look} transition-[background-color,color,scale] duration-150 motion-safe:active:scale-[0.97] after:absolute after:-inset-0.5 data-[open]:bg-[#1e6ef4]! data-[open]:text-white! ${SOFT} ${FOCUS}`}
        {...rest}
      >
        {n}
      </a>
    </GlassHoverCardTrigger>
  )
}

export default GlassTrace
