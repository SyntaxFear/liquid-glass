'use client'

// GlassGanttChart — a plan: each task is a bar on the days it takes, and what has to wait for it hangs on it.
//
//            Oct 12      19          26
//   Roof     ████████▒▒▒▒─┐
//   Walls                 ▼▒▒▒▒▒▒▒▒─┐              done, and still to do
//   Move in               ·         ▼◆             a milestone
//
//   const [tasks, setTasks] = useState([
//     { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 },
//     { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof' },
//     { value: 'in', label: 'Move in', start: '2026-10-23', milestone: true, after: 'walls' },
//   ])
//   <GlassGanttChart aria-label="The house" tasks={tasks} onTasksChange={setTasks} />
//
// `start` and `end` are days as someone reads them off their own wall, "2026-10-12", and `end` is the last of
// them; with a time, "2026-10-12T09:00", a task takes a part of a day. There is no time zone in them. They are
// read as GlassEventCalendar reads them (glass-event-days.ts).
//
// It fits its place: days, weeks, months or years stand over it, whichever there is room for, and nothing
// scrolls sideways. In a narrow place the names stand over their bars.
// Point at a task, touch it or reach the drawing with Tab: clear glass lies over its bar, and a pane says when
// it is, how far it has come and what it waits for. With `onTasksChange` (all of them) or `onTaskChange` (the
// one, for a server) a bar can be moved by whole days, and made longer by its end: with the mouse, with a
// finger that rests on it first, or with Space and the arrow keys. What waits for it goes along when it would
// begin too early, and it stops itself at the end of what it waits for.
// Held at the end of the days or past it, there are more of them, step by step.
// The bars are plain SVG; the glass is Chart's. Needs UI SDK's packages, as Chart does.
// Under reduced motion nothing travels. Without WebGL2 the lens is a plain ring, and the pane a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { addDays, addMonths, dateFormatter, firstDayOfWeek, formatDate, formatDateRange, startOfWeek } from '@ui-sdk/react/date'
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

import { clamp, getGlassEngine } from './engine'
import { DRAW, INK, inkOf, LENS, pictureAgain, ReadingGlass, RIM, Sheet, useAxis, useLinger, useMoves, usePercent, usePlace, useReading, useRide, useSame, useSeen, widthOf, writtenIn, type GlassChartTone, type Spot, type Tracks } from './glass-chart'
import { usePageLocale, useToday } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { clockOf, DAY, dayAt, midnightOf, nudged, spanOf, startOf, timesOf, type EventSpan } from './glass-event-days'
import { zoomOf } from './controls/shared'
import { fills, FOCUS, LINE, QUIET, still, TONE, useHeld, useValue } from './glass-parts'
import { START } from './glass-sortable'

export type GlassGanttTask = {
  /** Its own among all the tasks. */
  value: string
  /** Its name. */
  label: string
  /** Its first day, `"2026-10-12"`, or when it begins, `"2026-10-12T09:00"`. */
  start: string
  /** Its last day, or when it ends. Default: the same day, or an hour later. */
  end?: string
  /** How much of it is done, 0 to 100. Where one task says it, the others count as not begun. */
  progress?: number
  /** What has to end before it begins: the `value` of a task, or of several. */
  after?: string | string[]
  /** A day to reach, and nothing that takes time: a diamond on `start`. */
  milestone?: boolean
  /** Its colour. Default: the chart's. */
  tone?: GlassChartTone
  /** A line on the pane: who does it, where. */
  description?: string
  /** It cannot be moved, neither by hand nor by what it waits for. */
  locked?: boolean
}

/** Every word the chart brings itself. */
export type GlassGanttLabels = {
  /** Over the names, in the table a screen reader has. `Task` */
  task: string
  /** Over their first and their last days there. `Start`, `End` */
  start: string
  end: string
  /** Before how much is done. `Done` */
  done: string
  /** Before what it waits for. `After` */
  after: string
  /** Over the lines of their own there. `Description` */
  description: string
  /** Read with a chart whose tasks can be moved: how it is done. */
  help: string
  /** What a screen reader is told when a task is lifted, let go and put back: its name, and when it is now. */
  lifted: (task: string, when: string) => string
  dropped: (task: string, when: string) => string
  cancelled: (task: string, when: string) => string
}

const LABELS: GlassGanttLabels = {
  task: 'Task',
  start: 'Start',
  end: 'End',
  done: 'Done',
  after: 'After',
  description: 'Description',
  help: 'Space lifts a task. Then the left and right arrow keys move it, and with Shift its end; Space again lets it go and Escape puts it back.',
  lifted: (task, when) => `${task} lifted, ${when}`,
  dropped: (task, when) => `${task} let go, ${when}`,
  cancelled: (task, when) => `${task} put back, ${when}`,
}

export type GlassGanttChartProps<T extends GlassGanttTask = GlassGanttTask> = {
  /** The tasks from top to bottom, when they are yours to keep. */
  tasks?: T[]
  /** The tasks at first, when the chart keeps them itself. */
  defaultTasks?: T[]
  /** Runs with all the tasks after one was moved or made longer, those that went along with it too. */
  onTasksChange?: (tasks: T[]) => void
  /** Runs with each task that is somewhere else now, as it is and as it was: for your server. */
  onTaskChange?: (task: T, was: T) => void
  /** The colour of the bars. Default `blue`. */
  tone?: GlassChartTone
  /** A colour of your own for them, in place of `tone`: any CSS colour. */
  color?: string
  /** What day it is, `"2026-10-14"`, or what time: where the red line is. Default: the visitor's own day. */
  now?: string
  /** Nothing can be moved. Default false. */
  readOnly?: boolean
  /** The language of the days. Default: the page's. */
  locale?: string
  /** The chart's own words, in your language: those you give replace the English ones. */
  labels?: Partial<GlassGanttLabels>
  /** What is said when there are no tasks. Default `Nothing planned`. */
  empty?: ReactNode
  /** The task that is read, by its `value`, yours to keep with `onActiveChange`; null for none. */
  active?: string | null
  /** The one that is read at first. Default null. */
  defaultActive?: string | null
  /** Runs with a task as the glass comes to it, and with null as it goes. */
  onActiveChange?: (active: string | null) => void
  /** On the whole: its width (that of its place by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'color'>

// ── Numbers ─────────────────────────────────────────────────────────────────

/** In a place narrower than this (px) the names stand over their bars and not before them. */
const NARROW = 480
/** The days over the drawing, a bar and its corners, a row, and one with its name over it (px). */
const TOP = 26
const BAR = { high: 18, corner: 6, least: 4 }
const ROW = { wide: 36, narrow: 50, name: 20 }
/** The names take this part of the width at most, and no more than so many px; and so far from the days. */
const NAMES = { part: 0.34, most: 200, apart: 14 }
/** Round the days, for the rim of the lens; how far that reaches past a bar. */
const EDGE = 10
const OVER = 6
/** An arrow comes down on a bar so far from its beginning; its head, how far that stays off, and a round turn. */
const ARROW = { in: 8, head: 4, off: 2, round: 6 }
/** The end of a bar that is taken to make it longer, inside it and past it; a bar narrower than `least` is only moved. */
const GRIP = { in: 9, past: 5, least: 28 }
/** Under a hand that wants past the days that show there are more of them: so often (ms), and this part of them each time. */
const MORE = { every: 150, part: 20 }
/** What lies outside these years is no plan: a year that is only half typed. */
const YEARS = [startOf('0010-01-01'), startOf('9990-01-01')]
const HALF = BAR.high / 2

const px = (v: number) => Math.round(v * 100) / 100

// ── The plan ────────────────────────────────────────────────────────────────

type Plan = { value: string; from: string; to: string | undefined; milestone: boolean; locked: boolean; after: string[] }
type Spans = (EventSpan | null)[]

const same = (a: EventSpan | null, b: EventSpan | null) => a?.from === b?.from && a?.to === b?.to
/** When a task is over, for what waits for it, and when at the latest what it waits for has to be. (A day to reach is reached at any time of that day.) */
const overAt = (plan: Plan, span: EventSpan) => (plan.milestone ? span.from : span.to)
const waitsTo = (plan: Plan, span: EventSpan) => (plan.milestone ? span.to : span.from)
const later = (span: EventSpan, days: number) => ({ ...span, from: span.from + days * DAY, to: span.to + days * DAY })

/** For each task the ones it waits for: those that are there, and not itself. */
function waitsOf(plans: Plan[]) {
  const at = new Map(plans.map(({ value }, i) => [value, i]))
  return plans.map(({ after }, i) => [...new Set(after.flatMap((value) => at.get(value) ?? []))].filter((j) => j !== i))
}

/**
 * The plan with one task somewhere else. It does not begin before what it waits for is over, and what waits for
 * it goes along, by whole days, when it would. Only where that was so before: a plan in which two overlap is
 * left as somebody has made it.
 */
function moved(plans: Plan[], waits: number[][], was: Spans, k: number, span: EventSpan): Spans {
  const now = [...was]
  const held = was[k] as EventSpan
  const kept = (i: number, j: number) => overAt(plans[i], was[i] as EventSpan) <= waitsTo(plans[j], was[j] as EventSpan)
  let to = span
  if (span.from !== held.from)
    for (const i of waits[k]) {
      const short = was[i] && kept(i, k) ? overAt(plans[i], was[i]) - waitsTo(plans[k], to) : 0
      if (short > 0) to = later(to, Math.ceil(short / DAY))
    }
  now[k] = to
  const next = [k]
  for (let i = next.shift(); i !== undefined; i = next.shift())
    plans.forEach((plan, j) => {
      const other = now[j]
      if (!other || j === k || plan.locked || !waits[j].includes(i) || !kept(i, j)) return
      const short = overAt(plans[i], now[i] as EventSpan) - waitsTo(plan, other)
      if (short <= 0) return
      now[j] = later(other, Math.ceil(short / DAY))
      next.push(j)
    })
  return now
}

// ── The days over it ────────────────────────────────────────────────────────

type Unit = { from: (day: string) => string; next: (day: string) => string; long: Intl.DateTimeFormatOptions; short?: Intl.DateTimeFormatOptions; turns?: (day: string) => boolean }

/** Days, weeks, months and years, from the closest to the furthest apart. */
function unitsOf(week: number): Unit[] {
  const date = { day: 'numeric', month: 'short' } as const
  const months = (n: number): Unit => ({
    from: (day) => `${day.slice(0, 5)}${String(Math.floor((Number(day.slice(5, 7)) - 1) / n) * n + 1).padStart(2, '0')}-01`,
    next: (day) => addMonths(day, n),
    long: { month: 'short', year: 'numeric' },
    short: { month: 'short' },
    turns: (day) => day.slice(5, 7) === '01',
  })
  const years = (n: number): Unit => ({
    from: (day) => `${String(Math.max(1, Math.floor(Number(day.slice(0, 4)) / n) * n)).padStart(4, '0')}-01-01`,
    next: (day) => `${String(Math.min(9999, (Math.floor(Number(day.slice(0, 4)) / n) + 1) * n)).padStart(4, '0')}-01-01`,
    long: { year: 'numeric' },
  })
  const fortnight = (day: string) => {
    const first = startOfWeek(day, week)
    return Math.floor(startOf(first) / DAY / 7) % 2 ? addDays(first, -7) : first
  }
  return [
    { from: (day) => day, next: (day) => addDays(day, 1), long: date, short: { day: 'numeric' }, turns: (day) => day.slice(8) === '01' },
    { from: (day) => startOfWeek(day, week), next: (day) => addDays(day, 7), long: date },
    { from: fortnight, next: (day) => addDays(day, 14), long: date },
    months(1),
    months(3),
    months(6),
    ...[1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].map(years),
  ]
}

/** The first days of what stands over the drawing, with their names: the closest for which there is room. */
function scaleOf([from, to]: [number, number], wide: number, locale: string, sizeOf: (text: string) => number) {
  const perDay = (wide * DAY) / (to - from)
  const write = (options: Intl.DateTimeFormatOptions) => (day: string) => formatDate(day, locale, options)
  const units = unitsOf(firstDayOfWeek(locale))
  const about = (unit: Unit) => (startOf(unit.next(unit.from('2004-01-01'))) - startOf(unit.from('2004-01-01'))) / DAY
  const room = (unit: Unit) => sizeOf(write(unit.short ?? unit.long)('2004-09-29')) + (unit.short?.day ? 12 : 16)
  const unit = units.find((one) => about(one) * perDay >= room(one)) ?? units[units.length - 1]
  const [long, short] = [write(unit.long), write(unit.short ?? unit.long)]
  const ticks: { at: number; text: string; wide: number }[] = []
  let day = unit.from(dayAt(from))
  if (startOf(day) < from) day = unit.next(day)
  for (; startOf(day) < to; day = unit.next(day)) {
    const text = !ticks.length || unit.turns?.(day) ? long(day) : short(day)
    ticks.push({ at: startOf(day), text, wide: sizeOf(text) })
  }
  // (A name with its month or its year is longer: the one after it, or before it, may have no room.)
  let free = -Infinity
  const x = ({ at }: { at: number }) => ((at - from) / DAY) * perDay
  return ticks.map((tick, i) => {
    const next = ticks[i + 1]
    const full = next && unit.turns?.(dayAt(next.at)) && x(tick) + tick.wide + 6 > x(next)
    const shows = x(tick) >= free && x(tick) + tick.wide <= wide + EDGE && !full
    if (shows) free = x(tick) + tick.wide + 6
    return { ...tick, text: shows ? tick.text : '' }
  })
}

// ── What is drawn ───────────────────────────────────────────────────────────

/** From one bar to the one that waits for it: out of its end, or down out of it where they overlap, and down on the other one's beginning. */
function wayPath(a: number[], b: number[], rtl: boolean) {
  const [left, right] = [a[0], a[0] + a[2]]
  const side = Math.min(ARROW.in, b[2] / 2)
  const to = rtl ? b[0] + b[2] - side : b[0] + side
  const [y0, y1] = [a[1] + HALF, b[1] + HALF]
  const down = Math.sign(y1 - y0) || 1
  const end = y1 - down * (HALF + ARROW.off)
  const inside = to > left + 1 && to < right - 1
  const out = inside ? to : to >= right - 1 ? right : left
  const turn = Math.min(ARROW.round, Math.abs(to - out), Math.abs(end - y0) / 2)
  const way = inside ? `M${px(to)} ${px(y0 + down * HALF)}` : `M${px(out)} ${px(y0)}L${px(to - Math.sign(to - out) * turn)} ${px(y0)}Q${px(to)} ${px(y0)} ${px(to)} ${px(y0 + down * turn)}`
  return `${way}L${px(to)} ${px(end)}M${px(to - ARROW.head)} ${px(end - down * ARROW.head)}L${px(to)} ${px(end)}L${px(to + ARROW.head)} ${px(end - down * ARROW.head)}`
}

/** What is done of a bar: round where it begins, and at its end only as far as the bar is there. */
function donePath([x, y, w]: number[], share: number, rtl: boolean) {
  const r = Math.min(BAR.corner, w / 2)
  const long = clamp(share * w, Math.min(w, r), w)
  const s = Math.max(0, r - (w - long))
  const [a, b, d] = rtl ? [x + w, x + w - long, -1] : [x, x + long, 1]
  const foot = y + BAR.high
  return `M${px(a + d * r)} ${px(y)}L${px(b - d * s)} ${px(y)}Q${px(b)} ${px(y)} ${px(b)} ${px(y + s)}L${px(b)} ${px(foot - s)}Q${px(b)} ${px(foot)} ${px(b - d * s)} ${px(foot)}L${px(a + d * r)} ${px(foot)}Q${px(a)} ${px(foot)} ${px(a)} ${px(foot - r)}L${px(a)} ${px(y + r)}Q${px(a)} ${px(y)} ${px(a + d * r)} ${px(y)}Z`
}

const diamond = ([x, y, w]: number[]) => `M${px(x + w / 2)} ${px(y)}L${px(x + w)} ${px(y + HALF)}L${px(x + w / 2)} ${px(y + BAR.high)}L${px(x)} ${px(y + HALF)}Z`

/** A part of the days that show: at least one. */
const partOf = ([first, last]: [number, number]) => Math.max(1, Math.round((last - first) / DAY / MORE.part)) * DAY

/** What is held: which task, by what, and how far it has gone. Under a hand there is also `range`, the days that show, which stand still until it wants past them, and `grab`, the moment it was taken by. */
type Held = { value: string; what: 'move' | 'end'; by: 'pointer' | 'keys'; span: EventSpan; range: [number, number] | null; grab: number }

export function GlassGanttChart<T extends GlassGanttTask = GlassGanttTask>({
  tasks: given,
  defaultTasks,
  onTasksChange,
  onTaskChange,
  tone = 'blue',
  color,
  now,
  readOnly = false,
  locale: ownLocale,
  labels: ownLabels,
  empty = 'Nothing planned',
  active: ownActive,
  defaultActive = null,
  onActiveChange,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassGanttChartProps<T>) {
  const locale = usePageLocale(ownLocale)
  const labels = { ...LABELS, ...ownLabels }
  const root = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const axis = useRef<HTMLDivElement>(null)
  const names = useRef<HTMLDivElement>(null)
  const follow = useRef<(() => void) | null>(null)
  const help = useId()
  const mask = useId()
  const place = usePlace(room)
  const seen = useSeen(room)
  const percent = usePercent(locale)
  const today = useToday()
  const [tasks, setTasks, current] = useHeld<T[]>(useSame(given), defaultTasks ?? [], onTasksChange)
  const movable = !readOnly && (given === undefined || !!onTasksChange || !!onTaskChange)

  const plans = useSame(tasks.map(({ value, start, end, milestone = false, locked = false, after = [] }): Plan => ({ value: String(value), from: start, to: end, milestone, locked, after: Array.isArray(after) ? after : [after] })))
  const waits = useMemo(() => waitsOf(plans), [plans])
  const base = useMemo(
    () =>
      plans.map(({ from, to, milestone }) => {
        const span = spanOf({ start: from ?? '', end: milestone ? undefined : to })
        return span && span.from >= YEARS[0] && span.to <= YEARS[1] ? span : null
      }),
    [plans],
  )
  const [held, setHeld] = useState<Held | null>(null)
  const k = held ? plans.findIndex(({ value }) => value === held.value) : -1
  const spans = useMemo(() => (held && k >= 0 && base[k] ? moved(plans, waits, base, k, held.span) : base), [held, k, base, plans, waits])
  const some = spans.some(Boolean)
  const texts = useSame(tasks.map((task) => String(task.label ?? '')))

  // ── Where all is ──
  const range = useMemo((): [number, number] => {
    if (held?.range) return held.range
    const there = spans.filter((span) => span !== null)
    const [from, to] = [Math.min(...there.map((span) => span.from)), Math.max(...there.map((span) => span.to))]
    const [first, last] = [midnightOf(from), Math.max(midnightOf(from) + DAY, midnightOf(to - 1) + DAY)]
    // (Where a task can go further there is room for it.)
    const more = movable ? partOf([first, last]) : 0
    return [Math.max(YEARS[0], first - more), Math.min(YEARS[1], last + more)]
  }, [held?.range, spans, movable])
  const [first, last] = range
  const scale = useMemo(() => {
    if (!place || !some) return null
    const { width, rtl, font } = place
    const narrow = width < NARROW
    // (Capitals and letters set apart, by the page around it, take more room.)
    const { letterSpacing } = getComputedStyle(room.current!)
    const written = writtenIn(room.current, locale)
    const nameOf = (text: string) => widthOf(written(text), font, false) * 1.05 + [...text].length * (parseFloat(letterSpacing) || 0)
    const wide = narrow ? 0 : Math.min(NAMES.most, Math.floor(width * NAMES.part), Math.max(...texts.map((text) => Math.ceil(nameOf(text)) + 2)))
    const start = (narrow ? 0 : wide + NAMES.apart) + EDGE
    const inner = Math.max(1, width - start - EDGE)
    const row = narrow ? ROW.narrow : ROW.wide
    const x = (at: number) => {
      const along = start + ((at - first) / (last - first)) * inner
      return rtl ? width - along : along
    }
    return { width, rtl, font, nameOf, narrow, wide, start, inner, row, x, height: TOP + row * texts.length, ticks: scaleOf([first, last], inner, locale, (text) => widthOf(written(text), font) + [...text].length * (parseFloat(letterSpacing) || 0)) }
  }, [place, some, texts, first, last, locale])
  const keys = useMemo(() => {
    const taken = new Set<string>()
    return plans.map(({ value }, i) => {
      const key = taken.has(value) ? `bar ${value} ${i}` : `bar ${value}`
      taken.add(value)
      return key
    })
  }, [plans])
  const goal = useMemo(() => {
    if (!scale) return null
    const tracks: Tracks = {}
    spans.forEach((span, i) => {
      if (!span) return
      const y = TOP + i * scale.row + (scale.narrow ? ROW.name + 2 : (scale.row - BAR.high) / 2)
      const [a, b] = [scale.x(span.from), scale.x(span.to)]
      const [left, wide] = [Math.min(a, b), Math.abs(b - a)]
      if (plans[i].milestone) tracks[keys[i]] = [left + (span.whole ? wide / 2 : 0) - HALF, y, BAR.high]
      // (A hair less than its days: two that follow each other are two.)
      else tracks[keys[i]] = [wide > BAR.least + 1 ? left + 0.5 : left, y, Math.max(BAR.least, wide - 1)]
    })
    return tracks
  }, [scale, spans, plans, keys])

  // ── In words ──
  const write = useMemo(() => {
    const clock = clockOf(locale)
    const years = dayAt(first).slice(0, 4) !== dayAt(last - 1).slice(0, 4)
    const date: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', ...(years && { year: 'numeric' }) }
    const days = new Intl.NumberFormat(locale, { style: 'unit', unit: 'day', unitDisplay: 'long' })
    const moment = (at: number) => `${formatDate(dayAt(at), locale, date)}, ${clock.time(at - midnightOf(at))}`
    return {
      when: (span: EventSpan, milestone: boolean) => {
        const day = midnightOf(span.from)
        if (span.whole) return milestone || span.to - span.from <= DAY ? formatDate(dayAt(span.from), locale, date) : formatDateRange(dayAt(span.from), dayAt(span.to - DAY), locale, date)
        if (milestone) return moment(span.from)
        return span.to <= day + DAY ? `${formatDate(dayAt(day), locale, date)}, ${clock.range(span.from - day, span.to - day)}` : `${moment(span.from)} – ${moment(span.to)}`
      },
      long: (span: EventSpan, milestone: boolean) => (span.whole && !milestone ? days.format(Math.round((span.to - span.from) / DAY)) : ''),
      ends: (span: EventSpan, milestone: boolean) => {
        const whole = dateFormatter(locale, { dateStyle: 'medium', timeZone: 'UTC' })
        const one = (at: number) => `${whole.format(at * 6e4)}${span.whole ? '' : `, ${clock.time(at - midnightOf(at))}`}`
        return [one(span.from), milestone ? '' : one(span.whole ? span.to - DAY : span.to)]
      },
    }
  }, [locale, first, last])
  const counts = tasks.some(({ progress }) => progress !== undefined)
  const doneOf = (i: number) => (plans[i].milestone || !counts ? null : clamp((Number(tasks[i].progress) || 0) / 100))
  /** What is said of one: when it is, how long that is, how much is done, what it waits for. */
  const told = (i: number, span = spans[i] as EventSpan) => {
    const done = doneOf(i)
    return { when: write.when(span, plans[i].milestone), long: write.long(span, plans[i].milestone), done: done === null ? '' : percent(done), after: waits[i].map((j) => texts[j]).join(', '), description: tasks[i].description }
  }

  // ── What is read ──
  const stops = useMemo(() => base.flatMap((span, i) => (span ? i : [])), [base])
  const [active, setActive] = useValue<string | null>(ownActive, defaultActive, onActiveChange)
  const at = active === null ? -1 : plans.findIndex(({ value }) => value === active)
  const find = (_: number, y: number) => {
    const i = scale ? Math.floor((y - TOP) / scale.row) : -1
    return stops.includes(i) ? i : null
  }
  const reading = useReading(root, { yours: ownActive !== undefined, active: at < 0 ? null : at, onActiveChange: (i) => setActive(i === null ? null : plans[i].value) }, stops, true, find, (i) => {
    const { when, long, done, after, description } = told(i)
    return [texts[i], when, long, done && `${labels.done} ${done}`, after && `${labels.after} ${after}`, description].filter(Boolean).join(', ')
  })
  const lingers = useLinger(reading.active)
  const read = lingers !== null && lingers < plans.length && spans[lingers] ? lingers : null
  const tracks = useRef<Tracks>({})
  const trackOf = (value: unknown) => tracks.current[`bar ${value}`] ?? null
  const middle = ([x, y, w]: number[]) => ({ x: x + w / 2, y: y + HALF })
  const readAt = read !== null ? goal?.[keys[read]] : undefined
  const ride = useRide(readAt ? plans[read!].value : null, readAt ? middle(readAt) : null, (value) => (trackOf(value) ? middle(trackOf(value)!) : null))
  const wideOf = (w: number) => Math.max(LENS.slim, w + 2 * OVER)

  // ── Moving one ──
  const [said, setSaid] = useState('')
  /** The pointer that may take a bar, or has it. */
  const hand = useRef<AbortController | null>(null)
  const has = useRef(false)
  /** How near a point is to a bar that can be taken: which one, and by what. */
  const taken = (x: number, y: number) => {
    const i = movable ? find(x, y) : null
    const track = i === null ? undefined : goal?.[keys[i]]
    if (i === null || !track || !scale || plans[i].locked) return null
    const [left, right] = [track[0], track[0] + track[2]]
    const past = scale.rtl ? left - x : x - right
    if (x < left - GRIP.past || x > right + GRIP.past || y < track[1] - OVER || y > track[1] + BAR.high + OVER) return null
    return { i, what: !plans[i].milestone && track[2] >= GRIP.least && past > -GRIP.in ? ('end' as const) : ('move' as const) }
  }
  /** The moment that is under a hand, with these days showing. */
  const under = (x: number, [first, last]: [number, number]) => {
    const box = room.current?.getBoundingClientRect()
    if (!box || !scale) return first
    const along = (scale.rtl ? box.right - x : x - box.left) / zoomOf(room.current!) - scale.start
    return first + (along / scale.inner) * (last - first)
  }
  const lift = (i: number, what: Held['what'], x?: number) => {
    const span = base[i]
    if (!span) return
    setHeld({ value: plans[i].value, what, by: x === undefined ? 'keys' : 'pointer', span, range: x === undefined ? null : range, grab: x === undefined ? 0 : under(x, range) })
    setSaid(labels.lifted(texts[i], write.when(span, plans[i].milestone)))
  }
  /** What is held goes to where the hand is, as far as there are days; with `more`, and where it wants past them, there are more. */
  const shift = (x: number, more = false) => {
    const was = k >= 0 ? base[k] : null
    if (!held?.range || !was) return
    const ends = held.what === 'end'
    let range = held.range
    const wants = () => Math.round((under(x, range) - held.grab) / DAY)
    const least = () => (ends ? -Math.floor((was.to - was.from - 1) / DAY) : Math.ceil((range[0] - was.from) / DAY))
    const most = () => Math.floor((range[1] - was.to) / DAY)
    if (more) {
      const step = partOf(range)
      // (Not for one that is stopped by what it waits for: it would go nowhere.)
      if (!ends && wants() < least() && same(spans[k], held.span)) range = [Math.max(YEARS[0], range[0] - step), range[1]]
      else if (wants() > most()) range = [range[0], Math.min(YEARS[1], range[1] + step)]
    }
    const by = clamp(wants(), least(), most())
    const span = { ...was, from: was.from + (ends ? 0 : by * DAY), to: was.to + by * DAY }
    if (!same(held.span, span) || range[0] !== held.range[0] || range[1] !== held.range[1]) setHeld({ ...held, span, range })
  }
  const drop = (back = false) => {
    hand.current?.abort()
    hand.current = null
    has.current = false
    if (!held) return
    setHeld(null)
    if (k < 0) return
    const [span, was] = [spans[k], base[k]]
    if (!span || !was) return
    back ||= !movable
    setSaid((back ? labels.cancelled : labels.dropped)(texts[k], write.when(back ? was : span, plans[k].milestone)))
    if (back) return
    const olds = current.current
    const all = olds.map((task, i) => {
      const to = spans[i]
      if (!to || same(to, base[i])) return task
      const { start, end } = timesOf(to)
      // (What had no end of its own has none now, unless that is what was moved.)
      return { ...task, start, ...((task.end !== undefined || (i === k && held.what === 'end')) && { end }) }
    })
    if (all.every((task, i) => task === olds[i])) return
    all.forEach((task, i) => task !== olds[i] && onTaskChange?.(task, olds[i]))
    setTasks(all)
  }
  const latest = useRef({ drop, shift, lift, reading })
  latest.current = { drop, shift, lift, reading }
  useEffect(() => () => hand.current?.abort(), [])
  // It went away, or nothing can be moved any more: it is put back.
  const lost = !!held && (k < 0 || !base[k] || !movable || plans[k].locked)
  useLayoutEffect(() => {
    if (lost) latest.current.drop(true)
  }, [lost])

  const press = (event: PointerEvent<HTMLDivElement>) => {
    if (held) latest.current.drop()
    if (event.button !== 0 || !event.isPrimary) return
    const box = room.current!.getBoundingClientRect()
    const from = { x: event.clientX, y: event.clientY }
    const on = taken((from.x - box.left) / zoomOf(room.current!), (from.y - box.top) / zoomOf(room.current!))
    if (!on) return
    hand.current?.abort()
    const over = new AbortController()
    hand.current = over
    const touch = event.pointerType !== 'mouse'
    let x = from.x
    const take = () => {
      has.current = true
      // (The click at the end of a drag is a press on nothing.)
      const hush = new AbortController()
      const how = { signal: hush.signal, capture: true }
      window.addEventListener('click', (click) => { if (click.detail) { click.stopPropagation(); click.preventDefault() } }, how)
      window.addEventListener('pointerdown', () => hush.abort(), how)
      window.addEventListener('pointerup', () => setTimeout(() => hush.abort(), touch ? 300 : 0), how)
      getGlassEngine()?.dim(event.pointerId)
      // (Drawn before the next move: on a slow machine that, or the end of it, comes before React's own turn.)
      flushSync(() => {
        latest.current.reading.set(on.i)
        latest.current.lift(on.i, on.what, from.x)
      })
      const more = window.setInterval(() => latest.current.shift(x, true), MORE.every)
      over.signal.addEventListener('abort', () => clearInterval(more))
    }
    // A finger that rests takes it; one that goes on before that scrolls, or reads.
    const wait = touch ? window.setTimeout(take, START.hold) : 0
    over.signal.addEventListener('abort', () => clearTimeout(wait))
    const listen = <K extends keyof WindowEventMap>(type: K, does: (event: WindowEventMap[K]) => void) => window.addEventListener(type, does, { signal: over.signal, capture: true })
    listen('pointermove', (move) => {
      if (move.pointerId !== event.pointerId) return
      // (A mouse let go where the page could not see it.)
      if (!touch && !move.buttons) return latest.current.drop()
      const far = Math.hypot(move.clientX - from.x, move.clientY - from.y)
      if (!has.current) {
        if (touch ? far > START.finger : far >= START.mouse) {
          if (touch) return over.abort()
          take()
        }
        if (!has.current) return
      }
      latest.current.shift((x = move.clientX))
    })
    listen('pointerup', (up) => {
      if (up.pointerId !== event.pointerId) return
      const had = has.current
      // (Where it is let go counts, also if the last move has not been drawn yet.)
      if (had) flushSync(() => latest.current.shift(up.clientX))
      latest.current.drop()
      const box = room.current?.getBoundingClientRect()
      // (Let go outside, nothing tells the drawing that the pointer has left it.)
      if (had && !touch && box && (up.clientX < box.left || up.clientX > box.right || up.clientY < box.top || up.clientY > box.bottom)) latest.current.reading.set(null)
    })
    listen('pointercancel', (gone) => gone.pointerId === event.pointerId && latest.current.drop(true))
    listen('contextmenu', (menu) => touch && has.current && menu.preventDefault())
    listen('keydown', (key) => {
      if (key.key !== 'Escape' || !has.current) return
      key.preventDefault()
      key.stopPropagation()
      latest.current.drop(true)
    })
  }
  const typed = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    const space = event.key === ' ' || event.key === 'Enter'
    if (!held) {
      if (!space || !movable || reading.active === null || plans[reading.active].locked) return reading.props.onKeyDown?.(event)
      event.preventDefault()
      return event.repeat ? undefined : lift(reading.active, 'move')
    }
    if (event.key === 'Tab') return
    event.preventDefault()
    if (event.key === 'Escape') {
      event.stopPropagation()
      return drop(true)
    }
    if (held.by !== 'keys') return
    if (space) return event.repeat ? undefined : drop()
    const way = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    const from = spans[k]
    if (!way || !from) return
    const days = scale?.rtl ? -way : way
    // (From where it is seen: what it waits for may have stopped it.)
    if (event.shiftKey && plans[k].milestone) return
    const span = nudged(from, { days, end: event.shiftKey }, DAY)
    if (span.to - span.from > 0 || !event.shiftKey) setHeld({ ...held, what: event.shiftKey ? 'end' : held.what, span })
  }
  const pointer = (event: PointerEvent<HTMLDivElement>) => {
    if (has.current) return
    if (event.pointerType === 'mouse' && room.current) {
      const box = room.current.getBoundingClientRect()
      const on = taken((event.clientX - box.left) / zoomOf(room.current), (event.clientY - box.top) / zoomOf(room.current))
      event.currentTarget.style.cursor = !on ? '' : on.what === 'end' ? 'ew-resize' : 'grab'
    }
    reading.props.onPointerMove?.(event)
  }

  // ── Motion ──
  const paint = (now: Tracks) => {
    tracks.current = now
    svg.current?.querySelectorAll<SVGElement>('[data-mark]').forEach((mark) => {
      const { mark: what, one, to } = mark.dataset
      const track = now[keys[Number(one)]]
      if (!track) return
      // (Under a hand what goes along may leave the days that show.)
      const [x, y, w] = track
      if (what === 'way') {
        const other = now[keys[Number(to)]]
        if (other) mark.setAttribute('d', wayPath(track, other, scale?.rtl ?? false))
      } else if (what === 'done') mark.setAttribute('d', donePath(track, Number(mark.dataset.share), scale?.rtl ?? false))
      else if (what === 'day') mark.setAttribute('d', diamond(track))
      else if (what === 'grip') mark.setAttribute('x', String(px(scale?.rtl ? x + 5 : x + w - 7)))
      else for (const [name, value] of Object.entries({ x, y, width: Math.max(0, w), rx: Math.min(BAR.corner, w / 2) })) mark.setAttribute(name, String(px(value)))
    })
    follow.current?.()
  }
  const ready = seen && !!scale
  const again = () => pictureAgain(svg.current)
  const aim = useSame(goal)
  useMoves(aim, null, '', place, seen, paint, again)
  // (What a render brings, a grip or more that is done, is drawn where its bar is.)
  useLayoutEffect(() => paint(tracks.current))
  useAxis(axis, scale, place, false, again)
  useAxis(names, scale, place, false, again)
  useLayoutEffect(() => {
    const el = svg.current
    if (!ready || !scale || !el) return
    const { width, rtl } = scale
    const moves = !still() && getGlassEngine()
    const shut = rtl ? `inset(-8px 0 -8px ${width}px)` : `inset(-8px ${width}px -8px 0)`
    const run = el.animate(moves ? { clipPath: [shut, 'inset(-8px 0 -8px 0)'] } : { opacity: [0, 1] }, moves ? DRAW : { duration: 250, easing: 'ease-out' })
    run.onfinish = () => pictureAgain(el)
    return () => run.cancel()
  }, [ready])
  useLayoutEffect(() => pictureAgain(svg.current), [reading.active, held, tasks, tone, color])

  // ── The drawing ──
  const [plain, lit] = [inkOf({ tone: 'neutral' }, 0), inkOf({ tone: 'blue' }, 0)]
  const inks = tasks.map((task) => inkOf(task.tone ? { tone: task.tone } : { tone, color }, 0))
  const nowAt = useMemo(() => {
    const day = spanOf({ start: now ?? today ?? '' })
    return day && (day.whole ? day.from + DAY / 2 : day.from)
  }, [now, today])
  const line = scale && nowAt !== null && nowAt >= first && nowAt <= last ? scale.x(nowAt) : null
  const reads = read !== null ? told(read) : null
  const caption = label ?? (labelledBy ? undefined : labels.task)
  const after = waits.some((all) => all.length)
  const described = tasks.some(({ description }) => description)
  const ghost = held && k >= 0 && base[k] && scale && !plans[k].milestone && !same(base[k], spans[k]) ? [scale.x(base[k].from), scale.x(base[k].to)].sort((a, b) => a - b) : null
  /** Over a bar, in a narrow place: how wide its name is there. */
  const nameWide = (i: number) => (scale ? Math.min(scale.inner, scale.nameOf(texts[i])) + 6 : 0)
  /** No line runs through a name: a mask for one that is at `x` and begins at `top`. */
  const beside = (x: number, top = 0) => {
    if (!scale?.narrow) return undefined
    const along = (scale.rtl ? scale.width - x : x) - EDGE + 3
    const holes = texts.flatMap((_, i) => (along < nameWide(i) ? TOP + i * scale.row + 2 - top : []))
    // gradient-ok: a mask, with holes where the names are.
    return holes.length ? `linear-gradient(${holes.map((y) => `#000 ${y}px, #0000 ${y}px, #0000 ${y + 18}px, #000 ${y + 18}px`).join(', ')})` : undefined
  }
  const high = scale?.height ?? TOP + ROW.wide * tasks.length

  return (
    <div ref={root} className={`not-prose [:where(&)]:relative min-w-0 ${fills(className)} [:where(&)]:text-start ${className}`} {...rest}>
      <div ref={room} className="relative isolate" style={{ height: some && scale ? high : undefined }}>
        {some && !scale && (
          <div className="@container">
            <div className="h-[calc(26px+var(--rows)*50px)] @min-[480px]:h-[calc(26px+var(--rows)*36px)]" style={{ '--rows': tasks.length } as object} />
          </div>
        )}
        {!some && <div className="grid min-h-40 place-items-center">{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>}
        {scale && goal && (
          <>
            <div ref={axis} aria-hidden className="absolute inset-0 text-[12px] leading-[16px] whitespace-nowrap tabular-nums">
              {scale.ticks.map(({ at }) => (
                <span key={`line ${at}`} className={`absolute top-0 bottom-0 w-px ${LINE}`} style={{ left: Math.round(scale.x(at)), maskImage: beside(scale.x(at)) }} />
              ))}
              {scale.ticks.map(({ at, text }) => text && (
                <span key={at} className={`absolute top-0 ${QUIET}`} style={{ [scale.rtl ? 'right' : 'left']: Math.round(scale.rtl ? scale.width - scale.x(at) : scale.x(at)) + 5 }}>
                  <bdi>{text}</bdi>
                </span>
              ))}
            </div>
            <svg ref={svg} aria-hidden width={scale.width} height={high} className="absolute inset-0 overflow-x-clip print:opacity-100!" style={{ opacity: ready ? undefined : 0 }}>
              {ghost && <rect x={px(ghost[0])} y={goal[keys[k]][1]} width={px(ghost[1] - ghost[0])} height={BAR.high} rx={BAR.corner} fill="currentColor" fillOpacity={0.1} />}
              {/* (No line runs through a name that stands over its bar.) */}
              {scale.narrow && (
                <mask id={mask} maskUnits="userSpaceOnUse" x={0} y={0} width={scale.width} height={high}>
                  <rect width="100%" height="100%" fill="#fff" />
                  {texts.map((_, i) => {
                    const wide = nameWide(i)
                    return <rect key={keys[i]} x={px(scale.rtl ? scale.width - EDGE + 3 - wide : EDGE - 3)} y={TOP + i * scale.row + 2} width={px(wide)} height={18} rx={4} fill="#000" />
                  })}
                </mask>
              )}
              <g mask={scale.narrow ? `url(#${mask})` : undefined}>
              {waits.map((all, i) =>
                all.map((j) => {
                  if (!spans[i] || !spans[j]) return null
                  const on = reading.active === i || reading.active === j
                  const ink = on ? lit : plain
                  return <path key={`${keys[j]} ${keys[i]}`} style={ink.style} className={ink.className} data-mark="way" data-one={j} data-to={i} data-on={on || undefined} fill="none" stroke={INK} strokeWidth={on ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round" />
                }),
              )}
              </g>
              {plans.map(({ milestone, locked }, i) => {
                if (!spans[i]) return null
                const done = doneOf(i)
                return (
                  <g key={keys[i]} {...inks[i]}>
                    {milestone ? (
                      <path data-mark="day" data-one={i} fill={INK} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
                    ) : (
                      <>
                        <rect data-mark="bar" data-one={i} height={BAR.high} fill={INK} fillOpacity={done === null ? 1 : 0.22} stroke={done === null ? undefined : INK} strokeWidth={1} />
                        {!!done && <path data-mark="done" data-one={i} data-share={done} fill={INK} />}
                        {movable && !locked && reading.active === i && goal[keys[i]][2] >= GRIP.least && <rect data-mark="grip" data-one={i} y={goal[keys[i]][1] + 4} width={2} height={BAR.high - 8} rx={1} fill={done === null || done > 0.98 ? '#fff' : INK} />}
                      </>
                    )}
                  </g>
                )
              })}
            </svg>
            {line !== null && (
              <div aria-hidden className="absolute bottom-0 w-px" style={{ top: TOP - 6, left: line }}>
                <span className={`absolute inset-y-0 -left-px w-0.5 ${TONE.red.solid}`} style={{ maskImage: beside(line, TOP - 6) }} />
                <span className={`absolute -top-1 -left-1 size-2 rounded-full ${TONE.red.solid}`} />
              </div>
            )}
            <div ref={names} aria-hidden className="absolute inset-0 text-[12px] leading-[16px]">
              {texts.map((text, i) => (
                <span key={keys[i]} dir="auto" className={`absolute truncate ${scale.rtl ? 'text-right' : 'text-left'}`} style={scale.narrow ? { [scale.rtl ? 'right' : 'left']: EDGE, top: TOP + i * scale.row + 3, maxWidth: scale.inner } : { [scale.rtl ? 'right' : 'left']: 0, top: TOP + i * scale.row + (scale.row - 16) / 2, width: scale.wide }}>
                  {text}
                </span>
              ))}
            </div>
            <div
              {...reading.props}
              onPointerDown={(event) => {
                press(event)
                reading.props.onPointerDown?.(event)
              }}
              onPointerMove={pointer}
              onPointerUp={(event) => !has.current && reading.props.onPointerUp?.(event)}
              onPointerLeave={(event) => !has.current && reading.props.onPointerLeave?.(event)}
              onKeyDown={typed}
              onBlur={(event) => {
                if (held && !document.hasFocus()) return
                if (held?.by === 'keys') drop()
                if (!has.current) reading.props.onBlur?.(event)
              }}
              data-drawer-no-drag=""
              data-carousel-no-drag=""
              aria-label={caption}
              aria-labelledby={labelledBy}
              aria-describedby={movable ? help : undefined}
              className={`absolute inset-0 touch-pan-y rounded-[8px] select-none [-webkit-touch-callout:none] ${held?.by === 'pointer' ? (held.what === 'end' ? 'cursor-ew-resize!' : 'cursor-grabbing!') : ''} ${FOCUS} focus-visible:outline-offset-8!`}
            />
            {readAt && reads && (
              <ReadingGlass
                open={reading.active !== null}
                at={ride.at}
                across={ride.across}
                where={(x, y): Spot => ({ x: x + ride.shift().x, y: y + ride.shift().y, width: wideOf(trackOf(plans[read!].value)?.[2] ?? readAt[2]), height: LENS.slim })}
                width={wideOf(readAt[2])}
                height={LENS.slim}
                corners="rounded-[14px]"
                room={{ width: scale.width, height: high }}
                rtl={scale.rtl}
                least={100}
                optics={RIM}
                keyed={reading.keyed}
                follow={follow}
              >
                <p dir="auto" className="text-xs leading-4 wrap-anywhere opacity-70">
                  {texts[read!]}
                </p>
                <p className="font-semibold tabular-nums">
                  <bdi>{reads.when}</bdi>
                </p>
                {(reads.long || reads.done) && (
                  <p className="tabular-nums">
                    <bdi>{reads.long}</bdi>
                    {reads.long && reads.done && ' · '}
                    <bdi>{reads.done && `${labels.done} ${reads.done}`}</bdi>
                  </p>
                )}
                {reads.after && (
                  <p className="wrap-anywhere">
                    <span className="opacity-70">{labels.after}</span> <bdi>{reads.after}</bdi>
                  </p>
                )}
                {reads.description && (
                  <p dir="auto" className="wrap-anywhere">
                    {reads.description}
                  </p>
                )}
              </ReadingGlass>
            )}
          </>
        )}
      </div>
      {movable && some && (
        <span id={help} hidden>
          {labels.help}
        </span>
      )}
      {movable && (
        <span aria-live="assertive" className="sr-only fixed!">
          {said}
        </span>
      )}
      {some && (
        <Sheet
          caption={caption}
          corner={labels.task}
          heads={[labels.start, labels.end, ...(counts ? [labels.done] : []), ...(after ? [labels.after] : []), ...(described ? [labels.description] : [])]}
          names={texts}
          cells={plans.map((plan, i) => {
            const [span, done] = [base[i], doneOf(i)]
            return [...(span ? write.ends(span, plan.milestone) : ['', '']), ...(counts ? [done === null ? '' : percent(done)] : []), ...(after ? [waits[i].map((j) => texts[j]).join(', ')] : []), ...(described ? [tasks[i].description ?? ''] : [])]
          })}
        />
      )}
    </div>
  )
}

export default GlassGanttChart
