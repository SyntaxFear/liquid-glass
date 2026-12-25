'use client'

// GlassFunnelChart — how many are left after each step, one bar under the other, read with Chart's reading glass.
//
//   <GlassFunnelChart
//     aria-label="From a visit to a booking"
//     data={[
//       { label: 'Opened the page', value: 12400 },
//       { label: 'Picked dates', value: 5180 },
//       { label: 'Booked', value: 1240 },
//     ]}
//   />
//
// Every step is a bar as wide as its number, on one middle line, and a pale piece between two bars shows how
// much is lost from one to the next. The numbers stand at the end of the row, with their share of the first.
// Point at a step, touch it or reach it with Tab: a pane of clear glass lies over its row, and under it stand its
// number, its share of the first step and its share of the one before.
// The steps are in your order and are not sorted. A step may be larger than the one before it, and one that is
// missing (null) is a dash with no bar. All are one colour, for they are the same people: `tone` or `color`
// for all of them, or on a step that is to stand out.
// The marks are SVG; the glass is there only while it is read with. A table of it all is there for a screen
// reader. Needs UI SDK's packages, as Chart does. Under reduced motion nothing travels: the bars fade in, and
// the lens is at each step at once. Without WebGL2 the lens is a plain ring, and the pane a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { useMemo, useRef, type HTMLAttributes, type ReactNode } from 'react'

import { INK, inkOf, LENS, pictureAgain, ReadingGlass, real, RIM, Sheet, useLinger, useMoves, useNumbers, usePlace, useReading, useSame, useSeen, Value, widthOf, type Active, type GlassChartTone, type Spot, type Tracks, type Words } from './glass-chart'
import { barPath } from './glass-chart-scale'
import { usePageLocale } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { fills, FOCUS, QUIET } from './glass-parts'

export type GlassFunnelStep = {
  /** Its name. */
  label: string
  /** How many are left at it; null where that is not known. */
  value: number | null | undefined
  /** Its colour, where it is to stand out. Default: that of the chart. */
  tone?: GlassChartTone
  /** A colour of your own, in place of a `tone`. */
  color?: string
}

export type GlassFunnelChartProps = {
  /** The steps, from the first to the last. */
  data: GlassFunnelStep[]
  /** The colour of all the steps. Default `blue`. */
  tone?: GlassChartTone
  /** A colour of your own, in place of a `tone`. */
  color?: string
  /** How tall it is, in px. Default 56 a step. */
  height?: number
  /** The share of the first step beside each number, where there is room for it. Default true. */
  shares?: boolean
  /** What a step's share of the first one is called. Default `Of the first`. */
  ofFirstLabel?: string
  /** What its share of the step before is called. Default `Of the one before`. */
  ofPreviousLabel?: string
  /** What the numbers are, over their column in the table a screen reader has. Default `Value`. */
  valueLabel?: string
  /** What the steps are, over the first column of that table ("Step"). */
  xLabel?: string
  /** What is said when there is nothing to draw. Default `Nothing here`. */
  empty?: ReactNode
  /** On the whole: its width (that of its place by default). */
  className?: string
} & Words &
  Active &
  Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'color'>

/** A step's row, its bar's share of that, the most a bar has, and its corners (Chart's bars'). */
const ROW = { height: 56, fill: 0.64, most: 40, corner: 6 }
/** Beside the drawing: from a name or a number to it, from a number to its share, and what a name takes of the width at most. */
const SIDE = { gap: 12, share: 10, name: 0.36 }
/** With less than this for the drawing the shares are left out: the pane has them (px). */
const NARROW = 140
/** Names under each other are at least this far apart (px). */
const APART = 18

const px = (v: number) => Math.round(v * 100) / 100
/** What is left of `whole`, or NaN where that says nothing. */
const shareOf = (value: number, whole: number | undefined) => (whole !== undefined && whole > 0 ? value / whole : NaN)

/** Writes a share, by the language; nothing where there is none (NaN). */
export function usePercent(locale: string) {
  return useMemo(() => {
    const [whole, tenths, tiny] = [{ maximumFractionDigits: 0 }, { maximumFractionDigits: 1 }, { maximumSignificantDigits: 1 }].map((digits) => new Intl.NumberFormat(locale, { style: 'percent', ...digits }))
    // (What is nearly nothing is not nothing, and what is nearly all is not all.)
    return (share: number) => (share !== share ? '' : (share > 0 && share < 0.001 ? tiny : share < 0.1 || (share > 0.99 && share < 1) ? tenths : whole).format(share))
  }, [locale])
}

export function GlassFunnelChart({
  data,
  tone = 'blue',
  color,
  height: ownHeight,
  shares = true,
  ofFirstLabel = 'Of the first',
  ofPreviousLabel = 'Of the one before',
  valueLabel = 'Value',
  xLabel,
  format,
  locale: ownLocale,
  empty = 'Nothing here',
  active,
  defaultActive,
  onActiveChange,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassFunnelChartProps) {
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const follow = useRef<(() => void) | null>(null)
  const place = usePlace(room)
  const seen = useSeen(room)
  const { say } = useNumbers(format, locale)
  const percent = usePercent(locale)

  const names = useSame(data.map((step) => String(step.label ?? '')))
  const values = useSame(data.map((step) => real(step.value)))
  const n = values.length
  const stops = useMemo(() => values.flatMap((v, i) => (v === v ? i : [])), [values])
  const some = stops.length > 0
  const height = Math.max(real(ownHeight) || n * ROW.height, 1)
  const steps = useMemo(
    () => values.map((value, i) => ({ value, ofFirst: shareOf(value, values[0]), ofPrevious: shareOf(value, i > 0 ? values[i - 1] : undefined) })),
    [values],
  )

  const layout = useMemo(() => {
    if (!place || !some) return null
    const { width, font, rtl } = place
    const widest = (texts: string[], even = true) => texts.reduce((most, text) => Math.max(most, widthOf(text, font, even)), 0)
    // (Figures that are all as wide are a little wider than their width says, by a px or two in a long number.)
    const numbers = widest(values.map((v) => (v === v ? say(v) : '–'))) + 3
    const part = shares && steps.some(({ ofFirst }) => ofFirst === ofFirst) ? widest(steps.map(({ ofFirst }) => percent(ofFirst))) + 1 : 0
    const named = Math.min(widest(names, false) + 1, width * SIDE.name, Math.max(24, width - numbers - 2 * SIDE.gap - 24))
    const start = named > 1 ? named + SIDE.gap : 0
    const wide = (more: number) => width - start - numbers - SIDE.gap - more
    const shared = part > 0 && wide(part + SIDE.share) >= NARROW ? part : 0
    const long = Math.max(1, wide(shared ? shared + SIDE.share : 0))
    const left = rtl ? width - start - long : start

    const band = height / n
    const thick = Math.max(1, Math.min(ROW.most, band * ROW.fill))
    const most = Math.max(...values.map((v) => (v > 0 ? v : 0)))
    const every = Math.max(1, Math.ceil(APART / band))
    // (How far a bar goes to each side. One that is not nothing is 2 px wide at the least.)
    const halves = values.map((v) => (v === v ? (v > 0 ? Math.max(1, ((v / most) * long) / 2) : 0) : NaN))
    const middles = values.map((_, i) => (i + 0.5) * band)
    const goal: Tracks = { x: middles, half: halves }
    const born: Tracks = { x: middles, half: halves.map((v) => (v === v ? 0 : NaN)) }
    return { width, rtl, named, numbers, shared, left, long, middle: left + long / 2, band, thick, every, middles, goal, born }
  }, [place, some, names, values, steps, shares, n, height, say, percent])

  const inks = data.map((step) => inkOf(step.tone || step.color ? step : { tone, color }, 0))
  const paint = (now: Tracks) => {
    if (!layout) return
    const { middle, thick } = layout
    const [middles, halves] = [now.x, now.half]
    // (Where the straight sides of a bar end and its corners begin: there the piece to the next one comes out from under it.)
    const corner = (i: number) => Math.min(ROW.corner, thick / 2, halves[i])
    svg.current?.querySelectorAll<SVGElement>('[data-mark]').forEach((path) => {
      const [kind, at] = path.dataset.mark?.split(' ') ?? []
      const i = +at
      const half = halves[i]
      let d = ''
      if (kind === 'bar' && half > 0) d = [half, -half].map((side) => barPath(middles[i] - thick / 2, middles[i] + thick / 2, middle, middle + side, ROW.corner, false)).join('')
      if (kind === 'loss' && half === half && halves[i + 1] === halves[i + 1] && half + halves[i + 1] > 0) {
        const [from, to, next] = [middles[i] + thick / 2 - corner(i), middles[i + 1] - thick / 2 + corner(i + 1), halves[i + 1]]
        d = `M${px(middle - half)} ${px(from)}H${px(middle + half)}L${px(middle + next)} ${px(to)}H${px(middle - next)}Z`
      }
      path.setAttribute('d', d)
    })
    follow.current?.()
  }
  const goal = useSame(layout?.goal ?? null)
  const born = useSame(layout?.born ?? null)
  useMoves(goal, born, '', place, seen, paint, () => pictureAgain(svg.current))

  const find = (_: number, y: number) => (layout ? stops.reduce((best, i) => (Math.abs(layout.middles[i] - y) < Math.abs(layout.middles[best] - y) ? i : best), stops[0]) : null)
  const told = (i: number) => {
    const { value, ofFirst, ofPrevious } = steps[i]
    // (Of the first step there is nothing to say but its number.)
    return [say(value), ...(i > 0 && ofFirst === ofFirst ? [`${ofFirstLabel} ${percent(ofFirst)}`] : []), ...(i > 0 && ofPrevious === ofPrevious ? [`${ofPreviousLabel} ${percent(ofPrevious)}`] : [])]
  }
  const reading = useReading(root, { active, defaultActive, onActiveChange }, stops, true, find, (i) => `${names[i]}: ${told(i).join(', ')}`)
  const last = useLinger(reading.active)
  const read = last !== null && stops.includes(last) ? last : null

  const where = (at: number): Spot => (layout ? { x: layout.middle, y: at } : { x: 0, y: 0 })
  const cells = useSame(steps.map(({ value, ofFirst, ofPrevious }) => [value === value ? say(value) : '', percent(ofFirst), percent(ofPrevious)]))
  // The pane is as wide as its longest name and number, so that it stands still while they change.
  const roomy = useMemo(() => {
    const longest = (texts: string[]) => texts.reduce((most, text) => (text.length > most.length ? text : most), '')
    return place ? { name: widthOf(longest(names), place.font, false), share: Math.ceil(widthOf(longest(cells.flatMap(([, ...parts]) => parts)), place.font) * 1.16) } : { name: 0, share: 0 }
  }, [names, cells, place])
  const caption = label ?? (labelledBy ? undefined : valueLabel)
  const across = layout ? Math.max(LENS.slim, Math.min(layout.thick + 2 * LENS.under, layout.band)) : LENS.slim

  return (
    <div ref={root} className={`not-prose relative min-w-0 ${fills(className)} ${className}`} {...rest}>
      <div ref={room} className="relative isolate" style={{ height: some ? height : undefined }}>
        {!some && <div className="grid min-h-40 place-items-center">{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>}
        {layout && (
          <>
            <svg ref={svg} aria-hidden width={layout.width} height={height} className="absolute inset-0 overflow-visible transition-opacity duration-[250ms] print:opacity-100!" style={{ opacity: seen ? undefined : 0 }}>
              {inks.map((ink, i) => (
                <g key={i} {...ink}>
                  {i < n - 1 && <path data-mark={`loss ${i}`} fill={INK} fillOpacity={0.2} />}
                </g>
              ))}
              {inks.map((ink, i) => (
                <path key={i} {...ink} data-mark={`bar ${i}`} fill={INK} />
              ))}
            </svg>
            <div aria-hidden className="absolute inset-0 text-xs leading-4 whitespace-nowrap">
              {names.map((name, i) =>
                i % layout.every ? null : (
                  <div key={i} className="absolute inset-x-0 flex -translate-y-1/2 items-center" style={{ top: layout.middles[i] }}>
                    <span dir="auto" className="truncate text-start" style={{ width: layout.named }}>
                      {name}
                    </span>
                    <span className="ms-auto text-end tabular-nums" style={{ width: layout.numbers }}>
                      {values[i] === values[i] ? say(values[i]) : '–'}
                    </span>
                    {layout.shared > 0 && (
                      <span className={`text-end tabular-nums ${QUIET}`} style={{ width: layout.shared, marginInlineStart: SIDE.share }}>
                        {percent(steps[i].ofFirst)}
                      </span>
                    )}
                  </div>
                ),
              )}
            </div>
            <div {...reading.props} data-drawer-no-drag="" data-carousel-no-drag="" aria-label={caption} aria-labelledby={labelledBy} className={`absolute -inset-x-1.5 inset-y-0 touch-pan-y rounded-[14px] select-none [-webkit-touch-callout:none] ${FOCUS}`} />
            {read !== null && (
              <ReadingGlass open={reading.active !== null} at={layout.middles[read]} where={where} width={layout.long + 2 * LENS.under} height={across} corners="rounded-[14px]" room={{ width: layout.width, height }} lying rtl={layout.rtl} optics={RIM} keyed={reading.keyed} follow={follow}>
                <p className="text-xs leading-4 wrap-anywhere opacity-70" style={{ minWidth: Math.min(roomy.name, layout.width / 2 - 80) }}>
                  {names[read]}
                </p>
                <Value value={values[read]} text={say(values[read])} least={0} />
                {read > 0 && steps[read].ofFirst === steps[read].ofFirst && <Value name={ofFirstLabel} value={steps[read].ofFirst} text={percent(steps[read].ofFirst)} least={roomy.share} />}
                {read > 0 && steps[read].ofPrevious === steps[read].ofPrevious && <Value name={ofPreviousLabel} value={steps[read].ofPrevious} text={percent(steps[read].ofPrevious)} least={roomy.share} />}
              </ReadingGlass>
            )}
          </>
        )}
      </div>
      {some && <Sheet caption={caption} corner={xLabel} heads={[valueLabel, ofFirstLabel, ofPreviousLabel]} names={names} cells={cells} />}
    </div>
  )
}

export default GlassFunnelChart
