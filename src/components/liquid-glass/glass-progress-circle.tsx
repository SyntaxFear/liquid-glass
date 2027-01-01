'use client'

// GlassProgressCircle — progress in the round: a ring that fills in a tube of clear glass.
//
//   <GlassProgressCircle value={64} label="Uploading" />
//   <GlassProgressCircle value={sent} max={total} size="lg" celebrate label="Uploading" />
//   <GlassProgressCircle size="xs" value={3} max={8} label="3 of 8 photos" />        // in a line of text
//   <GlassProgressCircle indeterminate aria-label="Preparing" />                     // how far is unknown
//   <GlassProgressCircle value={2} max={5} segments={5} label="Packing" />           // five steps
//   <GlassProgressCircle size="lg" aria-label="Today" rings={[{ label: 'Steps', value: 6200, max: 8000 }, …]} />
//
// It is Progress bent round: the same track, colours and spring, in the same tube. The value rolls in the
// middle; `children` stand there instead of it (an icon, a word). With `celebrate` the ring closes and a
// check draws itself in the middle. `rings` are several, one in another, up to four, each with its name.
// The tube is glass from 48 px (`md`) on. Under that the ring is a plain SVG, as it is with `tube={false}`:
// take those for a list, where there may be hundreds.
//
// UI SDK's Progress says how far it is to a screen reader; the ring and its glass are the kit's, on the
// renderer of the controls (`controls/`). Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion it takes
// its value at once, and a ring that runs stands still. Without WebGL2 it is the plain ring at every size.
// COPY VERBATIM. MIT, see LICENSE.

import { Progress, ProgressLabel, ProgressValue, type NumberFormat } from '@ui-sdk/react/progress'
import { useEffect, useId, useRef, type HTMLAttributes, type ReactNode, type Ref } from 'react'

import { pressedLens, saturate, stepSpring, type Spring } from './controls/glass/physics'
import { glassTokens } from './controls/glass/tokens'
import { ControlCanvas, useGlassCanvas } from './controls/glass/useGlassCanvas'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { GlassStyles } from './glass-layer'
import { inlineFit, givesWay, Glyph, INK, noWider } from './glass-parts'

export type GlassProgressCircleSize = 'xs' | 'sm' | 'md' | 'lg'

export type GlassProgressCircleRing = {
  /** What it is of, for a screen reader. */
  label: string
  /** How far it has come, from 0 to `max`. */
  value: number
  /** The value when it is full. Default 100. */
  max?: number
  /** Its colour: a hex, rgb() or named colour, not a CSS variable. Default: blue, green, orange and red, from the outside in. */
  color?: string
}

export type GlassProgressCircleProps = {
  /** How far the work has come, from 0 to `max`. Default 0. */
  value?: number
  /** The value when it is done. Default 100. */
  max?: number
  /** Under way, but how far is unknown: a stretch of colour runs round until there is a value. Default false. */
  indeterminate?: boolean
  /** Several rings, one in another, from the outside in: up to four. In place of `value`. */
  rings?: GlassProgressCircleRing[]
  /** The ring in this many pieces, for work that goes in steps. Default 1: whole. */
  segments?: number
  /** 20, 32, 48 or 96 px across, with the tube. Default `md`. */
  size?: GlassProgressCircleSize
  /** Its name: beside `xs` and `sm`, under `md` and `lg`. Without one, name it with `aria-label`. */
  label?: ReactNode
  /** What stands in the middle in place of the value: an icon, a word. */
  children?: ReactNode
  /** The value in the middle, from `md` on: the smaller two have no room for it. Default true. */
  showValue?: boolean
  /** How the value is written, in the middle and for a screen reader: `Intl.NumberFormat` options, or a function of the value. Default: as a percentage. */
  format?: NumberFormat
  /** The language of the figure. Default: the page's. */
  locale?: string
  /** Once it is full, a check draws itself in the middle. Default false. */
  celebrate?: boolean
  /** Colour of the filled part: a hex, rgb() or named colour, not a CSS variable. Default: the kit's blue. */
  color?: string
  /** The tube of glass round the ring, at `md` and `lg`. Default true. */
  tube?: boolean
  ref?: Ref<HTMLDivElement>
  /** On the whole of it: its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'color'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** Each size in px: across, how thick a single ring is, one of several, the gap between those, and the check. */
const SIZES: Record<GlassProgressCircleSize, { box: number; ring: number; many: number; gap: number; check: number; text: string }> = {
  xs: { box: 20, ring: 3, many: 2, gap: 1, check: 11, text: 'text-xs' },
  sm: { box: 32, ring: 4, many: 3, gap: 1, check: 16, text: 'text-[13px]' },
  md: { box: 48, ring: 4, many: 3, gap: 1, check: 20, text: 'text-xs' },
  lg: { box: 96, ring: 8, many: 6, gap: 2, check: 36, text: 'text-xl' },
}
/** Progress' design units: a track of 32 in a tube of 68. */
export const TRACK = 32
export const TUBE = 68
export const MARGIN = { x: 40, top: 50, bottom: 150 }
// The fill is this component's motion, and Progress' own.
/** Progress' spring, and the same as a CSS timing function over 0.7 s. */
export const FILL = { omega: 9, zeta: 0.85 }
export const FILL_CSS = 'linear(0,0.041,0.139,0.261,0.389,0.511,0.619,0.712,0.788,0.849,0.896,0.931,0.957,0.976,0.988,0.997,1.002,1.005,1.006,1.006,1)'
/** The running stretch: its share of the ring, and the seconds it takes for one turn. */
const RUN = { length: 0.4, seconds: 1.4 }
export const COLOURS = ['#3291FF', '#34c759', '#ff8d28', '#ff383c']

type Ring = { radius: number; part: number; color?: string }
type DialProps = { box: number; thick: number; hole: number; rings: Ring[]; segments: number; running: boolean }

/** How much of a circle this length is. */
export const share = (length: number, radius: number) => length / (2 * Math.PI * Math.max(radius, 1))

/** How far a ring has come, from 0 to 1. */
const shareOf = ({ value, max }: { value: number; max: number }) => saturate(value / max) || 0

/** From one piece of the ring to the next, middle line to middle line, in shares of a turn: their round ends, and what is seen between those. */
export const apart = (thick: number, radius: number) => share(thick + Math.max(2, thick * 0.5), radius)

/** The middle line of each piece of the ring, in shares of a turn from the top. Its ends are round and go past it by half the ring's thickness. */
function piecesOf(segments: number, thick: number, radius: number): [from: number, to: number][] {
  if (segments === 1) return [[0, 1]]
  const pad = apart(thick, radius) / 2
  return Array.from({ length: segments }, (_, i) => [i / segments + pad, (i + 1) / segments - pad])
}

/** Where a whole ring is drawn to: its round ends would meet before it is full, so they keep a gap between them until it is. */
const upTo = ({ part, radius }: Ring, thick: number, segments: number) => (part >= 1 || segments > 1 ? part : Math.min(part, 1 - share(thick * 1.5, radius)))

/** The rings in plain SVG: small ones, `tube={false}`, and all of them without WebGL2. */
function Plain({ box, thick, rings, segments, running }: DialProps) {
  const id = useId()
  const point = (at: number, r: number) => `${(Math.sin(at * 2 * Math.PI) * r).toFixed(3)} ${(-Math.cos(at * 2 * Math.PI) * r).toFixed(3)}`
  const way = (from: number, to: number, r: number) => `M${point(from, r)}A${r} ${r} 0 0 1 ${point((from + to) / 2, r)}A${r} ${r} 0 0 1 ${point(to, r)}`
  const svg = { 'aria-hidden': true, viewBox: `${-box / 2} ${-box / 2} ${box} ${box}`, fill: 'none', strokeWidth: thick, strokeLinecap: 'round', className: 'pointer-events-none absolute inset-0 size-full' } as const
  return (
    <>
      <svg {...svg}>
        {rings.map((ring, i) => {
          const pieces = piecesOf(segments, thick, ring.radius)
          const part = running ? 0 : saturate(upTo(ring, thick, segments))
          // The fill is one length that runs behind the pieces: no piece shows colour before the one ahead of it is full. It ends inside a piece, never in a gap.
          const last = Math.max(Math.ceil(part * segments - 0.001) - 1, 0)
          const full = saturate(part * segments - last)
          const [start, stop] = [pieces[0][0], pieces[segments - 1][1]]
          const end = part * segments > 0.001 ? (pieces[last][0] + (pieces[last][1] - pieces[last][0]) * full - start) / (stop - start) : 0
          return (
            <g key={i}>
              {pieces.map(([from, to], n) => (
                <path key={n} d={way(from, to, ring.radius)} className="stroke-[#c6c5c9] dark:stroke-[#34353b]" />
              ))}
              {segments > 1 && (
                <mask id={`${id}-${i}`} maskUnits="userSpaceOnUse" x={-box / 2} y={-box / 2} width={box} height={box}>
                  {pieces.map(([from, to], n) => (
                    <path key={n} d={way(from, to, ring.radius)} stroke="#fff" />
                  ))}
                </mask>
              )}
              {/* (A dash of no length would still show its round ends: it goes out once it has run back.) */}
              <path
                d={way(start, stop, ring.radius)}
                mask={segments > 1 ? `url(#${id}-${i})` : undefined}
                pathLength={1}
                strokeDasharray="2 2"
                stroke={ring.color ?? glassTokens.light.accent}
                className="motion-reduce:transition-none!"
                style={{ strokeDashoffset: 2 - end, opacity: end > 0 ? 1 : 0, transition: `stroke-dashoffset .7s ${FILL_CSS}, opacity 0s ${end > 0 || running ? 0 : 0.4}s` }}
              />
            </g>
          )
        })}
      </svg>
      {running && (
        <svg {...svg} data-glass-spin="" className={`${svg.className} [animation-duration:1.4s]! transition-opacity duration-150 starting:opacity-0`}>
          {rings.map((ring, i) => (
            <path key={i} d={way(0, RUN.length, ring.radius)} stroke={ring.color ?? glassTokens.light.accent} />
          ))}
        </svg>
      )}
    </>
  )
}

/** The rings under their tube. One pane of glass however many there are: a disc with a hole in it. */
function Tube(props: DialProps) {
  const { box, thick, hole, rings, segments, running } = props
  const unit = thick / TRACK
  const goal = rings.map((ring) => upTo(ring, thick, segments))
  // How far each ring is filled, and where the fill begins, in turns: at the top, unless it runs.
  const sim = useRef<{ fills: Spring[]; at: Spring }>({ fills: goal.map((x) => ({ x, v: 0 })), at: { x: 0, v: 0 } })
  const canvas = { width: box + MARGIN.x * 2 * unit, height: box + (MARGIN.top + MARGIN.bottom) * unit }
  const { canvasRef, failed } = useGlassCanvas({
    ...canvas,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim.current
      if (reduced) {
        // (At the bottom, and still: at the top it would read as a value.)
        s.at = { x: running ? 0.5 - RUN.length / 2 : 0, v: 0 }
        s.fills = goal.map((x) => ({ x: running ? RUN.length : x, v: 0 }))
        return false
      }
      let moving = running
      goal.forEach((x, i) => {
        moving = stepSpring((s.fills[i] ??= { x: 0, v: 0 }), running ? RUN.length : x, FILL.omega, FILL.zeta, dt) || moving
      })
      if (running) s.at = { x: (s.at.x + dt / RUN.seconds) % 1, v: 1 / RUN.seconds }
      // There is a value: it runs on to the top, where a value begins.
      else if (s.at.x) {
        moving = true
        if (!stepSpring(s.at, 1, FILL.omega, 1, dt)) s.at = { x: 0, v: 0 }
      }
      return moving
    },
    draw(bg, _fg, tokens) {
      const s = sim.current
      const x = MARGIN.x * unit + box / 2
      const y = MARGIN.top * unit + box / 2
      bg.lineWidth = thick
      bg.lineCap = 'round'
      const arc = (radius: number, from: number, to: number, colour: string) => {
        bg.beginPath()
        bg.arc(x, y, radius, (from - 0.25) * 2 * Math.PI, (to - 0.25) * 2 * Math.PI)
        bg.strokeStyle = colour
        bg.stroke()
      }
      rings.forEach(({ radius, color = tokens.accent }, i) => {
        const pieces = piecesOf(segments, thick, radius)
        const fill = s.fills[i]?.x ?? 0
        for (const [from, to] of pieces) arc(radius, from, to, tokens.track)
        if (running || s.at.x) {
          // (Only where there is ring: it goes under the gaps between the pieces.)
          bg.globalCompositeOperation = 'source-atop'
          arc(radius, s.at.x, s.at.x + saturate(fill), color)
          bg.globalCompositeOperation = 'source-over'
        } else
          pieces.forEach(([from, to], n) => {
            const full = saturate(fill * pieces.length - n)
            if (full > 0.001) arc(radius, from, from + (to - from) * full, color)
          })
      })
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

export function GlassProgressCircle({
  value: come = 0,
  max: most = 100,
  indeterminate = false,
  rings,
  segments = 1,
  size = 'md',
  label,
  children,
  showValue = true,
  format,
  locale: ownLocale,
  celebrate = false,
  color,
  tube = true,
  className = '',
  'aria-labelledby': labelledBy,
  ...rest
}: GlassProgressCircleProps) {
  const locale = usePageLocale(ownLocale)
  const id = useId()
  const s = SIZES[size]
  const small = size === 'xs' || size === 'sm'
  const glass = tube && !small
  // (With nothing to do there is nothing done.)
  const known = (come: number, most = 100) => (most > 0 ? { value: come, max: most } : { value: 0, max: 100 })
  const { value, max } = known(come, most)
  const all = rings?.map((ring) => ({ ...ring, ...known(ring.value, ring.max) })) ?? [{ value, max, color }]
  const thick = all.length > 1 ? s.many : s.ring
  // (The tube goes past the ring by what Progress' goes past its track.)
  const room = glass ? (((TUBE - TRACK) / 2) * thick) / TRACK : 0
  const hole = Math.max(0, s.box / 2 - 2 * room - all.length * thick - (all.length - 1) * s.gap)
  const dials = all.map((ring, i) => ({ radius: Math.max(thick / 2, s.box / 2 - room - thick / 2 - i * (thick + s.gap)), part: shareOf(ring), color: ring.color ?? (rings && COLOURS[i % COLOURS.length]) }))
  // (Pieces that would be all gap are no pieces: more of them than there is room for, and the ring is whole.)
  const pieces = Math.max(1, Math.floor(segments) || 1)
  const dial: DialProps = {
    box: s.box,
    thick,
    hole,
    segments: dials.every(({ radius }) => apart(thick, radius) < 1 / pieces) ? pieces : 1,
    running: indeterminate,
    rings: dials,
  }
  const done = celebrate && !indeterminate && all.length > 0 && dials.every((ring) => ring.part >= 1)
  // The check draws itself for a ring that closes, not for one that was closed when it came.
  const closed = useRef(done)
  useEffect(() => {
    if (!done) closed.current = false
  }, [done])

  // 31 px of room in the 48 px ring: "64%" is 12 px there and "100%" 10.
  const long = size === 'md' ? 'text-[10px] tracking-tighter' : ''
  const face = (
    <span className="relative block shrink-0" style={{ width: s.box, height: s.box }}>
      <GlassStyles />
      {glass ? <Tube {...dial} /> : <Plain {...dial} />}
      <span className={`absolute grid place-content-center place-items-center [&>*]:col-start-1 [&>*]:row-start-1 ${INK}`} style={{ inset: s.box / 2 - hole }}>
        <span className={`leading-none font-semibold transition-opacity duration-150 ${s.text} ${done ? 'opacity-0' : ''}`}>
          {children ??
            (showValue && !small && !rings && !indeterminate && (
              <ProgressValue aria-hidden>{({ text }) => <GlassCounter value={value} text={text} follow className={`block ${text.length > 3 ? long : ''}`} />}</ProgressValue>
            ))}
        </span>
        {done && (
          <span data-glass-draw={closed.current ? undefined : ''} className="[animation-delay:.3s]!" style={{ width: Math.min(s.check, hole * 1.6) }}>
            <Glyph name="check" strokeWidth={small ? 3 : 2.4} className="size-full" />
          </span>
        )}
      </span>
    </span>
  )
  const root = `${inlineFit(className)} ${noWider(className)} shrink-0 ${givesWay(className)} ${small ? 'items-center gap-2' : 'flex-col items-center gap-2'} ${className}`
  const words = `text-[13px] leading-5 font-medium ${small ? 'min-w-0' : 'max-w-full text-center text-pretty'} wrap-anywhere ${INK}`
  if (rings)
    return (
      <div role="group" aria-labelledby={labelledBy ?? (label ? `${id}-label` : undefined)} className={root} {...rest}>
        {face}
        {label && (
          <span id={`${id}-label`} className={words}>
            {label}
          </span>
        )}
        {rings.map(({ label }, i) => (
          <Progress key={i} value={indeterminate ? null : all[i].value} max={all[i].max} format={format} locale={locale} aria-label={label} className="sr-only" />
        ))}
      </div>
    )
  return (
    <Progress value={indeterminate ? null : value} max={max} format={format} locale={locale} aria-labelledby={labelledBy} className={root} {...rest}>
      {face}
      {label && <ProgressLabel className={words}>{label}</ProgressLabel>}
    </Progress>
  )
}

export default GlassProgressCircle
