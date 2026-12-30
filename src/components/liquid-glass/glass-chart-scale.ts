// The arithmetic of glass-chart.tsx: round numbers for an axis, the names of days, months and hours
// along the other, and the outlines of a line, an area, a bar and a slice. Numbers in, numbers or a
// path out: no React, no DOM. A gap in the data is NaN here, and a line stops at it.
// COPY VERBATIM. MIT, see LICENSE.

export type GlassChartCurve = 'smooth' | 'straight'

const there = (v: number | undefined): v is number => v !== undefined && v === v
/** Two decimals are enough for a screen, and keep a path of a thousand points short. */
const px = (v: number) => Math.round(v * 100) / 100

// ── The axis of the values ──────────────────────────────────────────────────

/** The round numbers an axis from `lo` to `hi` stands on, `steps` apart at most: 1, 2, 2.5 or 5, times a power of ten. `whole`: the values are counts, so there is no line at a half. */
export function niceTicks(lo: number, hi: number, steps: number, whole = false): { ticks: number[]; step: number } {
  const power = 10 ** Math.floor(Math.log10((hi - lo) / steps))
  for (const factor of [1, 2, 2.5, 5, 10, 20]) {
    const step = whole ? Math.max(1, Math.ceil(factor * power)) : factor * power
    const from = Math.floor(lo / step + 1e-9)
    const to = Math.ceil(hi / step - 1e-9)
    // (0.1 + 0.2 is not 0.3: the twelfth digit is where such a sum is still right.)
    if (to - from <= steps) return { ticks: Array.from({ length: to - from + 1 }, (_, i) => Number(((from + i) * step).toPrecision(12))), step }
  }
  return { ticks: [lo, hi], step: hi - lo }
}

/** How the numbers of an axis are written: with the digits its steps differ in, short from ten thousand on where that is shorter, and as powers of ten where nothing else has room. */
export function tickFormat(ticks: number[], step: number, style?: string): Intl.NumberFormatOptions {
  const most = Math.max(...ticks.map(Math.abs))
  const place = Math.floor(Math.log10(step) + 1e-9)
  const digits = Math.floor(Math.log10(most) + 1e-9) - place + 1 + (Math.abs(step / 10 ** place - 2.5) < 1e-6 ? 1 : 0)
  const notation = most >= 1e15 || most < 1e-4 ? 'scientific' : most >= 1e4 && digits <= 3 ? 'compact' : undefined
  // (Money has both its digits, or none: $3.75, $3.50, and not $3.5.)
  const cents = Math.max(0, (Math.abs(step / 10 ** place - 2.5) < 1e-6 ? 1 : 0) - place)
  if (style === 'currency' && !notation && cents) return { minimumFractionDigits: Math.max(2, cents), maximumFractionDigits: Math.max(2, cents), minimumSignificantDigits: undefined, maximumSignificantDigits: undefined }
  return { ...(notation && { notation }), minimumFractionDigits: 0, minimumSignificantDigits: 1, maximumSignificantDigits: Math.min(21, Math.max(1, digits)) }
}

// ── The axis of what they are of ────────────────────────────────────────────

const DAY = 864e5
/** The calendars that have the months of a written day. In another (the Persian one) a month would be named where it does not begin: there the names are Gregorian too, as in GlassCalendar. */
const MONTHS = /^(gregory|iso8601|buddhist|japanese|roc)$/
/** A day as the kit writes it, with a time or without: "2026-10-16", "2026-10-16T09:00". */
const WRITTEN = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?)?$/

/** A moment with its zone, as an API writes it: "2026-10-16T09:00:00Z". */
export const isMoment = (x: unknown) => x instanceof Date || (typeof x === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})$/.test(x))

/** A place along the axis as a number: a number's own, the moment of a date. Null for a name, which takes the next place. */
export const placeOf = (x: unknown): number | null =>
  typeof x === 'number' ? x : x instanceof Date ? x.getTime() : typeof x === 'string' && WRITTEN.test(x) ? Date.parse(x.length > 10 ? `${x}Z` : x) : isMoment(x) ? Date.parse(x as string) : null

export type TimeWords = {
  /** Under the axis. January goes by its year where there is more than one. */
  short: (time: number) => string
  /** Where there is room, or no other date beside it. */
  long: (time: number) => string
  /** The points that begin a month (or a day, where they are hours): what is named under the axis where there are too many points for a word each. `level` is 1 for a quarter, 2 for a half and 3 for a year. */
  turns: { i: number; text: string; level: number }[]
}

/** What to call the dates of a chart: by the least time between two of them, they are years, months, days or hours. `utc`: they are the kit's written days, else moments, read where the visitor is. */
export function timeWords(times: number[], locale: string, utc: boolean): TimeWords {
  let gap = Infinity
  for (let i = 1; i < times.length; i++) gap = Math.min(gap, Math.abs(times[i] - times[i - 1]) || Infinity)
  const span = Math.abs(times[times.length - 1] - times[0])
  const write = (options: Intl.DateTimeFormatOptions) => {
    const all = { ...options, timeZone: utc ? 'UTC' : undefined }
    const own = new Intl.DateTimeFormat(locale, all)
    const { format } = MONTHS.test(own.resolvedOptions().calendar) ? own : new Intl.DateTimeFormat(locale, { ...all, calendar: 'gregory' })
    return (time: number) => format(time)
  }
  const read = (time: number) => {
    const at = new Date(time)
    return utc ? { month: at.getUTCMonth(), day: at.getUTCDate(), hour: at.getUTCHours(), minute: at.getUTCMinutes() } : { month: at.getMonth(), day: at.getDate(), hour: at.getHours(), minute: at.getMinutes() }
  }
  const unit = gap === Infinity ? 'day' : gap > 360 * DAY ? 'year' : gap > 27 * DAY ? 'month' : gap > 0.9 * DAY ? 'day' : 'hour'
  const year = write({ year: 'numeric' })
  const day = write({ day: 'numeric', month: 'short' })
  const names = write({ month: 'short' })
  const month = (time: number) => (span > 340 * DAY && read(time).month === 0 ? year(time) : names(time))
  // ("6 PM" where the day has two halves; "18" alone would be any number.)
  const full = times.every((time) => read(time).minute === 0) && new Intl.DateTimeFormat(locale, { hour: 'numeric' }).resolvedOptions().hour12
  const hour: Intl.DateTimeFormatOptions = { hour: 'numeric', ...(!full && { minute: '2-digit' }) }
  const dated = write({ day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })

  const turns: TimeWords['turns'] = []
  if (unit !== 'year') {
    let last: ReturnType<typeof read> | null = null
    times.forEach((time, i) => {
      const now = read(time)
      const begins = unit === 'hour' ? (last ? now.day !== last.day : now.hour === 0) : last ? now.month !== last.month : now.day === 1
      last = now
      if (begins) turns.push({ i, text: unit === 'hour' ? day(time) : month(time), level: unit === 'hour' || now.month % 3 ? 0 : now.month % 6 ? 1 : now.month ? 2 : 3 })
    })
  }
  return {
    short: { year, month, day, hour: span > 1.1 * DAY ? dated : write(hour) }[unit],
    long: { year, month: write({ month: 'long', year: 'numeric' }), day: write({ weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }), hour: dated }[unit],
    turns,
  }
}

/** Every second, third… then every fifteenth, fiftieth: the next count that reads as a step. */
const roundCount = (n: number) => {
  const by = n <= 12 ? 1 : n <= 30 ? 5 : 5 * 10 ** Math.floor(Math.log10(n))
  return Math.ceil(n / by) * by
}

/** Which of the labels stand under the axis: every one, or every second, third…, so that none comes within `apart` px of the next. `at` is a label's middle and `wide` its width. */
export function spaced(items: number[], at: (item: number) => number, wide: (item: number) => number, room: number, apart = 14): number[] {
  // (No label is narrower than 6 px, which spares measuring a thousand of them.)
  for (let every = roundCount(Math.max(1, Math.ceil((items.length * (apart + 6)) / Math.max(1, room)))); every < items.length; every = roundCount(every + 1)) {
    const kept = items.filter((_, i) => i % every === 0)
    if (kept.every((item, i) => i === 0 || Math.abs(at(item) - at(kept[i - 1])) >= (wide(item) + wide(kept[i - 1])) / 2 + apart)) return kept
  }
  return items.slice(0, 1)
}

// ── Lines ───────────────────────────────────────────────────────────────────

/**
 * How steep a smooth line is at a point: Steffen's rule (1990), as d3's `curveMonotoneX` has it. The
 * curve never goes past its points, so it shows no peak and no dip that is not in the data.
 */
function slopeAt(xs: number[], ys: number[], i: number): number {
  const rise = (a: number, b: number) => (there(ys[a]) && there(ys[b]) && xs[b] !== xs[a] ? (ys[b] - ys[a]) / (xs[b] - xs[a]) : NaN)
  const inner = (k: number) => {
    const before = rise(k - 1, k)
    const after = rise(k, k + 1)
    if (!there(before) || !there(after)) return NaN
    const h0 = xs[k] - xs[k - 1]
    const h1 = xs[k + 1] - xs[k]
    return (Math.sign(before) + Math.sign(after)) * Math.min(Math.abs(before), Math.abs(after), 0.5 * Math.abs((before * h1 + after * h0) / (h0 + h1))) || 0
  }
  const own = inner(i)
  if (there(own)) return own
  // At an end it leans as its one neighbour lets it.
  const after = rise(i, i + 1)
  const side = there(after) ? after : rise(i - 1, i)
  if (!there(side)) return 0
  const next = inner(there(after) ? i + 1 : i - 1)
  return there(next) ? (3 * side - next) / 2 : side
}

/** From the point `from` on to the point `to` (either way round), without the first move. */
function stretch(xs: number[], ys: number[], from: number, to: number, curve: GlassChartCurve): string {
  const way = to < from ? -1 : 1
  let path = ''
  let lean = curve === 'smooth' ? slopeAt(xs, ys, from) : 0
  for (let i = from; i !== to; i += way) {
    const j = i + way
    if (curve === 'straight') path += `L${px(xs[j])} ${px(ys[j])}`
    else {
      const next = slopeAt(xs, ys, j)
      const third = (xs[j] - xs[i]) / 3
      path += `C${px(xs[i] + third)} ${px(ys[i] + third * lean)} ${px(xs[j] - third)} ${px(ys[j] - third * next)} ${px(xs[j])} ${px(ys[j])}`
      lean = next
    }
  }
  return path
}

/** The stretches of points with no gap in them, as first and last. */
function runs(ys: number[]): [number, number][] {
  const found: [number, number][] = []
  for (let i = 0; i < ys.length; i++) {
    if (!there(ys[i])) continue
    if (i > 0 && there(ys[i - 1])) found[found.length - 1][1] = i
    else found.push([i, i])
  }
  return found
}

/** A line through the points. */
export const linePath = (xs: number[], ys: number[], curve: GlassChartCurve) =>
  runs(ys)
    .map(([a, b]) => (a === b ? '' : `M${px(xs[a])} ${px(ys[a])}${stretch(xs, ys, a, b, curve)}`))
    .join('')

/** The points with a gap at both sides, which no line reaches: strokes of no length, dots by their round ends. */
export const dotsPath = (xs: number[], ys: number[]) =>
  runs(ys)
    .map(([a, b]) => (a === b ? `M${px(xs[a])} ${px(ys[a])}h0` : ''))
    .join('')

/** What lies between a line and the one under it. */
export const areaPath = (xs: number[], tops: number[], bases: number[], curve: GlassChartCurve) =>
  runs(tops)
    .map(([a, b]) => (a === b ? '' : `M${px(xs[a])} ${px(tops[a])}${stretch(xs, tops, a, b, curve)}L${px(xs[b])} ${px(bases[b])}${stretch(xs, bases, b, a, curve)}Z`))
    .join('')

/** How high the line is at `x`, between its points too; across a gap, on the straight way over it. */
export function heightAt(xs: number[], ys: number[], x: number, curve: GlassChartCurve): number {
  const way = xs[xs.length - 1] < xs[0] ? -1 : 1
  let a = -1
  let b = -1
  for (let i = 0; i < xs.length && b < 0; i++) {
    if (!there(ys[i])) continue
    if ((xs[i] - x) * way <= 0) a = i
    else b = i
  }
  if (a < 0 || b < 0) return ys[Math.max(a, b)] ?? NaN
  const h = xs[b] - xs[a]
  const t = (x - xs[a]) / h
  if (curve === 'straight' || b - a > 1) return ys[a] + (ys[b] - ys[a]) * t
  const m0 = slopeAt(xs, ys, a) * h
  const m1 = slopeAt(xs, ys, b) * h
  return (2 * t ** 3 - 3 * t ** 2 + 1) * ys[a] + (t ** 3 - 2 * t ** 2 + t) * m0 + (3 * t ** 2 - 2 * t ** 3) * ys[b] + (t ** 3 - t ** 2) * m1
}

// ── Bars and slices ─────────────────────────────────────────────────────────

/** A bar from `a` to `b` along the axis, and from `base` to `tip` across it: square at its base, its corners rounded by `corner` at its tip. */
export function barPath(a: number, b: number, base: number, tip: number, corner: number, upright: boolean): string {
  const tall = tip - base
  if (!(Math.abs(tall) > 0.25)) return ''
  const r = Math.min(corner, (b - a) / 2, Math.abs(tall))
  const shoulder = tip - Math.sign(tall) * r
  const at = (along: number, across: number) => (upright ? `${px(along)} ${px(across)}` : `${px(across)} ${px(along)}`)
  return r > 0
    ? `M${at(a, base)}L${at(a, shoulder)}Q${at(a, tip)} ${at(a + r, tip)}L${at(b - r, tip)}Q${at(b, tip)} ${at(b, shoulder)}L${at(b, base)}Z`
    : `M${at(a, base)}L${at(a, tip)}L${at(b, tip)}L${at(b, base)}Z`
}

const TURN = 2 * Math.PI
/** A point of a circle about (`c`, `c`), `turns` of the way round from the top. */
export const onRing = (c: number, radius: number, turns: number) => [c + radius * Math.sin(turns * TURN), c - radius * Math.cos(turns * TURN)] as const

/** A slice of a ring from `from` to `to` (in turns), `gap` px from the ones beside it. Thinner than the gap it is a sliver, never nothing. */
export function slicePath(c: number, outer: number, inner: number, from: number, to: number, gap: number, corner: number): string {
  if (!(to - from > 1e-6)) return ''
  const p = (radius: number, angle: number) => onRing(c, radius, angle / TURN).map(px).join(' ')
  if (to - from > 1 - 1e-6) return [outer, inner].map((r, i) => `M${p(r, 0)}A${r} ${r} 0 0 ${1 - i} ${p(r, Math.PI)}A${r} ${r} 0 0 ${1 - i} ${p(r, 0)}Z`).join('')
  const middle = ((from + to) / 2) * TURN
  // (The gap is as wide at the hole as at the rim.)
  const half = (radius: number) => Math.max(0.5 / radius, ((to - from) / 2) * TURN - gap / 2 / radius)
  const round = (radius: number) => Math.min(corner, half(radius) * radius, (outer - inner) / 2)
  const [o, i, ro, ri] = [half(outer), half(inner), round(outer), round(inner)]
  const [a, b, c0, d] = [middle - o, middle + o, middle + i, middle - i]
  return (
    `M${p(outer - ro, a)}Q${p(outer, a)} ${p(outer, a + ro / outer)}A${outer} ${outer} 0 ${2 * (o - ro / outer) > Math.PI ? 1 : 0} 1 ${p(outer, b - ro / outer)}Q${p(outer, b)} ${p(outer - ro, b)}` +
    `L${p(inner + ri, c0)}Q${p(inner, c0)} ${p(inner, c0 - ri / inner)}A${inner} ${inner} 0 ${2 * (i - ri / inner) > Math.PI ? 1 : 0} 0 ${p(inner, d + ri / inner)}Q${p(inner, d)} ${p(inner + ri, d)}Z`
  )
}
