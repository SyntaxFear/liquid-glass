'use client'

// GlassKnob — a value that is turned: a disc of clear glass in a ring that fills as it goes round.
//
//     ╭ ▬▬▬ ╮        hold it and drag up or down, or round with `gesture="around"`; it swells over
//    ▐  72 ╱ ▌       the ring, whose colour runs along inside its rim. Shift is for a fine hand, a
//     ╰     ╯        double press for the value it began with, and the wheel turns it while it has the focus
//
//   <GlassKnob label="Gain" defaultValue={40} />
//   <GlassKnob label="Oven" min={50} max={250} step={5} marks={[180, 200, 220]} format={(value) => `${value}°`} />
//
// `marks` are dots on the ring that the disc clicks into: near one it goes there and gives a small nudge.
// At its two ends it gives a little, as rubber does, and comes back when it is let go.
// A slider is easier to aim and shows where it can go: take a knob where many values stand side by side,
// where there is no room for a track, or where a thing is turned in life too (a volume, an oven).
//
// It is drawn by the renderer of RangeSlider and Checkbox (`controls/`), with their springs and their
// glass, and the figure in the middle is GlassCounter's. Behaviour (the keys, the label, screen-reader
// gestures, the hidden input a form reads and its reset) comes from UI SDK's slider; the turning is the
// kit's own. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion it follows at once and neither
// gives nor nudges. Without WebGL2 it is a plain white disc in the same ring.
// COPY VERBATIM. MIT, see LICENSE.

import { Field, FieldLabel, useFieldControl } from '@ui-sdk/react/field'
import { Slider, SliderThumb, SliderTrack, SliderValue, createSliderController, type NumberFormat } from '@ui-sdk/react/slider'
import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react'

import { scaleOptics } from './controls/glass/draw'
import { PRESS, pressedLens, saturate, sliderOptics, stepSpring, type Spring } from './controls/glass/physics'
import { glassTokens } from './controls/glass/tokens'
import { ControlCanvas, useGlassCanvas } from './controls/glass/useGlassCanvas'
import { tellForm } from './controls/shared'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { inlineFit, INK, noWider } from './glass-parts'

export type GlassKnobSize = 'sm' | 'md' | 'lg'

export type GlassKnobProps = {
  /** The value, when it is yours to keep. */
  value?: number
  /** The value at first, when the knob keeps it itself; what a double press and a form's reset go back to. Default `min`. */
  defaultValue?: number
  /** Runs with the new value, all the while it turns. */
  onValueChange?: (value: number) => void
  /** Runs with the value once the disc is let go, a key comes up or the wheel rests: for saving. */
  onValueCommit?: (value: number) => void
  /** The smallest value, at the lower left. Default 0. */
  min?: number
  /** The largest value, at the lower right. Default 100. */
  max?: number
  /** From one value to the next. Default 1. */
  step?: number
  /** Values it clicks into, each a dot on the ring. */
  marks?: number[]
  /** `vertical` (default): drag up for more and down for less. `around`: drag round the middle, as a dial is turned. */
  gesture?: 'vertical' | 'around'
  /** A disc of 56, 80 or 112 px, in its ring 68, 96 or 132. Default `md`. */
  size?: GlassKnobSize
  /** How the value is written, in the middle and for a screen reader: `Intl.NumberFormat` options, or a function of the value. */
  format?: NumberFormat
  /** The language of the figure. Default: the page's. */
  locale?: string
  /** The value in the middle of the disc. Default true. */
  showValue?: boolean
  /** Its name, under it. Without one it is named by `aria-label` or the GlassField around it. */
  label?: ReactNode
  /** Colour of the filled part of the ring: a hex, rgb() or named colour, not a CSS variable. Default: the kit's blue. */
  color?: string
  /** It cannot be turned, and is dimmed. Default false. */
  disabled?: boolean
  /** It can be read and focused, and not turned. Default false. */
  readOnly?: boolean
  /** The value is sent with the form under this name; a GlassField's `name` does it too. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
  /** On the whole of it: its place. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'color' | 'defaultValue' | 'onChange'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** Each size in px: the disc, the box with the ring round it, how thick the ring is, and the figure. */
const SIZES: Record<GlassKnobSize, { disc: number; box: number; ring: number; text: string; label: string }> = {
  sm: { disc: 56, box: 68, ring: 5, text: 'text-[13px]', label: 'text-xs' },
  md: { disc: 80, box: 96, ring: 7, text: 'text-[17px]', label: 'text-[13px]' },
  lg: { disc: 112, box: 132, ring: 9, text: 'text-2xl', label: 'text-sm' },
}
/** The slider's design units: the disc is as tall as its lens. */
const DISC = 120
const MARGIN = { x: 40, top: 40, bottom: 110 }
/** The disc swells this much while it is held, over the ring, and at rest bends this much of what it bends then. */
const SWELL = 1.09
const REST_BEND = 0.55
/** The ring: three quarters of the way round, open at the bottom. */
const START = Math.PI * 0.75
const SWEEP = Math.PI * 1.5
/** The mark on the disc, from the middle and in units. */
const HAND = { from: 35, to: 45, width: 5 }

/** Up or down over this many px is all of the way; with Shift ten times as many. */
const TRAVEL = 200
const FINE = 0.1
/** It clicks into a mark that is this near (× all of the way). */
const CATCH = 0.022
/** How it follows (RangeSlider's), and the push it gets as it clicks: about a degree and a half past, and back. */
const FOLLOW = 30
const NUDGE = 0.45
/** Past its end the hand may lead it by `slack`, and it gives `most` (× all of the way). */
const STOP = { slack: 0.15, most: 0.03 }
const give = (over: number) => Math.sign(over) * STOP.most * (1 - Math.exp(-Math.abs(over) / 0.05))
/** A second press in this long (ms), within this many px, is a double press. */
const DOUBLE = { ms: 350, px: 12 }
/** The wheel: this many px are all of the way, and it rests after this long (ms). */
const WHEEL = { px: 2000, rest: 200 }

/** A point of the ring, `part` of the way round. */
const point = (part: number, radius: number) => [Math.round(Math.cos(START + part * SWEEP) * radius * 1000) / 1000, Math.round(Math.sin(START + part * SWEEP) * radius * 1000) / 1000] as const

type DialProps = Pick<GlassKnobProps, 'color' | 'marks'> & {
  size: GlassKnobSize
  /** Where the value is, from 0 to 1, and where the marks are. */
  part: number
  dots: number[]
  /** What the hand is doing: read on every frame. */
  hand: { current: { over: number; held: boolean; nudge: number } }
  /** Asks for a frame when nothing of React's has changed. */
  wake: { current: () => void }
}

/** The ring, and the disc over it. */
function Dial({ size, part, dots, hand, wake, color }: DialProps) {
  const { disc, box, ring } = SIZES[size]
  const unit = disc / DISC
  const middle = box / 2
  const radius = (box - ring) / 2
  const sim = useRef({ turn: { x: part, v: 0 } as Spring, press: { x: 0, v: 0 } as Spring })
  const canvas = { width: box + MARGIN.x * 2 * unit, height: box + (MARGIN.top + MARGIN.bottom) * unit }

  const { canvasRef, invalidate, failed } = useGlassCanvas({
    ...canvas,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim.current
      const h = hand.current
      if (reduced) {
        s.turn = { x: part, v: 0 }
        s.press = { x: h.held ? 1 : 0, v: 0 }
        h.nudge = 0
        return false
      }
      // (As it lands in a mark, not on its way there.)
      if (h.nudge && Math.abs(s.turn.x - part) < 0.008) {
        s.turn.v += h.nudge * NUDGE
        h.nudge = 0
      }
      const turning = stepSpring(s.turn, part + give(h.over), FOLLOW, 1, dt)
      return stepSpring(s.press, h.held ? 1 : 0, PRESS.omega, PRESS.zeta, dt) || turning
    },
    draw(bg, fg, tokens) {
      const s = sim.current
      const x = MARGIN.x * unit + middle
      const y = MARGIN.top * unit + middle
      const arc = (to: number, colour: string) => {
        bg.beginPath()
        bg.arc(x, y, radius, START, START + to * SWEEP)
        bg.strokeStyle = colour
        bg.stroke()
      }
      bg.lineWidth = ring
      bg.lineCap = 'round'
      arc(1, tokens.track)
      const full = saturate(s.turn.x)
      if (full > 0.001) arc(full, color ?? tokens.accent)
      for (const dot of dots) {
        const [dx, dy] = point(dot, radius)
        bg.beginPath()
        bg.arc(x + dx, y + dy, ring * 0.22, 0, Math.PI * 2)
        bg.fillStyle = dot <= full + 0.001 ? '#ffffff' : tokens.textMuted
        bg.fill()
      }
      // The rim looks outwards (a bend below 0): it gathers the ring round it, as the edge of a thick lens does.
      const o = scaleOptics({ ...sliderOptics, refraction: -sliderOptics.refraction }, SWELL)
      const lens = pressedLens(s.press.x, { w: DISC, h: DISC }, { w: DISC * SWELL, h: DISC * SWELL }, 0, { ...o, restRefraction: o.refraction * REST_BEND })
      // The mark is on the glass, so it swells with it.
      const swollen = lens.hx / (DISC / 2)
      fg.beginPath()
      for (const [i, at] of [HAND.from, HAND.to].entries()) {
        const [dx, dy] = point(s.turn.x, at * unit * swollen)
        fg[i ? 'lineTo' : 'moveTo'](x + dx, y + dy)
      }
      fg.lineWidth = HAND.width * unit
      fg.lineCap = 'round'
      fg.strokeStyle = tokens.text
      fg.stroke()
      return { ...lens, radius: lens.hx, x: x / unit, y: y / unit, stretchX: 1, stretchY: 1, shiftX: 0 }
    },
  })
  useLayoutEffect(() => {
    wake.current = invalidate
  }, [wake, invalidate])

  const [x0, y0] = point(0, radius)
  const [x1, y1] = point(1, radius)
  const way = `M${x0} ${y0}A${radius} ${radius} 0 1 1 ${x1} ${y1}`
  return (
    <>
      <ControlCanvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute" style={{ left: -MARGIN.x * unit, top: -MARGIN.top * unit, ...canvas, visibility: failed ? 'hidden' : undefined }} />
      {/* Without WebGL2: the same ring and disc in plain SVG. */}
      {failed && (
        <svg aria-hidden="true" viewBox={`${-middle} ${-middle} ${box} ${box}`} fill="none" strokeLinecap="round" className="pointer-events-none absolute inset-0">
          <path d={way} strokeWidth={ring} className="stroke-[#c6c5c9] dark:stroke-[#34353b]" />
          {part > 0.001 && <path d={way} strokeWidth={ring} pathLength={1} strokeDasharray={`${part} 2`} stroke={color ?? glassTokens.light.accent} />}
          {dots.map((dot) => {
            const [cx, cy] = point(dot, radius)
            return <circle key={dot} cx={cx} cy={cy} r={ring * 0.22} className={dot <= part + 0.001 ? 'fill-white' : 'fill-neutral-600 dark:fill-neutral-400'} />
          })}
          <circle r={disc / 2 - 0.5} className="fill-white stroke-black/10 dark:fill-[#2a2c31] dark:stroke-white/15" />
          <path d={`M${point(part, HAND.from * unit)}L${point(part, HAND.to * unit)}`} strokeWidth={HAND.width * unit} className="stroke-neutral-900 dark:stroke-white" />
        </svg>
      )}
    </>
  )
}

type Drag = { id: number; x: number; y: number; angle: number; raw: number; before: number; moved: boolean }

export function GlassKnob({
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  min = 0,
  max = 100,
  step = 1,
  marks = [],
  gesture = 'vertical',
  size = 'md',
  format,
  locale: ownLocale,
  showValue = true,
  label,
  color,
  disabled: ownOff = false,
  readOnly = false,
  name,
  form,
  'aria-label': ariaLabel,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  className = '',
  style,
  ...others
}: GlassKnobProps) {
  // (Asked out here: a field of its own, which a `label` brings, keeps the one around it from it.)
  const around = useFieldControl()
  const disabled = ownOff || !!around?.disabled
  const locale = usePageLocale(ownLocale)
  const { disc, box, text, label: words } = SIZES[size]
  const [control] = useState(() => createSliderController<number>())
  const pad = useRef<HTMLDivElement>(null)
  const hand = useRef({ over: 0, held: false, nudge: 0 })
  const wake = useRef(() => {})
  // One pointer at a time (a second finger changes nothing).
  const drag = useRef<Drag | null>(null)
  const tapped = useRef({ at: -Infinity, x: 0, y: 0 })
  const range = max - min > 0 ? max - min : 1
  const partOf = (at: number) => (at - min) / range

  // ── What the hand says ────────────────────────────────────────────────────
  // UI SDK tells the form of the keys. A value of the hand's is told here once it stands (`hear`): one that is
  // yours to keep does after React's next render, or never, if you refuse it. `asked` is the last one that has not
  // been heard of again, `told` whether the form has heard of any, `end` what is left to do when it is let go.
  const own = useRef<{ asked: number | null; told: boolean; end: (() => void) | null; timer: number }>({ asked: null, told: false, end: null, timer: 0 })
  const hidden = () => pad.current?.parentElement?.querySelector('[data-slot="slider-input"]')
  const now = () => control.getValue()
  const hear = () => {
    const o = own.current
    if (o.asked === null || o.asked !== now()) return
    o.asked = null
    o.told = true
    tellForm(hidden(), 'input')
    o.end?.()
  }
  useEffect(hear)
  const set = (next: number, reason: 'drag' | 'track-press' | 'imperative', event: Event) => {
    control.setValue(next, { reason, event })
    // (One that the knob keeps itself stands already, and renders nothing here.)
    hear()
  }
  const commit = (before: number) => {
    const o = own.current
    const end = () => {
      window.clearTimeout(o.timer)
      o.end = o.asked = null
      if (now() !== before) onValueCommit?.(now())
      if (o.told) tellForm(hidden(), 'change')
      o.told = false
    }
    if (o.asked === null) return end()
    o.end = end
    o.timer = window.setTimeout(end, 50)
  }
  /** Turned to `raw`, which may lie past an end: what it gives there is only shown. */
  const turn = (raw: number, event: Event, fine = false) => {
    const near = marks.find((mark) => Math.abs(mark - raw) < CATCH * range * (fine ? FINE : 1))
    set(near ?? Math.min(max, Math.max(min, raw)), 'drag', event)
    hand.current.over = partOf(raw) - saturate(partOf(raw))
    wake.current()
  }
  const held = (raw: number) => Math.min(max + STOP.slack * range, Math.max(min - STOP.slack * range, raw))
  const locked = () => readOnly || !pad.current || pad.current.hasAttribute('data-disabled')

  const angleOf = (event: PointerEvent | WheelEvent, el: Element) => {
    const { left, top, width, height } = el.getBoundingClientRect()
    const [x, y] = [event.clientX - left - width / 2, event.clientY - top - height / 2]
    return { angle: Math.atan2(y, x), out: (Math.hypot(x, y) / width) * box }
  }
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (locked() || event.button !== 0 || drag.current) return
    const el = event.currentTarget
    event.preventDefault()
    el.setPointerCapture(event.pointerId)
    // (The wheel and the keys go on from here. A ring round it is for the keys.)
    el.dataset.byHand = ''
    el.querySelector('input')?.focus({ preventScroll: true })
    const before = now()
    const { angle, out } = angleOf(event, el)
    const again = event.timeStamp - tapped.current.at < DOUBLE.ms && Math.hypot(event.clientX - tapped.current.x, event.clientY - tapped.current.y) < DOUBLE.px
    tapped.current.at = -Infinity
    if (again && (defaultValue !== undefined || value === undefined)) set(defaultValue ?? min, 'imperative', event.nativeEvent)
    else if (out > disc / 2 && event.pointerType !== 'touch') {
      // On the ring: it goes there. (A finger means the disc.)
      const part = ((angle - START + Math.PI * 4) % (Math.PI * 2)) / SWEEP
      if (part <= 1) set(min + part * range, 'track-press', event.nativeEvent)
    }
    hand.current.held = true
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, angle, raw: now(), before, moved: false }
    wake.current()
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || event.pointerId !== d.id) return
    // (Turned off while it is held: it is let go.)
    if (locked()) return onPointerUp(event)
    if (!d.moved && Math.hypot(event.clientX - d.x, event.clientY - d.y) < 3) return
    let by = (d.y - event.clientY) / TRAVEL
    if (gesture === 'around') {
      const { angle, out } = angleOf(event, event.currentTarget)
      // The short way round; over the middle there is no telling.
      const far = angle - d.angle
      by = out < 6 ? 0 : (far - Math.round(far / (Math.PI * 2)) * Math.PI * 2) / SWEEP
      d.angle = angle
    }
    d.moved = true
    d.x = event.clientX
    d.y = event.clientY
    d.raw = held(d.raw + by * range * (event.shiftKey ? FINE : 1))
    turn(d.raw, event.nativeEvent, event.shiftKey)
  }
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || event.pointerId !== d.id) return
    drag.current = null
    hand.current.held = false
    hand.current.over = 0
    if (!d.moved && event.type === 'pointerup') tapped.current = { at: event.timeStamp, x: event.clientX, y: event.clientY }
    commit(d.before)
    wake.current()
  }

  // The wheel, while it has the focus: the page does not scroll then. (Not React's, which cannot stop it.)
  const spin = useRef<{ raw: number; before: number; timer: number } | null>(null)
  const rest = () => {
    const s = spin.current
    spin.current = null
    if (s) commit(s.before)
  }
  const onWheel = (event: WheelEvent) => {
    if (locked() || drag.current || event.ctrlKey || !pad.current?.contains(document.activeElement)) return
    event.preventDefault()
    // (Shift turns the wheel sideways on some systems.)
    const by = -(event.deltaY || event.deltaX) * (event.deltaMode === 1 ? 16 : 1)
    const s = (spin.current ??= { raw: now(), before: now(), timer: 0 })
    window.clearTimeout(s.timer)
    s.raw = Math.min(max, Math.max(min, s.raw + (by / WHEEL.px) * range * (event.shiftKey ? FINE : 1)))
    turn(s.raw, event, event.shiftKey)
    s.timer = window.setTimeout(rest, WHEEL.rest)
  }
  const latest = useRef(onWheel)
  latest.current = onWheel
  useEffect(() => {
    const el = pad.current
    const wheel = (event: WheelEvent) => latest.current(event)
    el?.addEventListener('wheel', wheel, { passive: false })
    return () => {
      el?.removeEventListener('wheel', wheel)
      window.clearTimeout(spin.current?.timer)
      window.clearTimeout(own.current.timer)
    }
  }, [])

  const dots = marks.map(partOf).filter((part) => part >= 0 && part <= 1)
  const knob = (
    <Slider<number>
      {...(label === undefined ? others : undefined)}
      controller={control}
      // (NaN is no value.)
      value={value !== undefined && Number.isNaN(value) ? min : value}
      defaultValue={value === undefined ? (defaultValue ?? min) : undefined}
      onValueChange={(next, { reason }) => {
        // It clicks into a mark, whatever has turned it there.
        hand.current.nudge = reason !== 'reset' && reason !== 'restore' && marks.includes(next) ? Math.sign(next - now()) : 0
        if (reason === 'drag' || reason === 'track-press' || reason === 'imperative') own.current.asked = next
        onValueChange?.(next)
      }}
      onValueCommit={onValueCommit}
      min={min}
      max={max}
      step={step}
      largeStep={Math.max(step, range / 10)}
      format={format}
      locale={locale}
      disabled={disabled}
      readOnly={readOnly}
      name={name ?? around?.name}
      form={form}
      className={`shrink-0 data-[disabled]:opacity-40 ${label === undefined ? className : ''}`}
      style={{ ...(label === undefined ? style : undefined), width: box, height: box }}
    >
      {({ value: at }) => (
        <SliderTrack
          ref={pad}
          // (The ring fills clockwise in every language, so → is more in all of them, and the figure reads from the left.)
          dir="ltr"
          data-drawer-no-drag=""
          data-carousel-no-drag=""
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onLostPointerCapture={onPointerUp}
          onKeyDown={(event) => delete event.currentTarget.dataset.byHand}
          onBlur={(event) => delete event.currentTarget.dataset.byHand}
          className={`relative grid size-full cursor-grab touch-none place-items-center rounded-full select-none [-webkit-tap-highlight-color:transparent] active:cursor-grabbing data-[disabled]:cursor-not-allowed data-[readonly]:cursor-default not-data-by-hand:has-[:focus-visible]:outline-2 not-data-by-hand:has-[:focus-visible]:outline-offset-2 not-data-by-hand:has-[:focus-visible]:outline-[#3291FF]`}
        >
          <Dial size={size} part={saturate(partOf(at as number)) || 0} dots={dots} hand={hand} wake={wake} color={color} />
          {showValue && (
            // (Its colour is the page's and not the glass's around it: it stands on the disc, which is white or dark as the page is.)
            // (The slider itself is what a screen reader reads. Not an `<output>`: a form that resets puts plain text back in one, and the drums would be gone.)
            <SliderValue aria-hidden render={<span />} className={`pointer-events-none relative leading-none font-semibold text-neutral-900 dark:text-white ${text}`}>
              {({ text }) => <GlassCounter value={at as number} text={text} follow className="block" />}
            </SliderValue>
          )}
          {/* The thumb carries the input that takes focus; the canvas draws the glass. */}
          <SliderThumb aria-label={ariaLabel} aria-labelledby={labelledBy} aria-describedby={describedBy} className="pointer-events-none size-px" />
        </SliderTrack>
      )}
    </Slider>
  )
  if (label === undefined) return knob
  return (
    // (In a field of yours it has none of its own, which would keep that one's name from it.)
    <Field {...others} style={style} disabled={disabled} className={`${inlineFit(className)} ${noWider(className)} min-w-min flex-col items-center gap-1.5 ${className}`}>
      {knob}
      <FieldLabel className={`text-center font-medium text-balance select-none data-[disabled]:opacity-40 ${INK} ${words}`}>{label}</FieldLabel>
    </Field>
  )
}

export default GlassKnob
