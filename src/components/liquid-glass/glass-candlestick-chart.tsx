'use client'

// GlassCandlestickChart — a price over time: where each day opened and closed, and how far it went, read with Chart's reading glass.
//
//   <GlassCandlestickChart
//     aria-label="Coffee, price of a pound"
//     data={days}                          // [{ day: '2026-10-01', open: 212, high: 218, low: 209, close: 216 }, …]
//     x="day"
//     format={{ style: 'currency', currency: 'USD' }}
//   />
//
// A candle a row. Its body goes from the opening to the closing price and the thin line through it from the lowest
// to the highest. Hollow and green is a day that closed higher, filled and red one that closed lower, so it is
// told apart without the colours as well. Where red is good news, change them: `upTone`, `downTone`.
// Rows stand one after the other: a weekend with no trade leaves no hole, and a row with no price leaves one.
// The rows, the numbers and the words are said as Chart's are, and the scale, the names under it, the lens and
// its pane are Chart's own; but the scale begins where the prices do and not at zero. Draw over it yourself with
// `children` (a mean, a line at a price), as over a Chart.
// The marks are SVG; the glass is there only while it is read with. A table of it all is there for a screen
// reader. Needs UI SDK's packages, as Chart does. Under reduced motion nothing travels: the candles fade in, and
// the lens is at each one at once. Without WebGL2 the lens is a plain ring, and the pane a frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { useLayoutEffect, useMemo, useRef } from 'react'

import { getGlassEngine } from './engine'
import { Axis, DRAW, INK, inkOf, layOut, LENS, pictureAgain, ReadingGlass, real, RIM, Sheet, useAxis, useLinger, useMoves, useNames, useNumbers, usePlace, useReading, useSame, useSeen, Value, widthOf, type GlassChartProps, type GlassChartTone, type Spot, type Tracks } from './glass-chart'
import { usePageLocale } from './glass-dates'
import { GlassEmptyState } from './glass-empty-state'
import { fills, FOCUS, still } from './glass-parts'

/** The prices of a row. One with no opening or no closing price is a gap. */
export type GlassCandle = {
  open: number | null
  high: number | null
  low: number | null
  close: number | null
}

export type GlassCandlestickChartProps<Row extends GlassCandle> = {
  /** The rows, from the earliest to the latest: each with its `open`, `high`, `low` and `close`. */
  data: Row[]
  /** The colour of a row that closed higher than it opened. Default `green`. */
  upTone?: GlassChartTone
  /** The colour of a row that closed lower. Default `red`. */
  downTone?: GlassChartTone
  /** What the prices are called, on the pane and in the table. Defaults `Open`, `High`, `Low`, `Close`. */
  openLabel?: string
  highLabel?: string
  lowLabel?: string
  closeLabel?: string
  /** What the way from the opening to the closing price is called, in per cent. Default `Change`. */
  changeLabel?: string
} & Pick<GlassChartProps<Row>, 'x' | 'xLabel' | 'xFormat' | 'min' | 'max' | 'height' | 'empty' | 'children' | 'className' | 'format' | 'locale' | 'active' | 'defaultActive' | 'onActiveChange'> &
  Omit<GlassChartProps<Row>, 'data' | 'series' | 'mark' | 'stacked' | 'horizontal' | 'curve' | 'totalLabel' | 'legend'>

/** The share of its band a body has and the most it is wide, its corners, and the lines: a hollow body's and the one through it (px). */
const BODY = { fill: 0.66, most: 16, corner: 3, line: 1.5 }
/** A body that is thinner than this has no room to be hollow (px). */
const HOLLOW = 5

/** What the pane keeps of a price's name where it is short of room (px). */
const NAME = 64

const KEYS = ['open', 'high', 'low', 'close'] as const
const px = (v: number) => Math.round(v * 100) / 100

/** A box with round corners. */
function boxPath(left: number, top: number, width: number, height: number, corner: number) {
  const r = Math.min(corner, width / 2, height / 2)
  const turn = (dx: number, dy: number) => `a${px(r)} ${px(r)} 0 0 1 ${px(dx)} ${px(dy)}`
  return `M${px(left + r)} ${px(top)}h${px(width - 2 * r)}${turn(r, r)}v${px(height - 2 * r)}${turn(-r, r)}h${px(2 * r - width)}${turn(-r, -r)}v${px(2 * r - height)}${turn(r, -r)}Z`
}

/** The candles that went up, or those that went down, from where their prices are in px: their bodies, and the lines over and under them. */
function candlesPath({ x, open, high, low, close }: Tracks, up: boolean, thick: number) {
  let bodies = ''
  let lines = ''
  x.forEach((at, i) => {
    if (!(open[i] === open[i] && close[i] === close[i]) || close[i] <= open[i] !== up) return
    const middle = (open[i] + close[i]) / 2
    // (One that closed where it opened is a line across.)
    const tall = Math.max(Math.abs(open[i] - close[i]), BODY.line)
    const [top, foot] = [middle - tall / 2, middle + tall / 2]
    // (A hollow one is drawn with a line, half of which would stand out of it.)
    const inset = up && thick >= HOLLOW ? BODY.line / 2 : 0
    bodies += boxPath(at - thick / 2 + inset, top + inset, thick - 2 * inset, tall - 2 * inset, BODY.corner - inset)
    if (top - high[i] > 0.1) lines += `M${px(at)} ${px(high[i])}V${px(top)}`
    if (low[i] - foot > 0.1) lines += `M${px(at)} ${px(foot)}V${px(low[i])}`
  })
  return { bodies, lines }
}

export function GlassCandlestickChart<Row extends GlassCandle>({
  data,
  x,
  xLabel,
  xFormat,
  upTone = 'green',
  downTone = 'red',
  openLabel = 'Open',
  highLabel = 'High',
  lowLabel = 'Low',
  closeLabel = 'Close',
  changeLabel = 'Change',
  format,
  locale: ownLocale,
  min,
  max,
  height = 240,
  empty = 'Nothing here',
  active,
  defaultActive,
  onActiveChange,
  children,
  className = '',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassCandlestickChartProps<Row>) {
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const axis = useRef<HTMLDivElement>(null)
  const follow = useRef<(() => void) | null>(null)
  const place = usePlace(room)
  const seen = useSeen(room)
  const numbers = useNumbers(format, locale)
  const { say } = numbers
  const percent = useMemo(() => new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 2, signDisplay: 'exceptZero' }), [locale])

  // The highest is never under the two ends of the body, nor the lowest over them, whatever is said.
  const values = useSame(
    useMemo(() => {
      const rows = data.map((row) => {
        const [open, high, low, close] = KEYS.map((key) => real(row[key]))
        if (open !== open || close !== close) return [NaN, NaN, NaN, NaN]
        const all = [open, high, low, close].filter((v) => v === v)
        return [open, Math.max(...all), Math.min(...all), close]
      })
      return KEYS.map((_, k) => rows.map((row) => row[k]))
    }, [data]),
  )
  const { names, long, places, turns } = useNames(data, x, xFormat, locale, !!place)
  const stops = useMemo(() => values[0].flatMap((v, i) => (v === v ? i : [])), [values])
  const some = stops.length > 0

  const layout = useMemo(() => {
    if (!place || !some) return null
    const all = layOut({ keys: [...KEYS], values, names, places, turns }, { bands: true, stacked: false, horizontal: false, height, min, max }, place, numbers, locale)
    const goal: Tracks = { x: all.xs }
    KEYS.forEach((key, k) => (goal[key] = values[k].map(all.y)))
    return { ...all, goal, thick: Math.max(1, Math.min(BODY.most, all.band * BODY.fill)) }
  }, [place, some, values, names, places, turns, height, min, max, numbers, locale])

  const shown = useRef<Tracks>({})
  const paint = (now: Tracks) => {
    shown.current = now
    if (!layout) return
    const drawn = { up: candlesPath(now, true, layout.thick), down: candlesPath(now, false, layout.thick) }
    svg.current?.querySelectorAll<SVGElement>('[data-mark]').forEach((path) => {
      const [kind, way] = (path.dataset.mark?.split(' ') ?? []) as ['bodies' | 'lines', 'up' | 'down']
      path.setAttribute('d', drawn[way][kind])
    })
    follow.current?.()
  }
  const goal = useSame(layout?.goal ?? null)
  useMoves(goal, null, `${upTone} ${downTone}`, place, seen, paint, () => pictureAgain(svg.current))
  useAxis(axis, layout, place, false, () => pictureAgain(svg.current))

  // They come one after the other from the earliest on, once, as a line does.
  const ready = seen && !!layout
  useLayoutEffect(() => {
    const el = svg.current
    if (!ready || !layout || !el) return
    const { width, left, right, rtl } = layout
    const shut = rtl ? `inset(-8px 0px -8px ${right}px)` : `inset(-8px ${width - left}px -8px 0px)`
    const fades = still() || !getGlassEngine()
    const run = el.animate(fades ? { opacity: [0, 1] } : { clipPath: [shut, 'inset(-8px 0px -8px 0px)'] }, fades ? { duration: 250, easing: 'ease-out' } : DRAW)
    run.onfinish = () => pictureAgain(el)
    return () => run.cancel()
  }, [ready])

  const heads = useSame([openLabel, highLabel, lowLabel, closeLabel, changeLabel])
  const changes = useMemo(() => values[0].map((open, i) => (open > 0 ? values[3][i] / open - 1 : NaN)), [values])
  const cells = useSame(useMemo(() => names.map((_, i) => [...values.map((list) => (list[i] === list[i] ? say(list[i]) : '')), changes[i] === changes[i] ? percent.format(changes[i]) : '']), [names, values, changes, say, percent]))
  const find = (at: number) => (layout ? stops.reduce((best, i) => (Math.abs(layout.xs[i] - at) < Math.abs(layout.xs[best] - at) ? i : best), stops[0]) : null)
  const reading = useReading(root, { active, defaultActive, onActiveChange }, stops, false, find, (i) => `${long[i]}: ${cells[i].flatMap((cell, k) => (cell ? `${heads[k]} ${cell}` : [])).join(', ')}`)
  const last = useLinger(reading.active)
  const read = last !== null && stops.includes(last) ? last : null

  // The pane is as wide as its longest name and number, so that it stands still while they change.
  const roomy = useMemo(() => {
    const longest = (texts: string[]) => texts.reduce((most, text) => (text.length > most.length ? text : most), '')
    if (!place) return { name: 0, label: 0, value: 0 }
    return { name: widthOf(longest(long), place.font, false), label: Math.ceil(widthOf(longest(heads), place.font, false) * 1.12), value: Math.ceil(widthOf(longest(cells.flat()), place.font) * 1.16) }
  }, [long, heads, cells, place])
  const caption = label ?? (labelledBy ? undefined : closeLabel)
  const where = (at: number): Spot => (layout ? { x: at, y: (layout.top - LENS.over + layout.bottom + LENS.under) / 2 } : { x: 0, y: 0 })
  const inks = { up: inkOf({ tone: upTone }, 0), down: inkOf({ tone: downTone }, 0) }
  const hollow = !!layout && layout.thick >= HOLLOW
  const line = layout ? Math.min(BODY.line, layout.thick) : BODY.line

  return (
    <div ref={root} className={`not-prose [:where(&)]:relative min-w-0 ${fills(className)} [:where(&)]:text-start ${className}`} {...rest}>
      <div ref={room} className="relative isolate" style={{ height }}>
        {!some && <div className="grid h-full place-items-center">{typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} /> : empty}</div>}
        {layout && (
          <>
            <Axis of={axis} layout={layout} />
            <svg ref={svg} aria-hidden width={layout.width} height={height} fontSize={12} className="absolute inset-0 overflow-visible print:opacity-100!" style={{ opacity: ready ? undefined : 0, fontFamily: layout.font }}>
              {/* (Its font is written on it: the glass over it draws the words of an SVG in no other.) */}
              {(['down', 'up'] as const).map((way) => (
                <g key={way} {...inks[way]}>
                  <path data-mark={`lines ${way}`} fill="none" stroke={INK} strokeWidth={line} />
                  <path data-mark={`bodies ${way}`} fill={way === 'up' && hollow ? 'none' : INK} stroke={way === 'up' && hollow ? INK : undefined} strokeWidth={BODY.line} />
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
                width={Math.max(LENS.slim, Math.min(layout.thick + 2 * LENS.beside, layout.band))}
                height={layout.bottom - layout.top + LENS.over + LENS.under}
                corners="rounded-[14px]"
                room={{ width: layout.width, height }}
                rtl={layout.rtl}
                optics={RIM}
                keyed={reading.keyed}
                follow={follow}
                least={roomy.value + Math.min(roomy.label, NAME) + 6}
              >
                <p className="text-xs leading-4 opacity-70" style={{ minWidth: Math.min(roomy.name, layout.width / 2 - 80) }}>
                  {long[read]}
                </p>
                {values.map((list, k) => (
                  <Value key={k} name={heads[k]} value={list[read]} text={cells[read][k]} least={roomy.value} />
                ))}
                {changes[read] === changes[read] && <Value name={changeLabel} value={changes[read]} text={cells[read][4]} least={roomy.value} />}
              </ReadingGlass>
            )}
          </>
        )}
      </div>
      {some && <Sheet caption={caption} corner={xLabel} heads={heads} names={long} cells={cells} />}
    </div>
  )
}

export default GlassCandlestickChart
