'use client'

// GlassBattery — how much charge is left, as the battery everybody knows.
//
//   <GlassBattery value={80} />                                          // 25 px, at the end of a row  
//   <GlassBattery size="md" value={64} charging label="Phone" />         // 44 px
//   <GlassBattery size="lg" value={level * 100} charging={plugged} />    // 120 px, in a tube of clear glass
//
// It is green, and red from `low` down, unless it is charging: then a bolt stands on it. The fill runs to a new
// value on Progress' spring, and the number rolls. `value={null}` is no reading: a dash and an empty battery.
// For any other reading on a scale take GlassGauge, for work that gets done GlassProgressCircle, and for what
// a disk is full of GlassStorageMeter.
//
// UI SDK's Meter says it to a screen reader; the battery and its glass are the kit's, on the renderer of the
// controls (`controls/`). Needs @ui-sdk/core and @ui-sdk/react. The tube is there at `lg` alone: the two smaller
// ones are plain SVG, as is the large one with `tube={false}` and without WebGL2, so a list may have hundreds.
// Under reduced motion it takes its value at once. COPY VERBATIM. MIT, see LICENSE.

import { Meter, MeterLabel, type NumberFormat } from '@ui-sdk/react/meter'
import { useId, useRef, type HTMLAttributes, type ReactNode, type Ref, type SVGProps } from 'react'

import { pressedLens, saturate, stepSpring, type Spring } from './controls/glass/physics'
import { ControlCanvas, useGlassCanvas } from './controls/glass/useGlassCanvas'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { GlassStyles } from './glass-layer'
import { inlineFit, givesWay, INK, noWider, QUIET, SPRING } from './glass-parts'
import { COLOURS, FILL, FILL_CSS, MARGIN, TRACK, TUBE } from './glass-progress-circle'

export type GlassBatterySize = 'sm' | 'md' | 'lg'

export type GlassBatteryProps = {
  /** The charge that is left, from 0 to `max`. `null` is no reading: a dash. */
  value: number | null | undefined
  /** The value when it is full. Default 100. (The browser's own `level` goes to 1.) */
  max?: number
  /** Whether it is being charged: a bolt stands on it, and it is not red however little there is. Default `false`. */
  charging?: boolean
  /** From this value down it is red. Default 20 of 100; 0 is never. */
  low?: number
  /** 25, 44 or 120 px long. Default `sm`. */
  size?: GlassBatterySize
  /** Its name: beside it, and under it at `lg`. Without one, name it with `aria-label`. */
  label?: ReactNode
  /** The charge in figures. Default `true`. */
  showValue?: boolean
  /** How it is written, to the eye and for a screen reader: `Intl.NumberFormat` options, or a function of the value. Default: as a percentage. */
  format?: NumberFormat
  /** The language of the figure. Default: the page's. */
  locale?: string
  /** What a screen reader hears after the value while it charges. Default `'Charging'`. */
  chargingLabel?: string
  /** What it hears when the charge is low. Default `'Low'`. */
  lowLabel?: string
  /** What it hears when there is no value. Default `'No data'`. */
  emptyLabel?: string
  /** Colour of the charge while it is not low: a hex, rgb() or named colour, not a CSS variable. Default: the kit's green. */
  color?: string
  /** The tube of glass round it, at `lg`. Default `true`. */
  tube?: boolean
  ref?: Ref<HTMLDivElement>
  /** On the whole of it: its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'color'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** Each size in px: the body, its corners, the knob at its end and the room before that, the slit round the bolt, and the least charge that can be seen. */
const SIZES: Record<GlassBatterySize, { w: number; h: number; radius: number; knob: { gap: number; w: number; h: number }; slit: number; least: number; text: string }> = {
  sm: { w: 22, h: 11, radius: 3.5, knob: { gap: 1, w: 2, h: 4 }, slit: 1.25, least: 1.5, text: 'text-[13px] leading-5' },
  md: { w: 40, h: 20, radius: 6, knob: { gap: 1.5, w: 2.5, h: 7 }, slit: 2, least: 2.5, text: 'text-[13px] leading-5' },
  lg: { w: 104, h: 48, radius: 15, knob: { gap: 2, w: 4, h: 16 }, slit: 3.5, least: 5, text: 'text-xl leading-6' },
}
/** The tube's px for one of the renderer's units, as in the large Progress Circle, and how far the tube goes past the body. */
const UNIT = 0.25
const ROOM = ((TUBE - TRACK) / 2) * UNIT
/** The bolt, in a box of 24 whose middle is 0, and its height in shares of the body's. */
const BOLT = 'M2.2-10.4-7.6 2.1a.7.7 0 0 0 .55 1.13H-1.3L-2.9 10a.55.55 0 0 0 .98.44L7.7-2.3a.7.7 0 0 0-.56-1.12H1.45L3.2-9.95A.55.55 0 0 0 2.2-10.4Z'
const BOLT_SIZE = 0.8
/** How it comes: the kit's SPRING, for a canvas. And how long a new colour takes (s). */
const POP = { omega: 14, zeta: 0.6 }
const TINT = 0.15

type CellProps = { size: GlassBatterySize; glass: boolean; part: number; color: string; charging: boolean }
const roomOf = (glass: boolean) => (glass ? ROOM : 0)
const boxOf = (size: GlassBatterySize, glass: boolean) => {
  const { w, h, knob } = SIZES[size]
  return { width: w + 2 * roomOf(glass) + knob.gap + knob.w, height: h + 2 * roomOf(glass) }
}
/** How far the charge goes, in px: what little there is can be seen in the round corner. */
const reach = (size: GlassBatterySize, part: number) => (part > 0 ? Math.max(SIZES[size].least, part * SIZES[size].w) : 0)

/** The battery in plain SVG: the small ones, `tube={false}`, and all of them without WebGL2. */
function Plain({ size, glass, part, color, charging }: CellProps) {
  const id = useId()
  const s = SIZES[size]
  const room = roomOf(glass)
  const box = boxOf(size, glass)
  const long = reach(size, part) / s.w
  const bolt = ({ mark = '', ...props }: { mark?: string } & SVGProps<SVGPathElement>) => (
    <g transform={`translate(${room + s.w / 2} ${room + s.h / 2}) scale(${(s.h * BOLT_SIZE) / 21})`}>
      <path d={BOLT} className={`transition-[scale] duration-[600ms] motion-reduce:transition-none ${charging ? 'scale-100' : 'scale-0'} ${mark}`} style={{ transitionTimingFunction: SPRING }} {...props} />
    </g>
  )
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${box.width} ${box.height}`} className="pointer-events-none absolute inset-0 size-full!">
      <clipPath id={`${id}-body`}>
        <rect x={room} y={room} width={s.w} height={s.h} rx={s.radius} />
      </clipPath>
      {/* (Everything but the bolt with a slit round it, so that it stands out on the charge and on the empty part.) */}
      <mask id={`${id}-slit`} maskUnits="userSpaceOnUse" x={0} y={0} width={box.width} height={box.height}>
        <rect width={box.width} height={box.height} fill="#fff" />
        {bolt({ fill: '#000', stroke: '#000', strokeWidth: (2 * s.slit * 21) / (s.h * BOLT_SIZE), strokeLinejoin: 'round' })}
      </mask>
      <g mask={`url(#${id}-slit)`}>
        <g clipPath={`url(#${id}-body)`}>
          <rect x={room} y={room} width={s.w} height={s.h} className="fill-[#c6c5c9] dark:fill-[#34353b]" />
          <rect
            data-battery-charge=""
            x={room}
            y={room}
            width={s.w}
            height={s.h}
            fill={color}
            className="motion-reduce:transition-none!"
            style={{ transform: `scaleX(${long})`, transformOrigin: `${room}px 0`, transition: `transform .7s ${FILL_CSS}, fill ${TINT}s` }}
          />
        </g>
      </g>
      {/* (With no tube the knob stands by the body itself.) */}
      <Knob s={s} at={room + s.w + s.knob.gap} middle={box.height / 2} />
      {/* (Dark or light by the page, as the track under it.) */}
      {bolt({ mark: 'fill-neutral-900 dark:fill-white' })}
    </svg>
  )
}
const Knob = ({ s, at, middle }: { s: (typeof SIZES)[GlassBatterySize]; at: number; middle: number }) => {
  const { w, h } = s.knob
  return <path d={`M${at} ${middle - h / 2}a${w} ${h / 2} 0 0 1 0 ${h}Z`} className="fill-[#c6c5c9] dark:fill-[#34353b]" />
}

/** The battery under its tube of glass. */
function Tube(props: CellProps) {
  const { size, part, color, charging } = props
  const s = SIZES[size]
  const fill = useRef<Spring>({ x: part, v: 0 })
  const bolt = useRef<Spring>({ x: charging ? 1 : 0, v: 0 })
  // The colours that lie on each other, the newest last, and how far each has come in.
  const tints = useRef([{ color, there: 1 }])
  const box = boxOf(size, true)
  const canvas = { width: box.width + MARGIN.x * 2 * UNIT, height: box.height + (MARGIN.top + MARGIN.bottom) * UNIT }
  const { canvasRef, failed } = useGlassCanvas({
    ...canvas,
    unit: UNIT,
    cursorLight: true,
    step(dt, reduced) {
      if (reduced) {
        fill.current = { x: part, v: 0 }
        bolt.current = { x: charging ? 1 : 0, v: 0 }
        tints.current = [{ color, there: 1 }]
        return false
      }
      if (tints.current.at(-1)?.color !== color) tints.current.push({ color, there: 0 })
      for (const tint of tints.current) tint.there = saturate(tint.there + dt / TINT)
      tints.current = tints.current.slice(Math.max(0, tints.current.map(({ there }) => there === 1).lastIndexOf(true)))
      const fills = stepSpring(fill.current, part, FILL.omega, FILL.zeta, dt)
      const pops = stepSpring(bolt.current, charging ? 1 : 0, POP.omega, POP.zeta, dt)
      return fills || pops || tints.current.length > 1
    },
    draw(bg, _fg, tokens) {
      const x = MARGIN.x * UNIT + ROOM
      const y = MARGIN.top * UNIT + ROOM
      const middle = y + s.h / 2
      bg.save()
      bg.beginPath()
      bg.roundRect(x, y, s.w, s.h, s.radius)
      bg.clip()
      bg.fillStyle = tokens.track
      bg.fillRect(x, y, s.w, s.h)
      for (const { color, there } of tints.current) {
        bg.globalAlpha = there
        bg.fillStyle = color
        bg.fillRect(x, y, reach(size, saturate(fill.current.x < 0.001 ? 0 : fill.current.x)), s.h)
      }
      bg.restore()
      const knob = x + s.w + ROOM + s.knob.gap
      bg.fillStyle = tokens.track
      bg.beginPath()
      bg.ellipse(knob, middle, s.knob.w, s.knob.h / 2, 0, -Math.PI / 2, Math.PI / 2)
      bg.fill()
      const pop = Math.max(0, bolt.current.x)
      if (pop > 0.01) {
        const shape = new Path2D(BOLT)
        const scale = (s.h * BOLT_SIZE * pop) / 21
        bg.save()
        bg.translate(x + s.w / 2, middle)
        bg.scale(scale, scale)
        bg.lineJoin = 'round'
        bg.lineWidth = (2 * s.slit) / ((s.h * BOLT_SIZE) / 21)
        bg.globalCompositeOperation = 'destination-out'
        bg.stroke(shape)
        bg.fill(shape)
        bg.globalCompositeOperation = 'source-over'
        bg.fillStyle = tokens.text
        bg.fill(shape)
        bg.restore()
      }
      const [w, h] = [s.w + 2 * ROOM, s.h + 2 * ROOM].map((side) => side / UNIT)
      const lens = pressedLens(0, { w: TUBE, h: TUBE }, { w: TUBE, h: TUBE }, 0)
      return { ...lens, hx: w / 2, hy: h / 2, radius: (s.radius + ROOM) / UNIT, x: MARGIN.x + w / 2, y: MARGIN.top + h / 2, stretchX: 1, stretchY: 1, shiftX: 0 }
    },
  })
  return (
    <>
      <ControlCanvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute max-w-none" style={{ left: -MARGIN.x * UNIT, top: -MARGIN.top * UNIT, ...canvas, visibility: failed ? 'hidden' : undefined }} />
      {failed && <Plain {...props} />}
    </>
  )
}

export function GlassBattery({
  value: reading,
  max = 100,
  charging = false,
  low = max * 0.2,
  size = 'sm',
  label,
  showValue = true,
  format = { style: 'percent', maximumFractionDigits: 0 },
  locale: ownLocale,
  chargingLabel = 'Charging',
  lowLabel = 'Low',
  emptyLabel = 'No data',
  color = COLOURS[1],
  tube = true,
  className = '',
  ...rest
}: GlassBatteryProps) {
  const locale = usePageLocale(ownLocale)
  const s = SIZES[size]
  const large = size === 'lg'
  const glass = tube && large
  // (There is no less than nothing and no more than all of it: what comes from a device a hair past an end is the end.)
  const none = reading == null || Number.isNaN(reading) || !(max > 0)
  const value = none ? 0 : Math.min(max, Math.max(0, reading))
  const isLow = !none && !charging && low > 0 && value <= low
  const text = none ? '–' : typeof format === 'function' ? format(value) : new Intl.NumberFormat(locale, format).format(format.style === 'percent' ? value / max : value)
  const said = [none ? emptyLabel : text, charging ? chargingLabel : isLow && lowLabel].filter(Boolean).join(', ')
  const cell: CellProps = { size, glass, part: none ? 0 : saturate(value / max), color: isLow ? COLOURS[3] : color, charging }

  const figure = showValue && (
    <span aria-hidden dir="ltr" className={`shrink-0 whitespace-nowrap tabular-nums ${s.text} ${large ? `font-semibold ${INK}` : label ? QUIET : `font-medium ${INK}`}`}>
      {none ? text : <GlassCounter value={value} text={text} follow className="block" />}
    </span>
  )
  const name = label != null && label !== '' && <MeterLabel className={`min-w-0 text-[13px] leading-5 font-medium text-pretty wrap-anywhere ${large ? 'max-w-full text-center' : ''} ${INK}`}>{label}</MeterLabel>
  return (
    <Meter value={value} min={0} max={max > 0 ? max : 100} getValueLabel={() => said} className={`${inlineFit(className)} ${noWider(className)} shrink-0 ${givesWay(className)} items-center ${large ? 'flex-col' : 'gap-2'} ${className}`} {...rest}>
      {/* (A battery lies the same way in every language.) */}
      <span dir="ltr" className={`relative block shrink-0 ${large && (figure || name) ? 'mb-2' : ''}`} style={boxOf(size, glass)}>
        <GlassStyles />
        {glass ? <Tube {...cell} /> : <Plain {...cell} />}
      </span>
      {large ? figure : name}
      {large ? name : figure}
    </Meter>
  )
}

export default GlassBattery
