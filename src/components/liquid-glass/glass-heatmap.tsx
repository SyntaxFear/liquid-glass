'use client'

// GlassHeatmap — numbers on a grid as steps of one colour, read with Chart's reading glass.
//
//   <GlassHeatmap
//     aria-label="Visitors by day and hour"
//     rows={['Mon', 'Tue', …]} columns={['00:00', '01:00', …]}
//     data={[[3, 0, null, …], …]}                       // a list a row, a number a column
//   />
//   <GlassHeatmapDays aria-label="Runs" data={[{ date: '2026-10-12', value: 5 }, …]} />   // a column a week
//
// Point at it, touch it or reach it with Tab, and the lens goes over the cells with their value on a pane
// beside it. The colours are Chart's (`tone`), in five steps by default, from the lowest value to the highest or from `min` to
// `max`. Where values lie on both sides of zero there are two colours, and the steps count from there (`middle`). What is
// missing (null) is an empty frame, and never the same as zero.
//
// The cells are a few SVG paths, one a step, however many there are; the glass is there only while it is read with. A
// grid that is wider than its place scrolls sideways under the names of its rows. A table of it all is there for a screen
// reader. Needs UI SDK's packages, as Chart does. Under reduced motion the lens is at each cell at once. Without WebGL2
// it is a plain ring, and the pane a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { addDays, daysBetween, firstDayOfWeek, formatDate, isISODate, startOfWeek, weekdayNames } from '@ui-sdk/react/date'
import { memo, useLayoutEffect, useMemo, useRef, type FocusEvent, type HTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

import { clamp } from './engine'
import { INK, inkOf, LENS, LOUPE, pictureAgain, ReadingGlass, real, Sheet, useLinger, useNumbers, usePlace, useReading, useSame, useSeen, Value, widthOf, writtenIn, type GlassChartTone, type Ink } from './glass-chart'
import { spaced } from './glass-chart-scale'
import { dayOf, usePageLocale } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { fills, FOCUS, QUIET } from './glass-parts'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { useSideFade } from './glass-side-fade'

// ── What it is told ─────────────────────────────────────────────────────────

type Shared = {
  /** Its colour, from the palest step to the full one. Default `blue`. */
  tone?: GlassChartTone
  /** A colour of your own, in place of a `tone`. */
  color?: string
  /** The colour of what lies under `middle`. Default `orange`. */
  belowTone?: GlassChartTone
  /** A colour of your own, in place of a `belowTone`. */
  belowColor?: string
  /** The value from which two colours go apart. Default: zero, where there are values on both sides of it. `null`: one colour, whatever there is. */
  middle?: number | null
  /** How many steps a colour has, from 2 to 9. Default 5. */
  steps?: number
  /** The value of the palest step. Default: the lowest there is, or zero where that is near. */
  min?: number
  /** The value of the full colour. Default: the highest there is. */
  max?: number
  /** The steps and what they go from and to, under the grid. Default true. */
  legend?: boolean
  /** What is said of a cell with no value. Default `No data`. */
  emptyLabel?: string
  /** What stands there when no cell has a value. Default `Nothing here`. */
  empty?: ReactNode
  /** How values are written: `Intl.NumberFormat` options, or a function of the value. */
  format?: Intl.NumberFormatOptions | ((value: number) => string)
  /** The language of numbers and dates, as `en-GB`. Default: the page's (`<html lang>`). */
  locale?: string
  /** On the whole: its width (that of its place by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'color'>

export type GlassHeatmapCell = { row: number; column: number }

export type GlassHeatmapProps = {
  /** The names of the rows, from the top down. */
  rows: string[]
  /** The names of the columns. */
  columns: string[]
  /** A list for each row, with a number for each column; `null` where there is none. */
  data: (number | null | undefined)[][]
  /** The cell that is read, by its places in `rows` and `columns`, or null for none (yours to keep, with `onActiveChange`). */
  active?: GlassHeatmapCell | null
  /** The cell that is read at first. Default null. */
  defaultActive?: GlassHeatmapCell | null
  /** Runs with the cell as the reading glass comes to it, and with null as it goes. */
  onActiveChange?: (cell: GlassHeatmapCell | null) => void
} & Shared

export type GlassHeatmapDay = {
  /** The day, as "2026-10-12". Of two that are the same the last one counts. */
  date: string
  /** Its number, or null. */
  value: number | null | undefined
}

export type GlassHeatmapDaysProps = {
  /** The days that have a value, in any order. */
  data: GlassHeatmapDay[]
  /** The first day. Default: the earliest in `data`. */
  from?: string
  /** The last day. Default: the latest in `data`. */
  to?: string
  /** The value of a day that is not in `data`: 0 for a list of what was done, null where nobody looked. Default null. */
  missing?: number | null
  /** The first day of a week, from 0 (Sunday) to 6. Default: the language's. */
  weekStartsOn?: number
  /** The day that is read, or null for none (yours to keep, with `onActiveChange`). */
  active?: string | null
  /** The day that is read at first. Default null. */
  defaultActive?: string | null
  /** Runs with the day as the reading glass comes to it, and with null as it goes. */
  onActiveChange?: (date: string | null) => void
} & Shared

// ── Sizes ───────────────────────────────────────────────────────────────────

/** A cell with the gap after it: a column is as wide as there is room for and at least this, or the grid scrolls. */
const LEAST = 11
/** How tall a row is, and one of more than so many. */
const ROW = { tall: 28, many: 14, low: 20 }
/** Days are squares, no larger than this. */
const DAY = 18
const GAP = 2
/** A cell's corner: a bar's of Chart, or a quarter of what is small. */
const CORNER = 6
/** Chart's room under the drawing for the names. */
const NAMES = 24
/** The pane's own sides, and what Chart keeps between it and the lens. */
const PANE = 30
/** From this width on a column has a name of its own. */
const WORD = 44
/** The lens goes past the cell by this much. */
const AROUND = 6
/** How strong the colour is: nought, the palest step and the full one. */
const PALE = { none: 0.08, first: 0.2 }
/** So many weeks at most: twenty years. */
const WEEKS = 1044

const strength = (step: number, steps: number) => (step === 0 ? PALE.none : PALE.first + ((1 - PALE.first) * (step - 1)) / (steps - 1))

type Scale = { low: number; high: number; middle: number | null; steps: number }

function scaleOf(values: number[][], { min, max, middle, steps = 5 }: Pick<Shared, 'min' | 'max' | 'middle' | 'steps'>): Scale | null {
  let low = Infinity
  let high = -Infinity
  for (const row of values)
    for (const v of row) {
      if (v < low) low = v
      if (v > high) high = v
    }
  if (low > high) return null
  if (low > 0 && low < high / 2) low = 0
  const [a, b] = [real(min), real(max)]
  if (a === a && !(b <= a)) low = a
  if (b === b && !(b <= a)) high = b
  // (One that is told and lies past the other end takes that along.)
  if (low > high) [low, high] = b === b ? [high, high] : [low, low]
  const center = middle === undefined ? (low < 0 && high > 0 ? 0 : null) : middle === null || real(middle) !== middle ? null : middle
  return { low, high, middle: center, steps: clamp(Math.round(steps) || 5, 2, 9) }
}

/** Which step a value is on: 0 is nought, below 0 are those under the middle. */
function stepOf(v: number, { low, high, middle, steps }: Scale) {
  if (middle !== null) {
    const reach = Math.max(high - middle, middle - low)
    return v === middle ? 0 : Math.sign(v - middle) * clamp(Math.ceil((Math.abs(v - middle) / reach) * steps), 1, steps)
  }
  if (v <= 0 && low === 0) return 0
  return high > low ? clamp(Math.floor(((v - low) / (high - low)) * steps) + 1, 1, steps) : steps
}

/** A cell as an outline with round corners. */
const cellPath = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`

/** From the lowest to the highest, and in what. */
const Legend = memo(function Legend({ scale, inks, say }: { scale: Scale; inks: [Ink, Ink]; say: (value: number) => string }) {
  const { low, high, middle, steps } = scale
  const up = Array.from({ length: steps }, (_, i) => i + 1)
  // (All of them alike: one colour and one number.)
  const one = low === high && middle === null
  const all = one ? [stepOf(low, scale)] : [...(middle !== null ? up.map((i) => -i).reverse() : []), ...(middle !== null || low === 0 ? [0] : []), ...up]
  const reach = middle === null ? 0 : Math.max(high - middle, middle - low)
  return (
    <div aria-hidden className={`mt-3 flex flex-wrap items-center justify-end gap-x-2 text-xs leading-4 tabular-nums ${QUIET}`}>
      {!one && <bdi>{say(middle === null ? low : middle - reach)}</bdi>}
      <span className="flex gap-0.5">
        {all.map((step) => {
          const ink = inks[step < 0 ? 1 : 0]
          return <span key={step} style={{ ...ink.style, opacity: strength(Math.abs(step), steps) }} className={`size-2.5 rounded-[3px] bg-(--glass-chart-ink) [print-color-adjust:exact] forced-color-adjust-none ${ink.className}`} />
        })}
      </span>
      <bdi>{say(middle === null ? high : middle + reach)}</bdi>
    </div>
  )
})

// ── The grid ────────────────────────────────────────────────────────────────

type FieldProps = {
  rows: string[]
  columns: string[]
  /** The names under the grid: at which column, and what. `starts`: it begins there, and does not stand in its middle. */
  marks: { column: number; text: string }[]
  starts: boolean
  /** A list a row; NaN where nothing is known. */
  values: number[][]
  /** Whether there is such a cell at all (a week may begin before the first day). */
  has?: (index: number) => boolean
  /** The whole name of a cell. */
  long: (row: number, column: number) => string
  /** Cells as tall as they are wide, and the last of them in sight at first. */
  days: boolean
  active: number | null | undefined
  defaultActive: number | null
  onActiveChange: (index: number | null) => void
  table: { heads?: string[]; names: string[]; cells: string[][] }
} & Omit<Shared, 'locale' | 'format'> & { say: (value: number) => string }

function Field({
  rows,
  columns,
  marks,
  starts,
  values,
  has,
  long,
  days,
  active,
  defaultActive,
  onActiveChange,
  table,
  say,
  tone = 'blue',
  color,
  belowTone = 'orange',
  belowColor,
  middle,
  steps,
  min,
  max,
  legend = true,
  emptyLabel = 'No data',
  empty = 'Nothing here',
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: FieldProps) {
  const root = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const grid = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const follow = useRef<(() => void) | null>(null)
  const place = usePlace(room)
  const seen = useSeen(room)
  const wide = columns.length
  const scale = useSame(useMemo(() => scaleOf(values, { min, max, middle, steps }), [values, min, max, middle, steps]))
  const some = scale !== null

  const layout = useMemo(() => {
    if (!place) return null
    const { width, rtl, font } = place
    const written = writtenIn(room.current)
    const start = days ? DAYS : Math.min(width * 0.36, rows.reduce((most, name) => Math.max(most, widthOf(written(name), font)), 0) + 1) + 12
    const across = Math.max(LEAST, Math.min((width - start) / wide, days ? DAY : Infinity))
    const down = days ? across : rowOf(rows.length)
    const whole = Math.round(across * wide)
    // (On whole px, for an edge between two is grey; the gap takes what is over.)
    const left = (column: number) => (rtl ? whole - Math.round((column + 1) * across) + GAP : Math.round(column * across))
    const top = (row: number) => Math.round(row * down)
    const size = { width: Math.max(1, Math.floor(across) - GAP), height: Math.max(1, Math.floor(down) - GAP) }
    // (Columns with the room for a word have all their names, cut where they are longer. Of narrow ones as many as fit stand whole.)
    const all = !starts && across >= WORD
    const names = marks.map(({ column, text }) => {
      const w = Math.min(widthOf(written(text), font), all ? across - 8 : starts ? width - start : whole)
      const at = starts ? (rtl ? left(column) + size.width - w / 2 : left(column) + w / 2) : left(column) + size.width / 2
      return { text, w, at: w > whole ? at : clamp(at, w / 2, whole - w / 2) }
    })
    const kept = all ? names.map((_, i) => i) : spaced(names.map((_, i) => i), (i) => names[i].at, (i) => names[i].w, whole, starts ? 8 : undefined)
    return { width, rtl, font, start, across, down, whole, left, top, size, names: kept.map((i) => names[i]), height: Math.round(down * rows.length) + NAMES }
  }, [place, rows, marks, starts, wide, days])

  // The cells of a step are one path.
  const paths = useMemo(() => {
    if (!layout || !scale) return []
    const { left, top, size } = layout
    const corner = Math.min(CORNER, Math.min(size.width, size.height) / 4)
    const all = new Map<number | null, string[]>()
    values.forEach((row, r) =>
      row.forEach((v, c) => {
        if (has && !has(r * wide + c)) return
        const step = v === v ? stepOf(v, scale) : null
        const list = all.get(step) ?? []
        all.set(step, list)
        // (The frame of an empty one is drawn inside it.)
        const by = step === null ? 0.5 : 0
        list.push(cellPath(left(c) + by, top(r) + by, size.width - 2 * by, size.height - 2 * by, corner))
      }),
    )
    return [...all].map(([step, list]) => ({ step, d: list.join('') }))
  }, [layout, scale, values, has, wide])
  const inks: [Ink, Ink] = useSame([inkOf({ tone, color }, 0), inkOf({ tone: belowTone, color: belowColor }, 1)])

  const scrolls = useSideFade(scroller, some && !!layout)
  const over = !!layout && layout.whole > layout.width - layout.start + 1
  // The newest days are what one comes for.
  useLayoutEffect(() => {
    const el = scroller.current
    if (el && over && days) el.scrollLeft = (layout?.rtl ? -1 : 1) * el.scrollWidth
  }, [over, days, wide, layout?.rtl])

  // (Days one after the other, and not one Monday after the other.)
  const stops = useMemo(() => {
    const all = some ? values.flatMap((row, r) => row.flatMap((_, c) => (has && !has(r * wide + c) ? [] : r * wide + c))) : []
    return days ? all.sort((a, b) => (a % wide) - (b % wide) || a - b) : all
  }, [some, values, has, wide, days])
  const known = useMemo(() => new Set(stops), [stops])
  const find = (x: number, y: number) => {
    if (!layout) return null
    const column = clamp(Math.floor((layout.rtl ? layout.whole - x : x) / layout.across), 0, wide - 1)
    const at = clamp(Math.floor(y / layout.down), 0, rows.length - 1) * wide + column
    return known.has(at) ? at : null
  }
  const valueOf = (index: number) => values[Math.floor(index / wide)]?.[index % wide] ?? NaN
  const says = (index: number) => {
    const v = valueOf(index)
    return `${long(Math.floor(index / wide), index % wide)}: ${v === v ? say(v) : emptyLabel}`
  }
  const reading = useReading(root, { active, defaultActive, onActiveChange }, stops, false, find, says)
  const at = useRef<number | null>(null)
  if (reading.active !== null) at.current = reading.active
  /** Where the keys go on from: the last cell that was read, or the first; of days the newest. */
  const from = () => (at.current !== null && known.has(at.current) ? at.current : stops[days ? stops.length - 1 : 0])
  const last = useLinger(reading.active)
  const read = last !== null && known.has(last) ? last : null

  // Brings a cell into sight, then the lens to it.
  const go = (index: number) => {
    const el = scroller.current
    if (el && layout && over) {
      const x = layout.left(index % wide)
      const box = el.getBoundingClientRect()
      const from = (grid.current?.getBoundingClientRect().left ?? 0) + x - box.left
      if (from < LENS.slim) el.scrollLeft += from - LENS.slim
      else if (from + layout.size.width > box.width - LENS.slim) el.scrollLeft += from + layout.size.width - box.width + LENS.slim
    }
    reading.keyed.current = true
    reading.set(index)
  }
  const { onKeyDown, onFocus, onPointerMove, ...hand } = reading.props
  const props = {
    ...hand,
    onFocus: (event: FocusEvent<HTMLDivElement>) => {
      if (reading.active === null && known.size && event.currentTarget.matches(':focus-visible')) go(from())
    },
    // (While the grid scrolls, a finger that moves is a scroll. One that rests or taps reads.)
    onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== 'touch' || !over || reading.active !== null) onPointerMove?.(event)
    },
    onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
      const far = event.ctrlKey || event.metaKey
      if (event.altKey || event.shiftKey || !stops.length || (far && !['Home', 'End'].includes(event.key))) return
      const ahead = layout?.rtl ? -1 : 1
      const way = { ArrowLeft: [0, -ahead], ArrowRight: [0, ahead], ArrowUp: [-1, 0], ArrowDown: [1, 0], Home: [0, -Infinity], End: [0, Infinity], PageUp: [-Infinity, 0], PageDown: [Infinity, 0] }[event.key]
      if (!way) return onKeyDown?.(event)
      event.preventDefault()
      const here = from()
      if (far) return go(event.key === 'Home' ? stops[0] : stops[stops.length - 1])
      const [row, column] = [Math.floor(here / wide), here % wide]
      // (The first key after it was put away brings it back where it was.)
      if (reading.active === null && way.every(Number.isFinite)) return go(here)
      const to = [clamp(row + way[0], 0, rows.length - 1), clamp(column + way[1], 0, wide - 1)]
      // To the end of the row or the column that there is: a week may begin before the first day.
      while (!known.has(to[0] * wide + to[1]) && (to[0] !== row || to[1] !== column)) {
        to[0] -= Math.sign(to[0] - row)
        to[1] -= Math.sign(to[1] - column)
      }
      go(to[0] * wide + to[1])
    },
  }

  // The lens over a cell, in the px of the room: the grid may have been scrolled under it.
  const where = (column: number, row: number) => {
    if (!layout) return { x: 0, y: 0 }
    const shift = (grid.current?.getBoundingClientRect().left ?? 0) - (room.current?.getBoundingClientRect().left ?? 0)
    const x = layout.rtl ? layout.whole - (column + 1) * layout.across + GAP : column * layout.across
    return { x: shift + x + layout.size.width / 2, y: row * layout.down + layout.size.height / 2 }
  }
  const onScroll = () => {
    if (reading.active === null) return
    const { x } = where(reading.active % wide, 0)
    const box = scroller.current
    if (box && (x < box.offsetLeft || x > box.offsetLeft + box.offsetWidth)) reading.set(null)
    else follow.current?.()
  }
  // Other numbers under the lens: its glass looks again.
  useLayoutEffect(() => pictureAgain(svg.current), [paths, inks])

  const lens = layout && { height: Math.max(LENS.slim, layout.size.height + 2 * AROUND), width: Math.max(LENS.slim, layout.size.height + 2 * AROUND, layout.size.width + 2 * AROUND) }
  // What the lens shows of a cell that is much smaller than itself has a frame, to tell it from the ones around it.
  const zoom = LOUPE.zoom ?? 1
  const small = !!lens && !!layout && layout.size.width * zoom + 8 < lens.width
  const roomy = useMemo(() => {
    if (!place || !some) return 0
    let longest = ''
    for (const row of values) for (const v of row) if (v === v && say(v).length > longest.length) longest = say(v)
    // (Chart's: the number is 15 px here, and heavier.)
    return Math.ceil(widthOf(longest, place.font) * 1.34)
  }, [values, place, some, say])
  // (What the pane has at the least, beside a lens in the middle of a narrow grid: a number that is longer is smaller there, and breaks rather than leave it.)
  const tight = !!layout && !!lens && roomy > (layout.width - lens.width) / 2 - PANE
  const every = layout ? Math.ceil(16 / layout.down) : 1

  return (
    <div ref={root} className={`not-prose [:where(&)]:relative min-w-0 ${fills(className)} [:where(&)]:text-start ${className}`} {...rest}>
      <div ref={room} className="@container relative isolate" style={{ height: layout?.height ?? (days ? (some ? undefined : NAMES) : rowOf(rows.length) * rows.length + NAMES), minHeight: some ? undefined : 96 }}>
        {days && !layout && some && <div style={{ height: `calc(${rows.length} * clamp(${LEAST}px, (100cqw - ${DAYS}px) / ${Math.max(1, wide)}, ${DAY}px) + ${NAMES}px)` }} />}
        {!some && <div className="grid h-full min-h-24 place-items-center">{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>}
        {layout && some && (
          <>
            <div aria-hidden className="absolute inset-y-0 start-0 text-[12px] leading-4 tracking-normal whitespace-nowrap">
              {rows.map((name, r) =>
                // (Of rows as low as days every other has its name.)
                (r + (days ? 1 : 0)) % every === (days ? every - 1 : 0) ? (
                  <span key={r} className={`absolute start-0 -translate-y-1/2 truncate ${QUIET}`} style={{ top: layout.top(r) + layout.size.height / 2, width: layout.start - 12 }}>
                    {name}
                  </span>
                ) : null,
              )}
            </div>
            <div ref={scroller} onScroll={onScroll} className={`absolute -top-1.5 -bottom-1.5 -end-1.5 overflow-x-auto overflow-y-hidden overscroll-x-contain p-1.5 ${NO_BARS}`} style={{ insetInlineStart: layout.start - 6 }}>
              <div ref={grid} className="relative" style={{ width: layout.whole, height: layout.height }}>
                <svg ref={svg} onTransitionEnd={() => pictureAgain(svg.current)} aria-hidden width={layout.whole} height={layout.height - NAMES} className="absolute top-0 left-0 forced-color-adjust-none transition-opacity duration-[250ms] print:opacity-100!" style={{ opacity: seen ? undefined : 0 }}>
                  {paths.map(({ step, d }) => {
                    if (step === null) return <path key="none" d={d} fill="none" stroke="currentColor" strokeOpacity={0.15} />
                    const ink = inks[step < 0 ? 1 : 0]
                    return <path key={step} d={d} fill={INK} fillOpacity={strength(Math.abs(step), scale.steps)} style={ink.style} className={`[print-color-adjust:exact] ${ink.className}`} />
                  })}
                </svg>
                <div aria-hidden className="absolute inset-x-0 bottom-0 text-[12px] leading-4 tracking-normal whitespace-nowrap tabular-nums">
                  {layout.names.map(({ text, w, at }, i) => (
                    <span key={i} className={`absolute bottom-0 -translate-x-1/2 truncate text-center ${QUIET}`} style={{ left: at, width: w + 2 }}>
                      {text}
                    </span>
                  ))}
                </div>
                <div
                  {...props}
                  data-drawer-no-drag=""
                  data-carousel-no-drag=""
                  aria-label={label}
                  aria-labelledby={labelledBy}
                  className={`absolute inset-x-0 top-0 rounded-[6px] select-none [-webkit-touch-callout:none] ${over ? '' : 'touch-pan-y'} ${FOCUS}`}
                  style={{ height: layout.height - NAMES }}
                />
              </div>
            </div>
            {scrolls && <GlassScrollBar axis="x" of={scroller} />}
            {read !== null && lens && (
              <ReadingGlass
                open={reading.active !== null}
                at={read % wide}
                across={Math.floor(read / wide)}
                where={where}
                width={lens.width}
                height={lens.height}
                corners="rounded-[14px]"
                room={{ width: layout.width, height: layout.height }}
                rtl={layout.rtl}
                optics={LOUPE}
                keyed={reading.keyed}
                follow={follow}
                mark={
                  small && (
                    <span
                      className="absolute top-1/2 left-1/2 -translate-1/2 border-2 border-current"
                      style={{ width: layout.size.width * zoom + 4, height: layout.size.height * zoom + 4, borderRadius: Math.min(CORNER, layout.size.height / 4) * zoom + 2 }}
                    />
                  )
                }
              >
                <p className="text-xs leading-4 wrap-anywhere opacity-70">{long(Math.floor(read / wide), read % wide)}</p>
                {valueOf(read) !== valueOf(read) || tight ? <p className={`font-semibold wrap-anywhere tabular-nums ${tight ? 'text-xs leading-5' : 'text-[15px]'}`}>{valueOf(read) === valueOf(read) ? say(valueOf(read)) : emptyLabel}</p> : <Value value={valueOf(read)} text={say(valueOf(read))} least={roomy} />}
              </ReadingGlass>
            )}
          </>
        )}
      </div>
      {legend && scale && <Legend scale={scale} inks={inks} say={say} />}
      {some && <Sheet caption={label} {...table} />}
    </div>
  )
}
/** The room for the names of the days, whatever the language, so that the height of the grid is known before any script. */
const DAYS = 40
const rowOf = (rows: number) => (rows > ROW.many ? ROW.low : ROW.tall)

/** A number for each pair of a row and a column. */
export function GlassHeatmap({ rows, columns, data, active, defaultActive = null, onActiveChange, format, locale: ownLocale, emptyLabel = 'No data', ...rest }: GlassHeatmapProps) {
  const locale = usePageLocale(ownLocale)
  const { say } = useNumbers(format, locale)
  const down = useSame(rows)
  const across = useSame(columns)
  // (As many as there are names for: a row that is too short has nothing in the rest.)
  const values = useSame(useMemo(() => rows.map((_, r) => columns.map((_, c) => real(data[r]?.[c]))), [rows, columns, data]))
  const wide = columns.length
  const indexOf = (cell: GlassHeatmapCell | null) => (cell && cell.column >= 0 && cell.column < wide ? cell.row * wide + cell.column : null)
  const marks = useMemo(() => across.map((text, column) => ({ column, text })), [across])
  const table = useMemo(() => ({ heads: across, names: down, cells: values.map((row) => row.map((v) => (v === v ? say(v) : emptyLabel))) }), [across, down, values, say, emptyLabel])
  return (
    <Field
      rows={down}
      columns={across}
      marks={marks}
      starts={false}
      values={values}
      long={(r, c) => `${down[r]}, ${across[c]}`}
      days={false}
      active={active === undefined ? undefined : indexOf(active)}
      defaultActive={indexOf(defaultActive)}
      onActiveChange={(index) => onActiveChange?.(index === null ? null : { row: Math.floor(index / wide), column: index % wide })}
      table={table}
      say={say}
      emptyLabel={emptyLabel}
      {...rest}
    />
  )
}

/** A number a day: a column is a week, and its rows are the days of it. */
export function GlassHeatmapDays({ data, from, to, missing = null, weekStartsOn, active, defaultActive = null, onActiveChange, format, locale: ownLocale, emptyLabel = 'No data', ...rest }: GlassHeatmapDaysProps) {
  const locale = usePageLocale(ownLocale)
  const { say } = useNumbers(format, locale)
  const first = (((weekStartsOn ?? firstDayOfWeek(locale)) % 7) + 7) % 7
  const given = useSame(data)
  const span = useMemo(() => {
    const known = new Map<string, number>()
    for (const { date, value } of given) {
      const day = dayOf(date)
      if (day && isISODate(day)) known.set(day, real(value))
    }
    const all = [...known.keys()].sort()
    const [asked, until] = [dayOf(from), dayOf(to)]
    const end = isISODate(until) ? until : all[all.length - 1]
    let begin = isISODate(asked) ? asked : all[0]
    if (!begin || !end || begin > end) return null
    if (daysBetween(begin, end) > WEEKS * 7) begin = addDays(end, -WEEKS * 7)
    const start = startOfWeek(begin, first)
    const before = daysBetween(start, begin)
    const days = daysBetween(begin, end) + 1
    return { known, start, before, days, weeks: Math.ceil((before + days) / 7) }
  }, [given, from, to, first])

  const weeks = span?.weeks ?? 0
  /** The day of a cell, and the cell of a day. */
  const dayAt = (index: number) => (span ? addDays(span.start, (index % weeks) * 7 + Math.floor(index / weeks)) : '')
  const indexOf = (date: string | null) => {
    const day = dayOf(date)
    if (!span || !day || !isISODate(day)) return null
    const i = daysBetween(span.start, day)
    return i >= span.before && i < span.before + span.days ? (i % 7) * weeks + Math.floor(i / 7) : null
  }
  const grid = useMemo(() => {
    const values = Array.from({ length: span ? 7 : 0 }, () => [] as number[])
    const marks: { column: number; text: string }[] = []
    const names: string[] = []
    const cells: string[][] = []
    if (span)
      for (let i = 0; i < span.weeks * 7; i++) {
        const day = addDays(span.start, i)
        const inside = i >= span.before && i < span.before + span.days
        const v = inside ? (span.known.has(day) ? (span.known.get(day) ?? NaN) : real(missing)) : NaN
        values[i % 7].push(v)
        if (!inside) continue
        names.push(formatDate(day, locale, { dateStyle: 'long' }))
        cells.push([v === v ? say(v) : emptyLabel])
        // (January has its year.)
        if (day.endsWith('-01')) marks.push({ column: Math.floor(i / 7), text: formatDate(day, locale, day.slice(5, 7) === '01' ? { year: 'numeric' } : { month: 'short' }) })
      }
    if (span && !marks.length) marks.push({ column: 0, text: formatDate(addDays(span.start, span.before), locale, { month: 'short' }) })
    const has = (index: number) => {
      const i = span ? (index % span.weeks) * 7 + Math.floor(index / span.weeks) : -1
      return !!span && i >= span.before && i < span.before + span.days
    }
    return { values, marks, has, columns: Array.from({ length: weeks }, () => ''), table: { names, cells } }
  }, [span, weeks, missing, locale, say, emptyLabel])
  const rows = useMemo(() => (span ? weekdayNames(locale, weekdayNames(locale, 'short', first).some((name) => name.length > 4) ? 'narrow' : 'short', first) : []), [span, locale, first])
  return (
    <Field
      rows={rows}
      starts
      {...grid}
      long={(r, c) => formatDate(dayAt(r * weeks + c), locale, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })}
      days
      active={active === undefined ? undefined : indexOf(active)}
      defaultActive={indexOf(defaultActive)}
      onActiveChange={(index) => onActiveChange?.(index === null ? null : dayAt(index))}
      say={say}
      emptyLabel={emptyLabel}
      {...rest}
    />
  )
}

export default GlassHeatmap
