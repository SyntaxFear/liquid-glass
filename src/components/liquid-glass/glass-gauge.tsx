'use client'

// GlassGauge — a reading on a scale: three quarters of a ring that fill in a tube of clear glass.
//
//   <GlassGauge label="Humidity" value={46} format={{ style: 'percent' }} />
//   <GlassGauge label="Oven" min={50} max={250} value={180} target={200} format={(value) => `${value}°`} />
//   <GlassGauge
//     size="lg" label="Processor" value={72} max={100} showRange
//     zones={[{ from: 0, label: 'Normal' }, { from: 60, label: 'Warm', tone: 'orange' }, { from: 85, label: 'Hot', tone: 'red' }]}
//   />
//
// It is what is measured, and goes up and down: a temperature, a charge, a load. Work that gets done is Progress
// Circle's, and a value someone sets is Knob's. It has the ring, the colours, the tube and the spring of the first
// and stands open at the bottom as the second does, so the three can stand side by side.
//
// `zones` part the ring where one begins, and the fill has the colour of the one the value is in. Its name stands
// under the label, for a colour alone says nothing to many. `target` is a dot on the ring. `value={null}` is no
// reading: a dash, and `emptyLabel` for a screen reader. A value past an end fills the ring that far and is still written as it is.
//
// UI SDK's Meter says it to a screen reader; the ring and its glass are the kit's, on the renderer of the controls
// (`controls/`). Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion it takes its value at once. Without WebGL2,
// and with `tube={false}` (many of them on one page), it is the same ring in plain SVG.
// COPY VERBATIM. MIT, see LICENSE.

import { Meter, MeterLabel, type NumberFormat } from '@ui-sdk/react/meter'
import { useId, useMemo, useRef, type HTMLAttributes, type ReactNode, type Ref } from 'react'

import { pressedLens, saturate, stepSpring, type Spring } from './controls/glass/physics'
import { glassTokens } from './controls/glass/tokens'
import { ControlCanvas, useGlassCanvas } from './controls/glass/useGlassCanvas'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { GlassStyles } from './glass-layer'
import { inlineFit, givesWay, INK, noWider, QUIET } from './glass-parts'
import { apart, COLOURS, FILL, FILL_CSS, MARGIN, share, TRACK, TUBE } from './glass-progress-circle'

export type GlassGaugeSize = 'sm' | 'md' | 'lg'

export type GlassGaugeTone = 'blue' | 'green' | 'orange' | 'red'

export type GlassGaugeZone = {
  /** The value it begins at. It ends where the next one begins. */
  from: number
  /** Its name ("High"): it stands under the label while the value is in it, and a screen reader hears it. */
  label: string
  /** The colour of the fill while the value is in it. Default: the gauge's `color`, else blue. */
  tone?: GlassGaugeTone
  /** A colour of your own, in place of a `tone`: a hex, rgb() or named colour, not a CSS variable. */
  color?: string
}

export type GlassGaugeProps = {
  /** The reading. `null` is none: a dash stands in the middle. */
  value: number | null | undefined
  /** The value where the ring begins, at the lower left. Default 0. */
  min?: number
  /** The value where it is full, at the lower right. Default 100. */
  max?: number
  /** Parts of the scale that mean something (normal, high), from the lowest up: the fill takes the colour of the one the value is in. */
  zones?: GlassGaugeZone[]
  /** A value to reach or to keep to: a dot on the ring. */
  target?: number
  /** What a screen reader calls the target. Default `Target`. */
  targetLabel?: string
  /** 68, 96 or 132 px across, with the tube. Default `md`. */
  size?: GlassGaugeSize
  /** Its name, under it. Without one, name it with `aria-label`. */
  label?: ReactNode
  /** What stands in the middle in place of the value: an icon, a value with its unit under it. */
  children?: ReactNode
  /** The value in the middle. Default true. */
  showValue?: boolean
  /** `min` and `max` at the two ends of the ring. Default false. */
  showRange?: boolean
  /** How values are written, in the middle, at the ends and for a screen reader: `Intl.NumberFormat` options, or a function of the value. As a percentage it is the way from `min` to `max`. */
  format?: NumberFormat
  /** The language of the figures. Default: the page's. */
  locale?: string
  /** What a screen reader hears when there is no value. Default `No data`. */
  emptyLabel?: string
  /** Colour of the filled part where no zone says it: a hex, rgb() or named colour, not a CSS variable. Default: the kit's blue. */
  color?: string
  /** The tube of glass round the ring. Default true. */
  tube?: boolean
  ref?: Ref<HTMLDivElement>
  /** On the whole of it: its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'color'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** Each size in px: Knob's across, and a ring as thick for that as Progress Circle's. `text`: the figure where it has the room. */
const SIZES: Record<GlassGaugeSize, { box: number; ring: number; text: number }> = {
  sm: { box: 68, ring: 6, text: 15 },
  md: { box: 96, ring: 8, text: 20 },
  lg: { box: 132, ring: 10, text: 30 },
}
/** The figure's sizes, and how wide a character of it is at most (× its size), with a little air. */
const FIGURES: [px: number, className: string][] = [
  [30, 'text-[30px]'],
  [24, 'text-[24px]'],
  [20, 'text-[20px]'],
  [17, 'text-[17px]'],
  [15, 'text-[15px]'],
  [13, 'text-[13px]'],
  [12, 'text-[12px]'],
  [10, 'text-[10px] tracking-tighter'],
]
const WIDE = 0.6
/** How many figures wide it is: a point, a comma or a space is narrower. */
const figuresOf = (text: string) => [...text].reduce((sum, one) => sum + (/[.,'’\s٬٫]/.test(one) ? 0.4 : one === '°' ? 0.7 : /[MW%]/.test(one) ? 1.6 : /[mw]/.test(one) ? 1.4 : /\p{Lu}/u.test(one) ? 1.2 : 1), 0)
/** Knob's ring: three quarters of the way round and open at the bottom, in shares of a turn from the top. */
const START = 0.625
const SWEEP = 0.75
/** Knob's dot for a mark (× the ring), larger: here it is only looked at, and there is no click to feel it by. */
const DOT = 0.3
/** …and not under this many px from its middle: on the thinnest ring it would be hard to find. */
const DOT_LEAST = 2.1
/** How long the fill takes to its colour in another zone (s). */
const TINT = 0.15
const TONES: Record<GlassGaugeTone, string> = { blue: COLOURS[0], green: COLOURS[1], orange: COLOURS[2], red: COLOURS[3] }

type DialProps = {
  box: number
  thick: number
  hole: number
  radius: number
  /** Where the value is, from 0 to 1, and the target, or null. */
  part: number
  dot: number | null
  /** Where the ring is parted, from 0 to 1. */
  cuts: number[]
  color: string
}

/** The pieces of the ring: which share of the way each stands for, and its middle line in turns. Its ends are round and go past it. */
function piecesOf({ cuts, thick, radius }: DialProps) {
  const pad = apart(thick, radius) / 2
  const ends = [0, ...cuts, 1]
  return cuts.concat(1).map((to, i) => ({ low: ends[i], high: to, from: START + ends[i] * SWEEP + (i ? pad : 0), to: START + to * SWEEP - (to < 1 ? pad : 0) }))
}
/** How much of a piece is filled. */
const filled = ({ low, high }: { low: number; high: number }, part: number) => saturate((part - low) / (high - low))

/** Where the fill ends, as a share of the whole way: always inside a piece, and never in the gap between two. */
function endOf(pieces: ReturnType<typeof piecesOf>, part: number) {
  const piece = pieces.filter((piece) => filled(piece, part) > 0.001).at(-1)
  return piece ? (piece.from + (piece.to - piece.from) * filled(piece, part) - START) / SWEEP : 0
}

/** The ring in plain SVG. The fill is one length that runs behind the pieces: no piece shows colour before the one ahead of it is full. */
function Plain(props: DialProps) {
  const { box, thick, radius, part, dot, color } = props
  const id = useId()
  const pieces = piecesOf(props)
  const end = endOf(pieces, part)
  const point = (at: number) => `${(Math.sin(at * 2 * Math.PI) * radius).toFixed(3)} ${(-Math.cos(at * 2 * Math.PI) * radius).toFixed(3)}`
  const way = (from: number, to: number) => `M${point(from)}A${radius} ${radius} 0 0 1 ${point((from + to) / 2)}A${radius} ${radius} 0 0 1 ${point(to)}`
  return (
    <svg aria-hidden="true" viewBox={`${-box / 2} ${-box / 2} ${box} ${box}`} fill="none" strokeWidth={thick} strokeLinecap="round" className="pointer-events-none absolute inset-0 size-full">
      {pieces.map(({ from, to }, i) => (
        <path key={i} d={way(from, to)} className="stroke-[#c6c5c9] dark:stroke-[#34353b]" />
      ))}
      <mask id={id} maskUnits="userSpaceOnUse" x={-box / 2} y={-box / 2} width={box} height={box}>
        {pieces.map(({ from, to }, i) => (
          <path key={i} d={way(from, to)} stroke="#fff" />
        ))}
      </mask>
      {/* (A dash of no length would still show its round ends: it goes out once it has run back.) */}
      <path
        d={way(START, START + SWEEP)}
        mask={`url(#${id})`}
        pathLength={1}
        strokeDasharray="2 2"
        stroke={color}
        className="motion-reduce:transition-none!"
        style={{ strokeDashoffset: 2 - end, opacity: end > 0 ? 1 : 0, transition: `stroke-dashoffset .7s ${FILL_CSS}, stroke ${TINT}s, opacity 0s ${end > 0 ? 0 : 0.4}s` }}
      />
      {dot !== null && (
        <circle
          r={Math.max(DOT_LEAST, thick * DOT)}
          cx={Math.sin((START + dot * SWEEP) * 2 * Math.PI) * radius}
          cy={-Math.cos((START + dot * SWEEP) * 2 * Math.PI) * radius}
          strokeWidth={0}
          // (White once the fill is there, and not before it.)
          className={`transition-[fill] duration-150 motion-reduce:transition-none ${dot <= part + 0.001 ? 'fill-white delay-200' : 'fill-neutral-600 dark:fill-neutral-400'}`}
        />
      )}
    </svg>
  )
}

/** The ring under its tube: a disc of glass with a hole in it. */
function Tube(props: DialProps) {
  const { box, thick, hole, radius, part, dot, color } = props
  const unit = thick / TRACK
  const fill = useRef<Spring>({ x: part, v: 0 })
  // The colours that lie on each other, the newest last, and how far each has come in.
  const tints = useRef([{ color, there: 1 }])
  const canvas = { width: box + MARGIN.x * 2 * unit, height: box + (MARGIN.top + MARGIN.bottom) * unit }
  const { canvasRef, failed } = useGlassCanvas({
    ...canvas,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      if (reduced) {
        fill.current = { x: part, v: 0 }
        tints.current = [{ color, there: 1 }]
        return false
      }
      if (tints.current.at(-1)?.color !== color) tints.current.push({ color, there: 0 })
      for (const tint of tints.current) tint.there = saturate(tint.there + dt / TINT)
      tints.current = tints.current.slice(Math.max(0, tints.current.map(({ there }) => there === 1).lastIndexOf(true)))
      return stepSpring(fill.current, part, FILL.omega, FILL.zeta, dt) || tints.current.length > 1
    },
    draw(bg, _fg, tokens) {
      const x = MARGIN.x * unit + box / 2
      const y = MARGIN.top * unit + box / 2
      bg.lineWidth = thick
      bg.lineCap = 'round'
      const arc = (from: number, to: number, colour: string) => {
        bg.beginPath()
        bg.arc(x, y, radius, (from - 0.25) * 2 * Math.PI, (to - 0.25) * 2 * Math.PI)
        bg.strokeStyle = colour
        bg.stroke()
      }
      for (const piece of piecesOf(props)) {
        const full = filled(piece, fill.current.x)
        arc(piece.from, piece.to, tokens.track)
        if (full > 0.001)
          for (const { color, there } of tints.current) {
            bg.globalAlpha = there
            arc(piece.from, piece.from + (piece.to - piece.from) * full, color)
            bg.globalAlpha = 1
          }
      }
      if (dot !== null) {
        const at = (START + dot * SWEEP) * 2 * Math.PI
        bg.beginPath()
        bg.arc(x + Math.sin(at) * radius, y - Math.cos(at) * radius, Math.max(DOT_LEAST, thick * DOT), 0, 2 * Math.PI)
        bg.fillStyle = dot <= fill.current.x + 0.001 ? '#ffffff' : tokens.textMuted
        bg.fill()
      }
      const outer = box / 2 / unit
      const lens = pressedLens(0, { w: TUBE, h: TUBE }, { w: TUBE, h: TUBE }, 0)
      return { ...lens, hx: outer, hy: outer, radius: outer, hole: hole / unit, x: x / unit, y: y / unit, stretchX: 1, stretchY: 1, shiftX: 0 }
    },
  })
  return (
    <>
      <ControlCanvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute max-w-none" style={{ left: -MARGIN.x * unit, top: -MARGIN.top * unit, ...canvas, visibility: failed ? 'hidden' : undefined }} />
      {failed && <Plain {...props} />}
    </>
  )
}

/** Writes a value of the scale. As a percentage it is the way from one end to the other, as Meter and Progress say it. */
function useWords(format: NumberFormat | undefined, locale: string, partOf: (value: number) => number) {
  const given = typeof format === 'function' ? format : JSON.stringify(format ?? {})
  const written = useMemo(() => {
    if (typeof given === 'function') return null
    // (`negative`: no "-0". TypeScript does not know the word yet.)
    const options: Intl.NumberFormatOptions = { signDisplay: 'negative' as 'auto', ...JSON.parse(given) }
    return { share: options.style === 'percent', long: new Intl.NumberFormat(locale, options), short: new Intl.NumberFormat(locale, { ...options, notation: 'compact', minimumFractionDigits: 0, maximumFractionDigits: 1 }) }
  }, [given, locale])
  return (value: number, short = false) => {
    if (!written) return String((given as (value: number) => string)(value))
    return written[short ? 'short' : 'long'].format(written.share ? partOf(value) : value)
  }
}

export function GlassGauge({
  value: reading,
  min = 0,
  max = 100,
  zones = [],
  target,
  targetLabel = 'Target',
  size = 'md',
  label,
  children,
  showValue = true,
  showRange = false,
  format,
  locale: ownLocale,
  emptyLabel = 'No data',
  color,
  tube = true,
  className = '',
  ...rest
}: GlassGaugeProps) {
  const locale = usePageLocale(ownLocale)
  const s = SIZES[size]
  const value = reading ?? NaN
  const none = Number.isNaN(value)
  // (A scale with no length has nothing on it.)
  const partOf = (at: number) => (max > min ? saturate((at - min) / (max - min)) || 0 : 0)
  const say = useWords(format, locale, (at) => (max > min ? (at - min) / (max - min) : 0))

  // (The tube goes past the ring by what Progress' goes past its track.)
  const room = tube ? (((TUBE - TRACK) / 2) * s.ring) / TRACK : 0
  const radius = s.box / 2 - room - s.ring / 2
  const hole = s.box / 2 - 2 * room - s.ring

  const parts = zones.filter((zone) => zone.from === zone.from).sort((a, b) => a.from - b.from)
  const zone = none ? undefined : parts.filter((zone) => value >= zone.from).at(-1)
  // Where one begins, with enough of the ring on both sides to be seen.
  const least = (apart(s.ring, radius) + share(1, radius)) / SWEEP
  const cuts: number[] = []
  for (const { from } of parts) {
    const at = partOf(from)
    if (at - (cuts.at(-1) ?? 0) >= least && 1 - at >= least) cuts.push(at)
  }
  const aim = target !== undefined && target >= min && target <= max && max > min ? target : null
  const dial: DialProps = { box: s.box, thick: s.ring, hole, radius, part: none ? 0 : partOf(value), dot: aim === null ? null : partOf(aim), cuts, color: zone?.color ?? (zone?.tone ? TONES[zone.tone] : (color ?? glassTokens.light.accent)) }

  // The figure is as large as there is room for in the hole; one that has none at all is written short ("1.2M").
  const wide = (hole * 2 - 4) / WIDE
  const long = none ? '–' : say(value)
  const text = figuresOf(long) * 12 > wide && !none ? say(value, true) : long
  const figure = FIGURES.find(([px]) => px <= s.text && figuresOf(text) * px <= wide) ?? FIGURES[FIGURES.length - 1]
  const said = [none ? emptyLabel : long, zone?.label, aim !== null && `${targetLabel} ${say(aim)}`].filter(Boolean).join(', ')
  const ends = showRange && [say(min, true), say(max, true)]

  return (
    <Meter
      value={none ? min : value}
      min={min}
      max={max}
      getValueLabel={() => said}
      className={`${inlineFit(className)} ${noWider(className)} shrink-0 ${givesWay(className)} flex-col items-center gap-2 ${className}`}
      {...rest}
    >
      <span className="relative block shrink-0" style={{ width: s.box, height: s.box }}>
        <GlassStyles />
        {tube ? <Tube {...dial} /> : <Plain {...dial} />}
        {/* (What has no room is cut at its end alone, and its digits stay.) */}
        <span aria-hidden={children === undefined ? true : undefined} dir={children === undefined ? 'ltr' : undefined} className={`absolute grid content-center justify-center-safe place-items-center overflow-hidden rounded-full leading-none font-semibold tracking-normal ${INK} ${figure[1]}`} style={{ inset: s.box / 2 - hole }}>
          {children ?? (showValue && (none ? long : <GlassCounter value={value} text={text} follow className="block" />))}
        </span>
      </span>
      {ends && (
        // (Under the tube and not beside its foot, where a longer number would lie on the glass. The ring runs from the left to the right in every language, as a dial does.)
        <span aria-hidden dir="ltr" className={`flex justify-between gap-2 text-xs leading-4 whitespace-nowrap tabular-nums -mt-1 ${QUIET}`} style={{ minWidth: s.box }}>
          <span>{ends[0]}</span>
          <span>{ends[1]}</span>
        </span>
      )}
      {(label || parts.length > 0) && (
        <span className="flex max-w-full flex-col text-center text-[13px] leading-5 text-pretty wrap-anywhere">
          {label && <MeterLabel className={`font-medium ${INK}`}>{label}</MeterLabel>}
          {/* (The line is there without a zone too: nothing under it moves as the value comes and goes.) */}
          {parts.length > 0 && (
            <span aria-hidden className={`min-h-5 ${QUIET}`}>
              {zone?.label}
            </span>
          )}
        </span>
      )}
    </Meter>
  )
}

export default GlassGauge
