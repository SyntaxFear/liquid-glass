'use client'

// GlassChart — numbers as a picture, plain and quiet, with one thing of glass on it: a reading glass.
// Point at the chart, touch it or reach it with Tab, and a clear lens rides along the line to the nearest
// point, with what it says on a small pane beside it, its digits rolling as it goes.
//
//   <GlassLineChart
//     aria-label="Nights booked"
//     data={months}                                   // [{ month: '2026-01-01', nights: 214 }, …]
//     x="month"
//     series={[{ key: 'nights', label: 'Nights' }]}
//   />
//   <GlassAreaChart … />                              // the same, filled down to zero (`stacked`)
//   <GlassBarChart … stacked horizontal />            // side by side, on top of each other, lying down
//   <GlassDonutChart data={[{ label: 'Direct', value: 412 }, …]} aria-label="Where guests come from" />
//   <GlassSparkline data={[3, 5, 4, 8]} />            // a line the size of a word, for a table or a tile
//
// `x` says what a row is of: a name, a number, or a day ("2026-10-16", with a time or without; a Date
// too), which stands as far from the next as it is in time. `series` are the numbers of a row to draw,
// up to six in colours of their own; a value that is missing (null) leaves a gap. The scale stands on
// round numbers, bars and areas begin at zero, and `format` writes them all (Intl's options, or yours).
// GlassChart itself is the frame of the first three: the scale, the lines behind, the names, the legend,
// the reading glass and a table of it all for a screen reader. Draw in it yourself with `children`, over
// a `mark` of its own (a target across a line) or without one.
// The colours are told apart in light and dark, with the common kinds of colour blindness too, and never
// stand alone: lines have a dash each, and there is a legend. The marks are SVG; the glass is there only while it
// is read with. Values that change go to their new place on a spring. GlassSparkline is an SVG and no
// script at all, so there may be hundreds.
// Needs UI SDK's packages, which the page's language (glass-dates.ts) and GlassEmptyState are built on.
// Under reduced motion nothing travels: marks fade in, and the lens is at each point at once. Without
// WebGL2 the lens is a plain ring, and the pane a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { Fragment, memo, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode, type RefObject, type SVGAttributes } from 'react'

import { clamp, getGlassEngine, SPRINGS, stepSpring, type Spring } from './engine'
import { GlassCard } from './glass-card'
import { areaPath, barPath, dotsPath, heightAt, isMoment, linePath, niceTicks, onRing, placeOf, slicePath, spaced, tickFormat, timeWords, type GlassChartCurve, type TimeWords } from './glass-chart-scale'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { GlassLayer, type GlassOptics } from './glass-layer'
import { zoomOf } from './controls/shared'
import { FOCUS, LINE, PANES, POP, QUIET, ROW_CORNERS, SLIDE, still, useValue, fills, ownHeight, across, ownWidth, type GlassTone } from './glass-parts'
import { SURFACE_CARD } from './glass-surface'

// ── What it is told ─────────────────────────────────────────────────────────

export type { GlassChartCurve }
/** The six a chart takes by itself, in this order (blue, orange, teal, purple, pink, gold), and three with a meaning: green and red for good and bad, neutral for the rest. */
export type GlassChartTone = GlassTone | 'teal' | 'purple' | 'pink' | 'gold'

export type GlassChartSeries<Row> = {
  /** The field of a row that holds the number. */
  key: keyof Row & string
  /** Its name, in the legend, beside the value and in the table. Default: the key. */
  label?: string
  /** Its colour. Default: the next of the six. Say it where series come and go, so that each keeps its own. */
  tone?: GlassChartTone
  /** A colour of your own, any CSS colour, in place of a `tone`. */
  color?: string
}

/** Where things are in the drawing, in px, for what you draw yourself. (On a `horizontal` chart `x` runs down and `y` across.) */
export type GlassChartPlot = {
  left: number
  right: number
  top: number
  bottom: number
  /** The place of a row. */
  x: (index: number) => number
  /** The place of a value. */
  y: (value: number) => number
}

export type Words = {
  /** How numbers are written: the options of Intl.NumberFormat (`{ style: 'currency', currency: 'EUR' }`), or a function. The numbers of the scale are shortened by themselves (`€12K`). */
  format?: Intl.NumberFormatOptions | ((value: number) => string)
  /** The language of numbers and dates, as `en-GB`. Default: the page's (`<html lang>`). */
  locale?: string
}
export type Active = {
  /** The row that is being read, by its place in `data`, or null for none (yours to keep, with `onActiveChange`): two charts can be read together. */
  active?: number | null
  /** The row that is being read at first. Default null. */
  defaultActive?: number | null
  /** Runs with the row as the reading glass comes to it, and with null as it goes. */
  onActiveChange?: (index: number | null) => void
}

export type GlassChartProps<Row> = {
  /** The rows, in the order they stand along the axis. */
  data: Row[]
  /** The numbers of a row to draw. */
  series: GlassChartSeries<Row>[]
  /** What a row is of: the name of a field, or a function of the row. A name, a number, a day as "2026-10-16" (with a time or without) or a Date. */
  x: (keyof Row & string) | ((row: Row) => string | number | Date)
  /** What GlassChart draws: `line`, `area` or `bar`; without it, only your `children`. */
  mark?: 'line' | 'area' | 'bar'
  /** Areas and bars: one series on top of the other, for parts of a whole. Default false. */
  stacked?: boolean
  /** Bars lie down, one row under the other, with room for long names. Default false. */
  horizontal?: boolean
  /** Lines and areas: `smooth`, and never past a point, or `straight` from one to the next. Default `smooth`. */
  curve?: GlassChartCurve
  /** What the sum of a row is called ("Total"): it then stands under the values and in the table, as a `stacked` chart may want. */
  totalLabel?: string
  /** What the rows are of, over the first column of the table a screen reader has ("Month"). */
  xLabel?: string
  /** How a row's name is written, under the axis and over its values. Default: as it is; a date by the page's language, as short as it can be. */
  xFormat?: (x: string | number | Date) => string
  /** The scale takes in at least this value (0 for a line that should stand on zero). It never cuts the data. */
  min?: number
  /** The scale takes in at least this value (100 for shares). */
  max?: number
  /** How tall the drawing is with its axis, in px. Default 240. */
  height?: number
  /** The names of the series over the drawing. Default: where there is more than one. */
  legend?: boolean
  /** What is said when there is nothing to draw. Default `Nothing here`. */
  empty?: ReactNode
  /** SVG of your own over the marks, from where things are: a line across at a target, a label. */
  children?: (plot: GlassChartPlot) => ReactNode
  /** On the whole: its width (that of its place by default). */
  className?: string
} & Words &
  Active &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export type GlassLineChartProps<Row> = Omit<GlassChartProps<Row>, 'mark' | 'stacked' | 'horizontal'>
export type GlassAreaChartProps<Row> = Omit<GlassChartProps<Row>, 'mark' | 'horizontal'>
export type GlassBarChartProps<Row> = Omit<GlassChartProps<Row>, 'mark' | 'curve'>

export type GlassChartSlice = {
  /** Its name. */
  label: string
  /** Its size. One that is zero or less takes no room. */
  value: number
  /** Its colour. Default: the next of the six. */
  tone?: GlassChartTone
  /** A colour of your own, in place of a `tone`. */
  color?: string
}

export type GlassDonutChartProps = {
  /** The parts, the largest first. Up to six: put the small ones together as one. */
  data: GlassChartSlice[]
  /** The word under the sum in the middle. Default `Total`. */
  totalLabel?: string
  /** How large the ring is, in px. Default 200. */
  height?: number
  /** The names, values and shares beside the ring. Default true. */
  legend?: boolean
  /** What is said when there is nothing to draw. Default `Nothing here`. */
  empty?: ReactNode
  className?: string
} & Words &
  Active &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export type GlassSparklineProps = {
  /** The values, one after the other; null leaves a gap. */
  data: (number | null | undefined)[]
  /** Its colour. Default `blue`. */
  tone?: GlassChartTone
  /** A colour of your own, in place of a `tone`. */
  color?: string
  /** Filled down to its foot. Default false. */
  area?: boolean
  /** A dot on the last value. Default true. */
  dot?: boolean
  /** The value its foot stands for. Default: the lowest there is. Say `min` and `max` where several are compared. */
  min?: number
  /** The value its top stands for. Default: the highest there is. */
  max?: number
  /** Its size; 96 by 32 px by default (`h-8 w-24`). */
  className?: string
} & Omit<SVGAttributes<SVGSVGElement>, 'children' | 'className' | 'color' | 'min' | 'max'>

// ── Colours ─────────────────────────────────────────────────────────────────

/**
 * Not the kit's TONE: its green and orange are 2.2:1 on white, and a thin line needs 3:1. These have it on
 * a page, a panel and the docs' grey (blue, the kit's own, is 2.98:1 there). The six are checked against
 * each other, every pair and not only neighbours, for protan and deutan eyes (OKLab ΔE 8.7 at the least,
 * Machado 2009) and for the rest (16.7). Change one and check all of them again. On glass they go by its
 * tone and not by the page's, as every colour of the kit does.
 */
const INKS: Record<GlassChartTone, string> = {
  blue: '[--glass-chart-ink:#0088ff] dark:[--glass-chart-ink:#0091ff] [[data-glass-tone=light]_&]:[--glass-chart-ink:#0088ff] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#0091ff]',
  orange: '[--glass-chart-ink:#ea5202] dark:[--glass-chart-ink:#d45003] [[data-glass-tone=light]_&]:[--glass-chart-ink:#ea5202] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#d45003]',
  teal: '[--glass-chart-ink:#008f90] dark:[--glass-chart-ink:#0ab4ac] [[data-glass-tone=light]_&]:[--glass-chart-ink:#008f90] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#0ab4ac]',
  purple: '[--glass-chart-ink:#6d2ff1] dark:[--glass-chart-ink:#6f49e4] [[data-glass-tone=light]_&]:[--glass-chart-ink:#6d2ff1] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#6f49e4]',
  pink: '[--glass-chart-ink:#fe1f9d] dark:[--glass-chart-ink:#e40e80] [[data-glass-tone=light]_&]:[--glass-chart-ink:#fe1f9d] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#e40e80]',
  gold: '[--glass-chart-ink:#7f5404] dark:[--glass-chart-ink:#b99a12] [[data-glass-tone=light]_&]:[--glass-chart-ink:#7f5404] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#b99a12]',
  green: '[--glass-chart-ink:#1a8f46] dark:[--glass-chart-ink:#2fb457] [[data-glass-tone=light]_&]:[--glass-chart-ink:#1a8f46] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#2fb457]',
  red: '[--glass-chart-ink:#e0322f] dark:[--glass-chart-ink:#ef4b4b] [[data-glass-tone=light]_&]:[--glass-chart-ink:#e0322f] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#ef4b4b]',
  neutral: '[--glass-chart-ink:#77777e] dark:[--glass-chart-ink:#8e8f98] [[data-glass-tone=light]_&]:[--glass-chart-ink:#77777e] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#8e8f98]',
}
const SIX: GlassChartTone[] = ['blue', 'orange', 'teal', 'purple', 'pink', 'gold']
/** Lines beside each other have a dash each, in the same order. (Their ends are round, which adds 2 px to every stroke.) */
export const DASHES = [undefined, '7 6', '0 5', '14 6', '10 6 0 6', '3 5']
export const INK = 'var(--glass-chart-ink)'

export type Ink = { className: string; style?: CSSProperties }
/** The colour of the one at `i`: yours, or the next of the six. From the seventh on it is grey: a colour that comes round again would say that two are one. */
export const inkOf = ({ tone, color }: { tone?: GlassChartTone; color?: string }, i: number): Ink => ({
  className: INKS[tone ?? SIX[i] ?? 'neutral'],
  style: color ? ({ '--glass-chart-ink': color } as CSSProperties) : undefined,
})

// ── Sizes and motion ────────────────────────────────────────────────────────

/** Room over the highest line for half of its number, at the end for half of the lens, and under the drawing for the names. */
const ROOM = { top: 8, end: 14, names: 24 }
/** A bar is no thicker than this, and stands 2 px from the next, beside it or on top of it. */
const BAR = { most: 32, gap: 2, corner: 6, fill: 0.66 }
/** The lens on a line, the pane over several, and how far a pane reaches past a group of bars: beside it, over the scale and under its foot. */
export const LENS = { round: 56, slim: 32, beside: 12, over: 10, under: 6 }
/**
 * On a line the lens is the kit's `clear` glass, which bends most of what is in it. A bar or a part of a
 * ring would be there twice, and a dash be a line, so a pane bends at a narrow rim only and shows the
 * rest as it is; on a ring it shows that a fifth larger.
 */
export const RIM: GlassOptics = { bendMode: 'bezel', bendDepth: 0.22, refraction: 0.8, rimShine: 0.8, dispersion: 0.4, light: 0.35, fresnel: 0.4, inner: 0, shadow: 0.6 }
export const LOUPE: GlassOptics = { ...RIM, bendDepth: 0.35, refraction: 1, zoom: 1.2 }
/** (There are no words on it, so it need not answer what is behind it.) */
const PLAIN = { adaptive: false }
/** In a pane that opens (Dialog's, Popover's) glass sees nothing of what the pane holds, for that is left out of every picture of the page. There the picture is of the drawing alone. */
const IN_PANE = `:is(${PANES}) :has(> [data-glass-reading])`
/** And the lens is told the colour of such a pane, which is glass and has none to be read. (Clipped to letters, of which there are none, it is never seen.) kit-ok: the greys of the panes themselves. */
const PANE_GROUND =
  'bg-clip-text [:is([role=dialog],[role=alertdialog],[data-slot=hover-card-content],[data-glass-popup])_&]:bg-[#f7f7f9] dark:[:is([role=dialog],[role=alertdialog],[data-slot=hover-card-content],[data-glass-popup])_&]:bg-[#070809] [[data-glass-tone=light]:is([role=dialog],[role=alertdialog],[data-slot=hover-card-content],[data-glass-popup])_&]:bg-[#f7f7f9] [[data-glass-tone=dark]:is([role=dialog],[role=alertdialog],[data-slot=hover-card-content],[data-glass-popup])_&]:bg-[#070809]'
/** Between the lens and the pane with the values, and as far as that may reach past the chart. */
const BESIDE = 12
/** The least there is between the two. */
const CLOSE = 4
/** As wide as this the pane may be where half of the chart is less, and one side of the lens has the room (px). */
const PANE = 240
/** Values on their way: Sheet's spring, which lands 1% past its place. */
const VALUES = { omega: 16, zeta: 0.82 }
/** A line is drawn from its first point to its last. */
export const DRAW = { duration: 600, easing: 'cubic-bezier(0.2,0.8,0.2,1)' }

export const real = (v: unknown) => {
  const n = typeof v === 'string' && v.trim() ? Number(v) : v
  return typeof n === 'number' && Number.isFinite(n) ? n : NaN
}

/** What `same` looks into: a plain record. (A date, an element or a thing of a class is only the same as itself.) */
const plain = (v: unknown) => !!v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype && !('$$typeof' in v)
/** Whether two lists, or two records of lists, say the same. */
const same = (a: unknown, b: unknown): boolean => {
  if (Object.is(a, b)) return true
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((v, i) => same(v, b[i]))
  return plain(a) && plain(b) && same(Object.entries(a as object), Object.entries(b as object))
}
/** The last one, while the new one says the same: a list written in place is a new one on every render. */
export function useSame<T>(value: T): T {
  const last = useRef(value)
  if (!same(last.current, value)) last.current = value
  return last.current
}

/** How wide the drawing's place is, the way its text runs, its font and whether that has come; null on the server and while hydrating. */
type Place = { width: number; rtl: boolean; font: string; come: boolean }
export function usePlace(ref: RefObject<HTMLElement | null>) {
  const [place, setPlace] = useState<Place | null>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      const { direction, fontFamily: font, paddingLeft, paddingRight } = getComputedStyle(el)
      const width = el.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight)
      if (width <= 0) return
      const next = { width, rtl: direction === 'rtl', font, come: document.fonts.status === 'loaded' }
      setPlace((was) => (same(was, next) ? was : next))
    }
    measure()
    document.fonts.ready.then(measure)
    const size = new ResizeObserver(measure)
    size.observe(el)
    // (The page can go over to a language that runs the other way: as wide as before.)
    const turned = new MutationObserver(measure)
    turned.observe(document.documentElement, { subtree: true, attributeFilter: ['dir'] })
    return () => {
      size.disconnect()
      turned.disconnect()
    }
  }, [ref])
  return place
}

let pen: CanvasRenderingContext2D | null = null
/** How wide a label of 12 px is. (`even`: with figures that are all as wide as a 0, `tabular-nums`, which a canvas does not know. The Arabic ones are nearly as wide as their 3; as they stand the 0 is a dot.) */
export function widthOf(text: string, font: string, even = true) {
  pen ??= document.createElement('canvas').getContext('2d')
  if (!pen) return text.length * 7
  pen.font = `12px ${font}`
  return Math.ceil(pen.measureText(even ? text.replace(/\d/g, '0').replace(/[٠-٩۰-۹]/g, '٣') : text).width)
}

/** How the page writes a label in `el`: large letters take more room than small ones. */
export function writtenIn(el: HTMLElement | null, locale?: string) {
  const how = el ? getComputedStyle(el).textTransform : 'none'
  return (text: string) => (how === 'uppercase' ? text.toLocaleUpperCase(locale) : how === 'capitalize' ? text.replace(/(^|\s)\S/g, (letter) => letter.toLocaleUpperCase(locale)) : text)
}

/** Whether a quarter of it has been on screen, or as much of the screen has been filled by it. */
export function useSeen(ref: RefObject<HTMLElement | null>) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const come: IntersectionObserverCallback = (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      setSeen(true)
      stop()
    }
    // (Of one that is much taller than the window there is never a quarter: it is seen once it reaches the middle.)
    const watches = [new IntersectionObserver(come, { threshold: 0.25 }), new IntersectionObserver(come, { rootMargin: '-25% 0px' })]
    const stop = () => watches.forEach((watch) => watch.disconnect())
    for (const watch of watches) watch.observe(el)
    return stop
  }, [ref])
  return seen
}

/** Lists of numbers by name, in px or in turns: where the marks are, or should be. */
export type Tracks = Record<string, number[]>

/**
 * The marks on their way: what is painted goes from where it is to `goal` on a spring, whatever it was
 * doing. A list that has more or fewer numbers than before starts from the shape the last one had, a new
 * one from `born`. (`look` is what else changes the outlines.) A new `place` (the chart is wider now), reduced motion and no engine put them there at once.
 */
export function useMoves(goal: Tracks | null, born: Tracks | null, look: string, place: unknown, seen: boolean, paint: (now: Tracks) => void, landed: () => void) {
  const own = useRef({ springs: {} as Record<string, Spring[]>, place: undefined as unknown, seen: false, release: null as (() => void) | null })
  const latest = useRef({ goal, paint, landed })
  latest.current = { goal, paint, landed }
  useLayoutEffect(() => {
    const me = own.current
    if (!goal) {
      // (Emptied on the way: the drive ends by itself, and the next plan begins one of its own.)
      me.release?.()
      me.release = null
      return
    }
    const engine = getGlassEngine()
    const first = seen && !me.seen
    const jump = !seen || !engine || still() || (!first && me.place !== place)
    me.place = place
    me.seen = seen
    const next: Record<string, Spring[]> = {}
    for (const [name, to] of Object.entries(goal)) {
      const was = first ? undefined : me.springs[name]
      const from = born?.[name] ?? to
      next[name] = to.map((x, i) => {
        if (jump) return { x, v: 0 }
        if (!was?.length) return { x: from[i], v: 0 }
        if (was.length === to.length) return was[i].x === was[i].x ? was[i] : { x, v: 0 }
        const at = to.length > 1 ? (i / (to.length - 1)) * (was.length - 1) : 0
        const [a, b] = [was[Math.floor(at)].x, was[Math.ceil(at)].x]
        const old = a + (b - a) * (at % 1)
        return { x: name === 'x' || old !== old ? x : old, v: 0 }
      })
    }
    me.springs = next
    const show = () => latest.current.paint(Object.fromEntries(Object.entries(me.springs).map(([name, springs]) => [name, springs.map((s) => s.x)])))
    const land = () => {
      me.release?.()
      me.release = null
      latest.current.landed()
    }
    show()
    if (jump) return land()
    me.release ??= engine.drive((dt) => {
      const to = latest.current.goal
      if (!me.release || !to) return false
      let moving = false
      for (const [name, springs] of Object.entries(me.springs))
        springs.forEach((s, i) => {
          const x = to[name]?.[i] ?? NaN
          if (x !== x) s.x = x
          else if ((s.x !== x || s.v !== 0) && stepSpring(s, x, VALUES, Math.min(dt, 1 / 30))) moving = true
        })
      show()
      if (!moving) land()
      return moving
    })
  }, [goal, born, look, place, seen])
  useEffect(() => {
    const me = own.current
    return () => {
      me.release?.()
      me.release = null
    }
  }, [])
}

/**
 * The lines of the scale and the names on it go with the marks: with other numbers the ones that stay slide
 * to where they are now, and a new one fades in. (What it is told is the layout: a new `place` puts them there at once, as the marks.)
 */
export function useAxis(axis: RefObject<HTMLElement | null>, layout: unknown, place: unknown, lying: boolean, landed: () => void) {
  const own = useRef<{ place: unknown; lying: boolean; spots: Map<HTMLElement, { x: number; y: number; run?: Animation }> } | null>(null)
  const latest = useRef(landed)
  latest.current = landed
  useLayoutEffect(() => {
    const last = own.current
    own.current = null
    if (!axis.current || !layout) return
    const all = [...axis.current.children] as HTMLElement[]
    // (All are read before any is moved.)
    const spots = new Map(all.map((el) => [el, { x: el.offsetLeft, y: el.offsetTop, run: undefined as Animation | undefined }]))
    own.current = { place, lying, spots }
    if (!last || last.place !== place || still() || !getGlassEngine()) return
    const froms = all.map((el) => {
      // (Lying down, or up again, the lines run the other way: they are others.)
      const was = last.lying === lying && last.spots.get(el)
      if (!was) return null
      const { m41, m42 } = was.run?.playState === 'running' ? new DOMMatrix(getComputedStyle(el).transform) : { m41: 0, m42: 0 }
      return { was, x: was.x + m41, y: was.y + m42 }
    })
    let run: Animation | undefined
    all.forEach((el, i) => {
      const from = froms[i]
      const spot = spots.get(el)!
      if (!from) return void (run = el.animate({ opacity: [0, 1] }, SLIDE))
      const [x, y] = [from.x - spot.x, from.y - spot.y]
      from.was.run?.cancel()
      if (Math.abs(x) + Math.abs(y) >= 1) run = spot.run = el.animate({ transform: [`translate(${x}px, ${y}px)`, 'none'] }, SLIDE)
    })
    run?.finished.then(() => latest.current(), () => {})
  }, [axis, layout, place, lying])
}

// ── Reading ─────────────────────────────────────────────────────────────────

/** Another chart, or a slider of the page: what is read may be moved with it. */
const SLIDER = '[role=slider],[type=range],[data-slot=slider]'

type Reading = {
  /** The row that is read, or null. */
  active: number | null
  set: (index: number | null) => void
  /** The next step is the arrow keys', not a finger's. */
  keyed: RefObject<boolean>
  /** For the element over the drawing that takes the pointer and the keys. */
  props: HTMLAttributes<HTMLDivElement> & { ref: RefObject<HTMLDivElement | null> }
}

/**
 * Which row is read: by a pointer over the drawing, a finger on it (it stays when the finger has gone,
 * until the next touch elsewhere, and a finger that scrolls the page reads nothing), or the keys of a
 * slider. `stops` are the rows that hold a value, `find` the row at a point of the drawing.
 */
export function useReading(root: RefObject<HTMLElement | null>, { active: given, defaultActive = null, onActiveChange, yours = given !== undefined }: Active & { /** What is read is the page's to say: it stays where that puts it. */ yours?: boolean }, stops: number[], down: boolean, find: (x: number, y: number) => number | null, says: (index: number) => string): Reading {
  const [value, setValue] = useValue(given, defaultActive, onActiveChange)
  const active = value !== null && stops.includes(value) ? value : null
  const area = useRef<HTMLDivElement>(null)
  const keyed = useRef(false)
  const last = useRef(0)
  if (active !== null) last.current = active
  const touch = useRef<{ x: number; y: number; timer: number; rested: boolean } | null>(null)
  /** It is read here, and not only in a chart beside it. */
  const here = useRef(false)
  const own = useRef<number | null>(null)
  // (What the page has put there since, with a slider of its own, is not read here.)
  here.current = own.current !== null && own.current === value
  const set = (index: number | null) => {
    // (What was told last may not be drawn yet: gone again before that, it is told all the same.)
    const told = own.current
    own.current = index
    here.current = index !== null
    if (index !== value || index !== told) setValue(index)
  }

  const read = (x: number, y: number) => {
    // (The drawing's own box: what is pressed may reach a little past it, with room for the ring of the focus.)
    const el = area.current?.parentElement
    const box = el?.getBoundingClientRect()
    if (!el || !box) return false
    keyed.current = false
    // (In a box that is drawn smaller, as a preview, the pointer's px are not the drawing's.)
    const index = find((x - box.left) / zoomOf(el), (y - box.top) / zoomOf(el))
    set(index)
    return index !== null
  }
  const letGo = () => {
    clearTimeout(touch.current?.timer)
    touch.current = null
  }
  useEffect(() => letGo, [])
  // (A finger that has rested on it reads whichever way it then goes: round a ring that is up and down as well. Only here can the page still be told not to scroll with it.)
  useEffect(() => {
    const el = root.current
    if (!el) return
    const onMove = (event: TouchEvent) => {
      if (touch.current?.rested && event.cancelable) event.preventDefault()
    }
    el.addEventListener('touchmove', onMove, { passive: false })
    return () => el.removeEventListener('touchmove', onMove)
  }, [root])

  const reading = active !== null
  const close = useRef(set)
  close.current = set
  useEffect(() => {
    if (!reading) return
    const onDown = (event: Event) => {
      if (!root.current?.contains(event.target as Node) && (here.current || (!yours && !(event.target as Element).closest?.(SLIDER)))) close.current(null)
    }
    document.addEventListener('pointerdown', onDown, { passive: true })
    return () => document.removeEventListener('pointerdown', onDown)
  }, [reading, root])
  // With the last value what was under the pointer is gone too, and nothing says that the pointer has left it.
  const none = !stops.length
  useEffect(() => {
    if (none && here.current) close.current(null)
  }, [none])

  const step = (to: number) => {
    keyed.current = true
    set(stops[clamp(to, 0, stops.length - 1)])
  }
  const place = Math.max(0, stops.indexOf(last.current))
  return {
    active,
    set,
    keyed,
    props: {
      ref: area,
      role: 'slider',
      tabIndex: 0,
      'aria-orientation': down ? 'vertical' : 'horizontal',
      'aria-valuemin': 1,
      'aria-valuemax': stops.length,
      'aria-valuenow': place + 1,
      'aria-valuetext': stops.length ? says(stops[place]) : undefined,
      onPointerDown: (event: PointerEvent) => {
        const { clientX: x, clientY: y } = event
        if (event.pointerType !== 'touch') return read(x, y)
        letGo()
        // (A finger that rests, or goes sideways, reads. One that goes up or down is taken away by the browser, to scroll.)
        const finger = { x, y, rested: false, timer: window.setTimeout(() => void (finger.rested = read(x, y)), 140) }
        touch.current = finger
      },
      onPointerMove: (event: PointerEvent) => {
        const { clientX: x, clientY: y } = event
        const from = touch.current
        if (event.pointerType === 'touch' && !(from && (active !== null || Math.abs(x - from.x) > Math.max(6, Math.abs(y - from.y))))) return
        clearTimeout(from?.timer)
        read(x, y)
      },
      onPointerUp: (event: PointerEvent) => {
        if (touch.current) read(event.clientX, event.clientY)
        letGo()
      },
      onPointerCancel: () => {
        letGo()
        set(null)
      },
      onPointerLeave: (event: PointerEvent) => {
        if (event.pointerType !== 'touch') set(null)
      },
      onFocus: (event) => {
        if (active === null && event.currentTarget.matches(':focus-visible')) step(place)
      },
      onBlur: (event) => (here.current || !event.relatedTarget?.closest(SLIDER)) && set(null),
      onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.ctrlKey || event.metaKey || event.altKey || !stops.length) return
        if (event.key === 'Escape') {
          if (active === null) return
          event.preventDefault()
          event.stopPropagation()
          return set(null)
        }
        const on = getComputedStyle(event.currentTarget).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
        const tenth = Math.max(1, Math.round(stops.length / 10))
        const by = { ArrowUp: down ? -1 : 1, ArrowDown: down ? 1 : -1, ArrowLeft: -1, ArrowRight: -1, [on]: 1, PageUp: down ? -tenth : tenth, PageDown: down ? tenth : -tenth, Home: -Infinity, End: Infinity }[event.key]
        if (!by) return
        event.preventDefault()
        // (The first key after it was put away brings it back where it was.)
        step(active === null && Number.isFinite(by) ? place : place + by)
      },
    },
  }
}

/** Where the lens is, and how high the points in it are (`dots`), or where they are both ways (with `xs`). With a size it is as large as that, and goes to it on its spring. `side`: where the values rather stand, after it (1) or before it (-1), if there is room. `large`: it may leave no room beside it, and then they stand under it, or over it. */
export type Spot = { x: number; y: number; dots?: number[]; xs?: number[]; width?: number; height?: number; side?: 1 | -1; large?: boolean }

/**
 * The reading glass: a clear lens at `where(at)`, and beside it the values on the glass of every small
 * surface that opens (Tooltip's). `at` is a place along a line or a ring, so the lens goes along that
 * and never across. Its glass keeps a picture of the page with room around it, and reads from that.
 */
export function ReadingGlass({
  open,
  at,
  across = 0,
  where,
  width,
  height,
  corners,
  room,
  lying = false,
  rtl = false,
  ring = false,
  dots = [],
  mark,
  optics,
  keyed,
  follow,
  least = 0,
  level = false,
  children,
}: {
  open: boolean
  at: number
  /** Where places lie side by side and under each other (a grid): the second number, which goes on its own spring. */
  across?: number
  where: (at: number, across: number) => Spot
  width: number
  height: number
  corners: string
  /** The drawing's own size. */
  room: { width: number; height: number }
  /** The lens lies across the whole drawing (a row of `horizontal` bars): the values stand under it. */
  lying?: boolean
  rtl?: boolean
  /** `at` is in turns: it takes the short way round. */
  ring?: boolean
  /** The colours of the points in it. */
  dots?: Ink[]
  /** Stands in the middle of the lens, on the glass. */
  mark?: ReactNode
  /** The rim of its own that it has; without it, it is the kit's `clear` glass. */
  optics?: GlassOptics
  keyed: RefObject<boolean>
  /** Is given what puts it in its place again, for when the line under it moves. */
  follow: RefObject<(() => void) | null>
  /** What its values cannot do without, in px: where half of the drawing is less, they come over the lens before a number is cut. */
  least?: number
  /** The values stand level with the lens however high it is, and not at the top beside one as high as the drawing. */
  level?: boolean
  children?: ReactNode
}) {
  const lens = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const own = useRef({ at: null as Spring | null, across: { x: across, v: 0 }, x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, wide: { x: width, v: 0 }, tall: { x: height, v: 0 }, side: rtl ? -1 : 1, spare: 0, release: null as (() => void) | null })
  const latest = useRef({ at, across, where, width, height, room, lying, rtl, level })
  latest.current = { at, across, where, width, height, room, lying, rtl, level }

  // How far its glass may be drawn past the chart: what reaches past the window would let a phone drag the page sideways.
  const wrap = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = wrap.current
    const look = () => {
      const box = el?.parentElement?.getBoundingClientRect()
      if (!el || !box) return
      // (Nor past a box that scrolls or cuts: a sheet's body, a table.)
      let [left, right] = [0, document.documentElement.clientWidth]
      for (let at = el.parentElement; at && at !== document.body; at = at.parentElement) {
        if (getComputedStyle(at).overflowX === 'visible') continue
        const from = at.getBoundingClientRect().left + at.clientLeft
        ;[left, right] = [Math.max(left, from), Math.min(right, from + at.clientWidth)]
      }
      const reach = clamp(Math.min(box.left - left, right - box.right), 0, 64)
      el.style.setProperty('--glass-chart-reach', `${reach}px`)
      own.current.spare = Math.min(BESIDE, reach)
    }
    look()
    // (What it stands in may still be on its way: a page that slides in.)
    const later = [400, 1000].map((ms) => setTimeout(look, ms))
    return () => later.forEach(clearTimeout)
  }, [room.width, at])

  useLayoutEffect(() => {
    const me = own.current
    /** Where the pane with the values goes: beside the lens, on the side it was on while there is room; level with a round lens, and at the top beside a tall one. */
    const beside = () => {
      const { at, across, where, room, lying, rtl } = latest.current
      const { x, y, width = latest.current.width, height = latest.current.height, side = me.side, large } = where(at, across)
      me.side = side
      const w = card.current?.offsetWidth ?? 0
      const h = card.current?.offsetHeight ?? 0
      if (lying) {
        const under = y + height / 2 + BESIDE
        // (Over it where there is no room under it; but not past the top, where a chart at the head of a page would lose it.)
        const over = y - height / 2 - BESIDE - h
        return { x: clamp(room.width * (rtl ? 1 / 3 : 2 / 3) - w / 2, 0, room.width - w), y: under + h > room.height && over >= 0 ? over : under }
      }
      // (Where neither side has all the room it comes closer to the lens, by as much as its widest may.)
      const right = Math.min(x + width / 2 + BESIDE, room.width + me.spare - w)
      const left = Math.max(x - width / 2 - BESIDE - w, -me.spare)
      // (Its width is told in whole px, so one that just fits may be said to be a px too wide.)
      if (me.side > 0 ? right < x + width / 2 + CLOSE - 1 : left + w > x - width / 2 - CLOSE + 1) me.side = -me.side
      // (On no side of a round one there is room for a wide pane: over it or under it there may be.)
      if (latest.current.height <= latest.current.width && (me.side > 0 ? right < x + width / 2 + CLOSE - 1 : left + w > x - width / 2 - CLOSE + 1)) {
        const [under, over] = [y + height / 2 + BESIDE, y - height / 2 - BESIDE - h]
        const fits = under + h <= room.height
        // (On one that fills nearly all there is they stand on it, at its foot: past the drawing a Dialog or a Popover would cut them off.)
        if (large && !fits && over < 0 && w + 2 * BESIDE <= width && h + 4 * BESIDE <= height) return { x: rtl ? x - width / 2 + BESIDE : x + width / 2 - BESIDE - w, y: y + height / 2 - BESIDE - h }
        if (large || fits || over >= 0) return { x: clamp(x - w / 2, 0, Math.max(0, room.width - w)), y: fits ? under : over >= 0 ? over : Math.max(0, room.height - h) }
      }
      return { x: me.side > 0 ? right : left, y: !latest.current.level && latest.current.height > latest.current.width ? 0 : clamp(y - h / 2, 0, Math.max(0, room.height - h)) }
    }
    const put = () => {
      const { at, where } = latest.current
      const spot = where(me.at?.x ?? at, me.across.x)
      const [width, height] = [me.wide.x, me.tall.x]
      if (lens.current) {
        const host = lens.current.firstElementChild as HTMLElement | null
        if (host && spot.width) Object.assign(host.style, { width: `${width.toFixed(2)}px`, height: `${height.toFixed(2)}px` })
        lens.current.style.transform = `translate3d(${(spot.x - width / 2).toFixed(2)}px,${(spot.y - height / 2).toFixed(2)}px,0)`
        lens.current.querySelectorAll<HTMLElement>('[data-dot]').forEach((dot, i) => {
          const y = spot.dots?.[i] ?? NaN
          const x = spot.xs ? (spot.xs[i] ?? NaN) - spot.x : 0
          dot.style.opacity = y === y && x === x ? '' : '0'
          if (y === y && x === x) dot.style.transform = x ? `translate(${x.toFixed(2)}px, ${(y - spot.y).toFixed(2)}px)` : `translateY(${(y - spot.y).toFixed(2)}px)`
        })
      }
      if (card.current) card.current.style.transform = `translate3d(${me.x.x.toFixed(2)}px,${me.y.x.toFixed(2)}px,0)`
      for (const part of [lens.current, card.current]) part?.firstElementChild?.dispatchEvent(new Event('glass-measure'))
    }
    const engine = getGlassEngine()
    const first = !me.at
    me.at ??= { x: at, v: 0 }
    if (ring) me.at.x = at + ((((me.at.x - at + 0.5) % 1) + 1) % 1) - 0.5
    const aim = beside()
    /** How large it is to be. */
    const size = () => {
      const { at, across, where } = latest.current
      const { width = latest.current.width, height = latest.current.height } = where(at, across)
      return { width, height }
    }
    const resize = () => {
      const { width, height } = size()
      me.wide = { x: width, v: 0 }
      me.tall = { x: height, v: 0 }
    }
    // (One size for all places: it has it at once.)
    if (first || !engine || still() || !where(at, across).width) resize()
    if (first || !engine || still()) {
      me.release?.()
      me.release = null
      Object.assign(me, { at: { x: at, v: 0 }, across: { x: across, v: 0 }, x: { x: aim.x, v: 0 }, y: { x: aim.y, v: 0 } })
    } else {
      me.release ??= engine.drive((dt) => {
        if (!me.release || !me.at) return false
        const spring = keyed.current ? SPRINGS.slide : SPRINGS.drag
        const to = beside()
        const each = Math.min(dt, 1 / 30)
        const moving = [stepSpring(me.at, latest.current.at, spring, each), stepSpring(me.across, latest.current.across, spring, each), stepSpring(me.x, to.x, spring, each), stepSpring(me.y, to.y, spring, each), stepSpring(me.wide, size().width, spring, each), stepSpring(me.tall, size().height, spring, each)].some(Boolean)
        put()
        if (!moving) me.release = null
        return moving
      })
    }
    follow.current = () => {
      if (!me.release) {
        const to = beside()
        me.x.x = to.x
        me.y.x = to.y
        resize()
      }
      put()
    }
    put()
  }, [at, across, width, height, room.width, room.height, lying, rtl, ring, keyed, follow])
  // (The figures in it roll, and are wider or narrower at the end: it keeps its place beside the lens, and inside.)
  useEffect(() => {
    const size = new ResizeObserver(() => follow.current?.())
    if (card.current) size.observe(card.current)
    return () => size.disconnect()
  }, [follow])

  useEffect(() => {
    const me = own.current
    return () => {
      follow.current = null
      me.release?.()
      me.release = null
    }
  }, [follow])

  const leaves = open ? undefined : ''
  // (Half of the chart is what the pane has beside a lens in the middle, and so everywhere, for it is not to change its width under the pointer. On a phone that cuts names: there it takes what the wider side has.)
  const spot = where(at, across)
  const half = (room.width - (spot.width ?? width)) / 2
  const most = spot.large ? Math.min(PANE, room.width) : Math.max(half, Math.min(PANE, half + Math.abs(spot.x - room.width / 2)))
  return (
    <div ref={wrap} aria-hidden data-glass-skip="" data-glass-reading="" className="pointer-events-none absolute inset-0 z-1 -mx-(--glass-chart-reach) overflow-x-clip px-(--glass-chart-reach) select-none">
      <div className="relative h-full">
        <div ref={lens} className={`absolute top-0 left-0 ${PANE_GROUND}`}>
          <div
            data-glass-host=""
            data-ending-style={leaves}
            className={`border border-black/20 bg-white/10 shadow-sm dark:border-white/35 dark:bg-white/5 ${corners} ${POP} origin-center! starting:scale-[0.8] starting:opacity-0`}
            style={{ width, height }}
          >
            <GlassLayer backdrop={IN_PANE} surface={optics ? 'liquid' : 'clear'} tint={0} look={PLAIN} optics={optics} swell={false} slack={{ x: 128, y: height > width ? 0 : 96, fixedWidth: true }} restHeight={optics && LENS.round} />
            {dots.map((ink, i) => (
              <span
                key={i}
                data-dot=""
                style={ink.style}
                className={`absolute top-1/2 left-1/2 -mt-[5px] -ml-[5px] size-2.5 rounded-full border-2 border-white bg-(--glass-chart-ink) dark:border-[#1c1d20] ${ink.className}`}
              />
            ))}
            {mark}
          </div>
        </div>
        {children && (
          <div ref={card} className="absolute top-0 left-0 w-max" style={{ minWidth: least ? Math.min(least + 26, room.width) : undefined, maxWidth: lying ? room.width : `calc(${most - CLOSE}px + min(${BESIDE}px, var(--glass-chart-reach)))` }}>
            <GlassCard
              {...SURFACE_CARD}
              slack={{ x: 96, y: 48 }}
              data-ending-style={leaves}
              className={`group/glass relative rounded-[16px] px-3 py-2 text-[13px] leading-5 font-medium overflow-visible! ${POP} origin-center! starting:scale-[0.92] starting:opacity-0`}
            >
              {children}
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * For a lens over a thing that is itself on its way (new data, a branch that folds): it goes from thing to thing on its own
 * springs, and along with the one it is on, without a frame between them. `now` is where that one is seen. Gives where the lens
 * is to go and, for every place on that way, how far it is off by then.
 */
export function useRide(key: unknown, goal: { x: number; y: number } | null, now: (key: unknown) => { x: number; y: number } | null) {
  const own = useRef({ key: null as unknown, base: { x: 0, y: 0 }, off: { x: 0, y: 0 } })
  const shift = () => {
    const { key, base, off } = own.current
    const at = now(key) ?? base
    return { x: off.x + at.x - base.x, y: off.y + at.y - base.y }
  }
  if (goal && key !== own.current.key) {
    const off = own.current.key === null ? { x: 0, y: 0 } : shift()
    own.current = { key, base: now(key) ?? goal, off }
  } else if (!goal && own.current.key !== null) own.current = { key: null, base: { x: 0, y: 0 }, off: { x: 0, y: 0 } }
  const { base, off } = own.current
  return { at: base.x - off.x, across: base.y - off.y, shift }
}

/** The row that is read, and for the 150 ms in which the glass goes the last one that was. */
export function useLinger(active: number | null) {
  const [last, setLast] = useState(active)
  if (active !== null && active !== last) setLast(active)
  useEffect(() => {
    if (active !== null || last === null) return
    const id = setTimeout(() => setLast(null), 150)
    return () => clearTimeout(id)
  }, [active, last])
  return active ?? last
}

/** What a series looks like, beside its name: a piece of its line, or a spot of its colour. */
export const Sample = ({ ink, dash, line }: { ink: Ink; dash?: string; line: boolean }) =>
  line ? (
    <svg aria-hidden viewBox="0 0 22 8" style={ink.style} className={`me-2 h-2 w-[22px] shrink-0 ${ink.className}`}>
      <path d="M1.5 4h19" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" strokeDasharray={dash} />
    </svg>
  ) : (
    <span aria-hidden style={ink.style} className={`me-2 size-2.5 shrink-0 rounded-[3px] bg-(--glass-chart-ink) forced-color-adjust-none ${ink.className}`} />
  )

/** One value on the pane: a number alone, or after whose it is. */
export const Value = ({ name, sample, value, text, least }: { name?: string; sample?: ReactNode; value: number; text: string; least: number }) => (
  <p className="flex items-center">
    {name && (
      <>
        {sample}
        <span dir="auto" className="min-w-0 truncate opacity-70">{name}</span>
        {/* (Where the pane has no room to spare, this goes before a letter of the name does.) */}
        <span className="w-5 min-w-1 grow shrink-[99999]" />
      </>
    )}
    <span className={`font-semibold tabular-nums ${name ? 'text-end' : 'text-[15px]'}`} style={{ minWidth: least }}>
      {value === value ? <GlassCounter follow value={value} text={text} /> : '–'}
    </span>
  </p>
)

/** The same numbers as a table, for whoever does not see the drawing. */
export const Sheet = memo(function Sheet({ caption, corner, heads, names, cells }: { caption?: string; corner?: string; heads?: string[]; names: string[]; cells: string[][] }) {
  return (
    <div data-glass-skip="" className="sr-only">
      <table>
        {caption && <caption>{caption}</caption>}
        {heads && (
          <thead>
            <tr>
              {corner ? <th scope="col">{corner}</th> : <td />}
              {heads.map((head, i) => (
                <th key={i} scope="col">
                  {head}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {names.map((name, i) => (
            <tr key={i}>
              <th scope="row">{name}</th>
              {cells[i].map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
})

/** Writes a value: your way, or by the language, with the digits it needs where it is tiny and as a power of ten where it is huge. */
export function useNumbers(format: Words['format'], locale: string) {
  const given = typeof format === 'function' ? format : JSON.stringify(format)
  return useMemo(() => {
    if (typeof given === 'function') return { say: given, options: null }
    const options: Intl.NumberFormatOptions = given ? JSON.parse(given) : {}
    const plain = new Intl.NumberFormat(locale, options)
    const small = new Intl.NumberFormat(locale, { maximumSignificantDigits: 3 })
    const far = new Intl.NumberFormat(locale, { maximumSignificantDigits: 4, notation: 'scientific' })
    const say = (value: number) => {
      const size = Math.abs(value)
      if (given || size === 0 || (size >= 1e-2 && size < 1e15)) return plain.format(value)
      return (size < 1e-5 || size >= 1e15 ? far : small).format(value)
    }
    return { say, options }
  }, [given, locale])
}

/** How shares are written. What is nearly nothing is not nothing, and what is nearly all is not all. */
export function usePercent(locale: string) {
  return useMemo(() => {
    const [whole, tenths, tiny] = [{ maximumFractionDigits: 0 }, { maximumFractionDigits: 1 }, { maximumSignificantDigits: 1 }].map((digits) => new Intl.NumberFormat(locale, { style: 'percent', ...digits }))
    return (share: number) => (share !== share ? '' : (share > 0 && share < 0.001 ? tiny : share < 0.1 || (share > 0.99 && share < 1) ? tenths : whole).format(share))
  }, [locale])
}

/**
 * Tells the glass over the drawing that it is another one now. Glass keeps the picture it has of an SVG
 * until the SVG's own colour or size changes (dom-snapshot.ts), so its colour, which none of the marks
 * wears, turns by a tenth of a per cent; and what makes glass look again at the box it is in is a scroll.
 */
export function pictureAgain(svg: SVGSVGElement | null) {
  if (!svg) return
  svg.style.color = svg.style.color ? '' : 'color-mix(in srgb, currentColor 99.9%, transparent)'
  svg.parentElement?.dispatchEvent(new Event('scroll'))
}

// ── The frame, and what is drawn on two axes ────────────────────────────────

type Rows = {
  /** The series, by key: where its marks are goes by that, so that one that comes or goes moves no other to its place. */
  keys: string[]
  /** Their numbers, one list a series; NaN where one is missing. */
  values: number[][]
  /** Their names under the axis. */
  names: string[]
  /** Where they stand themselves (numbers, moments), or null where they are only names. */
  places: number[] | null
  /** The rows that begin a month or a day, and its name. */
  turns: TimeWords['turns']
}
type Shape = Required<Pick<GlassChartProps<object>, 'stacked' | 'horizontal' | 'height'>> &
  Pick<GlassChartProps<object>, 'mark' | 'min' | 'max'> & {
    /** Each row has a band of its own, as bars have, though the scale need not begin at zero. */
    bands?: boolean
  }

/** What the rows are of: their names under the axis and over their values, and where they stand if they are numbers or dates. (`here`: this is the visitor's own page by now, not the server's.) */
export function useNames<Row extends object>(data: Row[], x: GlassChartProps<Row>['x'], xFormat: GlassChartProps<Row>['xFormat'], locale: string, here: boolean) {
  // (A Date is a moment, and which day that is depends on where one is: the server and the first render say it in UTC.)
  return useSame(
    useMemo(() => {
      const raw = data.map((row) => (typeof x === 'function' ? x(row) : (row[x] as string | number | Date)))
      const moments = raw.map(placeOf)
      const told = moments.every((at): at is number => at !== null && at === at)
      const places = told && data.length > 0 && raw.every((at) => (typeof at === 'number') === (typeof raw[0] === 'number')) ? (moments as number[]) : null
      const time = places && typeof raw[0] !== 'number' && !xFormat ? timeWords(places, locale, !(here && raw.some(isMoment))) : null
      const write = xFormat ?? String
      return {
        names: time && places ? places.map(time.short) : raw.map(write),
        long: time && places ? places.map(time.long) : raw.map(write),
        places,
        turns: time ? time.turns : [],
      }
    }, [data, x, xFormat, locale, here]),
  )
}

/** Without decimals, whatever was asked for. */
export const WHOLE: Intl.NumberFormatOptions = { minimumFractionDigits: 0, maximumFractionDigits: 0, minimumSignificantDigits: undefined, maximumSignificantDigits: undefined }

/** Where everything is, in px. (The axis the rows stand along is `x`, the values' is `y`: a `horizontal` chart lies on its side.) */
export function layOut({ keys, values, names, places, turns }: Rows, { mark, bands = mark === 'bar', stacked, horizontal, height, min, max }: Shape, { width, rtl, font }: Place, { say, options }: ReturnType<typeof useNumbers>, locale: string) {
  // What stands on what: a value on zero, or in a pile on the ones before it, up or down.
  const piles = names.map(() => [0, 0])
  const spans = values.map((list) =>
    list.map((v, i) => {
      if (!stacked) return [v === v ? 0 : NaN, v]
      // (An area has no holes in it: what is missing adds nothing.)
      if (v !== v && mark === 'bar') return [NaN, NaN]
      const side = v < 0 ? 1 : 0
      const from = piles[i][side]
      piles[i][side] += v || 0
      return [from, piles[i][side]]
    }),
  )

  // The scale.
  let lo = Infinity
  let hi = -Infinity
  for (const list of spans)
    for (const [, to] of list) {
      if (to < lo) lo = to
      if (to > hi) hi = to
    }
  // (What has a band and is no bar is a price, or the like: it stands where it is, with room on both sides if it never moved.)
  if (lo === hi && bands && !mark) {
    const room = Math.abs(lo) * 0.02 || 1
    lo -= room
    hi += room
  }
  // (A line stands on zero as well, unless all of it is so far up that zero would press it flat.)
  const flat = lo === hi || mark === 'area' || mark === 'bar'
  if (flat || (!bands && lo < hi / 2)) lo = Math.min(lo, 0)
  if (flat || (!bands && hi > lo / 2)) hi = Math.max(hi, 0)
  // (An end that is no number, 0 / 0, is none.)
  if (real(min) < lo) lo = real(min)
  if (real(max) > hi) hi = real(max)
  if (!(hi > lo)) hi = lo + 1
  const counts = !options?.style && values.every((list) => list.every((v) => v !== v || Number.isInteger(v)))
  const { ticks, step } = niceTicks(lo, hi, clamp(Math.floor((horizontal ? width * 0.7 : height - ROOM.names) / 48), 1, 4), counts)
  const short = options && new Intl.NumberFormat(locale, { ...options, ...tickFormat(ticks, step, options.style) })
  // (Zero is 0, not 0E0.)
  const nought = options && new Intl.NumberFormat(locale, { ...options, ...WHOLE })
  const lines = ticks.map((value) => ({ value, text: (value === 0 ? nought : short)?.format(value) ?? say(value) }))

  // The room at the start for what is written there, and the drawing beside it.
  const widest = (texts: string[]) => texts.reduce((most, text) => Math.max(most, widthOf(text, font)), 0)
  const start = horizontal ? Math.min(width * 0.36, widest(names) + 1) + 12 : widest(lines.map(({ text }) => text)) + 10
  const end = bands && !horizontal ? 0 : ROOM.end
  const left = rtl ? end : start
  const right = Math.max(left + 1, width - (rtl ? start : end))
  const top = horizontal ? 0 : ROOM.top
  // (Under bars, names too long for one line take two, if the longest word has room: none is cut in the middle.)
  const wide = (right - left) / names.length
  const twice = bands && !horizontal && wide >= 44 && widest(names) + 10 > wide && widest(names.flatMap((name) => name.split(/\s+/))) <= wide - 2
  const bottom = Math.max(top + 1, height - ROOM.names - (twice ? 14 : 0))

  const y = (value: number) => {
    const share = (value - ticks[0]) / (ticks[ticks.length - 1] - ticks[0])
    return !horizontal ? bottom - share * (bottom - top) : rtl ? right - share * (right - left) : left + share * (right - left)
  }
  // Bars have a band each; points stand from end to end, as far apart as what they are of.
  const long = horizontal ? bottom - top : right - left
  const band = long / names.length
  const from = places ? Math.min(...places) : 0
  const span = places ? Math.max(...places) - from : names.length - 1
  const xs = names.map((_, i) => {
    const along = bands ? (i + 0.5) * band : span > 0 ? (((places ? places[i] : i) - from) / span) * long : long / 2
    return horizontal ? top + along : rtl ? right - along : left + along
  })

  const beside = stacked ? 1 : Math.max(1, values.length)
  const gap = Math.min(BAR.gap, (band * 0.2) / beside)
  const thick = Math.max(0.5, Math.min(BAR.most, (band * BAR.fill - gap * (beside - 1)) / beside))

  // Where the marks go, and where bars and areas come up from.
  const goal: Tracks = { x: xs }
  const born: Tracks = { x: xs }
  const grows = Math.sign(y(1) - y(0))
  spans.forEach((list, s) => {
    goal[`base ${keys[s]}`] = list.map(([base]) => y(base))
    // (A value that is there is a px tall at least: only zero is nothing.)
    goal[`top ${keys[s]}`] = list.map(([base, tip]) => (mark === 'bar' && tip !== base && Math.abs(y(tip) - y(base)) < 1 ? y(base) + grows * Math.sign(tip - base) : y(tip)))
    born[`base ${keys[s]}`] = born[`top ${keys[s]}`] = list.map(([base]) => (base === base ? y(0) : NaN))
  })
  /** In a pile only the outermost has round corners, and the others leave a gap over them. */
  const outer = values.map((list, s) => list.map((v, i) => !stacked || !values.slice(s + 1).some((other) => other[i] && other[i] > 0 === v > 0)))

  // The names along the axis: as many as there is room for, or only where a month or a year begins.
  const middle = (i: number, text: string) => clamp(xs[i], widthOf(text, font) / 2, Math.max(width - widthOf(text, font) / 2, 0))
  const pick = (items: { i: number; text: string }[]) =>
    spaced(items.map((_, k) => k), (k) => middle(items[k].i, items[k].text), (k) => widthOf(items[k].text, font), long).map((k) => ({ i: items[k].i, text: items[k].text, at: middle(items[k].i, items[k].text) }))
  const all = names.map((text, i) => ({ i, text, at: xs[i] }))
  let labels = all.filter(({ i }) => i % Math.ceil(18 / band) === 0)
  if (!horizontal && !twice) {
    labels = pick(all)
    if (labels.length < all.length && turns.length > 2) {
      // (Every month, or every quarter, half or whole year.)
      const kept = [0, 1, 2, 3].map((level) => turns.filter((turn) => turn.level >= level)).filter((some) => some.length > 1)
      labels = pick(kept.find((some) => pick(some).length === some.length) ?? kept[kept.length - 1])
    }
  }
  return { width, height, rtl, font, left, right, top, bottom, start, lines, labels, column: twice ? wide - 2 : undefined, y, xs, goal, born, outer, band, thick, gap, group: thick * beside + gap * (beside - 1) }
}

type AxisLayout = Pick<ReturnType<typeof layOut>, 'width' | 'rtl' | 'top' | 'bottom' | 'start' | 'lines' | 'labels' | 'column' | 'y'>
/** The lines of the scale with their numbers, and the names under them, each with a direction of its own: right to left the minus of -20 would stand behind it. (`upright`: lines that way too, where the names are a scale as well: what it says, and where.) */
export const Axis = ({ of, layout, horizontal = false, upright = [] }: { of: RefObject<HTMLDivElement | null>; layout: AxisLayout; horizontal?: boolean; upright?: { value: number; at: number }[] }) => (
  <div ref={of} aria-hidden className="absolute inset-0 text-xs leading-4 whitespace-nowrap tabular-nums">
    {layout.lines.map(({ value, text }) => {
      const at = Math.round(layout.y(value))
      // With values on both sides of it, nought has to be told from the lines around it
      const line = value === 0 && layout.lines.some((one) => one.value < 0) ? 'bg-current/30' : LINE
      // (Fragments: glass does not look for a line inside an element that has no size.)
      return horizontal ? (
        <Fragment key={value}>
          <span className={`absolute w-px ${line}`} style={{ left: at, top: layout.top, height: layout.bottom - layout.top }} />
          <span className={`absolute -translate-x-1/2 ${QUIET}`} style={{ left: at, top: layout.bottom + 8 }}>
            <bdi>{text}</bdi>
          </span>
        </Fragment>
      ) : (
        <Fragment key={value}>
          <span className={`absolute h-px ${line}`} style={{ top: at, left: layout.rtl ? 0 : layout.start, width: layout.width - layout.start }} />
          <span className={`absolute start-0 -translate-y-1/2 text-end ${QUIET}`} style={{ top: at, width: layout.start - 10 }}>
            <bdi>{text}</bdi>
          </span>
        </Fragment>
      )
    })}
    {upright.map(({ value, at }) => (
      <span key={`x ${value}`} className={`absolute w-px ${value === 0 && upright.some((one) => one.value < 0) ? 'bg-current/30' : LINE}`} style={{ left: Math.round(at), top: layout.top, height: layout.bottom - layout.top }} />
    ))}
    {layout.labels.map(({ i, text, at }) =>
      horizontal ? (
        <span key={i} className="absolute start-0 -translate-y-1/2 truncate" style={{ top: at, width: layout.start - 12 }}>
          {text}
        </span>
      ) : (
        <span key={i} className={`absolute -translate-x-1/2 ${QUIET} ${layout.column ? 'line-clamp-2 text-center leading-[14px] whitespace-normal wrap-break-word' : ''}`} style={{ left: at, top: layout.bottom + 8, width: layout.column }}>
          <bdi>{text}</bdi>
        </span>
      ),
    )}
  </div>
)

export function GlassChart<Row extends object>({
  data,
  series,
  x,
  mark,
  stacked = false,
  horizontal: lying = false,
  curve = 'smooth',
  xLabel,
  totalLabel,
  xFormat,
  format,
  locale: ownLocale,
  min,
  max,
  height = 240,
  legend = series.length > 1,
  empty = 'Nothing here',
  active,
  defaultActive,
  onActiveChange,
  children,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassChartProps<Row>) {
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const place = usePlace(room)
  const seen = useSeen(room)
  const numbers = useNumbers(format, locale)
  const { say } = numbers

  const lines = mark === 'line' || mark === 'area'
  const horizontal = lying && !lines

  const keys = useSame(series.map(({ key }) => key as string))
  const values = useSame(useMemo(() => series.map(({ key }) => data.map((row) => real(row[key]))), [data, series]))
  const { names, long, places, turns } = useNames(data, x, xFormat, locale, !!place)
  const stops = useMemo(() => names.flatMap((_, i) => (values.some((list) => list[i] === list[i]) ? i : [])), [names, values])
  const some = stops.length > 0
  const layout = useMemo(
    () => (place && some ? layOut({ keys, values, names, places, turns }, { mark, stacked, horizontal, height, min, max }, place, numbers, locale) : null),
    [keys, values, names, places, turns, mark, stacked, horizontal, height, min, max, place, numbers, locale, some],
  )
  const inks = series.map(inkOf)
  const dash = (i: number) => (lines && !stacked && series.length > 1 ? DASHES[i % DASHES.length] : undefined)

  // The marks: React has the elements, and their outlines are written here, on the engine's frame while they move.
  const shown = useRef<Tracks>({})
  const follow = useRef<(() => void) | null>(null)
  const paint = (now: Tracks) => {
    shown.current = now
    if (!layout) return
    svg.current?.querySelectorAll('[data-mark]').forEach((path) => {
      const [kind, s] = (path as SVGElement).dataset.mark?.split(' ') ?? []
      const tops = now[`top ${keys[+s]}`] ?? []
      const bases = now[`base ${keys[+s]}`] ?? []
      const { thick, gap, group, outer } = layout
      const bars = () =>
        tops.map((tip, i) => {
          const from = now.x[i] - group / 2 + (stacked ? 0 : +s * (thick + gap))
          // (The gap in a pile is taken from the foot of the upper one, if it is tall enough to spare it.)
          const lift = stacked && Math.abs(bases[i] - layout.y(0)) > 0.5 && Math.abs(tip - bases[i]) > 2 * gap ? Math.sign(tip - bases[i]) * gap : 0
          return barPath(from, from + thick, bases[i] + lift, tip, outer[+s]?.[i] ? BAR.corner : 0, !horizontal)
        })
      path.setAttribute('d', kind === 'line' ? linePath(now.x, tops, curve) : kind === 'dots' ? dotsPath(now.x, tops) : kind === 'area' ? areaPath(now.x, tops, bases, curve) : bars().join(''))
    })
    follow.current?.()
  }
  const goal = useSame(layout?.goal ?? null)
  const born = useSame(mark === 'bar' && layout ? layout.born : null)
  useMoves(goal, born, `${mark} ${curve} ${stacked} ${JSON.stringify(inks)}`, place, seen, paint, () => pictureAgain(svg.current))

  const axis = useRef<HTMLDivElement>(null)
  useAxis(axis, layout, place, horizontal, () => pictureAgain(svg.current))

  // A line is drawn from its first point on, once, as it comes into sight; bars come up from the axis (useMoves), and anything fades in where it cannot do that.
  const ready = seen && !!layout
  useLayoutEffect(() => {
    const el = svg.current
    if (!ready || !layout || !el || (mark === 'bar' && !still() && getGlassEngine())) return
    const { width, left, right, rtl } = layout
    const shut = rtl ? `inset(-8px -16px -8px ${right}px)` : `inset(-8px ${width - left}px -8px -16px)`
    const run = el.animate(lines && !still() ? { clipPath: [shut, 'inset(-8px -16px -8px -16px)'] } : { opacity: [0, 1] }, lines && !still() ? DRAW : { duration: 250, easing: 'ease-out' })
    run.onfinish = () => pictureAgain(el)
    return () => run.cancel()
  }, [ready])

  const near = (px: number, py: number) => {
    const at = horizontal ? py : px
    return stops.reduce((best, i) => (Math.abs((layout?.xs[i] ?? 0) - at) < Math.abs((layout?.xs[best] ?? 0) - at) ? i : best), stops[0])
  }
  const name = (s: number) => series[s].label ?? series[s].key
  const sum = (i: number) => values.reduce((all, list) => all + (list[i] || 0), 0)
  const reading = useReading(root, { active, defaultActive, onActiveChange }, stops, horizontal, (px, py) => (layout ? near(px, py) : null), (i) =>
    `${long[i]}: ${[...values.flatMap((list, s) => (list[i] === list[i] ? (series.length > 1 ? `${name(s)} ${say(list[i])}` : say(list[i])) : [])), ...(totalLabel ? [`${totalLabel} ${say(sum(i))}`] : [])].join(', ')}`,
  )
  const last = useLinger(reading.active)
  const read = last !== null && last < names.length ? last : null

  const single = lines && series.length === 1
  /** How wide the pane is over one row: no wider than what the row has, unless that is too thin to be a pane. */
  const across = mark === 'bar' && layout ? Math.max(LENS.slim, Math.min(layout.group + 2 * (horizontal ? LENS.under : LENS.beside), layout.band)) : LENS.slim
  const where = (at: number): Spot => {
    if (!layout) return { x: 0, y: 0 }
    const { left, right, top, bottom } = layout
    if (horizontal) return { x: (left + right) / 2, y: at }
    const middle = (top - LENS.over + bottom + LENS.under) / 2
    if (!lines) return { x: at, y: middle }
    const dots = values.map((list, s) => (stacked || (read !== null && list[read] === list[read]) ? heightAt(shown.current.x ?? [], shown.current[`top ${keys[s]}`] ?? [], at, curve) : NaN))
    return { x: at, y: single ? dots[0] : middle, dots }
  }
  const cells = useSame(
    useMemo(
      () =>
        names.map((_, i) => {
          const row = values.map((list) => list[i])
          return [...row.map((v) => (v === v ? say(v) : '')), ...(totalLabel ? [say(row.reduce((all, v) => all + (v || 0), 0))] : [])]
        }),
      [names, values, say, totalLabel],
    ),
  )
  const heads = useSame([...series.map((_, s) => name(s)), ...(totalLabel ? [totalLabel] : [])])
  // The pane is as wide as its longest name and number, so that it stands still while they change.
  const roomy = useMemo(() => {
    const longest = (texts: string[]) => texts.reduce((most, text) => (text.length > most.length ? text : most), '')
    // (The names are 12 px, the numbers 13 and heavier.)
    return place ? { name: widthOf(longest(long), place.font, false), value: Math.ceil(widthOf(longest(cells.flat()), place.font) * 1.16) } : { name: 0, value: 0 }
  }, [long, cells, place])
  const caption = label ?? (labelledBy ? undefined : series.map((_, s) => name(s)).join(', '))

  return (
    <div ref={root} className={`not-prose [:where(&)]:relative min-w-0 ${fills(className)} [:where(&)]:text-start ${className}`} {...rest}>
      {legend && some && (
        <ul aria-hidden className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] leading-5">
          {series.map(({ key }, s) => (
            <li key={key} className="flex min-w-0 items-center">
              <Sample ink={inks[s]} dash={dash(s)} line={lines && !stacked} />
              <span dir="auto" className="min-w-0 truncate">{name(s)}</span>
            </li>
          ))}
        </ul>
      )}
      <div ref={room} className="relative isolate" style={{ height }}>
        {!some && <div className="grid h-full place-items-center">{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>}
        {layout && (
          <>
            <Axis of={axis} layout={layout} horizontal={horizontal} />
            <svg ref={svg} aria-hidden width={layout.width} height={height} fontSize={12} className="absolute inset-0 overflow-visible print:opacity-100!" style={{ opacity: ready ? undefined : 0, fontFamily: layout.font }}>
              {/* (Its font is written on it: the glass over it draws the words of an SVG in no other.) */}
              {mark &&
                series.map(({ key }, s) => (
                  <g key={key} {...inks[s]}>
                    {mark === 'bar' && <path data-mark={`bar ${s}`} fill={INK} />}
                    {mark === 'area' && <path data-mark={`area ${s}`} fill={INK} fillOpacity={stacked ? 0.3 : 0.12} />}
                    {lines && <path data-mark={`line ${s}`} fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash(s)} />}
                    {lines && <path data-mark={`dots ${s}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
                  </g>
                ))}
              {children?.({ left: layout.left, right: layout.right, top: layout.top, bottom: layout.bottom, x: (index) => layout.xs[index], y: layout.y })}
            </svg>
            <div {...reading.props} data-drawer-no-drag="" data-carousel-no-drag="" aria-label={caption} aria-labelledby={labelledBy} className={`absolute inset-0 touch-pan-y rounded-[8px] select-none [-webkit-touch-callout:none] ${FOCUS} focus-visible:outline-offset-8!`} />
            {read !== null && (
              <ReadingGlass
                open={reading.active !== null}
                at={layout.xs[read]}
                where={where}
                width={single ? LENS.round : horizontal ? layout.right - layout.left + 2 * LENS.beside : across}
                height={single ? LENS.round : horizontal ? across : layout.bottom - layout.top + LENS.over + LENS.under}
                corners={mark === 'bar' ? 'rounded-[14px]' : 'rounded-full'}
                room={{ width: layout.width, height }}
                lying={horizontal}
                rtl={layout.rtl}
                dots={lines ? inks : undefined}
                optics={single ? undefined : RIM}
                keyed={reading.keyed}
                follow={follow}
              >
                <p className="text-xs leading-4 opacity-70" style={{ minWidth: Math.min(roomy.name, layout.width / 2 - 80) }}>
                  {long[read]}
                </p>
                {series.map(({ key }, s) => (
                  <Value key={key} name={series.length > 1 ? name(s) : undefined} sample={<Sample ink={inks[s]} dash={dash(s)} line={lines && !stacked} />} value={values[s][read]} text={say(values[s][read])} least={roomy.value} />
                ))}
                {totalLabel && <Value name={totalLabel} value={sum(read)} text={say(sum(read))} least={roomy.value} />}
              </ReadingGlass>
            )}
          </>
        )}
      </div>
      {some && <Sheet caption={caption} corner={xLabel} heads={heads} names={long} cells={cells} />}
    </div>
  )
}

/** What changes from one point to the next, usually with time: a line a series. */
export function GlassLineChart<Row extends object>(props: GlassLineChartProps<Row>) {
  return <GlassChart {...props} mark="line" />
}

/** The same with what is under the line filled, down to zero: how much there is of it. `stacked` puts one series on the other. */
export function GlassAreaChart<Row extends object>(props: GlassAreaChartProps<Row>) {
  return <GlassChart {...props} mark="area" />
}

/** Sizes beside each other: a bar a value, in groups where there are more series, or `stacked`; `horizontal` for long names. */
export function GlassBarChart<Row extends object>(props: GlassBarChartProps<Row>) {
  return <GlassChart {...props} mark="bar" />
}

// ── A ring ──────────────────────────────────────────────────────────────────

/** A whole in its parts, their sum in the middle. The reading glass goes along the ring, and the middle says what it is on. */
export function GlassDonutChart({
  data,
  totalLabel = 'Total',
  height = 200,
  legend = true,
  empty = 'Nothing here',
  format,
  locale: ownLocale,
  active,
  defaultActive,
  onActiveChange,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassDonutChartProps) {
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const seen = useSeen(root)
  const { say, options } = useNumbers(format, locale)
  const parts = useMemo(() => {
    const whole = new Intl.NumberFormat(locale, { style: 'percent' })
    const small = new Intl.NumberFormat(locale, { style: 'percent', maximumSignificantDigits: 1 })
    return (share: number) => (share < 0.01 ? small : whole).format(share)
  }, [locale])

  const sizes = data.map(({ value }) => Math.max(0, real(value) || 0))
  const total = sizes.reduce((sum, size) => sum + size, 0)
  const share = (i: number) => (total > 0 ? sizes[i] / total : 0)
  /** Where each part ends, in turns from the top. */
  let run = 0
  const ends = sizes.map((_, i) => (run += share(i)))
  const goal = useSame<Tracks>({ ends })
  const born = useSame<Tracks>({ ends: ends.map(() => 0) })
  const stops = useSame(sizes.flatMap((size, i) => (size > 0 ? i : [])))

  const c = height / 2
  const outer = c - 2
  const inner = outer - clamp(height * 0.13, 12, 32)
  // In the middle there is room for a word: a longer number is shortened there, and small if that is not enough. (The list and the table have it whole.)
  const most = (2 * inner - 20) / 0.6
  const middle = (value: number) => {
    const text = say(value)
    return options && text.length * 22 > most ? new Intl.NumberFormat(locale, { ...options, ...WHOLE, notation: 'compact', maximumSignificantDigits: 3 }).format(value) : text
  }
  const paint = ({ ends }: Tracks) =>
    svg.current?.querySelectorAll('[data-mark]').forEach((path, i) => path.setAttribute('d', slicePath(c, outer, inner, clamp(i > 0 ? ends[i - 1] : 0), clamp(ends[i]), stops.length > 1 ? 2.5 : 0, 5)))
  useMoves(goal, born, JSON.stringify(data.map(inkOf)), height, seen, paint, () => pictureAgain(svg.current))

  const find = (x: number, y: number) => {
    const from = Math.hypot(x - c, y - c)
    if (from < inner - 14 || from > outer + 14) return null
    const at = (Math.atan2(x - c, c - y) / (2 * Math.PI) + 1) % 1
    return stops.find((i) => at < ends[i]) ?? stops[stops.length - 1] ?? null
  }
  const reading = useReading(root, { active, defaultActive, onActiveChange }, stops, true, find, (i) => `${data[i].label}: ${say(sizes[i])}, ${parts(share(i))}`)
  const last = useLinger(reading.active)
  const read = last !== null && stops.includes(last) ? last : null
  const now = reading.active
  const said = middle(now === null ? total : sizes[now])
  const follow = useRef<(() => void) | null>(null)
  const names = useSame(data.map((slice) => slice.label))
  const cells = useSame(data.map(({ value }, i) => [`${say(real(value) || 0)} (${parts(share(i))})`]))
  const caption = label ?? (labelledBy ? undefined : totalLabel)
  const wide = outer - inner + 36

  return (
    <div ref={root} className={`not-prose [:where(&)]:relative flex min-w-0 flex-wrap items-center justify-center gap-x-8 gap-y-5 ${across(className)} [:where(&)]:text-start ${className}`} {...rest}>
      {data.length === 0 && <div className="grid place-items-center" style={{ minHeight: height }}>{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>}
      {data.length > 0 && (
        <div className="relative isolate shrink-0" style={{ width: height, height }}>
          <svg ref={svg} aria-hidden width={height} height={height} className="absolute inset-0 overflow-visible transition-opacity duration-[250ms] print:opacity-100!" style={{ opacity: seen ? undefined : 0 }}>
            {/* (Nothing in any part: an empty ring.) */}
            {total === 0 && <circle cx={c} cy={c} r={(outer + inner) / 2} fill="none" stroke="currentColor" strokeOpacity={0.12} strokeWidth={outer - inner} />}
            {data.map((slice, i) => (
              <g key={i} {...inkOf(slice, i)}>
                <path data-mark="" fill={INK} fillRule="evenodd" />
              </g>
            ))}
          </svg>
          <div aria-hidden className="pointer-events-none absolute inset-0 grid place-content-center justify-items-center text-center">
            <span className="leading-7 font-semibold" style={{ fontSize: clamp(Math.floor(most / said.length), 11, 22) }}>
              <GlassCounter follow value={now === null ? total : sizes[now]} text={said} />
            </span>
            <span className={`truncate text-xs leading-4 ${QUIET}`} style={{ maxWidth: 2 * inner - 24 }}>
              {now === null ? totalLabel : `${data[now].label} · ${parts(share(now))}`}
            </span>
          </div>
          {/* (It runs clockwise on every page, and so do its keys.) */}
          {stops.length > 0 && <div {...reading.props} dir="ltr" data-drawer-no-drag="" data-carousel-no-drag="" aria-label={caption} aria-labelledby={labelledBy} className={`absolute inset-0 touch-pan-y rounded-full select-none [-webkit-touch-callout:none] ${FOCUS}`} />}
          {read !== null && (
            <ReadingGlass
              ring
              open={now !== null}
              at={ends[read] - share(read) / 2}
              where={(at) => {
                const [x, y] = onRing(c, (outer + inner) / 2, at)
                return { x, y }
              }}
              width={wide}
              height={wide}
              corners="rounded-full"
              optics={LOUPE}
              room={{ width: height, height }}
              keyed={reading.keyed}
              follow={follow}
            />
          )}
        </div>
      )}
      {legend && data.length > 0 && (
        <ul aria-hidden className="-mx-3 max-w-74 min-w-48 flex-1 text-[13px] leading-5">
          {data.map((slice, i) => (
            <li
              key={i}
              className={`flex h-8 items-center px-3 transition-[background-color] duration-150 ${ROW_CORNERS} ${now === i ? 'bg-current/10' : ''}`}
              // (A finger reads with a tap: one that scrolls the page is taken away before it comes up.)
              onPointerEnter={(event) => event.pointerType !== 'touch' && stops.includes(i) && reading.set(i)}
              onPointerUp={(event) => event.pointerType === 'touch' && stops.includes(i) && reading.set(i)}
              onPointerLeave={(event) => event.pointerType !== 'touch' && reading.set(null)}
            >
              <Sample ink={inkOf(slice, i)} line={false} />
              <span className="min-w-0 truncate">{slice.label}</span>
              <span className="ms-auto ps-3 font-semibold tabular-nums">{say(real(slice.value) || 0)}</span>
              <span className={`min-w-12 shrink-0 ps-2.5 text-end tabular-nums ${QUIET}`}>{parts(share(i))}</span>
            </li>
          ))}
        </ul>
      )}
      {data.length > 0 && <Sheet caption={caption} names={names} cells={cells} />}
    </div>
  )
}

// ── A line the size of a word ───────────────────────────────────────────────

/**
 * How it went, beside the number it came to: no axis, no names, nothing to point at. It is drawn once
 * where it is rendered (on the server too), and stretches with its box. With an `aria-label` it is a
 * picture of that name; without one it is only for the eye, so say what it shows beside it.
 */
export function GlassSparkline({ data, tone, color, area = false, dot = true, min, max, className = '', 'aria-label': label, ...rest }: GlassSparklineProps) {
  const ys = data.map(real)
  const told = ys.filter((v) => v === v)
  const lo = [real(min), ...told].reduce((a, b) => (b < a ? b : a), Infinity)
  const hi = [real(max), ...told].reduce((a, b) => (b > a ? b : a), -Infinity)
  // (All alike, or only one: a line through the middle.)
  const at = (v: number) => (hi > lo ? 100 - ((v - lo) / (hi - lo)) * 100 : 50)
  const xs = ys.map((_, i) => (ys.length > 1 ? (i / (ys.length - 1)) * 100 : 50))
  const tops = ys.map(at)
  const last = ys.reduce((found, v, i) => (v === v ? i : found), -1)
  const ink = inkOf({ tone: tone ?? 'blue', color }, 0)
  const pen = { fill: 'none', stroke: INK, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' } as const
  const size = `${ownHeight(className) ? '' : 'h-8'} ${ownWidth(className) ? across(className) : 'w-24'}`
  return (
    <svg
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`shrink-0 overflow-visible p-[3px] rtl:-scale-x-100 ${size} ${ink.className} ${className}`}
      {...rest}
      style={{ ...ink.style, ...rest.style }}
    >
      {area && <path d={areaPath(xs, tops, tops.map((v) => (v === v ? 100 : NaN)), 'smooth')} fill={INK} fillOpacity={0.12} />}
      <path d={linePath(xs, tops, 'smooth')} strokeWidth={2} {...pen} />
      {/* (Strokes of no length with round ends: dots that stay round however the box is stretched.) */}
      <path d={dotsPath(xs, tops)} strokeWidth={4} {...pen} />
      {dot && last >= 0 && <path d={`M${xs[last]} ${tops[last]}h0`} strokeWidth={6} {...pen} />}
    </svg>
  )
}

export default GlassChart
