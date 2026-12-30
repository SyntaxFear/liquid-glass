'use client'

// GlassStorageMeter — what a disk is full of: one bar in a tube of clear glass, a piece for each thing on it.
//
//   <GlassStorageMeter
//     label="iPhone"
//     max={128e9}
//     data={[{ label: 'Photos', value: 41.2e9 }, { label: 'Apps', value: 22.8e9 }, { label: 'Music', value: 6.1e9 }]}
//   />
//   <GlassStorageMeter label="Seats" max={40} data={plans} format={(seats) => `${seats} seats`} />
//
// Values are bytes unless `format` says otherwise. The bar is Progress', the colours are Chart's six, and a piece
// keeps its own while others go and come; what comes after the sixth is put together as "Other", in grey. Its names
// and sizes stand under it, and the room that is left after them. Each piece runs to its new length on Progress'
// spring. What is there can be seen, however small it is beside the rest; more than there is room for fills the bar,
// and is still written as it is.
// For parts of a whole that has no limit take GlassDonutChart, for a single reading GlassGauge or GlassBattery.
//
// UI SDK's Meter says how full it is; the bar and its glass are the kit's, on the renderer of the controls
// (`controls/`). Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion it takes its values at once. Without
// WebGL2, and with `tube={false}` (many of them on one page), it is the same bar in plain CSS.
// COPY VERBATIM. MIT, see LICENSE.

import { Meter, MeterLabel } from '@ui-sdk/react/meter'
import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode, type Ref } from 'react'

import { pressedLens, sliderOptics, stepSpring, type Spring } from './controls/glass/physics'
import { ControlCanvas, useGlassCanvas } from './controls/glass/useGlassCanvas'
import { useElementSize } from './controls/shared'
import { INK as CHART_INK, inkOf, type GlassChartSlice, type Ink } from './glass-chart'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { formatFileSize } from './glass-file'
import { INK, noContent, noWider, ownWidth, QUIET, TRACED } from './glass-parts'
import { FILL, FILL_CSS, MARGIN, TRACK, TUBE } from './glass-progress-circle'

export type GlassStorageMeterItem = GlassChartSlice

export type GlassStorageMeterProps = {
  /** What it is full of, from the start of the bar on: `{ label, value, tone?, color? }`. More than six without a colour of their own: the rest is one. */
  data: readonly GlassStorageMeterItem[]
  /** How much there is room for. */
  max: number
  /** Its name, over the start of the bar. Without one, name it with `aria-label`. */
  label?: ReactNode
  /** How sizes are written. Default: bytes, as 41 GB. */
  format?: (value: number) => string
  /** The bar 6, 10 or 16 px thick. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** How full it is, over the end of the bar. Default `true`. */
  showValue?: boolean
  /** How that is put, of the two sizes as they are written. Default: `41 GB of 128 GB`. */
  valueLabel?: (used: string, max: string) => string
  /** The names and sizes under the bar. Default `true`. */
  legend?: boolean
  /** What the room that is left is called there; `null` leaves it out. Default `'Free'`. */
  freeLabel?: string | null
  /** What is put together after the sixth is called. Default `'Other'`. */
  restLabel?: string
  /** What stands there, and what a screen reader hears, when `max` is no size. Default `'No data'`. */
  emptyLabel?: string
  /** The language of the sizes. Default: the page's. */
  locale?: string
  /** The tube of glass round the bar. Default `true`. */
  tube?: boolean
  ref?: Ref<HTMLDivElement>
  /** On the whole of it: its width (that of its place, up to 28rem), its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

// ── The pieces ──────────────────────────────────────────────────────────────

/** Progress' three heights. */
const HEIGHTS = { sm: 6, md: 10, lg: 16 }
/** The room between two pieces, as between Chart's bars, and the least of a piece that can be seen. */
const GAP = 2
const LEAST = 3
/** How wide a bar is taken to be until the page is measured, on the server. */
const USUAL = 448

type Part = { key: string; label: string; value: number; ink: Ink }
/** One that has no colour of its own yet. */
type Raw = Omit<Part, 'ink'> & { ink?: Ink }

/** What is drawn and named: the first six (and every one with a colour of its own), then the rest as one. */
function partsOf(data: readonly GlassStorageMeterItem[], restLabel: string): Raw[] {
  const real = (value: number) => (value > 0 && Number.isFinite(+value) ? +value : 0)
  const own = ({ tone, color }: GlassStorageMeterItem) => !!(tone || color)
  let plain = 0
  const seen = new Map<string, number>()
  const parts: Raw[] = []
  let rest = 0
  const many = data.filter((item) => !own(item)).length > 6
  for (const item of data) {
    const at = own(item) ? -1 : plain++
    if (many && at >= 6) {
      rest += real(item.value)
      continue
    }
    const nth = (seen.get(item.label) ?? 0) + 1
    seen.set(item.label, nth)
    parts.push({ key: `${item.label} ${nth}`, label: item.label, value: real(item.value), ink: own(item) ? inkOf(item, 0) : undefined })
  }
  if (many) parts.push({ key: 'rest', label: restLabel, value: rest, ink: inkOf({ tone: 'neutral' }, 0) })
  return parts
}

/** Where each piece lies, in px of a bar this wide: with its gap after it, and none so small that it is gone. (`stays`: whether it is one that will be there. One on its way out may be as small as it likes.) */
function layout(shares: number[], width: number, stays: (i: number) => boolean = (i) => shares[i] > 0) {
  const there = shares.map((share, i) => stays(i) || share * width > GAP)
  const last = there.lastIndexOf(true)
  const least = LEAST + GAP
  const wish = shares.map((share, i) => (stays(i) ? Math.max(share * width, i === last ? LEAST : least) : there[i] ? share * width : 0))
  // What the small ones were given comes off the large ones, where there is no room for it.
  const sum = wish.reduce((a, b) => a + b, 0)
  const large = wish.reduce((a, b) => a + (b > 2 * least ? b : 0), 0)
  const over = Math.max(0, sum - width)
  let at = 0
  return wish.map((wide, i) => {
    const one = Math.max(0, wide - (large && wide > 2 * least ? (over * wide) / large : 0))
    const from = at
    at += one
    return { from, wide: Math.max(0, i === last ? one : one - GAP), last: i === last }
  })
}

/** The parts with those that have just gone, empty, until they have run together. */
function useGoing(parts: Raw[]) {
  const [was, setWas] = useState(parts)
  const keys = parts.map(({ key }) => key)
  const all = [...parts]
  was.forEach((part, i) => {
    if (!keys.includes(part.key)) all.splice(Math.min(i, all.length), 0, { ...part, value: 0 })
  })
  const going = all.length > parts.length
  const latest = useRef(parts)
  latest.current = parts
  useEffect(() => {
    const timer = setTimeout(() => setWas(latest.current), going ? 700 : 0)
    return () => clearTimeout(timer)
  }, [keys.join('\n'), going])
  return all
}

/**
 * A piece keeps its colour for as long as it is there, whoever goes or comes beside it; a new one has the first of
 * the six that is free, also of the one that is just running together, if there is such a one.
 */
function useInks(all: Raw[], here: Set<string>): Part[] {
  const [held, hold] = useState<ReadonlyMap<string, number>>(() => new Map())
  const plain = all.filter(({ ink }) => !ink).map(({ key }) => key)
  const stay = plain.filter((key) => here.has(key))
  const given = (at: number) => all.some(({ ink }) => ink && !ink.style && ink.className === inkOf({}, at).className)
  const now = new Map<string, number>()
  // (All of them new, as in another language: from the first colour on.)
  if (stay.some((key) => held.has(key))) {
    for (const key of stay) {
      const at = held.get(key)
      if (at !== undefined && ![...now.values()].includes(at)) now.set(key, at)
    }
  }
  const taken = new Set(now.values())
  const going = new Set(now.size ? plain.filter((key) => !here.has(key)).map((key) => held.get(key)) : [])
  for (const key of stay) {
    if (now.has(key)) continue
    // (One that has been given by hand goes last: two pieces of one colour would be one.)
    const free = [0, 1, 2, 3, 4, 5].filter((at) => !taken.has(at)).sort((a, b) => +given(a) - +given(b))
    const at = free.find((at) => !going.has(at)) ?? free[0]
    taken.add(at)
    now.set(key, at)
  }
  for (const key of plain) if (!here.has(key)) now.set(key, held.get(key) ?? 0)
  if (now.size !== held.size || [...now].some(([key, at]) => held.get(key) !== at)) hold(now)
  return all.map((part) => ({ ...part, ink: part.ink ?? inkOf({}, now.get(part.key)!) }))
}

type BarProps = { parts: Part[]; shares: number[]; width: number; thick: number }

/** The bar in plain CSS: `tube={false}`, and without WebGL2. */
function Plain({ parts, shares, width, thick }: BarProps) {
  const wide = width || USUAL
  const share = (px: number) => `${+((px / wide) * 100).toFixed(3)}%`
  return (
    <span aria-hidden className={`absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-[#c6c5c9] dark:bg-[#34353b] ${TRACED}`} style={{ height: thick }}>
      {layout(shares, wide).map(({ from, wide, last }, i) => (
        <span
          key={parts[i].key}
          data-storage-part=""
          className={`absolute inset-y-0 bg-(--glass-chart-ink) [print-color-adjust:exact] forced-color-adjust-none starting:w-0! motion-reduce:transition-none! ${last ? 'rounded-r-full' : ''} ${parts[i].ink.className}`}
          style={{ ...parts[i].ink.style, left: share(from), width: share(wide), transition: `left .7s ${FILL_CSS}, width .7s ${FILL_CSS}` }}
        />
      ))}
    </span>
  )
}

/** The bar under its tube of glass. */
function Tube(props: BarProps) {
  const { parts, shares, width, thick } = props
  const unit = thick / TRACK
  const height = TUBE * unit
  const inks = useRef<HTMLSpanElement>(null)
  // (They stand where they are when they come, all but one that comes later: that one grows.)
  const springs = useRef<Map<string, Spring> | null>(null)
  springs.current ??= new Map(parts.map(({ key }, i) => [key, { x: shares[i], v: 0 }]))
  const canvas = { width: width + MARGIN.x * 2 * unit, height: (MARGIN.top + MARGIN.bottom) * unit }
  const { canvasRef, failed } = useGlassCanvas({
    ...canvas,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const now = new Map<string, Spring>()
      let moving = false
      parts.forEach(({ key }, i) => {
        const spring = reduced ? { x: shares[i], v: 0 } : (springs.current!.get(key) ?? { x: 0, v: 0 })
        if (!reduced) moving = stepSpring(spring, shares[i], FILL.omega, FILL.zeta, dt) || moving
        now.set(key, spring)
      })
      springs.current = now
      return moving
    },
    draw(bg, _fg, tokens) {
      const x = MARGIN.x * unit
      const top = MARGIN.top * unit - thick / 2
      bg.save()
      bg.beginPath()
      bg.roundRect(x, top, width, thick, thick / 2)
      bg.clip()
      bg.fillStyle = tokens.track
      bg.fillRect(x, top, width, thick)
      const colours = [...(inks.current?.children ?? [])].map((el) => getComputedStyle(el).backgroundColor)
      layout(
        parts.map(({ key }) => Math.max(0, springs.current!.get(key)?.x ?? 0)),
        width,
        (i) => shares[i] > 0,
      ).forEach(({ from, wide, last }, i) => {
        if (!wide) return
        bg.fillStyle = colours[i] ?? tokens.accent
        bg.beginPath()
        bg.roundRect(x + from, top, wide, thick, last ? [0, thick / 2, thick / 2, 0] : 0)
        bg.fill()
      })
      bg.restore()
      const length = width / unit
      const lens = pressedLens(0, { w: length + (TUBE - TRACK), h: TUBE }, { w: length, h: TUBE }, 0, sliderOptics)
      return { ...lens, x: MARGIN.x + length / 2, y: MARGIN.top, stretchX: 1, stretchY: 1, shiftX: 0, visible: width > 0 }
    },
  })
  return (
    <>
      {/* (The colours, for the canvas to read: they go by the page's theme and by the glass around.) */}
      <span ref={inks} hidden>
        {parts.map(({ key, ink }) => (
          <span key={key} className={`bg-(--glass-chart-ink) ${ink.className}`} style={ink.style} />
        ))}
      </span>
      <ControlCanvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute" style={{ left: -MARGIN.x * unit, top: height / 2 - MARGIN.top * unit, ...canvas, visibility: failed ? 'hidden' : undefined }} />
      {failed && <Plain {...props} />}
    </>
  )
}

export function GlassStorageMeter({
  data,
  max: given,
  label,
  format,
  size = 'md',
  showValue = true,
  valueLabel = (used, max) => `${used} of ${max}`,
  legend = true,
  freeLabel = 'Free',
  restLabel = 'Other',
  emptyLabel = 'No data',
  locale: ownLocale,
  tube = true,
  className = '',
  'aria-label': ariaLabel,
  'aria-labelledby': labelledBy,
  ...rest
}: GlassStorageMeterProps) {
  const locale = usePageLocale(ownLocale)
  const [bar, { width }] = useElementSize<HTMLSpanElement>()
  const max = Number(given)
  const none = !(max > 0) || !Number.isFinite(max)
  const parts = partsOf(data, restLabel)
  const here = new Set(parts.map(({ key }) => key))
  const all = useInks(useGoing(parts), here)
  const say = format ?? ((value: number) => formatFileSize(value, locale))
  const used = parts.reduce((sum, { value }) => sum + value, 0)
  // (More than there is room for: they share the bar among themselves.)
  const whole = Math.max(max, used)
  const thick = HEIGHTS[size]
  const words = none ? emptyLabel : valueLabel(say(used), say(max))
  // (The counter keeps to one line. Where the figure is wider than the bar, it stands there in words that wrap.)
  const tight = width > 0 && words.length * 7 > width - 8
  const props: BarProps = { parts: all, shares: all.map(({ value }) => (none ? 0 : value / whole)), width, thick }

  return (
    <div className={`not-prose flex min-w-0 flex-col gap-2 ${ownWidth(className) ? '' : 'w-full'} ${noWider(className, 'max-w-[min(100%,28rem)]')} ${noContent(className, '[--glass-own:28rem]')} ${INK} ${className}`} {...rest}>
      <Meter value={none ? 0 : Math.min(used, max)} min={0} max={none ? 100 : max} getValueLabel={() => words} aria-label={ariaLabel} aria-labelledby={labelledBy} className="flex flex-col gap-2">
        {((label != null && label !== '') || showValue) && (
          <span className="flex flex-wrap items-start justify-between gap-x-3 px-1 text-[13px] leading-5 font-medium">
            {label != null && label !== '' ? <MeterLabel className="min-w-[min(100%,5rem)] flex-1 text-start wrap-anywhere">{label}</MeterLabel> : <span />}
            {showValue && (
              <span aria-hidden className={`max-w-full text-end wrap-anywhere tabular-nums ${QUIET}`}>
                {none || tight ? words : <GlassCounter value={used} text={words} follow />}
              </span>
            )}
          </span>
        )}
        {/* (The bar runs from the left in every language, as Progress does.) */}
        <span ref={bar} dir="ltr" className="relative block w-full" style={{ height: (tube ? TUBE / TRACK : 1) * thick }}>
          {tube ? <Tube {...props} /> : <Plain {...props} />}
        </span>
      </Meter>
      {legend && !none && (
        <ul className="flex flex-wrap gap-x-5 gap-y-1 px-1 text-[13px] leading-5">
          {all.filter(({ key }) => here.has(key)).map((part) => (
            <Name key={part.key} label={part.label} size={say(part.value)} ink={part.ink} />
          ))}
          {freeLabel !== null && <Name label={freeLabel} size={say(Math.max(0, max - used))} />}
        </ul>
      )}
    </div>
  )
}

/** Chart's legend, with a size. Without a colour it is the empty track's. */
const Name = ({ label, size, ink }: { label: string; size: string; ink?: Ink }) => (
  <li className="flex max-w-full min-w-0 items-center">
    <span aria-hidden className={`me-2 size-2.5 shrink-0 rounded-[3px] forced-color-adjust-none [print-color-adjust:exact] ${ink ? ink.className : 'bg-[#c6c5c9] ring-1 ring-current/15 ring-inset dark:bg-[#34353b]'}`} style={ink && { background: CHART_INK, ...ink.style }} />
    <span className="me-1.5 min-w-0 truncate">{label}</span>
    <bdi className={`shrink-0 tabular-nums ${QUIET}`}>{size}</bdi>
  </li>
)

export default GlassStorageMeter
