'use client'

// GlassScatterPlot — two numbers of a great many things, a point each, read with Chart's reading glass.
//
//   <GlassScatterPlot
//     aria-label="Price and distance of the houses"
//     data={houses}                         // [{ name: 'Mill', km: 2.4, price: 140, place: 'Town' }, …]
//     x="km" xLabel="Distance"
//     y="price" yLabel="Price"
//     label="name"                          // what a point is, on the pane
//     group="place"                         // a colour and a shape for each
//   />
//
// `size` makes the points bubbles: a third number, told by how large they are (their area, as the eye takes it).
// The groups come in the colours of a Chart, and each has a shape of its own, so nobody needs the colours.
// Point near one, touch it or reach it with Tab: a round lens goes to the nearest point, and beside it stand its
// numbers. The arrow keys go from point to point as they lie along the lower axis. Where several lie on the same
// spot the pane names them all.
// The scales are Chart's, on both sides: round numbers, and from zero unless that would press the points into a
// corner. A point with no `x` or no `y` is left out. Draw over it yourself with `children` (a line through them).
// The marks are SVG; the glass is there only while it is read with. A table of it all is there for a screen
// reader. Needs UI SDK's packages, as Chart does. Under reduced motion nothing travels: the points fade in, and
// the lens is at each one at once. Without WebGL2 the lens is a plain ring, and the pane a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { useMemo, useRef, type HTMLAttributes, type ReactNode } from 'react'

import { clamp } from './engine'
import { Axis, INK, inkOf, layOut, LENS, LOUPE, pictureAgain, ReadingGlass, real, Sheet, useAxis, useLinger, useMoves, useNumbers, usePlace, useReading, useSame, useSeen, Value, WHOLE, widthOf, type Active, type GlassChartTone, type Ink, type Spot, type Tracks, type Words } from './glass-chart'
import { niceTicks, spaced, tickFormat } from './glass-chart-scale'
import { usePageLocale } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { fills, FOCUS, QUIET } from './glass-parts'

export type GlassScatterGroup = {
  /** What the field of `group` says for it. */
  key: string
  /** Its name in the legend and on the pane. Default: its key. */
  label?: string
  /** Its colour. Default: the next of Chart's six, then grey. */
  tone?: GlassChartTone
  /** A colour of your own, in place of a `tone`. */
  color?: string
}

/** Where things are in the drawing, in px, for what you draw yourself. */
export type GlassScatterPlotArea = {
  left: number
  right: number
  top: number
  bottom: number
  /** The place of a value on the lower axis. */
  x: (value: number) => number
  /** The place of a value on the upright one. */
  y: (value: number) => number
}

type Field<Row> = (keyof Row & string) | ((row: Row) => string | number | null | undefined)

export type GlassScatterPlotProps<Row> = {
  /** The things, in any order. */
  data: Row[]
  /** The number along the lower axis: the name of a field, or a function of the row. */
  x: Field<Row>
  /** The number up the other axis. */
  y: Field<Row>
  /** A third number, told by the area of the point. Without it all are alike. */
  size?: Field<Row>
  /** What a point is, over its numbers on the pane. */
  label?: Field<Row>
  /** What it belongs to: each has a colour and a shape. */
  group?: Field<Row>
  /** The groups in their order, with names and colours. Default: as they come in `data`. */
  groups?: GlassScatterGroup[]
  /** What the numbers are called, at their axes, on the pane and in the table. Defaults `x`, `y` and `Size`. */
  xLabel?: string
  yLabel?: string
  sizeLabel?: string
  /** What the groups are, over their column in the table a screen reader has. Default `Group`. */
  groupLabel?: string
  /** How the numbers along the lower axis are written, as `format` is for the upright one. */
  xFormat?: Words['format']
  /** How the sizes are written. */
  sizeFormat?: Words['format']
  /** The upright scale takes in at least these values. They never cut the data. */
  min?: number
  max?: number
  /** The lower scale takes in at least these values. */
  xMin?: number
  xMax?: number
  /** How tall the drawing is with its numbers, in px. Default 280. */
  height?: number
  /** The names of the groups over the drawing. Default: where there is more than one. */
  legend?: boolean
  /** What is said when there is nothing to draw. Default `Nothing here`. */
  empty?: ReactNode
  /** SVG of your own over the points, from where things are: a line through them, a field. */
  children?: (area: GlassScatterPlotArea) => ReactNode
  /** On the whole: its width (that of its place by default). */
  className?: string
} & Words &
  Active &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/** A point is this large from its middle; as bubbles they are from the least to the most (px). */
const DOT = { plain: 5, least: 3, most: 20 }
/** The lens comes to a point from as far as this from its rim, and leaves this much around a large one (px). */
const NEAR = { reach: 48, around: 12 }
/** So many of those that lie on one spot are named; the rest are a number. */
const NAMED = 3

const px = (v: number) => Math.round(v * 100) / 100
/** A shape through these corners, in shares of the point's size. */
const corners = (points: number[][]) => (x: number, y: number, r: number) => `M${points.map(([dx, dy]) => `${px(x + dx * r)} ${px(y + dy * r)}`).join('L')}Z`
/** A shape a group, all of about the area of the first, which is a disc. */
const SHAPES = [
  (x: number, y: number, r: number) => `M${px(x - r)} ${px(y)}a${px(r)} ${px(r)} 0 1 0 ${px(2 * r)} 0a${px(r)} ${px(r)} 0 1 0 ${px(-2 * r)} 0Z`,
  corners([[-0.89, -0.89], [0.89, -0.89], [0.89, 0.89], [-0.89, 0.89]]),
  corners([[0, -1.4], [1.3, 0.85], [-1.3, 0.85]]),
  corners([[0, -1.3], [1.3, 0], [0, 1.3], [-1.3, 0]]),
  corners([[-1.3, -0.85], [1.3, -0.85], [0, 1.4]]),
  corners([[-0.4, -1.2], [0.4, -1.2], [0.4, -0.4], [1.2, -0.4], [1.2, 0.4], [0.4, 0.4], [0.4, 1.2], [-0.4, 1.2], [-0.4, 0.4], [-1.2, 0.4], [-1.2, -0.4], [-0.4, -0.4]]),
]
const shapeOf = (g: number) => SHAPES[g % SHAPES.length]

const Sample = ({ ink, shape }: { ink: Ink; shape: number }) => (
  <svg aria-hidden viewBox="0 0 14 14" style={ink.style} className={`me-2 size-3.5 shrink-0 ${ink.className}`}>
    <path d={shapeOf(shape)(7, 7, 4.5)} fill={INK} fillOpacity={0.3} stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
  </svg>
)

export function GlassScatterPlot<Row extends object>({
  data,
  x,
  y,
  size,
  label: nameOf,
  group,
  groups: given,
  xLabel,
  yLabel,
  sizeLabel = 'Size',
  groupLabel = 'Group',
  format,
  xFormat,
  sizeFormat,
  locale: ownLocale,
  min,
  max,
  xMin,
  xMax,
  height = 280,
  legend,
  empty = 'Nothing here',
  active,
  defaultActive,
  onActiveChange,
  children,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassScatterPlotProps<Row>) {
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const axis = useRef<HTMLDivElement>(null)
  const follow = useRef<(() => void) | null>(null)
  const place = usePlace(room)
  const seen = useSeen(room)
  const numbers = useNumbers(format, locale)
  const numbersX = useNumbers(xFormat, locale)
  const { say: saySize } = useNumbers(sizeFormat, locale)
  const { say } = numbers
  const { say: sayX } = numbersX

  const points = useSame(
    useMemo(() => {
      const read = (field: Field<Row> | undefined, row: Row) => (typeof field === 'function' ? field(row) : field === undefined ? undefined : (row[field] as unknown))
      return data.map((row) => ({ x: real(read(x, row)), y: real(read(y, row)), size: real(read(size, row)), name: String(read(nameOf, row) ?? ''), group: String(read(group, row) ?? '') }))
    }, [data, x, y, size, nameOf, group]),
  )
  const sized = size !== undefined
  // (Those in the data that nobody named come after the ones that are.)
  const groups = useSame(
    useMemo((): GlassScatterGroup[] => {
      const known = given ?? []
      const others = new Set(points.map((point) => point.group))
      known.forEach(({ key }) => others.delete(key))
      return [...known, ...[...others].map((key) => ({ key }))]
    }, [given, points]),
  )
  const groupAt = useMemo(() => {
    const places = new Map(groups.map(({ key }, g) => [key, g]))
    return points.map((point) => places.get(point.group) ?? 0)
  }, [groups, points])
  const groupName = (g: number) => groups[g].label ?? groups[g].key

  // From one end of the lower axis to the other, and up.
  const stops = useMemo(() => points.flatMap((p, i) => (p.x === p.x && p.y === p.y ? i : [])).sort((a, b) => points[a].x - points[b].x || points[a].y - points[b].y || a - b), [points])
  const some = stops.length > 0
  // A point is the same one in other data if it has the same name; those with none, or one name twice, go by their place.
  const ids = useMemo(() => {
    const seen = new Map<string, number>()
    return points.map(({ name }) => {
      const nth = seen.get(name) ?? 0
      seen.set(name, nth + 1)
      return `${name} ${nth}`
    })
  }, [points])

  const layout = useMemo(() => {
    if (!place || !some) return null
    const there = stops.map((i) => points[i])
    // The upright scale and the room beside it are a line's (`layOut`), and the lower one has the same rules.
    const { width, rtl, start, left, right, top, bottom, lines } = layOut({ keys: ['y'], values: [there.map((p) => p.y)], names: there.map(() => ''), places: null, turns: [] }, { stacked: false, horizontal: false, height, min, max }, place, numbers, locale)
    const pad = sized ? Math.min(DOT.most, (right - left) / 6, (bottom - top) / 6) : 0
    const along = there.map((p) => p.x)
    let lo = along[0]
    let hi = along[along.length - 1]
    if (lo === hi || lo < hi / 2) lo = Math.min(lo, 0)
    if (lo === hi || hi > lo / 2) hi = Math.max(hi, 0)
    if (real(xMin) < lo) lo = real(xMin)
    if (real(xMax) > hi) hi = real(xMax)
    if (!(hi > lo)) hi = lo + 1
    const { ticks, step } = niceTicks(lo, hi, clamp(Math.floor((right - left) / 90), 1, 6), !numbersX.options?.style && along.every(Number.isInteger))
    const short = numbersX.options && new Intl.NumberFormat(locale, { ...numbersX.options, ...tickFormat(ticks, step, numbersX.options.style) })
    const nought = numbersX.options && new Intl.NumberFormat(locale, { ...numbersX.options, ...WHOLE })
    const [from, to] = [ticks[0], ticks[ticks.length - 1]]
    const [low, high] = [lines[0].value, lines[lines.length - 1].value]
    const xAt = (value: number) => {
      const share = ((value - from) / (to - from)) * (right - left - 2 * pad)
      return rtl ? right - pad - share : left + pad + share
    }
    const yAt = (value: number) => bottom - pad - ((value - low) / (high - low)) * (bottom - top - 2 * pad)
    const upright = ticks.map((value) => ({ value, at: xAt(value) }))
    const words = ticks.map((value) => (value === 0 ? nought : short)?.format(value) ?? sayX(value))
    const wide = (i: number) => widthOf(words[i], place.font)
    const middle = (i: number) => clamp(upright[i].at, wide(i) / 2, Math.max(width - wide(i) / 2, 0))
    const labels = spaced(ticks.map((_, i) => i), middle, wide, right - left).map((i) => ({ i, text: words[i], at: middle(i) }))

    const largest = there.reduce((most, p) => (p.size > most ? p.size : most), 0)
    const radius = (p: (typeof points)[number]) => (!sized ? DOT.plain : largest > 0 && p.size > 0 ? Math.max(DOT.least, Math.sqrt(p.size / largest) * Math.max(DOT.least, pad)) : DOT.least)
    const goal: Tracks = {}
    const born: Tracks = {}
    for (const i of stops) {
      const at = [xAt(points[i].x), yAt(points[i].y)]
      goal[ids[i]] = [...at, radius(points[i])]
      born[ids[i]] = [...at, 0]
    }
    return { width, rtl, start, left, right, top, bottom, lines, labels, column: undefined, upright, x: xAt, y: yAt, goal, born }
  }, [place, some, stops, points, ids, sized, height, min, max, xMin, xMax, numbers, numbersX, sayX, locale])

  // (The large ones lie under the small ones of their group, or a small one would never be seen.)
  const drawn = useMemo(() => groups.map((_, g) => stops.filter((i) => groupAt[i] === g).sort((a, b) => (layout?.goal[ids[b]]?.[2] ?? 0) - (layout?.goal[ids[a]]?.[2] ?? 0))), [groups, groupAt, stops, ids, layout])
  const paint = (now: Tracks) => {
    svg.current?.querySelectorAll<SVGElement>('[data-mark]').forEach((path) => {
      const g = Number(path.dataset.mark)
      path.setAttribute(
        'd',
        (drawn[g] ?? [])
          .map((i) => {
            const [cx, cy, r] = now[ids[i]] ?? [0, 0, 0]
            return r > 0.05 ? shapeOf(g)(cx, cy, r) : ''
          })
          .join(''),
      )
    })
    follow.current?.()
  }
  const goal = useSame(layout?.goal ?? null)
  const born = useSame(layout?.born ?? null)
  // (Who is in which group decides what is painted where, though nothing moves.)
  useMoves(goal, born, `${JSON.stringify(groups)} ${groupAt}`, place, seen, paint, () => pictureAgain(svg.current))
  useAxis(axis, layout, place, false, () => pictureAgain(svg.current))

  const spotOf = (i: number) => layout?.goal[ids[i]] ?? [0, 0, 0]
  const find = (px: number, py: number) => {
    let best: number | null = null
    let least: number = NEAR.reach
    for (const i of stops) {
      const [cx, cy, r] = spotOf(i)
      // (Inside a large one the nearest middle counts: a small one that lies on it can be read too.)
      const off = Math.hypot(px - cx, py - cy)
      const away = off < r ? off / r - 1 : off - r
      if (away < least) [best, least] = [i, away]
    }
    return best
  }
  const grouped = group !== undefined
  const heads = useSame([...(grouped ? [groupLabel] : []), xLabel ?? 'x', yLabel ?? 'y', ...(sized ? [sizeLabel] : [])])
  const cells = useSame(
    points.map((p, i) => [...(grouped ? [groupName(groupAt[i])] : []), p.x === p.x ? sayX(p.x) : '', p.y === p.y ? say(p.y) : '', ...(sized ? [p.size === p.size ? saySize(p.size) : ''] : [])]),
  )
  const names = useSame(points.map((p, i) => p.name || String(i + 1)))
  const says = (i: number) => `${points[i].name ? `${points[i].name}: ` : ''}${cells[i].flatMap((cell, k) => (!cell ? [] : grouped && k === 0 ? cell : `${heads[k]} ${cell}`)).join(', ')}`
  const reading = useReading(root, { active, defaultActive, onActiveChange }, stops, false, find, says)
  const last = useLinger(reading.active)
  const read = last !== null && stops.includes(last) ? last : null

  /** All that lie on the spot of the one that is read, itself first: nobody sees that there are more. */
  const here = read === null ? [] : [read, ...stops.filter((i) => i !== read && Math.abs(spotOf(i)[0] - spotOf(read)[0]) < 1 && Math.abs(spotOf(i)[1] - spotOf(read)[1]) < 1)]
  const title = here.length && points[here[0]].name ? `${here.slice(0, NAMED).map((i) => names[i]).join(', ')}${here.length > NAMED ? ` +${here.length - NAMED}` : ''}` : here.length > 1 ? `× ${here.length}` : ''
  const inks = groups.map(inkOf)
  const [atX, atY, atR] = read === null ? [0, 0, 0] : spotOf(read)
  const lens = Math.max(LENS.round, 2 * (atR + NEAR.around))
  const where = (at: number, across: number): Spot => ({ x: at, y: across, width: lens, height: lens })

  // The pane is as wide as its longest number and the longest word of a name, so that it stands still while they change.
  const roomy = useMemo(() => {
    const longest = (texts: string[]) => texts.reduce((most, text) => (text.length > most.length ? text : most), '')
    if (!place) return { word: 0, label: 0, value: 0 }
    const first = grouped ? 1 : 0
    return { word: Math.ceil(widthOf(longest(points.flatMap(({ name }) => name.split(/\s+/))), place.font, false) + 2), label: Math.ceil(widthOf(longest(heads.slice(first)), place.font, false) * 1.12), value: Math.ceil(widthOf(longest(cells.flatMap((row) => row.slice(first))), place.font) * 1.16) }
  }, [points, heads, cells, grouped, place])
  const caption = label ?? (labelledBy ? undefined : [yLabel, xLabel].filter(Boolean).join(', ') || undefined)
  const row = read === null ? null : points[read]

  return (
    <div ref={root} className={`not-prose [:where(&)]:relative min-w-0 ${fills(className)} [:where(&)]:text-start ${className}`} {...rest}>
      {(legend ?? groups.length > 1) && some && (
        <ul aria-hidden className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] leading-5">
          {groups.map(({ key }, g) => (
            <li key={key} className="flex min-w-0 items-center">
              <Sample ink={inks[g]} shape={g} />
              <span dir="auto" className="min-w-0 truncate">
                {groupName(g)}
              </span>
            </li>
          ))}
        </ul>
      )}
      {yLabel && some && (
        <p aria-hidden className={`mb-1 truncate text-xs leading-4 ${QUIET}`}>
          {yLabel}
        </p>
      )}
      <div ref={room} className="relative isolate" style={{ height }}>
        {!some && <div className="grid h-full place-items-center">{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>}
        {layout && (
          <>
            <Axis of={axis} layout={layout} upright={layout.upright} />
            <svg ref={svg} aria-hidden width={layout.width} height={height} fontSize={12} className="absolute inset-0 overflow-visible transition-opacity duration-[250ms] print:opacity-100!" style={{ opacity: seen ? undefined : 0, fontFamily: place?.font }}>
              {/* (Its font is written on it: the glass over it draws the words of an SVG in no other.) */}
              {groups.map(({ key }, g) => (
                <path key={key} {...inks[g]} data-mark={g} fill={INK} fillOpacity={0.3} stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
              ))}
              {children?.({ left: layout.left, right: layout.right, top: layout.top, bottom: layout.bottom, x: layout.x, y: layout.y })}
            </svg>
            <div {...reading.props} data-drawer-no-drag="" data-carousel-no-drag="" aria-label={caption} aria-labelledby={labelledBy} className={`absolute inset-0 touch-pan-y rounded-[8px] select-none [-webkit-touch-callout:none] ${FOCUS} focus-visible:outline-offset-8!`} />
            {row && read !== null && (
              <ReadingGlass
                open={reading.active !== null}
                at={atX}
                across={atY}
                where={where}
                width={lens}
                height={lens}
                corners="rounded-full"
                room={{ width: layout.width, height }}
                rtl={layout.rtl}
                optics={LOUPE}
                keyed={reading.keyed}
                follow={follow}
                least={Math.max(roomy.value + Math.min(roomy.label, 64) + 6, Math.min(roomy.word, 120))}
              >
                {title && <p dir="auto" className="text-xs leading-4 wrap-anywhere opacity-70">{title}</p>}
                {grouped && (
                  <p className="flex items-center">
                    <Sample ink={inks[groupAt[read]]} shape={groupAt[read]} />
                    <span dir="auto" className="min-w-0 truncate">
                      {groupName(groupAt[read])}
                    </span>
                  </p>
                )}
                <Value name={xLabel ?? 'x'} value={row.x} text={sayX(row.x)} least={roomy.value} />
                <Value name={yLabel ?? 'y'} value={row.y} text={say(row.y)} least={roomy.value} />
                {sized && <Value name={sizeLabel} value={row.size} text={saySize(row.size)} least={roomy.value} />}
              </ReadingGlass>
            )}
          </>
        )}
      </div>
      {xLabel && some && (
        <p aria-hidden className={`mt-1 truncate text-center text-xs leading-4 ${QUIET}`}>
          {xLabel}
        </p>
      )}
      {some && <Sheet caption={caption} heads={heads} names={names} cells={cells} />}
    </div>
  )
}

export default GlassScatterPlot
