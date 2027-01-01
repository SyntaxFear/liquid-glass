'use client'

// GlassPdfViewer — a PDF to read on the page: its sheets one under the other, and a bar of glass over them.
//
//   <GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="The guide" className="h-[36rem]" />
//
// It reads no PDF by itself: that is pdf.js's work, which the app installs (`pnpm add pdfjs-dist@6.5.438`) and hands
// over in `load`, so that the kit does not bring it to those who need none, and a server never meets it.
// `load` is a function of six lines: they are on the docs page of this component.
//
// Only the sheets in sight and the next ones are drawn, so a thousand cost what a few do. Their words can be
// selected, copied, read out and found; their links lead where they say. Two fingers, or the wheel with Ctrl or Cmd,
// zoom; in the reader + and − zoom, 0 fits its width, and Ctrl F or Cmd F opens its own search, for the browser's
// finds only what is drawn. One with a password asks for it.
// The bar is GlassToolbar: what has no room in it is in the menu of its dots. Needs @ui-sdk/core and @ui-sdk/react.
// With reduced motion nothing travels. Without WebGL2 the bars are plain frosted ones. COPY VERBATIM. MIT, see LICENSE.

import { useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type KeyboardEvent as ReactKeyboardEvent, type ReactNode, type Ref } from 'react'

import { clamp, getGlassEngine, stepSpring, type Spring } from './engine'
import { usePageLocale } from './glass-dates'
import { GlassEmptyState, GlassEmptyStateAction } from './glass-empty-state'
import { FIELD_TEXT, FOCUS_INSIDE, Glyph, fills, ownHeight, holds, still, useValue } from './glass-parts'
import { GlassPasswordInput } from './glass-password-input'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarSelect } from './glass-toolbar'

/** What `load` is asked for. */
export type GlassPdfRequest<S = string> = { src: S; /** What the reader wrote, where a password was asked for. */ password?: string; /** Aborted when nobody waits for it any more. */ signal: AbortSignal }

type Matrix = number[]
/** One of its notes on a sheet: of these only the links are used. */
type Note = { subtype?: string; rect?: number[]; url?: string; dest?: unknown }
type View = { width: number; height: number; transform: Matrix }
/** A sheet of pdf.js's, as far as it is used here. */
export type GlassPdfPage = {
  getViewport: (options: { scale: number }) => View
  // (Written as a method: pdf.js asks here for more than an object, and gets it.)
  render(options: object): { promise: Promise<unknown>; cancel: () => void }
  getTextContent: () => Promise<{ items: object[]; styles: Record<string, { ascent?: number }> }>
  getAnnotations?: () => Promise<Note[]>
}
/** What `load` gives: pdf.js's document. */
export type GlassPdfDocument = {
  numPages: number
  getPage: (number: number) => Promise<GlassPdfPage>
  getDestination?: (name: string) => Promise<unknown[] | null>
  getPageIndex?(ref: object): Promise<number>
  loadingTask?: { destroy: () => unknown }
}

/** `width`: as wide as there is room. `page`: a whole sheet. Or a number: 1 is its size on paper. */
export type GlassPdfZoom = 'width' | 'page' | number

export type GlassPdfViewerProps<S = string> = {
  /** The file: its address, or whatever your `load` takes (a File, bytes). Another one is another file; `null` is none yet. */
  src: S | null | undefined
  /** Opens it with pdf.js and gives its document. */
  load: (request: GlassPdfRequest<S>) => Promise<GlassPdfDocument>
  /** The sheet that is read, from 1. A new one is gone to. */
  page?: number
  defaultPage?: number
  /** Runs as another sheet comes to be read, by scrolling too. */
  onPageChange?: (page: number) => void
  zoom?: GlassPdfZoom
  /** Default `width`. */
  defaultZoom?: GlassPdfZoom
  onZoomChange?: (zoom: GlassPdfZoom) => void
  /** How far out and how near it goes. Default 0.25 and 5. */
  minZoom?: number
  maxZoom?: number
  /** Runs once it is open, with pdf.js's document. */
  onLoad?: (document: GlassPdfDocument) => void
  /** Runs when it cannot be opened. */
  onError?: (error: unknown) => void
  /** The bar over the sheets. Default true. */
  controls?: boolean
  /** More of GlassToolbar's parts in that bar: a download, a print. */
  actions?: ReactNode
  /** Its words. Write them in the page's language. */
  labels?: GlassPdfViewerLabels
  /** The language of numbers. Default: the page's. */
  locale?: string
  /** What it is, for a screen reader. Default `Document`. */
  'aria-label'?: string
  /** On the whole: its width (that of its place by default), its height (`h-[32rem]`) and its corners. */
  className?: string
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'onLoad' | 'onError'>

export type GlassPdfViewerLabels = {
  bar?: string
  previous?: string
  next?: string
  /** The field with the number of the sheet, and what stands after it. */
  page?: string
  of?: (count: string) => string
  /** A sheet, for a screen reader. */
  sheet?: (page: string, count: string) => string
  /** A link with no words under it: one on a picture. */
  link?: string
  zoom?: string
  fitWidth?: string
  fitPage?: string
  find?: string
  previousMatch?: string
  nextMatch?: string
  /** Which of those found it is. */
  match?: (at: string, count: string) => string
  noMatch?: string
  close?: string
  loading?: string
  error?: string
  retry?: string
  passwordTitle?: string
  password?: string
  wrongPassword?: string
  open?: string
  empty?: string
}
const WORDS: Required<GlassPdfViewerLabels> = {
  bar: 'Document tools',
  previous: 'Previous page',
  next: 'Next page',
  page: 'Page',
  of: (count) => `of ${count}`,
  sheet: (page, count) => `Page ${page} of ${count}`,
  link: 'Link',
  zoom: 'Zoom',
  fitWidth: 'Fit width',
  fitPage: 'Whole page',
  find: 'Find',
  previousMatch: 'Previous match',
  nextMatch: 'Next match',
  match: (at, count) => `${at} of ${count}`,
  noMatch: 'Not found',
  close: 'Close',
  loading: 'Loading',
  error: 'This document cannot be shown',
  retry: 'Try again',
  passwordTitle: 'This document has a password',
  password: 'Password',
  wrongPassword: 'That is not its password',
  open: 'Open',
  empty: 'No document',
}

// ── The numbers ─────────────────────────────────────────────────────────────

/** A point of a PDF is 1/72 of an inch, and a px 1/96. */
const POINT = 96 / 72
/** Paper that nothing is known of yet (px): A4. */
const PAPER = { w: 595 * POINT, h: 842 * POINT }
/** No canvas has more px than this: a phone gives none that is larger. */
const MOST = 16e6
/** Round the sheets (px), and under the last one, where the bar lies. */
const ROOM = { side: 16, top: 16, foot: 84 }
/** Before the glass draws, and without WebGL2, a bar in the dark has a ground of its own: paper is white there too. */
const OVER_PAPER = 'dark:[&>[data-glass-host]:not([data-glass-ready])]:bg-neutral-900/85'
const STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 3]
/** Following the wheel or a button: Lightbox's. And its wheel. */
const FOLLOW = { omega: 24, zeta: 1 }
const WHEEL = { zoom: 0.0022, pinch: 0.01, rest: 150 }
/** The glass over the sheets pictures them again this often while they change size (ms). */
const TELL = 120
/** A parent has so long to answer (ms), as fields give it. */
const ANSWER = 300
/** And of a sheet that has gone by meanwhile it may still speak so long (ms). */
const LATE = 3000

type Size = { w: number; h: number }
/** A run of words: where it begins from the corner of the sheet (px at zoom 1), how large it is written, how it leans, and how wide it has to be. */
type Run = { text: string; x: number; y: number; size: number; turn: number; width: number; eol: boolean; dir: string; at: number }
type Link = { box: [left: number, top: number, width: number, height: number]; url?: string; dest?: unknown }
type Match = { page: number; from: number; to: number }

const times = (a: Matrix, b: Matrix): Matrix => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]]
const point = (m: Matrix, x: number, y: number) => ({ x: m[0] * x + m[2] * y + m[4], y: m[1] * x + m[3] * y + m[5] })

/** A run of words as pdf.js gives it. */
type Item = { str: string; transform: Matrix; width: number; fontName: string; hasEOL?: boolean; dir: string }
/** The words of a sheet, in the order they are written in. */
async function wordsOf(page: GlassPdfPage): Promise<Run[]> {
  const { items } = await page.getTextContent()
  const { transform } = page.getViewport({ scale: POINT })
  let at = 0
  return (items as Partial<Item>[]).flatMap((some): Run[] => {
    if (typeof some.str !== 'string') return []
    const item = some as Item
    const m = times(transform, item.transform)
    const size = Math.hypot(m[2], m[3])
    const turn = Math.atan2(m[1], m[0])
    const up = size * foot()
    const run = { text: item.str, x: m[4] + up * Math.sin(turn), y: m[5] - up * Math.cos(turn), size, turn, width: item.width * POINT, eol: !!item.hasEOL, dir: item.dir, at }
    at += item.str.length + (item.hasEOL ? 1 : 0)
    return [run]
  })
}

/** Without capitals, accents and broken lines, and where each letter of that stood before. */
function plain(text: string) {
  let out = ''
  const from: number[] = []
  let gap = true
  for (let i = 0; i < text.length; i++) {
    const letters = /\s/.test(text[i]) ? (gap ? '' : ' ') : text[i].normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    if (/\s/.test(text[i])) gap = true
    else if (letters) gap = false
    for (let k = 0; k < letters.length; k++) from.push(i)
    out += letters
  }
  return { out, from }
}
function matchesIn(page: number, runs: Run[], query: string): Match[] {
  const what = plain(query).out.trim()
  if (!what) return []
  const { out, from } = plain(runs.map((run) => run.text + (run.eol ? '\n' : '')).join(''))
  const found: Match[] = []
  for (let at = out.indexOf(what); at >= 0; at = out.indexOf(what, at + what.length)) found.push({ page, from: from[at], to: from[at + what.length - 1] + 1 })
  return found
}

let pen: CanvasRenderingContext2D | null | undefined
/** How wide the browser's own letters are: they are pulled to the width of the paper's, so that what is selected is what is seen. */
const natural = (text: string, size: number) => {
  pen ??= document.createElement('canvas').getContext('2d')
  if (!pen) return 0
  pen.font = `${size}px sans-serif`
  return pen.measureText(text).width
}

/** Where the browser's own letters stand in a line as high as they are: there the paper's have to stand. */
const foot = () => {
  natural('x', 100)
  if (!pen) return 0.8
  const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = pen.measureText('x')
  return (100 + up - down) / 200 || 0.8
}

type SheetProps = {
  document: GlassPdfDocument
  number: number
  size: Size
  near: boolean
  /** The zoom it is drawn at, once that rests. */
  scale: number
  name: string
  errorLabel: string
  linkLabel: string
  found?: Match[]
  current?: Match
  sized: (number: number, size: Size) => void
  words: (number: number) => Promise<Run[]>
  drawn: () => void
  reveal: (el: Element) => void
  follow: (dest: unknown) => void
}

/** One sheet of paper: a picture of it, its words over that, unseen, and its links. */
function Sheet({ document: doc, number, size, near, scale, name, errorLabel, linkLabel, found, current, sized, words, drawn, reveal, follow }: SheetProps) {
  const picture = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLDivElement>(null)
  const [runs, setRuns] = useState<Run[]>([])
  const [links, setLinks] = useState<Link[]>([])
  const [failed, setFailed] = useState(false)
  const [marks, setMarks] = useState<{ box: number[]; on: boolean }[]>([])
  const calls = useRef({ sized, words, drawn, reveal })
  calls.current = { sized, words, drawn, reveal }

  useEffect(() => {
    if (!near) return
    let gone = false
    let task: ReturnType<GlassPdfPage['render']> | undefined
    const draw = async () => {
      const page = await doc.getPage(number)
      if (gone) return
      const { width, height } = page.getViewport({ scale: POINT })
      calls.current.sized(number, { w: width, h: height })
      const fine = Math.min(scale * (devicePixelRatio || 1), Math.sqrt(MOST / (width * height)))
      const canvas = window.document.createElement('canvas')
      // (To a whole number of px across, or a line of paper is left at the edge of a dark sheet.)
      canvas.width = Math.max(1, Math.round(width * fine))
      const viewport = page.getViewport({ scale: (canvas.width / width) * POINT })
      canvas.height = Math.max(1, Math.round(viewport.height))
      canvas.className = 'block size-full max-w-none'
      task = page.render({ canvas, viewport })
      await task.promise
      if (gone) return
      // (In place of the one before, which stood there until now, enlarged.)
      release(picture.current)
      picture.current?.replaceChildren(canvas)
      setFailed(false)
      calls.current.drawn()
    }
    draw().catch((error) => {
      if (!gone && error?.name !== 'RenderingCancelledException') setFailed(true)
    })
    return () => {
      gone = true
      task?.cancel()
    }
  }, [doc, number, near, scale])
  useEffect(() => {
    if (!near) return
    let gone = false
    calls.current.words(number).then((next) => !gone && setRuns(next), () => {})
    const look = async () => {
      const page = await doc.getPage(number)
      const { transform, width, height } = page.getViewport({ scale: 1 })
      const all = (await page.getAnnotations?.()) ?? []
      if (gone) return
      setLinks(
        all.flatMap((note): Link[] => {
          const url = /^(https?|mailto|tel):/i.test(note.url ?? '') ? (note.url as string) : undefined
          if (note.subtype !== 'Link' || !(url || note.dest) || note.rect?.length !== 4) return []
          const [a, b] = [point(transform, note.rect[0], note.rect[1]), point(transform, note.rect[2], note.rect[3])]
          return [{ url, dest: note.dest, box: [Math.min(a.x, b.x) / width, Math.min(a.y, b.y) / height, Math.abs(a.x - b.x) / width, Math.abs(a.y - b.y) / height] }]
        }),
      )
    }
    look().catch(() => {})
    const held = picture.current
    return () => {
      gone = true
      // (Far away it lets go of its picture: a long document would fill the memory with them.)
      // (A link in it that has focus goes with it: the keys then read on in the reader.)
      if (held?.parentElement?.contains(window.document.activeElement)) held.closest<HTMLElement>('[role=region]')?.focus({ preventScroll: true })
      release(held)
      held?.replaceChildren()
      setRuns([])
      setLinks([])
    }
  }, [doc, number, near])

  // What was found, as boxes over the words.
  const shown = useRef<Match | undefined>(undefined)
  useLayoutEffect(() => {
    const el = text.current
    if (!el || !found?.length || !runs.length) return setMarks((old) => (old.length ? [] : old))
    const whole = el.getBoundingClientRect()
    const spans = [...el.querySelectorAll('span')]
    const next: typeof marks = []
    for (const match of found)
      runs.forEach((run, i) => {
        const from = Math.max(0, match.from - run.at)
        const to = Math.min(run.text.length, match.to - run.at)
        const node = spans[i]?.firstChild
        if (from >= to || !node) return
        const range = window.document.createRange()
        range.setStart(node, from)
        range.setEnd(node, to)
        const box = range.getBoundingClientRect()
        next.push({ on: match === current, box: [(box.left - whole.left) / whole.width, (box.top - whole.top) / whole.height, box.width / whole.width, box.height / whole.height] })
      })
    setMarks(next)
  }, [runs, found, current])
  useLayoutEffect(() => {
    if (!current) return void (shown.current = undefined)
    const at = marks.length ? text.current?.parentElement?.querySelector('[data-match=on]') : null
    if (!at || shown.current === current) return
    shown.current = current
    calls.current.reveal(at)
  }, [marks, current])

  const percent = ([x, y, w, h]: number[]) => ({ left: `${x * 100}%`, top: `${y * 100}%`, width: `${w * 100}%`, height: `${h * 100}%` })
  return (
    <div
      role="group"
      data-sheet={number}
      aria-label={name}
      style={{ width: `calc(${size.w}px * var(--glass-pdf-zoom, 1))`, height: `calc(${size.h}px * var(--glass-pdf-zoom, 1))` }}
      // (Paper is white in the dark too: what is printed on it is made for that.)
      className="relative shrink-0 overflow-clip rounded-[4px] bg-white text-neutral-900 shadow-[0_1px_2px_rgb(0_0_0/0.05)] ring-1 ring-black/8" // kit-ok: paper has no round corners, what is printed at them would be cut off.
    >
      <div ref={picture} aria-hidden className="absolute inset-0" />
      {marks.map(({ box, on }, i) => (
        <span key={i} aria-hidden data-match={on ? 'on' : ''} style={percent(box)} className={`absolute rounded-[2px] mix-blend-multiply forced-color-adjust-none ${on ? 'bg-[#ff9f0a]' : 'bg-[#ffe066]'}`} />
      ))}
      <div ref={text} dir="ltr" className="absolute top-0 left-0 origin-top-left cursor-text leading-none font-normal tracking-normal text-transparent normal-case [font-family:sans-serif] selection:bg-[#3291FF]/30 selection:text-transparent" style={{ width: size.w, height: size.h, transform: 'scale(var(--glass-pdf-zoom, 1))' }}>
        {runs.map((run, i) => {
          const wide = run.text.trim() ? natural(run.text, run.size) : 0
          return (
            <Words key={i} run={run} stretch={wide > 0 && run.width > 0 ? run.width / wide : 1} />
          )
        })}
      </div>
      {links.map(({ url, dest, box }, i) => (
        <a
          key={i}
          href={url ?? `#${name.replace(/\s+/g, '-')}`}
          {...(url ? { target: '_blank', rel: 'noopener noreferrer' } : { onClick: (event) => (event.preventDefault(), follow(dest)) })}
          aria-label={under(runs, box, size) || url || linkLabel}
          style={percent(box)}
          className={`absolute rounded-[2px] hover:bg-[#3291FF]/12 ${FOCUS_INSIDE}`}
        />
      ))}
      {failed && <GlassEmptyState size="sm" kind="error" title={errorLabel} className="absolute inset-0" />}
    </div>
  )
}
/** The words that lie under a link: what it is called. Of a longer line only those that do. */
const under = (runs: Run[], [left, top, width, height]: Link['box'], size: Size) =>
  runs
    .filter((run) => run.y + run.size / 2 > top * size.h && run.y + run.size / 2 < (top + height) * size.h)
    .map(({ text, x, width: wide, dir }) => {
      const part = (at: number) => clamp((at * size.w - x) / (wide || 1))
      const [from, to] = [part(left), part(left + width)]
      const [a, b] = (dir === 'rtl' ? [1 - to, 1 - from] : [from, to]).map((at) => Math.round(at * text.length))
      // (A word that is cut belongs to it if most of it does.)
      return [...text.matchAll(/\S+/g)].filter(({ 0: word, index }) => Math.min(b, index + word.length) - Math.max(a, index) > word.length / 2).map(([word]) => word)
    })
    .flat()
    .join(' ')
const Words = ({ run: { text, x, y, size, turn, eol, dir }, stretch }: { run: Run; stretch: number }) => (
  <>
    <span dir={dir === 'rtl' ? 'rtl' : 'ltr'} className="absolute origin-top-left whitespace-pre" style={{ left: x, top: y, fontSize: size, transform: `rotate(${turn}rad) scaleX(${stretch})` }}>
      {text}
    </span>
    {eol && <br />}
  </>
)
/** A canvas keeps its memory for a while after it is gone, unless it is made small. */
const release = (holder: HTMLElement | null) => holder?.querySelectorAll('canvas').forEach((canvas) => void (canvas.width = canvas.height = 0))

export function GlassPdfViewer<S = string>({
  src,
  load,
  page: givenPage,
  defaultPage = 1,
  onPageChange,
  zoom: givenZoom,
  defaultZoom = 'width',
  onZoomChange,
  minZoom = 0.25,
  maxZoom = 5,
  onLoad,
  onError,
  controls = true,
  actions,
  labels,
  locale: ownLocale,
  'aria-label': label = 'Document',
  className = '',
  ref,
  ...rest
}: GlassPdfViewerProps<S>) {
  const words = { ...WORDS, ...labels }
  const locale = usePageLocale(ownLocale)
  const digits = (n: number) => new Intl.NumberFormat(locale, { useGrouping: false }).format(n)
  const root = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => root.current!, [])
  const box = useRef<HTMLDivElement>(null)

  // ── The file ──
  const [doc, setDoc] = useState<GlassPdfDocument | null>(null)
  const [state, setState] = useState<'loading' | 'there' | 'error' | 'locked' | 'wrong'>('loading')
  const [attempt, setAttempt] = useState<{ n: number; password?: string }>({ n: 0 })
  const [sizes, setSizes] = useState<Record<number, Size>>({})
  const latest = useRef({ load, onLoad, onError })
  latest.current = { load, onLoad, onError }
  // (A password belongs to its file.)
  const locked = useRef<{ src: typeof src }>({ src })
  /** Whose document it is that stands there: a `page` that comes with another `src` is one of that, not of this. */
  const shownOf = useRef(src)
  useEffect(() => {
    if (src === null || src === undefined || (src as unknown) === '') return
    const password = locked.current.src === src ? attempt.password : undefined
    locked.current.src = src
    const life = new AbortController()
    let opened: GlassPdfDocument | undefined
    setState('loading')
    const open = async () => {
      const next = await latest.current.load({ src, password, signal: life.signal })
      opened = next
      if (life.signal.aborted) return void next.loadingTask?.destroy()
      const first = await next.getPage(1)
      if (life.signal.aborted) return
      const { width, height } = first.getViewport({ scale: POINT })
      widest.current = 0
      setSizes({ 1: { w: width, h: height } })
      shownOf.current = src
      setDoc(next)
      setState('there')
      latest.current.onLoad?.(next)
    }
    open().catch((error) => {
      if (life.signal.aborted) return
      if (error?.name === 'PasswordException') return setState(password === undefined ? 'locked' : 'wrong')
      setState('error')
      latest.current.onError?.(error)
    })
    return () => {
      life.abort()
      opened?.loadingTask?.destroy()
      setDoc(null)
    }
  }, [src, attempt])
  const none = src === null || src === undefined || (src as unknown) === ''
  const count = doc?.numPages ?? 0
  const sizeOf = (number: number) => sizes[number] ?? sizes[1] ?? PAPER

  /** The words of the sheets, each read once: for the sheet itself and for the search. */
  const read = useMemo(() => {
    const all = new Map<number, Promise<Run[]>>()
    return (number: number) => {
      let runs = all.get(number)
      if (!runs) {
        runs = doc ? doc.getPage(number).then(wordsOf) : Promise.resolve([])
        all.set(number, runs)
      }
      return runs
    }
  }, [doc])

  // ── The zoom ──
  const [zoom, setZoom] = useValue<GlassPdfZoom>(givenZoom, defaultZoom, onZoomChange)
  /** At rest: the sheets are drawn anew for it. */
  const [scale, setScale] = useState(1)
  const live = useRef({ scale: 1, told: 0, release: null as (() => void) | null, spring: null as Spring | null, goal: 1, at: { x: 0, y: 0 }, rest: 0, answer: 0, /** A hand zooms and has not rested yet, and what it said when it last did. */ hand: false, said: NaN })
  const held = (value: number) => clamp(value, Math.max(0.05, minZoom), Math.max(minZoom, maxZoom))
  /** The sheet that is fitted: the one that was read when it was asked for. */
  const measure = useRef(1)
  const fit = (to: GlassPdfZoom) => {
    const el = box.current
    if (typeof to === 'number') return held(Number.isFinite(to) ? to : 1)
    if (!el) return 1
    const { w, h } = sizeOf(measure.current)
    const across = (el.clientWidth - 2 * ROOM.side) / w
    return clamp(to === 'width' ? across : Math.min(across, (el.clientHeight - ROOM.top - (controls ? ROOM.foot : ROOM.top)) / h), 0.05, Math.max(minZoom, maxZoom))
  }
  const tell = () => {
    live.current.told = performance.now()
    root.current?.querySelectorAll('[data-glass-host]').forEach((host) => host.dispatchEvent(new Event('glass-measure')))
  }
  /** How far across a sheet stands in the middle; one that is wider than the reader stays where it is. */
  const middle = (sheet: HTMLElement, el: HTMLElement) => (sheet.offsetWidth <= el.clientWidth ? sheet.offsetLeft - (el.clientWidth - sheet.offsetWidth) / 2 : el.scrollLeft)
  const sheets = () => box.current?.firstElementChild?.children as HTMLCollectionOf<HTMLElement> | undefined
  /** The last sheet that begins above this line (px from the top of all of them). */
  const sheetAt = (line: number) => {
    const all = sheets()
    if (!all?.length) return 0
    let [low, high] = [0, all.length - 1]
    while (low < high) {
      const middle = (low + high + 1) >> 1
      if (all[middle].offsetTop <= line) low = middle
      else high = middle - 1
    }
    return low
  }
  /** Another size, with what is at this place of the reader kept there. */
  const write = (next: number, at: { x: number; y: number }) => {
    const el = box.current
    if (!el) return
    const outer = el.getBoundingClientRect()
    const sheet = sheets()?.[sheetAt(el.scrollTop + at.y)]
    const was = sheet?.getBoundingClientRect()
    live.current.scale = next
    el.style.setProperty('--glass-pdf-zoom', String(next))
    if (sheet && was?.width) {
      const is = sheet.getBoundingClientRect()
      const [px, py] = [outer.left + at.x, outer.top + at.y]
      // (Between two sheets nothing grows: there it is the edge that stays.)
      const over = clamp((py - was.top) / was.height)
      el.scrollLeft += is.left + ((px - was.left) / was.width) * is.width - px
      el.scrollTop += is.top + over * is.height - (was.top + over * was.height)
    }
    if (performance.now() - live.current.told > TELL) tell()
  }
  const halt = () => {
    live.current.release?.()
    live.current.release = null
    live.current.spring = null
  }
  /** A sheet that was just fitted, to be put in its place once the zoom rests. */
  const fitting = useRef<GlassPdfZoom | null>(null)
  /** A place that is asked for while the zoom moves: it is gone to at once, and exactly once that rests. */
  const aim = useRef<{ to: number; down: number } | null>(null)
  /** Whoever scrolls by hand meanwhile is not taken anywhere afterwards. */
  const letGo = () => {
    fitting.current = null
    aim.current = null
    landing.current = false
  }
  /** A way to a sheet was called off by one that got its size: once it is quiet, it looks whether it stands there. */
  const landing = useRef(false)
  const rested = () => {
    setScale(live.current.scale)
    tell()
    const sheet = sheets()?.[measure.current - 1]
    if (aim.current) goTo(aim.current.to, aim.current.down)
    else if (fitting.current === 'page') goTo(measure.current)
    else if (fitting.current && sheet && box.current) box.current.scrollLeft = middle(sheet, box.current)
    letGo()
  }
  const zoomTo = (to: number, about?: { x: number; y: number }) => {
    const now = live.current
    const el = box.current
    now.goal = to
    // (Round the middle. A sheet that is read and ends above it grows from its top, so that it stays the one that is read.)
    const read = sheets()?.[at.current - 1]
    const [top, middle] = [(read?.offsetTop ?? 0) - (el?.scrollTop ?? 0), (el?.clientHeight ?? 0) / 2]
    now.at = about ?? { x: (el?.clientWidth ?? 0) / 2, y: read && top < middle && top + read.offsetHeight < middle ? Math.max(0, top) : middle }
    if (Math.abs(now.scale - to) < 1e-4) {
      halt()
      return rested()
    }
    if (still()) {
      halt()
      write(to, now.at)
      return rested()
    }
    now.spring ??= { x: now.scale, v: 0 }
    // (On its way to a sheet: this stops the browser's own way there.)
    if (going.current) goTo(way.current.to, way.current.down)
    const step = (dt: number) => {
      if (!now.spring) return false
      const moving = stepSpring(now.spring, now.goal, FOLLOW, Math.min(dt, 1 / 30)) && Math.abs(now.spring.x - now.goal) > 5e-4 * now.goal
      write(moving ? now.spring.x : now.goal, now.at)
      if (moving) return true
      now.release = null
      now.spring = null
      rested()
      return false
    }
    now.release ??= drive(step)
  }
  /** By hand: it says so once it rests. */
  const byHand = (to: number, at?: { x: number; y: number }) => {
    const now = live.current
    letGo()
    going.current = false
    now.hand = true
    zoomTo(held(to), at)
    clearTimeout(now.rest)
    clearTimeout(now.answer)
    now.rest = window.setTimeout(() => {
      now.hand = false
      now.said = Math.round(now.goal * 1e3) / 1e3
      setZoom(now.said)
      clearTimeout(now.answer)
      now.answer = window.setTimeout(() => zoomBack.current(), ANSWER)
    }, WHEEL.rest)
  }
  /** Chosen: once more too, on another sheet. */
  const choose = (to: GlassPdfZoom) => {
    if (to !== zoom || typeof to === 'number') return setZoom(to)
    measure.current = at.current
    fitting.current = to
    zoomTo(fit(to))
  }
  const zoomBack = useRef(() => {})
  zoomBack.current = () => {
    const to = fit(zoom)
    if (Math.abs(to - live.current.goal) > 2e-3) zoomTo(to)
  }
  /** The `page` that was gone to last: another one is gone to in this same turn. */
  const asked = useRef<number | null>(null)
  const fitted = useRef<GlassPdfDocument | null>(null)
  useLayoutEffect(() => {
    if (!doc || shownOf.current !== src) return
    const first = fitted.current !== doc
    measure.current = first ? 1 : page !== asked.current && Number.isFinite(page) ? clamp(Math.round(page), 1, count) : at.current
    const to = fit(zoom)
    if (first) {
      fitted.current = doc
      // (What was asked of the one before is not asked of this one.)
      letGo()
      going.current = missed.current = live.current.hand = false
      sent.current = NaN
      halt()
      live.current.scale = live.current.goal = to
      box.current?.style.setProperty('--glass-pdf-zoom', String(to))
      return setScale(to)
    }
    // (The answer to a rest before: the hand has gone on since, and says where to once it rests again.)
    if (live.current.hand && zoom === live.current.said) return
    fitting.current = typeof zoom === 'number' ? null : zoom
    if (fitting.current || Math.abs(to - live.current.goal) > 2e-3) zoomTo(to)
  }, [doc, zoom, minZoom, maxZoom])

  // ── Which sheet is read, and which are near ──
  const [page, putPage] = useValue(givenPage, defaultPage, onPageChange)
  /** The sheets that were told and not answered yet: a parent that is late says one of them, and that is no place to go to. */
  const told = useRef<{ page: number; until: number }[]>([])
  const setPage = (to: number) => {
    // (What the parent has said itself needs no answer.)
    if (onPageChange && (to !== asked.current || told.current.length)) told.current.push({ page: to, until: performance.now() + LATE })
    putPage(to)
  }
  const at = useRef(1)
  const going = useRef(false)
  const way = useRef({ to: 1, down: 0 })
  /** Where it was sent: as long as it stands there that sheet is read, though others may be in sight. */
  const sent = useRef(NaN)
  const [near, setNear] = useState({ from: 1, to: 2 })
  const see = () => {
    const el = box.current
    const all = sheets()
    // (In a tab that is not shown it has no size, and nothing is read there.)
    if (!el?.clientHeight || !all?.length) return
    const from = sheetAt(el.scrollTop - el.clientHeight * 0.5) + 1
    const to = sheetAt(el.scrollTop + el.clientHeight * 1.5) + 1
    setNear((old) => (old.from === from && old.to === to ? old : { from, to }))
    const end = el.scrollTop + el.clientHeight >= el.scrollHeight - 2 && el.scrollTop > 0
    const now = end ? all.length : sheetAt(el.scrollTop + el.clientHeight * 0.4) + 1
    if (going.current || aim.current || fitting.current === 'page' || Math.abs(el.scrollTop - sent.current) < 2) return
    sent.current = NaN
    if (now !== at.current) {
      at.current = now
      setPage(now)
    }
  }
  const settle = useRef(0)
  const missed = useRef(false)
  const scrolled = (waits = 4) => {
    clearTimeout(settle.current)
    // (On its way to a sheet it says nothing of those that go by.)
    settle.current = window.setTimeout(() => {
      // (Between two slow frames it is quiet as well, and not there yet.)
      if (going.current && !landing.current && waits > 0 && Math.abs((box.current?.scrollTop ?? 0) - sent.current) > 2) return scrolled(waits - 1)
      // (On a way that was called off, as sheets got their size, the browser may have gone on a little.)
      const again = landing.current && Math.abs((box.current?.scrollTop ?? 0) - sent.current) > 2
      landing.current = false
      if (again) return goTo(way.current.to, way.current.down, false)
      going.current = false
      tell()
      // (A hand may have stopped it on its way.)
      see()
    }, 140)
    see()
  }
  const goTo = (number: number, down = 0, smooth = true) => {
    const el = box.current
    const to = clamp(Math.round(number), 1, Math.max(1, count))
    const sheet = sheets()?.[to - 1]
    if (!el || !sheet) return
    way.current = { to, down }
    const moves = !!live.current.spring
    if (moves) {
      aim.current = way.current
      // (It is this sheet that is fitted then.)
      if (fitting.current && to !== measure.current) {
        measure.current = to
        live.current.goal = fit(fitting.current)
      }
    }
    const top = sheet.offsetTop - ROOM.top + down * sheet.offsetHeight
    const soft = smooth && !moves && !still() && Math.abs(top - el.scrollTop) < el.clientHeight * 2.5
    // (A jump in the middle of a smooth way: the browser may add what it went on meanwhile.)
    if (going.current && !soft) landing.current = true
    going.current = !!el.clientHeight
    sent.current = Math.min(top, el.scrollHeight - el.clientHeight)
    if (at.current !== to) {
      at.current = to
      setPage(to)
    }
    // (In a tab that is not shown there is no way to go: it is gone to once it is.)
    missed.current = !el.clientHeight
    if (missed.current) return
    el.scrollTo({ top, left: middle(sheet, el), behavior: soft ? 'smooth' : 'instant' })
    scrolled()
  }
  // A new `page` of yours, and the one it begins with.
  const begun = useRef<GlassPdfDocument | null>(null)
  const begunSrc = useRef(src)
  useLayoutEffect(() => {
    if (!doc || shownOf.current !== src) return
    const first = begun.current !== doc
    if (first && attempt.n && document.activeElement === document.body) box.current?.focus({ preventScroll: true })
    // (The same one again, as after React's Activity had it away: it is read on.)
    const to = first && begunSrc.current !== src && givenPage === undefined ? defaultPage : page
    begun.current = doc
    begunSrc.current = src
    asked.current = to
    if (first) at.current = 1
    const echo = first ? -1 : told.current.findIndex((one) => one.page === to && performance.now() < one.until)
    told.current = first ? [] : told.current.slice(echo + 1)
    if (echo < 0 && to !== at.current && Number.isFinite(to)) return goTo(to, 0, !first)
    if (to !== page) setPage(to)
    see()
  }, [doc, page])

  /** A sheet that has another size than was thought: what is read stays where it is. */
  const sized = (number: number, size: Size) => {
    const was = sizeOf(number)
    if (sizes[number] && Math.abs(was.w - size.w) < 0.5 && Math.abs(was.h - size.h) < 0.5) return
    const el = box.current
    const sheet = sheets()?.[number - 1]
    // (Under the reader's eye or after it, nothing before it moves.)
    if (el && sheet && sheet.offsetTop + sheet.offsetHeight < el.scrollTop + ROOM.top) grown.current += (size.h - was.h) * live.current.scale
    setSizes((all) => ({ ...all, [number]: size }))
  }
  const grown = useRef(0)
  const widest = useRef(0)
  useLayoutEffect(() => {
    // (All of them stand on one middle line: a wider one moves it, and what is read goes with it.)
    const el = box.current
    const wide = Math.max(0, ...Object.values(sizes).map(({ w }) => w))
    const span = (w: number) => Math.max(el?.clientWidth ?? 0, w * live.current.scale + 2 * ROOM.side)
    const by = widest.current ? (span(wide) - span(widest.current)) / 2 : 0
    widest.current = wide
    const moved = by || grown.current
    if (el && by) el.scrollLeft += by
    if (grown.current && box.current) box.current.scrollTop += grown.current
    grown.current = 0
    // (That stopped a smooth way: it goes there at once.)
    if (moved && going.current) {
      goTo(way.current.to, way.current.down, false)
      landing.current = true
    }
    see()
  }, [sizes])

  // ── By hand ──
  const hands = useRef({ byHand, letGo, fit, goTo, zoomTo, see, zoom, find: () => {} })
  useEffect(() => {
    const el = box.current
    if (!el || !doc) return
    const place = (x: number, y: number) => {
      const outer = el.getBoundingClientRect()
      return { x: x - outer.left, y: y - outer.top }
    }
    const scrolls = (event: Event) => {
      if (event.type === 'keydown' ? event.target === el && /^(Arrow|Page|Home|End| )/.test((event as KeyboardEvent).key) : event.type !== 'pointerdown' || (event.target as Element).closest('[data-glass-scroll-bar]')) hands.current.letGo()
    }
    const all = root.current
    for (const type of ['touchmove', 'keydown', 'pointerdown']) all?.addEventListener(type, scrolls, { passive: true })
    const wheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return hands.current.letGo()
      event.preventDefault()
      const px = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaMode === 2 ? event.deltaY * el.clientHeight : event.deltaY
      hands.current.byHand(live.current.goal * Math.exp(-px * (event.ctrlKey && Math.abs(px) < 50 ? WHEEL.pinch : WHEEL.zoom)), place(event.clientX, event.clientY))
    }
    let from: { apart: number; scale: number } | null = null
    const two = (event: TouchEvent) => {
      const [a, b] = [event.touches[0], event.touches[1]]
      return { apart: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), at: place((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2) }
    }
    const touch = (event: TouchEvent) => {
      if (event.touches.length !== 2) return void (from = null)
      if (event.cancelable) event.preventDefault()
      const { apart, at } = two(event)
      if (!from || event.type === 'touchstart') return void (from = { apart: Math.max(1, apart), scale: live.current.scale })
      hands.current.byHand((from.scale * apart) / from.apart, at)
    }
    // Safari on a Mac tells of a trackpad's pinch in events of its own. On a phone they come with the fingers, which are heard already.
    let pinched = 1
    const pinch = (event: Event) => {
      event.preventDefault()
      const { scale: to, clientX, clientY } = event as UIEvent & { scale: number; clientX: number; clientY: number }
      if (event.type === 'gesturechange' && !from) hands.current.byHand((live.current.goal * to) / pinched, place(clientX, clientY))
      pinched = to
    }
    let across = el.clientWidth
    const size = new ResizeObserver(() => {
      if (!el.clientWidth) return
      if (typeof hands.current.zoom !== 'number') {
        const to = hands.current.fit(hands.current.zoom)
        if (Math.abs(to - live.current.goal) > 1e-3) {
          halt()
          live.current.goal = to
          write(to, { x: el.clientWidth / 2, y: 0 })
          clearTimeout(live.current.rest)
          live.current.rest = window.setTimeout(rested, WHEEL.rest)
        }
      }
      // (What is read stays in the middle of another width, beside wider ones too.)
      const sheet = sheets()?.[at.current - 1]
      if (sheet && el.clientWidth !== across) el.scrollLeft = typeof hands.current.zoom === 'number' ? middle(sheet, el) : sheet.offsetLeft - (el.clientWidth - sheet.offsetWidth) / 2
      across = el.clientWidth
      if (missed.current) hands.current.goTo(at.current, 0, false)
      hands.current.see()
      // (Of another height, the bar lies over another place of the sheet.)
      tell()
    })
    size.observe(el)
    el.addEventListener('wheel', wheel, { passive: false })
    for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel'] as const) el.addEventListener(type, touch, { passive: false })
    for (const type of ['gesturestart', 'gesturechange', 'gestureend']) el.addEventListener(type, pinch)
    return () => {
      size.disconnect()
      for (const type of ['touchmove', 'keydown', 'pointerdown']) all?.removeEventListener(type, scrolls)
      el.removeEventListener('wheel', wheel)
      for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel'] as const) el.removeEventListener(type, touch)
      for (const type of ['gesturestart', 'gesturechange', 'gestureend']) el.removeEventListener(type, pinch)
      halt()
      clearTimeout(live.current.rest)
      clearTimeout(live.current.answer)
      clearTimeout(settle.current)
    }
  }, [doc])

  // ── What is looked for ──
  const [finding, setFinding] = useState(false)
  const [query, setQuery] = useState('')
  const [found, setFound] = useState<{ query: string; all: Match[]; done: boolean }>({ query: '', all: [], done: true })
  const [spot, setSpot] = useState(0)
  const field = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (!doc || !finding || !query.trim()) return setFound({ query: '', all: [], done: true })
    let gone = false
    const look = async () => {
      const start = at.current
      const all: Match[] = []
      let shown = performance.now()
      for (let number = 1; number <= doc.numPages; number++) {
        all.push(...matchesIn(number, await read(number).catch(() => []), query))
        if (gone) return
        // (In a long one what has been found so far is there already.)
        if (performance.now() - shown > 200) {
          shown = performance.now()
          setFound({ query, all: [...all], done: false })
        }
      }
      setFound({ query, all, done: true })
      // The first one from here on, and not from the beginning.
      setSpot(Math.max(0, all.findIndex((match) => match.page >= start)))
    }
    const timer = setTimeout(() => void look(), 180)
    return () => {
      gone = true
      clearTimeout(timer)
    }
  }, [doc, finding, query, read])
  const current = found.done ? found.all[spot] : undefined
  useEffect(() => {
    // (The sheet is gone to first: only there are its words, and the place of this one.)
    if (current && (current.page < near.from || current.page > near.to)) goTo(current.page, 0, false)
  }, [current])
  const reveal = (el: Element) => {
    const view = box.current
    if (!view) return
    letGo()
    const [mark, outer] = [el.getBoundingClientRect(), view.getBoundingClientRect()]
    const [foot, side] = [controls ? ROOM.foot : 24, 24]
    if (mark.top > outer.top + 72 && mark.bottom < outer.bottom - foot && mark.left > outer.left + side && mark.right < outer.right - side) return
    view.scrollBy({ top: mark.top - outer.top - outer.height * 0.4, left: mark.left < outer.left + side || mark.right > outer.right - side ? mark.left - outer.left - outer.width / 2 : 0, behavior: still() ? 'instant' : 'smooth' })
  }
  const step = (by: number) => found.all.length && setSpot((spot + by + found.all.length) % found.all.length)
  const openFind = () => {
    setFinding(true)
    requestAnimationFrame(() => (field.current?.focus(), field.current?.select())) // raf-ok: it only waits for the field.
  }
  const closeFind = () => {
    setFinding(false)
    box.current?.focus({ preventScroll: true })
  }
  const byPage = useMemo(() => {
    const all = new Map<number, Match[]>()
    for (const match of found.all) all.set(match.page, [...(all.get(match.page) ?? []), match])
    return all
  }, [found])

  hands.current = { byHand, letGo, fit, goTo, zoomTo, see, zoom, find: openFind }

  const follow = async (dest: unknown) => {
    try {
      const to = typeof dest === 'string' ? await doc?.getDestination?.(dest) : (dest as unknown[])
      if (!doc || !to?.length) return
      // (Where to: a sheet, how it is to be shown, and the place on it, from its left and from its foot.)
      const [where, how, left, up] = to as [number | object, { name?: string } | undefined, unknown, unknown]
      const number = (typeof where === 'number' ? where : ((await doc.getPageIndex?.(where)) ?? 0)) + 1
      const { transform, height } = (await doc.getPage(number)).getViewport({ scale: 1 })
      const top = how?.name === 'XYZ' ? up : how?.name === 'FitH' ? left : null
      goTo(number, typeof top === 'number' ? clamp(point(transform, typeof left === 'number' && how?.name === 'XYZ' ? left : 0, top).y / height) : 0)
      box.current?.focus({ preventScroll: true })
    } catch {
      // (It leads nowhere.)
    }
  }

  // ── The bar ──
  const [typed, setTyped] = useState<string | null>(null)
  const jump = (event: ReactKeyboardEvent) => {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
    // (No form of its own: it may stand in one of yours, which this must not send.)
    event.preventDefault()
    take()
  }
  // (Also as it is left: the number keys of an iPhone have no return, only Done.)
  const take = () => {
    // (In the reader's own digits too.)
    const to = Number([...(typed ?? '')].map((c) => (/\p{Nd}/u.test(c) ? digitOf(c) : c)).join(''))
    setTyped(null)
    if (typed?.trim() && Number.isFinite(to)) goTo(to, 0)
  }
  // (On a sheet of another size it is not that which is fitted: the bar says how large it is, and it can be fitted too.)
  const [being, given] = [sizeOf(clamp(Number.isFinite(page) ? page : 1, 1, Math.max(1, count))), sizeOf(measure.current)]
  const same = (a: number, b: number) => Math.abs(a - b) < 0.01 * b
  const shown = typeof zoom === 'number' || (same(being.w, given.w) && (zoom === 'width' || same(being.h, given.h))) ? zoom : Math.round(scale * 100) / 100
  const percent = new Intl.NumberFormat(locale, { style: 'percent' })
  const zooms = [
    { value: 'width', label: words.fitWidth },
    { value: 'page', label: words.fitPage },
    ...[...new Set([...STEPS, ...(typeof shown === 'number' ? [shown] : [])])]
      .filter((one) => one === shown || (one >= minZoom && one <= maxZoom))
      .sort((a, b) => a - b)
      .map((one) => ({ value: String(one), label: percent.format(one) })),
  ]
  const nextZoom = (way: 1 | -1) => {
    const now = live.current.goal
    const list = way > 0 ? STEPS.filter((one) => one > now + 0.01) : STEPS.filter((one) => one < now - 0.01).reverse()
    setZoom(held(list[0] ?? (way > 0 ? maxZoom : minZoom)))
  }
  const keys = (event: ReactKeyboardEvent) => {
    if (event.defaultPrevented || !doc) return
    if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'f') {
      event.preventDefault()
      return openFind()
    }
    if (event.key === 'Escape' && finding && !event.nativeEvent.isComposing) {
      event.preventDefault()
      event.stopPropagation()
      return closeFind()
    }
    // (In the reader itself: a nought in a field is a nought.)
    if (event.target !== box.current || event.ctrlKey || event.metaKey || event.altKey) return
    if (event.key === '+' || event.key === '=') nextZoom(1)
    else if (event.key === '-' || event.key === '_') nextZoom(-1)
    else if (event.key === '0') choose('width')
    else return
    event.preventDefault()
  }

  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[28px]'
  const height = ownHeight(className) || /(^|\s)!?aspect-/.test(className) ? '' : `h-[32rem] ${holds(className, 'min-h-[32rem]')}`
  const number = clamp(Number.isFinite(page) ? page : 1, 1, Math.max(1, count))
  return (
    <div
      {...rest}
      ref={root}
      data-glass-pdf=""
      data-drawer-no-drag=""
      onKeyDown={(event) => (rest.onKeyDown?.(event), keys(event))}
      className={`not-prose [:where(&)]:relative isolate overflow-clip bg-[#e6e9ec] text-neutral-900 dark:bg-[#1c1d20] dark:text-white ${corners} ${height} ${fills(className)} ${className}`}
    >
      {doc && state === 'there' && (
        <>
          <div ref={box} dir="ltr" role="region" aria-label={label} tabIndex={0} onScroll={() => scrolled()} className={`absolute inset-0 touch-pan-x touch-pan-y overflow-auto overscroll-contain rounded-[inherit] [overflow-anchor:none] ${NO_BARS} ${FOCUS_INSIDE}`}>
            <div className="relative flex w-max min-w-full flex-col items-center gap-3" style={{ padding: `${ROOM.top}px ${ROOM.side}px ${controls ? ROOM.foot : ROOM.top}px` }}>
              {Array.from({ length: count }, (_, i) => (
                <Sheet
                  key={i}
                  document={doc}
                  number={i + 1}
                  size={sizeOf(i + 1)}
                  near={i + 1 >= near.from && i + 1 <= near.to}
                  scale={scale}
                  name={words.sheet(digits(i + 1), digits(count))}
                  errorLabel={words.error}
                  linkLabel={words.link}
                  found={byPage.get(i + 1)}
                  current={current?.page === i + 1 ? current : undefined}
                  sized={sized}
                  words={read}
                  drawn={tell}
                  reveal={reveal}
                  follow={follow}
                />
              ))}
            </div>
          </div>
          <GlassScrollBar />
          {controls && (
            <GlassToolbar aria-label={words.bar} slack={{ y: 64 }} className={`absolute inset-x-3 bottom-3 w-auto justify-items-center ${OVER_PAPER}`}>
              <GlassToolbarGroup label={words.page} priority={Infinity}>
                <GlassToolbarButton label={words.previous} icon={<Glyph name="chevron-up" />} disabled={number <= 1} onSelect={() => goTo(at.current - 1)} />
                <GlassToolbarButton label={words.next} icon={<Glyph name="chevron-down" />} disabled={number >= count} onSelect={() => goTo(at.current + 1)} />
              </GlassToolbarGroup>
              <div className="flex shrink-0 items-center gap-1.5 px-1.5 text-sm whitespace-nowrap tabular-nums">
                <input
                  aria-label={words.page}
                  inputMode="numeric"
                  enterKeyHint="go"
                  autoComplete="off"
                  value={typed ?? digits(number)}
                  onFocus={(event) => event.currentTarget.select()}
                  onChange={(event) => setTyped(event.currentTarget.value)}
                  onKeyDown={jump}
                  onBlur={take}
                  style={{ width: `calc(${Math.max(2, digits(count).length)}ch + 1rem)` }}
                  className="h-7 rounded-full bg-current/10 text-center text-[16px] font-medium outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[#3291FF] sm:text-sm"
                />
                {/* kit-ok: stronger than 70, over white paper in the dark */}
                <span className="opacity-85">{words.of(digits(count))}</span>
              </div>
              <GlassToolbarSelect priority={1} label={words.zoom} options={zooms} value={String(shown)} onValueChange={(value) => choose(value === 'width' || value === 'page' ? value : Number(value))} />
              <GlassToolbarButton priority={2} label={words.find} icon={<Glyph name="search" />} shortcut="mod+f" onSelect={openFind} />
              {actions}
            </GlassToolbar>
          )}
          {finding && (
            <GlassToolbar aria-label={words.find} slack={{ y: 64 }} className={`@container absolute inset-x-3 top-3 w-auto justify-items-end ${OVER_PAPER}`}>
              <div className="flex min-w-0 flex-1 items-center gap-2 ps-3 @max-xs:w-36">
                <Glyph name="search" className="opacity-60 @max-xs:hidden" />
                <input
                  ref={field}
                  type="text"
                  role="searchbox"
                  aria-label={words.find}
                  placeholder={words.find}
                  enterKeyHint="search"
                  value={query}
                  onChange={(event) => setQuery(event.currentTarget.value)}
                  onKeyDown={(event) => {
                    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
                    event.preventDefault()
                    step(event.shiftKey ? -1 : 1)
                  }}
                  className={`${FIELD_TEXT} w-28 @max-xs:min-w-16 @md:w-44`}
                />
                {/* kit-ok: stronger than 70, over white paper in the dark */}
                <span role="status" dir="auto" className="truncate pe-1 text-[13px] tabular-nums opacity-85">
                  {query.trim() && found.query === query ? (found.all.length ? words.match(digits(found.done ? spot + 1 : 1), digits(found.all.length)) : found.done ? words.noMatch : '') : ''}
                </span>
              </div>
              <GlassToolbarGroup priority={Infinity} label={words.find}>
                <GlassToolbarButton label={words.previousMatch} icon={<Glyph name="chevron-up" />} disabled={!found.all.length} onSelect={() => step(-1)} />
                <GlassToolbarButton label={words.nextMatch} icon={<Glyph name="chevron-down" />} disabled={!found.all.length} onSelect={() => step(1)} />
                <GlassToolbarButton label={words.close} icon={<Glyph name="close" />} onSelect={closeFind} />
              </GlassToolbarGroup>
            </GlassToolbar>
          )}
        </>
      )}
      {/* A hairline round it, over the sheets that go by. */}
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] inset-ring inset-ring-black/8 dark:inset-ring-white/8" />
      {!(doc && state === 'there') && (
        <div className="absolute inset-0 grid place-items-center overflow-auto p-4">
          {none ? (
            <GlassEmptyState title={words.empty} />
          ) : state === 'locked' || state === 'wrong' ? (
            <Locked words={words} wrong={state === 'wrong'} attempt={attempt.n} onOpen={(password) => setAttempt((old) => ({ n: old.n + 1, password }))} />
          ) : state === 'error' ? (
            <GlassEmptyState kind="error" title={words.error} actions={<GlassEmptyStateAction onClick={() => setAttempt((old) => ({ n: old.n + 1 }))}>{words.retry}</GlassEmptyStateAction>} />
          ) : (
            <GlassSpinner size="lg" label={words.loading} delay={300} />
          )}
        </div>
      )}
    </div>
  )
}

/** The value of a digit, whichever script it is of: they stand in tens, each from its own zero. */
const digitOf = (c: string) => {
  let zero = c.codePointAt(0)!
  while (/\p{Nd}/u.test(String.fromCodePoint(zero - 1)) && c.codePointAt(0)! - zero < 9) zero--
  return String(c.codePointAt(0)! - zero)
}

/** On the engine's frame. raf-ok: without WebGL2 there is no engine and no glass, and the sheets still have to grow. */
function drive(step: (dt: number) => boolean) {
  const engine = getGlassEngine()
  if (engine) return engine.drive(step)
  let last = performance.now()
  let id = requestAnimationFrame(function frame(time) {
    const dt = Math.max(0, (time - last) / 1000)
    last = time
    if (step(dt)) id = requestAnimationFrame(frame)
  })
  return () => cancelAnimationFrame(id)
}

function Locked({ words, wrong, attempt, onOpen }: { words: Required<GlassPdfViewerLabels>; wrong: boolean; attempt: number; onOpen: (password: string) => void }) {
  const [password, setPassword] = useState('')
  const asked = useRef<HTMLDivElement>(null)
  const send = () => password && onOpen(password)
  // (Refused, it is asked for again where it was written.)
  useEffect(() => {
    if (wrong) asked.current?.querySelector('input')?.focus()
  }, [wrong, attempt])
  return (
    <div
      ref={asked}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' || event.nativeEvent.isComposing || !(event.target instanceof HTMLInputElement)) return
        event.preventDefault()
        send()
      }}
      className="flex w-full max-w-72 flex-col items-center gap-3 text-center"
    >
      <p role="status" className="text-[17px] leading-6 font-semibold">{words.passwordTitle}</p>
      <GlassPasswordInput aria-label={words.password} placeholder={words.password} autoComplete="off" value={password} onValueChange={setPassword} aria-invalid={wrong || undefined} className="w-full" />
      {wrong && (
        <p role="alert" className="text-[13px] font-medium text-red-700 dark:text-red-300">
          {words.wrongPassword}
        </p>
      )}
      <GlassSoftButton size="lg" variant="solid" onClick={send}>
        {words.open}
      </GlassSoftButton>
    </div>
  )
}

export default GlassPdfViewer
