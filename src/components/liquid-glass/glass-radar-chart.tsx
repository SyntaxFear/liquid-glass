'use client'

// GlassRadarChart — several measures of one thing as a shape around a middle, read with Chart's reading glass.
//
//   <GlassRadarChart
//     aria-label="How guests rated the houses"
//     data={[{ of: 'Quiet', lisbon: 8.4, porto: 6.9 }, { of: 'Kitchen', lisbon: 7.1, porto: 8.8 }, …]}
//     x="of"                                               // a spoke a row
//     series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]}   // a shape a series
//     max={10}
//   />
//
// The rows, the series, the numbers and the words are said as Chart's are, and the colours, the dashes, the
// scale, the lens and its pane are Chart's own. Every spoke has the same scale, from the middle out: give it
// measures of one kind (marks out of ten, shares), and `max` where the best there can be is known.
// Point at it, touch it or reach it with Tab: the lens goes along the outer shape from spoke to spoke, a point
// of every other shape goes along with it, and the pane has their values. A value that is missing (null) leaves
// a shape open, and an open one is not filled. Less than three rows make no shape: use bars.
// The marks are SVG; the glass is there only while it is read with. A table of it all is there for a screen
// reader. Needs UI SDK's packages, as Chart does. Under reduced motion nothing travels: the shapes fade in, and
// the lens is at each spoke at once. Without WebGL2 the lens is a plain ring, and the pane a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { useCallback, useMemo, useRef } from 'react'

import { clamp } from './engine'
import { DASHES, INK, inkOf, LENS, pictureAgain, ReadingGlass, real, Sample, Sheet, useLinger, useMoves, useNumbers, usePlace, useReading, useSame, useSeen, Value, widthOf, writtenIn, type GlassChartProps, type Spot, type Tracks } from './glass-chart'
import { niceTicks, tickFormat } from './glass-chart-scale'
import { usePageLocale } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { fills, FOCUS, QUIET } from './glass-parts'

export type GlassRadarChartProps<Row> = {
  /** What a row is of, written at the end of its spoke: the name of a field, or a function of the row. */
  x: (keyof Row & string) | ((row: Row) => string | number)
  /** The value in the middle. It takes in at least this and never cuts the data. Default 0, or less where there is less. */
  min?: number
  /** The value at the rim. It takes in at least this (10 for marks out of ten). Default: a round number over the highest. */
  max?: number
  /** How tall it is with the names around it, in px. Default 280. */
  height?: number
} & Pick<GlassChartProps<Row>, 'data' | 'series' | 'xLabel' | 'legend' | 'empty' | 'format' | 'locale' | 'active' | 'defaultActive' | 'onActiveChange'> &
  Omit<GlassChartProps<Row>, 'x' | 'min' | 'max' | 'height' | 'mark' | 'stacked' | 'horizontal' | 'curve' | 'totalLabel' | 'xFormat' | 'children'>

/** Around the shape: from its rim to a name, a line of a name, and the most a name takes of the width where it may have more. */
const NAMES = { gap: 10, line: 16, share: 0.3 }
/** From the first spoke to the numbers of the scale. */
const BESIDE = 5
/** What a value's sample and the least gap after it take beside its number, and what is kept of its name (px). */
const BEFORE = { sample: 34, name: 64 }
/** The shape is no smaller than this, whatever the names want (px from the middle to the rim). */
const LEAST = 36
/** Rings are drawn with corners at the spokes while those can be told apart, and round from here on. */
const CORNERS = 24

const TURN = 2 * Math.PI
/** A point `radius` px from the middle, on spoke `i` of `n`, clockwise from the top. */
const at = (radius: number, turns: number) => [radius * Math.sin(turns * TURN), -radius * Math.cos(turns * TURN)] as const
const px = (v: number) => Math.round(v * 100) / 100

/** How far out a shape is between two of its corners: its edge is straight, so its distance from the middle is not. */
function radiusAt(radii: number[], turns: number): number {
  const n = radii.length
  const place = (((turns % 1) + 1) % 1) * n
  const a = Math.floor(place + 1e-9) % n
  const share = Math.max(0, place - a)
  if (n < 3 || share < 1e-6) return radii[share < 0.5 ? a : (a + 1) % n]
  const [from, to] = [radii[a], radii[(a + 1) % n]]
  const angle = TURN / n
  const down = from * Math.sin(share * angle) + to * Math.sin((1 - share) * angle)
  return down > 1e-6 ? (from * to * Math.sin(angle)) / down : down === down ? 0 : NaN
}

/** The numbers of the rings. Out of ten the rim is ten and not twelve: round steps that end where the scale does come first. */
function ringsOf(lo: number, hi: number, most: number, whole: boolean) {
  for (let n = most; n > 0; n--) {
    const step = Number(((hi - lo) / n).toPrecision(12))
    const lead = Number((step / 10 ** Math.floor(Math.log10(step) + 1e-9)).toPrecision(9))
    if ([1, 2, 2.5, 5].includes(lead) && (!whole || Number.isInteger(step))) return { ticks: Array.from({ length: n + 1 }, (_, i) => Number((lo + i * step).toPrecision(12))), step }
  }
  return niceTicks(lo, hi, most, whole)
}

/** The outline through the corners that are there, as far as it goes; `closed` only if all are. */
function shapePath(radii: number[], cx: number, cy: number) {
  const n = radii.length
  const point = (i: number) => {
    const [x, y] = at(radii[i % n], (i % n) / n)
    return `${px(cx + x)} ${px(cy + y)}`
  }
  const there = radii.map((r) => r === r)
  const closed = n > 2 && there.every(Boolean)
  if (closed) return { line: `M${radii.map((_, i) => point(i)).join('L')}Z`, dots: '', closed }
  let line = ''
  let dots = ''
  const joined = (i: number) => n > 1 && there[i % n] && there[(i + 1) % n]
  for (let i = 0; i < n; i++) {
    if (joined(i) && (n > 2 || i === 0)) line += `M${point(i)}L${point(i + 1)}`
    // (One with a gap at both sides is a dot.)
    if (there[i] && !joined(i) && !joined(i + n - 1)) dots += `M${point(i)}h0`
  }
  return { line, dots, closed }
}

export function GlassRadarChart<Row extends object>({
  data,
  series,
  x,
  xLabel,
  format,
  locale: ownLocale,
  min,
  max,
  height = 280,
  legend = series.length > 1,
  empty = 'Nothing here',
  active,
  defaultActive,
  onActiveChange,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassRadarChartProps<Row>) {
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const follow = useRef<(() => void) | null>(null)
  const place = usePlace(room)
  const seen = useSeen(room)
  const { say, options } = useNumbers(format, locale)

  const keys = useSame(series.map(({ key }) => key as string))
  const values = useSame(useMemo(() => series.map(({ key }) => data.map((row) => real(row[key]))), [data, series]))
  const names = useSame(useMemo(() => data.map((row) => String((typeof x === 'function' ? x(row) : row[x]) ?? '')), [data, x]))
  const stops = useMemo(() => names.flatMap((_, i) => (values.some((list) => list[i] === list[i]) ? i : [])), [names, values])
  const some = stops.length > 0
  const n = names.length

  const layout = useMemo(() => {
    if (!place || !some) return null
    const { width, font, rtl } = place
    let lo = 0
    let hi = 0
    for (const list of values)
      for (const v of list) {
        if (v < lo) lo = v
        if (v > hi) hi = v
      }
    if (real(min) < lo) lo = real(min)
    if (real(max) > hi) hi = real(max)
    if (!(hi > lo)) hi = lo + 1
    const counts = !options?.style && values.every((list) => list.every((v) => v !== v || Number.isInteger(v)))

    // As large as the names beside it leave it, each of which may take two lines.
    const [cx, cy] = [width / 2, height / 2]
    // (As large letters take more room than small ones: in the case the page gives them.)
    const drawn = names.map(writtenIn(room.current, locale))
    const wide = drawn.map((name) => widthOf(name, font, false) + 1)
    const word = drawn.map((name) => Math.max(0, ...name.split(/\s+/).map((part) => widthOf(part, font, false) + 1)))
    // (Two lines where that breaks no word: one that is longer than a line ends in dots.)
    const lines = (i: number, most: number) => (wide[i] > most && word[i] <= most ? 2 : 1)
    let radius = cy
    wide.forEach((w, i) => {
      const [side, up] = at(1, i / n).map(Math.abs)
      const most = side > 0.05 ? Math.max(64, width * NAMES.share) : width
      if (side > 0.05) radius = Math.min(radius, (cx - Math.min(w, most)) / side - NAMES.gap)
      if (up > 0.05) radius = Math.min(radius, (cy - lines(i, most) * NAMES.line) / up - NAMES.gap)
    })
    radius = clamp(radius, LEAST, Math.max(LEAST, Math.min(cx, cy) - NAMES.gap))

    const { ticks, step } = ringsOf(lo, hi, clamp(Math.floor(radius / 26), 1, 5), counts)
    const short = options && new Intl.NumberFormat(locale, { ...options, ...tickFormat(ticks, step, options.style) })
    const [from, to] = [ticks[0], ticks[ticks.length - 1]]
    const out = (value: number) => ((value - from) / (to - from)) * radius
    // (The middle has no number: it would lie on every spoke. And none is written where a shape goes through it.)
    const radii = values.map((list) => list.map(out))
    const rings = ticks.slice(1).map((value) => {
      const radius = out(value)
      const text = short?.format(value) ?? say(value)
      const w = widthOf(text, font)
      const crossed = [0, w / 2, w].some((x) => {
        const turns = -Math.atan((x + BESIDE) / radius) / TURN
        return radii.some((list) => Math.abs(radiusAt(list, turns) * Math.cos(turns * TURN) - radius) < 9)
      })
      return { value, radius, text: crossed ? '' : text }
    })

    // The names: beside the rim, over it or under it, and none over another.
    const boxes: { top: number; bottom: number; left: number; right: number }[] = []
    const labels = names.flatMap((text, i) => {
      const [dx, dy] = at(1, i / n)
      const [x, y] = [cx + dx * (radius + NAMES.gap), cy + dy * (radius + NAMES.gap)]
      const upright = Math.abs(dx) < 0.05
      const most = upright ? Math.min(width, 2 * radius) : dx > 0 ? width - x : x
      // (A letter or two say nothing.)
      if (most < Math.min(24, wide[i]) - 0.5) return []
      const w = Math.min(wide[i], most)
      const h = NAMES.line * lines(i, most)
      const left = upright ? clamp(cx - w / 2, 0, width - w) : dx > 0 ? x : x - w
      // (Its middle is level with the end of the spoke at the sides, and it stands clear of the rim at the top and the foot.)
      const top = clamp(y - (h * (1 - dy)) / 2, 0, height - h)
      const box = { top, bottom: top + h, left, right: left + w }
      if (boxes.some((other) => box.top < other.bottom && other.top < box.bottom && box.left < other.right + 6 && other.left < box.right + 6)) return []
      boxes.push(box)
      const one = lines(i, most) === 1
      // (The dots at its end stand past its last letter, in the gap to the rim: there is no other place for them where the lines end there.)
      const over = one || upright ? 0 : NAMES.gap
      const pad = dx > 0 ? { paddingLeft: over } : { paddingRight: over }
      return [{ i, text, left: dx > 0 ? left - over : left, top, w: w + over, h, one, pad, side: upright ? 'text-center' : dx > 0 ? 'text-left' : 'text-right' }]
    })
    const goal: Tracks = {}
    const born: Tracks = {}
    values.forEach((list, s) => {
      goal[keys[s]] = list.map(out)
      born[keys[s]] = list.map((v) => (v === v ? 0 : NaN))
    })
    // (Nor on a name.)
    const clear = rings.map((ring) => (boxes.some((box) => box.right > cx - BESIDE - widthOf(ring.text, font) && box.left < cx - BESIDE && box.top < cy - ring.radius + 5 && box.bottom > cy - ring.radius - 5) ? { ...ring, text: '' } : ring))
    return { width, rtl, cx, cy, radius, rings: clear, labels, goal, born }
  }, [place, some, values, keys, names, n, min, max, height, options, say, locale])

  const inks = series.map(inkOf)
  const dash = (i: number) => (series.length > 1 ? DASHES[i % DASHES.length] : undefined)
  const shown = useRef<Tracks>({})
  const paint = (now: Tracks) => {
    shown.current = now
    if (!layout) return
    svg.current?.querySelectorAll<SVGElement>('[data-mark]').forEach((path) => {
      const [kind, s] = path.dataset.mark?.split(' ') ?? []
      const { line, dots, closed } = shapePath(now[keys[+s]] ?? [], layout.cx, layout.cy)
      path.setAttribute('d', kind === 'fill' ? (closed ? line : '') : kind === 'line' ? line : dots)
    })
    follow.current?.()
  }
  const goal = useSame(layout?.goal ?? null)
  const born = useSame(layout?.born ?? null)
  useMoves(goal, born, `${height} ${JSON.stringify(inks)}`, place, seen, paint, () => pictureAgain(svg.current))

  const name = (s: number) => series[s].label ?? series[s].key
  const find = (px: number, py: number) => {
    if (!layout) return null
    const [dx, dy] = [px - layout.cx, py - layout.cy]
    // (Beside the names it is no longer meant.)
    if (Math.hypot(dx, dy) > layout.radius + LENS.round) return null
    const turns = (Math.atan2(dx, -dy) / TURN + 1) % 1
    const away = (i: number) => Math.abs(((turns - i / n + 1.5) % 1) - 0.5)
    return stops.reduce((best, i) => (away(i) < away(best) ? i : best), stops[0])
  }
  const says = (i: number) => `${names[i]}: ${values.flatMap((list, s) => (list[i] === list[i] ? (series.length > 1 ? `${name(s)} ${say(list[i])}` : say(list[i])) : [])).join(', ')}`
  const reading = useReading(root, { active, defaultActive, onActiveChange }, stops, true, find, says)
  const last = useLinger(reading.active)
  const read = last !== null && stops.includes(last) ? last : null

  // The lens keeps to the shape that is furthest out where it is, and the points of all of them to their own.
  const where = useCallback(
    (turns: number): Spot => {
      if (!layout) return { x: 0, y: 0 }
      const radii = keys.map((key) => radiusAt(shown.current[key] ?? [], turns))
      const [x, y] = at(radii.reduce((most, r) => (r > most ? r : most), 0), turns)
      const points = radii.map((r) => at(r, turns))
      // (The values stand beside the shape, and not on it.)
      return { x: layout.cx + x, y: layout.cy + y, side: Math.abs(x) < 1 ? undefined : x > 0 ? 1 : -1, xs: points.map(([dx]) => layout.cx + dx), dots: points.map(([, dy]) => layout.cy + dy) }
    },
    [layout, keys],
  )
  const cells = useSame(useMemo(() => names.map((_, i) => values.map((list) => (list[i] === list[i] ? say(list[i]) : ''))), [names, values, say]))
  const heads = useSame(series.map((_, s) => name(s)))
  // The pane is as wide as its longest name and number, so that it stands still while they change.
  const roomy = useMemo(() => {
    const longest = (texts: string[]) => texts.reduce((most, text) => (text.length > most.length ? text : most), '')
    return place ? { name: widthOf(longest(names), place.font, false), series: Math.ceil(widthOf(longest(heads), place.font, false) * 1.12), value: Math.ceil(widthOf(longest(cells.flat()), place.font) * 1.16) } : { name: 0, series: 0, value: 0 }
  }, [names, heads, cells, place])
  // The lens would lie on the first letters of a name whose value is near the rim: that name goes for as long, for the pane has it.
  const outer = reading.active !== null && layout ? Math.max(0, ...keys.map((key) => real(layout.goal[key][reading.active!])).filter((r) => r === r)) : 0
  const hidden = layout && outer + LENS.round / 2 > layout.radius + NAMES.gap ? reading.active : null
  const caption = label ?? (labelledBy ? undefined : heads.join(', '))

  return (
    <div ref={root} className={`not-prose [:where(&)]:relative min-w-0 ${fills(className)} [:where(&)]:text-start ${className}`} {...rest}>
      {legend && some && (
        <ul aria-hidden className="mb-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[13px] leading-5">
          {series.map(({ key }, s) => (
            <li key={key} className="flex min-w-0 items-center">
              <Sample ink={inks[s]} dash={dash(s)} line />
              <span dir="auto" className="min-w-0 truncate">{name(s)}</span>
            </li>
          ))}
        </ul>
      )}
      <div ref={room} className="relative isolate" style={{ height }}>
        {!some && <div className="grid h-full place-items-center">{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>}
        {layout && (
          <>
            <svg ref={svg} aria-hidden width={layout.width} height={height} className="absolute inset-0 overflow-visible transition-opacity duration-[250ms] print:opacity-100!" style={{ opacity: seen ? undefined : 0 }}>
              <g fill="none" stroke="currentColor" strokeOpacity={0.15}>
                {layout.rings.map(({ value, radius }) =>
                  n > 2 && n < CORNERS ? <path key={value} d={shapePath(names.map(() => radius), layout.cx, layout.cy).line} strokeLinejoin="round" /> : <circle key={value} cx={layout.cx} cy={layout.cy} r={radius} />,
                )}
                <path
                  d={names
                    .flatMap((_, i) => {
                      const [dx, dy] = at(layout.radius, i / n)
                      return n < CORNERS ? `M${layout.cx} ${layout.cy}L${px(layout.cx + dx)} ${px(layout.cy + dy)}` : []
                    })
                    .join('')}
                />
              </g>
              {series.map(({ key }, s) => (
                <g key={key} {...inks[s]}>
                  <path data-mark={`fill ${s}`} fill={INK} fillOpacity={0.12} />
                  <path data-mark={`line ${s}`} fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash(s)} />
                  <path data-mark={`dots ${s}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
                </g>
              ))}
            </svg>
            <div aria-hidden className={`absolute inset-0 text-xs font-normal tracking-normal ${QUIET}`}>
              {layout.rings.map(({ value, radius, text }) => (
                <span key={value} className="absolute -translate-y-1/2 leading-4 whitespace-nowrap tabular-nums" style={{ top: layout.cy - radius, right: layout.width - layout.cx + BESIDE }}>
                  <bdi>{text}</bdi>
                </span>
              ))}
              {layout.labels.map(({ i, text, left, top, w, h, one, side, pad }) => (
                <span key={i} dir="auto" className={`absolute leading-4 transition-opacity duration-150 ${i === hidden ? 'opacity-0' : ''} ${one ? 'truncate' : 'line-clamp-2'} ${side}`} style={{ left, top, width: w, maxHeight: h, ...pad }}>
                  {text}
                </span>
              ))}
            </div>
            {/* (It runs clockwise on every page, and so do its keys.) */}
            <div {...reading.props} dir="ltr" data-drawer-no-drag="" data-carousel-no-drag="" aria-label={caption} aria-labelledby={labelledBy} className={`absolute inset-0 touch-pan-y rounded-[8px] select-none [-webkit-touch-callout:none] ${FOCUS} focus-visible:outline-offset-8!`} />
            {read !== null && (
              <ReadingGlass ring open={reading.active !== null} at={read / n} where={where} width={LENS.round} height={LENS.round} corners="rounded-full" room={{ width: layout.width, height }} rtl={layout.rtl} dots={inks} keyed={reading.keyed} follow={follow} least={roomy.value + (series.length > 1 ? BEFORE.sample + Math.min(roomy.series, BEFORE.name) : 0)}>
                <p className="text-xs leading-4 wrap-anywhere opacity-70" style={{ minWidth: Math.min(roomy.name, layout.width / 2 - 80) }}>
                  {names[read]}
                </p>
                {series.map(({ key }, s) => (
                  <Value key={key} name={series.length > 1 ? name(s) : undefined} sample={<Sample ink={inks[s]} dash={dash(s)} line />} value={values[s][read]} text={say(values[s][read])} least={roomy.value} />
                ))}
              </ReadingGlass>
            )}
          </>
        )}
      </div>
      {some && <Sheet caption={caption} corner={xLabel} heads={heads} names={names} cells={cells} />}
    </div>
  )
}

export default GlassRadarChart
