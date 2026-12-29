'use client'

// GlassXYPad — two values set in one move: a field with one value across and one up, and a drop on it.
//
//   Cutoff 62        Resonance 30
//   ╭───────┬───────┬────────╮     press anywhere and the drop comes there; hold it and it turns to clear
//   │       │       │        │     glass, which bends the lines under it
//   ├━━━━━━━┿━━━━━━━◯────────┤     the coloured lines are the two values, from where each begins
//   │       │       ┃        │
//   ╰───────┴───────┸────────╯
//
//   <GlassXYPad aria-label="Filter" x={{ label: 'Cutoff' }} y={{ label: 'Resonance' }} />
//   <GlassXYPad value={{ x: 0, y: 0 }} x={{ label: 'Pan', min: -90, max: 90 }} y={{ label: 'Tilt', min: -45, max: 45 }} />
//
// `x` and `y` say what each axis is: its name, its range, its step, how it is written, and the name it goes
// into a form under. Where a range goes through zero its line begins there, and zero has a stronger line of
// its own. A double press puts back the value it began with. For a push that is over when it is let go, take a
// GlassJoystick; for one value a slider.
//
// It is drawn by the renderer of RangeSlider and Color Picker (`controls/`), with their thumb, their springs
// and their glass. Each axis is a slider of UI SDK's, which owns the input a screen reader and a form read;
// the drag and the arrow keys on two axes are the kit's own. Needs @ui-sdk/core and @ui-sdk/react.
// Under reduced motion the drop follows at once. Without WebGL2 it is a plain white disc on the same field.
// COPY VERBATIM. MIT, see LICENSE.

import { formatNumber, scrubTo } from '@ui-sdk/core/number'
import { Field, useFieldControl } from '@ui-sdk/react/field'
import { Slider, SliderThumb, SliderTrack, type NumberFormat } from '@ui-sdk/react/slider'
import { useEffect, useRef, type ComponentProps, type FocusEvent, type KeyboardEvent, type PointerEvent } from 'react'

import { roundRect, scaleOptics } from './controls/glass/draw'
import { PRESS, pressedLens, saturate, sliderOptics, stepSpring, type Spring } from './controls/glass/physics'
import { glassTokens } from './controls/glass/tokens'
import { ControlCanvas, useGlassCanvas } from './controls/glass/useGlassCanvas'
import { useElementSize } from './controls/shared'
import { useAsked } from './glass-asked'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { useGlassInk } from './glass-ink'
import { INK, keepsTap, OFF_AROUND, ownHeight, QUIET, upTo } from './glass-parts'
import { useRoving } from './glass-roving'

export type GlassXYPadValue = { x: number; y: number }

export type GlassXYPadAxis = {
  /** Its name, over the field and for a screen reader. Default `'X'` and `'Y'`. */
  label?: string
  /** The smallest value: at the left, or at the bottom. Default 0. */
  min?: number
  /** The largest value: at the right, or at the top. Default 100. */
  max?: number
  /** From one value to the next. Default 1. */
  step?: number
  /** How the value is written, over the field and for a screen reader: `Intl.NumberFormat` options, or a function of the value. */
  format?: NumberFormat
  /** The value is sent with the form under this name. */
  name?: string
}

export type GlassXYPadProps = {
  /** The two values, when they are yours to keep. */
  value?: GlassXYPadValue
  /** The values at first, when the pad keeps them itself; what a double press and a form's reset go back to. Default: the middle of each. */
  defaultValue?: GlassXYPadValue
  /** Runs with both values, all the while the drop moves. */
  onValueChange?: (value: GlassXYPadValue) => void
  /** Runs with both once the drop is let go or a key comes up: for saving. */
  onValueCommit?: (value: GlassXYPadValue) => void
  /** What goes across: `{ label, min, max, step, format, name }`. */
  x?: GlassXYPadAxis
  /** What goes up, the same. */
  y?: GlassXYPadAxis
  /** The names and values over the field. Default true. */
  showValue?: boolean
  /** The language of the figures. Default: the page's. */
  locale?: string
  /** Colour of the two lines: a hex, rgb() or named colour, not a CSS variable. Default: the kit's blue. */
  color?: string
  /** It cannot be moved, and is dimmed. Default false. */
  disabled?: boolean
  /** It can be read and focused, and not moved. Default false. */
  readOnly?: boolean
  /** The id of a form elsewhere on the page. */
  form?: string
  /** On the whole of it: its width (18rem by default), its height (two thirds of that) and its place. */
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className' | 'color' | 'defaultValue' | 'onChange'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** Color Picker's drop: `rest` px across and `held` px while it is held. The field's two ends stand in by `end`, so that the drop's middle is always on its value and the drop at rest never leaves the field. `room` is the canvas around the field. */
const DROP = { rest: 26, held: 44, end: 13, room: 32 }
/** The slider's lens is 120 units tall, and this drop is that lens. */
const UNITS = 120
const FOLLOW = 30
const CORNER = 20
/** On glass, how much of its ink the field and the grid take. */
const ON_GLASS = { well: 0.05, line: 0.15 }
const LINE = 'absolute bg-[#c6c5c9] dark:bg-[#34353b] in-data-[glass-tone]:bg-current/15! forced-colors:bg-[GrayText]!'
/** A second press in this long (ms), within this many px, is a double press (Knob's). */
const DOUBLE = { ms: 350, px: 12 }

type Axis = Required<Pick<GlassXYPadAxis, 'min' | 'max' | 'step' | 'label'>> & Pick<GlassXYPadAxis, 'format' | 'name'>
/** An axis with what was left out. (One that ends before it begins, or has no steps, still has to stand.) */
function axisOf({ min = 0, max = 100, step = 1, ...rest }: GlassXYPadAxis = {}, label: string): Axis {
  const from = Number.isFinite(min) ? min : 0
  return { ...rest, label: rest.label ?? label, min: from, max: Number.isFinite(max) && max > from ? max : from, step: step > 0 ? step : 1 }
}
const partOf = (at: number, { min, max }: Axis) => (max > min ? saturate((at - min) / (max - min)) || 0 : 0)
const onStep = (at: number, { min, max, step }: Axis) => scrubTo(Number.isNaN(at) ? min : at, { min, max, step }).value
const middleOf = (axis: Axis) => onStep((axis.min + axis.max) / 2, axis)
/** Where an axis' line begins: at zero where it goes through it, else at its start. */
const zeroOf = (axis: Axis) => (axis.min < 0 && axis.max > 0 ? partOf(0, axis) : 0)
const same = ({ x, y }: GlassXYPadValue) => `${x} ${y}`

// ── The look ────────────────────────────────────────────────────────────────

type FaceProps = { x: number; y: number; zero: { x: number; y: number }; hand: { current: { held: boolean } }; color?: string }

/** The field, its lines and the drop. */
function Face({ x, y, zero, hand, color }: FaceProps) {
  const [box, { width: w, height: h }] = useElementSize<HTMLDivElement>()
  const sim = useRef({ x: { x, v: 0 } as Spring, y: { x: y, v: 0 } as Spring, press: { x: 0, v: 0 } as Spring })
  const unit = DROP.held / UNITS
  const long = { x: Math.max(0, w - 2 * DROP.end), y: Math.max(0, h - 2 * DROP.end) }
  const { canvasRef, invalidate, failed } = useGlassCanvas({
    width: w + 2 * DROP.room,
    height: h + 2 * DROP.room,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim.current
      const press = hand.current.held ? 1 : 0
      if (reduced) {
        sim.current = { x: { x, v: 0 }, y: { x: y, v: 0 }, press: { x: press, v: 0 } }
        return false
      }
      const across = stepSpring(s.x, x, FOLLOW, 1, dt)
      const up = stepSpring(s.y, y, FOLLOW, 1, dt)
      return stepSpring(s.press, press, PRESS.omega, PRESS.zeta, dt) || across || up
    },
    draw(bg, _fg, tokens) {
      const s = sim.current
      const at = (px: number, py: number) => [DROP.room + DROP.end + px * long.x, DROP.room + DROP.end + (1 - py) * long.y] as const
      const line = (points: (readonly [number, number])[], width: number, colour: string) => {
        bg.beginPath()
        for (const point of points) bg.lineTo(...point)
        bg.lineWidth = width
        bg.strokeStyle = colour
        bg.stroke()
      }
      bg.save()
      roundRect(bg, DROP.room, DROP.room, w, h, CORNER)
      bg.clip()
      // On glass both are the ink of that glass, thin: it may be light on a dark page.
      const own = ink()
      bg.globalAlpha = own ? ON_GLASS.well : 1
      bg.fillStyle = own ?? tokens.well
      bg.fillRect(DROP.room, DROP.room, w, h)
      bg.globalAlpha = own ? ON_GLASS.line : 1
      const grid = own ?? tokens.track
      const edge = { l: DROP.room, r: DROP.room + w, t: DROP.room, b: DROP.room + h }
      for (const part of [0.25, 0.5, 0.75]) {
        const [px, py] = at(part, part)
        line([[px, edge.t], [px, edge.b]], 1, grid)
        line([[edge.l, py], [edge.r, py]], 1, grid)
      }
      const [zx, zy] = at(zero.x, zero.y)
      if (zero.x) line([[zx, edge.t], [zx, edge.b]], 2, grid)
      if (zero.y) line([[edge.l, zy], [edge.r, zy]], 2, grid)
      bg.globalAlpha = 1
      const [cx, cy] = at(s.x.x, s.y.x)
      // (From the field's own edge where a value begins there, or the line would start in mid-air.)
      bg.lineJoin = 'round'
      line([[zero.x ? zx : edge.l, cy], [cx, cy], [cx, zero.y ? zy : edge.b]], 3, color ?? tokens.accent)
      bg.restore()
      // At rest the slider's flat white thumb, held its clear glass, drawn out by its own speed.
      const lens = pressedLens(s.press.x, { w: (DROP.rest / DROP.held) * UNITS, h: (DROP.rest / DROP.held) * UNITS }, { w: UNITS, h: UNITS }, 1, scaleOptics(sliderOptics, 1))
      const pull = (v: number) => Math.min(0.06, Math.abs(v) * 1e-4)
      const fast = { x: pull(s.x.v * long.x), y: pull(s.y.v * long.y) }
      return {
        ...lens,
        radius: lens.hx,
        x: cx / unit,
        y: cy / unit,
        stretchX: 1 + fast.x - fast.y * 0.45,
        stretchY: 1 + fast.y - fast.x * 0.45,
        shiftX: 0,
        frostCenter: '#ffffff',
        frostEdge: '#e9ebef',
      }
    },
  })
  const ink = useGlassInk(box, invalidate)
  const place = (part: number) => `calc(${DROP.end}px + (100% - ${2 * DROP.end}px) * ${part})`
  const wide = (from: number, to: number) => `calc((100% - ${2 * DROP.end}px) * ${Math.abs(to - from)} + ${from ? 0 : DROP.end}px)`
  const bar = 'absolute forced-colors:bg-[Highlight]!'
  return (
    <div ref={box} aria-hidden className="pointer-events-none absolute inset-0">
      <ControlCanvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute" style={{ left: -DROP.room, top: -DROP.room, width: w + 2 * DROP.room, height: h + 2 * DROP.room, visibility: failed ? 'hidden' : undefined }} />
      {/* Without WebGL2: the same in plain CSS. */}
      {failed && (
        <>
          <span className="absolute inset-0 overflow-hidden rounded-[20px] bg-black/[0.055] dark:bg-white/[0.06] in-data-[glass-tone]:bg-current/5! forced-colors:border">
            {[0.25, 0.5, 0.75].map((part) => (
              <span key={part}>
                <span className={`${LINE} inset-y-0 w-px -translate-x-1/2`} style={{ left: place(part) }} />
                <span className={`${LINE} inset-x-0 h-px -translate-y-1/2`} style={{ top: place(part) }} />
              </span>
            ))}
            {!!zero.x && <span className={`${LINE} inset-y-0 w-0.5 -translate-x-1/2`} style={{ left: place(zero.x) }} />}
            {!!zero.y && <span className={`${LINE} inset-x-0 h-0.5 translate-y-1/2`} style={{ bottom: place(zero.y) }} />}
            <span className={`${bar} h-[3px] translate-y-1/2`} style={{ background: color ?? glassTokens.light.accent, bottom: place(y), left: zero.x ? place(Math.min(zero.x, x)) : 0, width: wide(zero.x, x) }} />
            <span className={`${bar} w-[3px] -translate-x-1/2`} style={{ background: color ?? glassTokens.light.accent, left: place(x), bottom: zero.y ? place(Math.min(zero.y, y)) : 0, height: wide(zero.y, y) }} />
          </span>
          {/* kit-ok: the slider's flat white thumb, not a surface */}
          <span className="absolute size-[26px] -translate-x-1/2 translate-y-1/2 rounded-full border border-black/10 bg-white forced-colors:bg-[ButtonText]" style={{ left: place(x), bottom: place(y) }} />
        </>
      )}
    </div>
  )
}

// ── The pad ─────────────────────────────────────────────────────────────────

type Drag = { id: number; dx: number; dy: number; before: GlassXYPadValue; moved: boolean; x: number; y: number }

export function GlassXYPad({
  value: given,
  defaultValue,
  onValueChange,
  onValueCommit,
  x: ownX,
  y: ownY,
  showValue = true,
  locale: ownLocale,
  color,
  disabled = false,
  readOnly = false,
  form,
  className = '',
  ref,
  ...others
}: GlassXYPadProps) {
  const locale = usePageLocale(ownLocale)
  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const root = useRef<HTMLDivElement>(null)
  const pad = useRef<HTMLDivElement>(null)
  const hand = useRef({ held: false })
  const drag = useRef<Drag | null>(null)
  const tapped = useRef({ at: -Infinity, x: 0, y: 0 })
  const x = axisOf(ownX, 'X')
  const y = axisOf(ownY, 'Y')
  const first = { x: onStep(defaultValue?.x ?? middleOf(x), x), y: onStep(defaultValue?.y ?? middleOf(y), y) }
  const { value, now, begin, ask, end } = useAsked<GlassXYPadValue>({
    given: given && { x: Number.isNaN(given.x) ? x.min : given.x, y: Number.isNaN(given.y) ? y.min : given.y },
    initial: first,
    resets: defaultValue !== undefined,
    keyOf: same,
    onChange: onValueChange,
    onCommit: onValueCommit,
    root,
    inputs: '[data-slot=slider-input]',
  })
  useRoving(pad, 'input[type=range]')
  useEffect(() => {
    if (pad.current) keepsTap(pad.current)
  }, [])

  // (A fieldset around it turns the inputs off without a word to anybody else.)
  const locked = () => off || readOnly || !!pad.current?.querySelector('input')?.matches(':disabled')

  // ── The hand ──────────────────────────────────────────────────────────────
  const from = (event: PointerEvent) => {
    const { left, top, width, height } = pad.current!.getBoundingClientRect()
    const zoom = width / pad.current!.offsetWidth || 1
    const end = DROP.end * zoom
    return { x: (event.clientX - left - end) / Math.max(1, width - 2 * end), y: 1 - (event.clientY - top - end) / Math.max(1, height - 2 * end), width: width - 2 * end, height: height - 2 * end }
  }
  const go = (px: number, py: number) => ask({ x: onStep(x.min + saturate(px) * (x.max - x.min), x), y: onStep(y.min + saturate(py) * (y.max - y.min), y) })
  const letGo = () => {
    drag.current = null
    hand.current.held = false
    end()
  }
  const held = useRef(letGo)
  held.current = letGo
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (locked() || event.button !== 0 || (d && event.currentTarget.hasPointerCapture(d.id))) return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    // (The keys go on from here. The ring is for them.)
    event.currentTarget.dataset.byHand = ''
    event.currentTarget.querySelector<HTMLInputElement>('input[tabindex="0"]')?.focus({ preventScroll: true })
    begin()
    const before = now()
    const at = from(event)
    const [px, py] = [partOf(before.x, x), partOf(before.y, y)]
    const on = Math.hypot((at.x - px) * at.width, (at.y - py) * at.height) <= DROP.rest / 2
    const again = event.timeStamp - tapped.current.at < DOUBLE.ms && Math.hypot(event.clientX - tapped.current.x, event.clientY - tapped.current.y) < DOUBLE.px
    tapped.current.at = -Infinity
    drag.current = { id: event.pointerId, dx: on ? at.x - px : 0, dy: on ? at.y - py : 0, before, moved: false, x: event.clientX, y: event.clientY }
    hand.current.held = true
    if (again && (defaultValue || !given)) {
      ask(first)
      // (It is there now, and not under the pointer: a hand that moves on takes it along from there.)
      drag.current.dx = at.x - partOf(first.x, x)
      drag.current.dy = at.y - partOf(first.y, y)
    } else if (!on) go(at.x, at.y)
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || event.pointerId !== d.id) return
    // (Turned off while it is held: it is let go.)
    if (locked()) return letGo()
    if (!d.moved && Math.hypot(event.clientX - d.x, event.clientY - d.y) < 3) return
    d.moved = true
    const at = from(event)
    go(at.x - d.dx, at.y - d.dy)
  }
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || event.pointerId !== d.id) return
    if (event.type === 'pointerup') {
      if (!d.moved) tapped.current = { at: event.timeStamp, x: event.clientX, y: event.clientY }
    }
    // Called off by the system: as it was.
    else if (event.type === 'pointercancel') ask(d.before)
    letGo()
  }
  useEffect(() => {
    if (drag.current && (off || readOnly)) held.current()
  }, [off, readOnly])

  // ── The keys ──────────────────────────────────────────────────────────────
  // Heard before either slider hears them: each only knows its own way, and would go up with → as with ↑.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    delete event.currentTarget.dataset.byHand
    const { key } = event
    if (key === 'Escape' && drag.current) {
      event.preventDefault()
      event.stopPropagation()
      ask(drag.current.before)
      return letGo()
    }
    const way = { ArrowRight: ['x', 1], ArrowLeft: ['x', -1], ArrowUp: ['y', 1], ArrowDown: ['y', -1], PageUp: ['y', 10], PageDown: ['y', -10], Home: ['x', -Infinity], End: ['x', Infinity] }[key] as ['x' | 'y', number] | undefined
    if (!way) return
    event.preventDefault()
    event.stopPropagation()
    // (Not a step with one of these; a slider by itself would take one, on its own axis.)
    if (locked() || event.metaKey || event.ctrlKey || event.altKey) return
    const [name, steps] = way
    const axis = name === 'x' ? x : y
    const large = Math.max(axis.step, onStep(axis.min + (axis.max - axis.min) / 10, axis) - axis.min)
    const by = Math.abs(steps) === 1 ? (event.shiftKey ? large : axis.step) * steps : Math.sign(steps) * (Number.isFinite(steps) ? large : Infinity)
    // The one that changes has the focus, so that a screen reader says it.
    event.currentTarget.querySelector<HTMLInputElement>(`[data-axis=${name}] input[type=range]`)?.focus({ preventScroll: true })
    ask({ ...now(), [name]: by === Infinity ? onStep(axis.max, axis) : by === -Infinity ? axis.min : onStep(Math.min(axis.max, Math.max(axis.min, now()[name])) + by, axis) })
  }
  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget)) return
    delete event.currentTarget.dataset.byHand
    if (!drag.current) end()
  }

  const write = (at: number, { format }: Axis) => formatNumber(at, locale, format)
  // (A value past the ends is written as the end, where the drop is.)
  const figure = (given: number, axis: Axis, place: string) => {
    const at = Math.min(axis.max, Math.max(axis.min, given))
    return (
      <span className={`flex min-w-0 items-baseline gap-1.5 ${place}`}>
        <span className="min-w-0 truncate">{axis.label}</span>
        <GlassCounter value={at} text={write(at, axis)} follow className={`shrink-0 font-normal ${QUIET}`} />
      </span>
    )
  }
  const slider = (name: 'x' | 'y', axis: Axis) => (
    // (A field of its own, or the two would share the one around the pad: its name, its id.)
    <Field className="contents">
      <Slider<number>
        data-axis={name}
        // (A group in a group would be said twice.)
        render={(props) => <div {...props} role="presentation" />}
        value={value[name]}
        onValueChange={(next, { reason }) => {
          // (Not a form's reset: the pad puts that back itself. A screen reader's gesture comes this way.)
          if (reason === 'reset' || reason === 'restore') return
          ask({ ...now(), [name]: next })
          end()
        }}
        min={axis.min}
        max={axis.max}
        step={axis.step}
        orientation={name === 'x' ? 'horizontal' : 'vertical'}
        format={axis.format}
        locale={locale}
        disabled={off}
        readOnly={readOnly}
        name={axis.name}
        form={form}
        className="contents"
      >
        <SliderTrack className="pointer-events-none absolute! inset-[13px]">
          <SliderThumb aria-label={axis.label} className="size-px" />
        </SliderTrack>
      </Slider>
    </Field>
  )
  const props = field ? field.props(others) : others
  return (
    <div
      role="group"
      {...props}
      ref={(el) => {
        root.current = el
        if (typeof ref === 'function') return ref(el)
        if (ref) ref.current = el
      }}
      className={`flex flex-col gap-2 ${upTo(className, 'w-72', 'w-72')} ${className}`}
    >
      {showValue && (
        <div aria-hidden className={`flex justify-between gap-4 px-1 text-[13px] leading-5 font-medium select-none ${off ? 'opacity-40' : OFF_AROUND} ${INK}`}>
          {figure(value.x, x, '')}
          {figure(value.y, y, 'text-end')}
        </div>
      )}
      <div
        ref={pad}
        // (Across is from left to right on every page, as on a map.)
        dir="ltr"
        data-drawer-no-drag=""
        data-carousel-no-drag=""
        data-disabled={off ? '' : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onLostPointerCapture={onPointerUp}
        onKeyDownCapture={onKeyDown}
        onKeyUp={() => drag.current || end()}
        onBlur={onBlur}
        className={`relative touch-none rounded-[20px] select-none [-webkit-tap-highlight-color:transparent] ${ownHeight(className) || /(^|\s)!?aspect-/.test(className) ? 'min-h-14 flex-1' : 'aspect-3/2'} ${off ? 'cursor-not-allowed opacity-40' : `${readOnly ? '' : 'cursor-grab active:cursor-grabbing has-[:disabled]:cursor-not-allowed'} ${OFF_AROUND}`} not-data-by-hand:has-[:focus-visible]:outline-2 not-data-by-hand:has-[:focus-visible]:outline-offset-2 not-data-by-hand:has-[:focus-visible]:outline-[#3291FF]`}
      >
        <Face x={partOf(value.x, x)} y={partOf(value.y, y)} zero={{ x: zeroOf(x), y: zeroOf(y) }} hand={hand} color={color} />
        {slider('x', x)}
        {slider('y', y)}
      </div>
    </div>
  )
}

export default GlassXYPad
