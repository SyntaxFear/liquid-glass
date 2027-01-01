'use client'

// GlassEqualizer — how loud each part of a sound is: one upright slider for each band, and the curve they make.
//
//    +4   +2    0   −3   +1   +5
//   ╭──────────────────────────────╮    press a band and its drop comes there; hold it and it turns to clear glass
//   │  ◯⁀⁀◯                  ⁀◯   │
//   │──┃───┃──⁀◯────────◯──⁀──┃───│    the line in the middle is 0: as it was recorded
//   │  ┃   ┃   ┃⁀⁀◯⁀⁀⁀⁀┃      ┃   │
//   ╰──────────────────────────────╯
//    60   150  400   1k  2.4k  15k
//
//   <GlassEqualizer aria-label="Equalizer" />
//   <GlassEqualizer bands={['Bass', 'Middle', 'Treble']} value={gains} onValueChange={setGains} />
//
// The value is a list of numbers, one for each band, in the same order. It only sets them: it makes no sound and
// listens to none; give the numbers to your player, for one to the `gain` of a BiquadFilterNode each. A double press
// puts a band back.
//
// It is drawn by the renderer of RangeSlider and Color Picker (`controls/`), all bands on one canvas, with one drop of
// glass: that of the band that was touched last. Each band is a slider of UI SDK's, which owns the input a screen
// reader and a form read; the drag and the arrow keys are the kit's own. Needs @ui-sdk/core and @ui-sdk/react.
// Under reduced motion the drop follows at once. Without WebGL2 it is the same in plain CSS.
// COPY VERBATIM. MIT, see LICENSE.

import { formatNumber, scrubTo } from '@ui-sdk/core/number'
import { Field, useFieldControl } from '@ui-sdk/react/field'
import { Slider, SliderThumb, SliderTrack, type NumberFormat } from '@ui-sdk/react/slider'
import { useEffect, useRef, useState, type ComponentProps, type FocusEvent, type KeyboardEvent, type PointerEvent } from 'react'

import { roundRect, scaleOptics } from './controls/glass/draw'
import { PRESS, pressedLens, saturate, sliderOptics, stepSpring, type Spring } from './controls/glass/physics'
import { glassTokens } from './controls/glass/tokens'
import { ControlCanvas, useGlassCanvas } from './controls/glass/useGlassCanvas'
import { useElementSize } from './controls/shared'
import { useAsked } from './glass-asked'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { useGlassInk } from './glass-ink'
import { useBoth, INK, keepsTap, noContent, OFF_AROUND, ownHeight, QUIET, upTo } from './glass-parts'
import { useRoving } from './glass-roving'

export type GlassEqualizerBand = {
  /** What stands under it: `60`, `Bass`. */
  label: string
  /** What else a screen reader says of it: `Hz`. */
  detail?: string
}

export type GlassEqualizerProps = {
  /** The bands from left to right: what stands under each, or `{ label, detail }`. Default: six, from 60 Hz to 15 kHz. */
  bands?: (string | GlassEqualizerBand)[]
  /** One number for each band, when they are yours to keep. One that is missing is 0. */
  value?: number[]
  /** The numbers at first, when it keeps them itself; what a double press and a form's reset go back to. Default: all 0. */
  defaultValue?: number[]
  /** Runs with all of them, all the while a drop moves. */
  onValueChange?: (value: number[]) => void
  /** Runs with all of them once the drop is let go or a key comes up: for saving. */
  onValueCommit?: (value: number[]) => void
  /** The least a band can have. Default -12. */
  min?: number
  /** The most. Default 12. */
  max?: number
  /** From one value to the next. Default 1. */
  step?: number
  /** Over each band its value, and under it its name. Default true. */
  showValue?: boolean
  /** The curve through the bands. Default true. */
  curve?: boolean
  /** How a value is written: `Intl.NumberFormat` options, or a function of the value. Default: with its sign, `+3`. */
  format?: NumberFormat
  /** Said by a screen reader after each value. Default `'dB'`, or nothing with a `format` of yours. */
  unit?: string
  /** The language of the figures. Default: the page's. */
  locale?: string
  /** Colour of the bands and the curve: a hex, rgb() or named colour, not a CSS variable. Default: the kit's blue. */
  color?: string
  /** Each value is sent with the form under this name, in the order of the bands. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** It cannot be moved, and is dimmed. Default false. */
  disabled?: boolean
  /** It can be read and focused, and not moved. Default false. */
  readOnly?: boolean
  /** On the whole of it: its width (20rem by default), its height and its place. */
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className' | 'color' | 'defaultValue' | 'onChange'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** The drop at rest, in px, no wider than its band leaves it; held it is twice that. The ends stand in by `end`. `room` is the canvas around the field. */
const DROP = { rest: 20, least: 8, gap: 6, end: 18, room: 28 }
/** The slider's lens is 120 units tall, and this drop is that lens. */
const UNITS = 120
const FOLLOW = 30
const CORNER = 20
/** A band's track. */
const TRACK = 6
/** How much of its colour the ground between the curve and 0 has. */
const WASH = 0.14
/** On glass, how much of its ink the field and the tracks take. */
const ON_GLASS = { well: 0.05, line: 0.15 }
const LINE = 'absolute bg-[#c6c5c9] dark:bg-[#34353b] in-data-[glass-tone]:bg-current/15! forced-colors:bg-[GrayText]!'
/** Words nearer to each other than this (px) leave out every second one. */
const WORD = 24
/** A second press in this long (ms), within this many px, is a double press (Knob's). */
const DOUBLE = { ms: 350, px: 12 }
const BANDS: GlassEqualizerBand[] = ['60', '150', '400', '1k', '2.4k', '15k'].map((label) => ({ label, detail: 'Hz' }))
const SIGNED: NumberFormat = { signDisplay: 'exceptZero', maximumFractionDigits: 20 }

type Scale = { min: number; max: number; step: number }
/** The scale with what cannot be left out. (One that ends before it begins, or has no steps, still has to stand.) */
function scaleOf(min: number, max: number, step: number): Scale {
  const from = Number.isFinite(min) ? min : 0
  return { min: from, max: Number.isFinite(max) && max > from ? max : from, step: step > 0 ? step : 1 }
}
const partOf = (at: number, { min, max }: Scale) => (max > min ? saturate((at - min) / (max - min)) || 0 : 0)
const within = (at: number, { min, max }: Scale) => Math.min(max, Math.max(min, at))
const onStep = (at: number, scale: Scale) => scrubTo(Number.isNaN(at) ? within(0, scale) : at, scale).value
const keyOf = (value: number[]) => value.join(' ')

/** Where the curve goes: level at every band, so that it is never higher or lower than they are. */
function drawCurve(ctx: CanvasRenderingContext2D, points: [number, number][], from: number, to: number) {
  ctx.moveTo(from, points[0]![1])
  ctx.lineTo(...points[0]!)
  points.slice(1).forEach(([x, y], i) => {
    const [px, py] = points[i]!
    const half = (px + x) / 2
    ctx.bezierCurveTo(half, py, half, y, x, y)
  })
  ctx.lineTo(to, points[points.length - 1]![1])
}

// ── The look ────────────────────────────────────────────────────────────────

type FaceProps = { size: { width: number; height: number }; parts: number[]; zero: number; curve: boolean; hand: { current: { held: boolean; band: number } }; color?: string }

/** The field, the bands, the curve and the drops. */
function Face({ size: { width: w, height: h }, parts, zero, curve, hand, color }: FaceProps) {
  const box = useRef<HTMLDivElement>(null)
  const sim = useRef({ parts: parts.map((x): Spring => ({ x, v: 0 })), press: { x: 0, v: 0 } as Spring })
  const wide = w / Math.max(1, parts.length)
  const rest = Math.max(DROP.least, Math.min(DROP.rest, wide - DROP.gap))
  const unit = (2 * rest) / UNITS
  const long = Math.max(0, h - 2 * DROP.end)
  const { canvasRef, invalidate, failed } = useGlassCanvas({
    width: w + 2 * DROP.room,
    height: h + 2 * DROP.room,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim.current
      const press = hand.current.held ? 1 : 0
      // (A band that is new stands where it belongs.)
      s.parts = parts.map((x, i) => (!reduced && s.parts[i]) || { x, v: 0 })
      if (reduced) {
        s.press = { x: press, v: 0 }
        return false
      }
      const moving = parts.map((to, i) => stepSpring(s.parts[i]!, to, FOLLOW, 1, dt)).some(Boolean)
      return stepSpring(s.press, press, PRESS.omega, PRESS.zeta, dt) || moving
    },
    draw(bg, _fg, tokens) {
      const s = sim.current
      const at = (i: number): [number, number] => [DROP.room + wide * (i + 0.5), DROP.room + DROP.end + (1 - (s.parts[i]?.x ?? parts[i] ?? 0)) * long]
      const middle = DROP.room + DROP.end + (1 - zero) * long
      const accent = color ?? tokens.accent
      const points = parts.map((_, i) => at(i))
      // On glass both are the ink of that glass, thin: it may be light on a dark page.
      const own = ink()
      bg.save()
      roundRect(bg, DROP.room, DROP.room, w, h, CORNER)
      bg.clip()
      bg.globalAlpha = own ? ON_GLASS.well : 1
      bg.fillStyle = own ?? tokens.well
      bg.fillRect(DROP.room, DROP.room, w, h)
      bg.globalAlpha = own ? ON_GLASS.line : 1
      bg.fillStyle = own ?? tokens.track
      bg.fillRect(DROP.room, middle - 0.5, w, 1)
      bg.beginPath()
      for (const [x] of points) bg.roundRect(x - TRACK / 2, DROP.room + DROP.end - TRACK / 2, TRACK, long + TRACK, TRACK / 2)
      bg.fill()
      bg.fillStyle = accent
      if (curve && points.length) {
        const [from, to] = [DROP.room, DROP.room + w]
        bg.globalAlpha = WASH
        bg.beginPath()
        drawCurve(bg, points, from, to)
        bg.lineTo(to, middle)
        bg.lineTo(from, middle)
        bg.fill()
        bg.globalAlpha = own ? 0.8 : 0.5
        bg.beginPath()
        drawCurve(bg, points, from, to)
        bg.lineWidth = 1.5
        bg.strokeStyle = accent
        bg.stroke()
      }
      bg.globalAlpha = 1
      bg.beginPath()
      for (const [x, y] of points) bg.roundRect(x - TRACK / 2, Math.min(y, middle) - TRACK / 2, TRACK, Math.abs(y - middle) + TRACK, TRACK / 2)
      bg.fill()
      bg.restore()
      // One of them is glass. The others are what it is at rest: the slider's flat white thumb.
      const glass = Math.min(hand.current.band, parts.length - 1)
      bg.save()
      bg.shadowColor = 'rgb(0 0 0 / 0.22)'
      bg.shadowBlur = 5
      bg.shadowOffsetY = 1.5
      bg.fillStyle = '#ffffff'
      points.forEach(([x, y], i) => {
        // (The glass one has the same shadow, which goes as it turns clear.)
        bg.globalAlpha = i === glass ? 1 - saturate(s.press.x) : 1
        bg.beginPath()
        bg.arc(x, y, rest / 2, 0, 2 * Math.PI)
        bg.fill()
      })
      bg.restore()
      const lens = pressedLens(s.press.x, { w: UNITS / 2, h: UNITS / 2 }, { w: UNITS, h: UNITS }, 1, scaleOptics(sliderOptics, 1))
      const [cx, cy] = points[glass] ?? [-999, -999]
      const fast = Math.min(0.06, Math.abs(s.parts[glass]?.v ?? 0) * long * 1e-4)
      return {
        ...lens,
        radius: lens.hx,
        x: cx / unit,
        y: cy / unit,
        stretchX: 1 - fast * 0.45,
        stretchY: 1 + fast,
        shiftX: 0,
        frostCenter: '#ffffff',
        frostEdge: '#e9ebef',
      }
    },
  })
  const ink = useGlassInk(box, invalidate)
  const up = (part: number) => `calc(${DROP.end}px + (100% - ${2 * DROP.end}px) * ${part})`
  const across = (i: number) => `${((i + 0.5) / parts.length) * 100}%`
  const path = failed && w && parts.length ? pathOf(parts.map((part, i) => [wide * (i + 0.5), DROP.end + (1 - part) * long]), w) : ''
  const blue = { background: color ?? glassTokens.light.accent }
  return (
    <div ref={box} aria-hidden className="pointer-events-none absolute inset-0">
      <ControlCanvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute" style={{ left: -DROP.room, top: -DROP.room, width: w + 2 * DROP.room, height: h + 2 * DROP.room, visibility: failed ? 'hidden' : undefined }} />
      {/* Without WebGL2: the same in plain CSS. */}
      {failed && (
        <span className="absolute inset-0 rounded-[20px] bg-black/[0.055] dark:bg-white/[0.06] in-data-[glass-tone]:bg-current/5! forced-colors:border">
          <span className={`${LINE} inset-x-0 h-px translate-y-1/2`} style={{ bottom: up(zero) }} />
          {curve && path && (
            <svg className="absolute inset-0 size-full overflow-hidden rounded-[20px] forced-colors:hidden" style={{ color: blue.background }}>
              <path d={`${path}V${DROP.end + (1 - zero) * long}H0Z`} fill="currentColor" fillOpacity={WASH} />
              <path d={path} fill="none" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.5" />
            </svg>
          )}
          {parts.map((part, i) => (
            <span key={i} className="absolute inset-y-0" style={{ left: across(i) }}>
              <span className={`${LINE} inset-y-[15px] w-1.5 -translate-x-1/2 rounded-full`} />
              <span className="absolute w-1.5 -translate-x-1/2 rounded-full forced-colors:bg-[Highlight]!" style={{ ...blue, bottom: up(Math.min(part, zero)), height: `calc((100% - ${2 * DROP.end}px) * ${Math.abs(part - zero)})` }} />
              {/* kit-ok: the slider's flat white thumb, not a surface */}
              <span className="absolute -translate-x-1/2 translate-y-1/2 rounded-full border border-black/10 bg-white forced-colors:bg-[ButtonText]" style={{ bottom: up(part), width: rest, height: rest }} />
            </span>
          ))}
        </span>
      )}
    </div>
  )
}

/** The curve for the picture without WebGL2. */
function pathOf(points: [number, number][], width: number) {
  const path = [`M0 ${points[0]![1]}H${points[0]![0]}`]
  points.slice(1).forEach(([x, y], i) => {
    const [px, py] = points[i]!
    const half = (px + x) / 2
    path.push(`C${half} ${py} ${half} ${y} ${x} ${y}`)
  })
  return `${path.join('')}H${width}`
}

// ── The equalizer ───────────────────────────────────────────────────────────

type Drag = { id: number; band: number; dy: number; before: number[]; moved: boolean; x: number; y: number }

export function GlassEqualizer({
  bands: ownBands = BANDS,
  value: given,
  defaultValue,
  onValueChange,
  onValueCommit,
  min = -12,
  max = 12,
  step = 1,
  showValue = true,
  curve = true,
  format,
  unit = format ? '' : 'dB',
  locale: ownLocale,
  color,
  name: ownName,
  form,
  disabled = false,
  readOnly = false,
  className = '',
  ref,
  ...others
}: GlassEqualizerProps) {
  const locale = usePageLocale(ownLocale)
  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const name = ownName ?? field?.name
  const root = useRef<HTMLDivElement>(null)
  const [pad, size] = useElementSize<HTMLDivElement>()
  const hand = useRef({ held: false, band: 0 })
  const drag = useRef<Drag | null>(null)
  /** The band touched last: its value is always written. */
  const [touched, touch] = useState(0)
  const tapped = useRef({ at: -Infinity, band: -1, x: 0, y: 0 })
  const scale = scaleOf(min, max, step)
  const bands = ownBands.map((band) => (typeof band === 'string' ? { label: band } : band)) as GlassEqualizerBand[]
  /** One number for each band there is. */
  const whole = (value: number[] = []) => bands.map((_, i) => (Number.isFinite(value[i]) ? value[i]! : value[i] === Infinity ? scale.max : value[i] === -Infinity ? scale.min : within(0, scale)))
  const first = whole(defaultValue).map((at) => onStep(at, scale))
  const { value: kept, now: asked, begin, ask, end } = useAsked<number[]>({
    given: given && whole(given),
    initial: first,
    resets: defaultValue !== undefined,
    keyOf,
    onChange: onValueChange,
    onCommit: onValueCommit,
    root,
    inputs: '[data-slot=slider-input]',
  })
  // (Bands can come and go.)
  const value = whole(kept)
  const now = () => whole(asked())
  const set = (band: number, at: number) => ask(now().map((was, i) => (i === band ? at : was)))
  useRoving(pad, 'input[type=range]')
  useEffect(() => {
    if (pad.current) keepsTap(pad.current)
  }, [pad])

  // (A fieldset around it turns the inputs off without a word to anybody else.)
  const locked = () => off || readOnly || !bands.length || !!pad.current?.querySelector('input')?.matches(':disabled')
  const inputs = () => [...pad.current!.querySelectorAll<HTMLInputElement>('input[type=range]')]

  // ── The hand ──────────────────────────────────────────────────────────────
  const from = (event: PointerEvent) => {
    const { left, top, width, height } = pad.current!.getBoundingClientRect()
    const end = DROP.end * (width / pad.current!.offsetWidth || 1)
    const band = Math.max(0, Math.min(bands.length - 1, Math.floor(((event.clientX - left) / width) * bands.length)))
    return { band, y: 1 - (event.clientY - top - end) / Math.max(1, height - 2 * end), height: height - 2 * end }
  }
  const go = (band: number, part: number) => set(band, onStep(scale.min + saturate(part) * (scale.max - scale.min), scale))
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
    const { band, y, height } = from(event)
    // (The keys go on from here. The ring is for them.)
    event.currentTarget.dataset.byHand = ''
    inputs()[band]?.focus({ preventScroll: true })
    begin()
    const before = now()
    const part = partOf(before[band]!, scale)
    const on = Math.abs((y - part) * height) <= DROP.rest / 2
    const last = tapped.current
    const again = last.band === band && event.timeStamp - last.at < DOUBLE.ms && Math.hypot(event.clientX - last.x, event.clientY - last.y) < DOUBLE.px
    last.at = -Infinity
    drag.current = { id: event.pointerId, band, dy: on ? y - part : 0, before, moved: false, x: event.clientX, y: event.clientY }
    hand.current = { held: true, band }
    if (again) {
      set(band, first[band]!)
      // (It is there now, and not under the pointer: a hand that moves on takes it along from there.)
      drag.current.dy = y - partOf(first[band]!, scale)
    } else if (!on) go(band, y)
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || event.pointerId !== d.id) return
    // (Turned off while it is held: it is let go.)
    if (locked()) return letGo()
    if (!d.moved && Math.hypot(event.clientX - d.x, event.clientY - d.y) < 3) return
    d.moved = true
    // (The band that was taken, however far to the side the hand goes.)
    go(d.band, from(event).y - d.dy)
  }
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || event.pointerId !== d.id) return
    if (event.type === 'pointerup') {
      if (!d.moved) tapped.current = { at: event.timeStamp, band: d.band, x: event.clientX, y: event.clientY }
    }
    // Called off by the system: as it was.
    else if (event.type === 'pointercancel') ask(d.before)
    letGo()
  }
  useEffect(() => {
    if (drag.current && (off || readOnly)) held.current()
  }, [off, readOnly])

  // ── The keys ──────────────────────────────────────────────────────────────
  // Heard before the slider hears them: it would go up with → as with ↑.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    delete event.currentTarget.dataset.byHand
    const { key } = event
    if (key === 'Escape' && drag.current) {
      event.preventDefault()
      event.stopPropagation()
      ask(drag.current.before)
      return letGo()
    }
    const side = { ArrowRight: 1, ArrowLeft: -1 }[key]
    const steps = { ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10, Home: -Infinity, End: Infinity }[key]
    if (!side && !steps) return
    event.preventDefault()
    event.stopPropagation()
    // (Not a step with one of these; a slider by itself would take one.)
    if (event.metaKey || event.ctrlKey || event.altKey) return
    const all = inputs()
    const band = all.indexOf(event.target as HTMLInputElement)
    if (band < 0) return
    if (side) return all[Math.max(0, Math.min(all.length - 1, band + side))]?.focus()
    if (locked()) return
    const large = Math.max(scale.step, onStep(scale.min + (scale.max - scale.min) / 10, scale) - scale.min)
    const was = within(now()[band]!, scale)
    if (!Number.isFinite(steps!)) return set(band, steps! > 0 ? onStep(scale.max, scale) : scale.min)
    set(band, onStep(was + Math.sign(steps!) * (event.shiftKey || Math.abs(steps!) > 1 ? large : scale.step), scale))
  }
  const onFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (drag.current) return
    // (The drop with the light of the pointer on it is the one with the focus.)
    hand.current.band = Math.max(0, inputs().indexOf(event.target as unknown as HTMLInputElement))
    touch(hand.current.band)
  }
  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget)) return
    delete event.currentTarget.dataset.byHand
    if (!drag.current) end()
  }

  const write = (at: number) => formatNumber(at, locale, format ?? SIGNED)
  /** Room for a word under every band, every second one, every third… */
  const every = size.width ? Math.max(1, Math.ceil((Math.max(WORD, ...bands.map(({ label }) => (/^[\d.,]+k?$/.test(label) ? 6 + 6.5 * label.length : 0))) * bands.length) / size.width)) : 1
  const stands = (i: number, what: 'label' | 'value') => (what === 'value' && i === touched) || (i % every === 0 && (what === 'label' || Math.abs(i - touched) >= every))
  const row = (what: 'label' | 'value') => (
    <div aria-hidden dir="ltr" className={`flex text-[11px] leading-4 font-medium tabular-nums select-none ${off ? 'opacity-40' : OFF_AROUND} ${what === 'value' ? INK : QUIET}`}>
      {bands.map(({ label }, i) => (
        <span key={i} className="flex min-w-0 flex-1 basis-0 justify-center whitespace-nowrap">
          {!stands(i, what) ? null : what === 'value' ? <GlassCounter value={within(value[i]!, scale)} text={write(within(value[i]!, scale))} follow /> : <span className={every > 1 ? '' : 'truncate px-px'}>{label}</span>}
        </span>
      ))}
    </div>
  )
  const props = field ? field.props(others) : others
  const hold = useBoth(ref, root)
  return (
    <div
      role="group"
      {...props}
      ref={hold}
      className={`flex flex-col gap-1.5 ${upTo(className, 'w-80', 'w-80')} ${noContent(className, '[--glass-own:20rem]')} ${className}`}
    >
      {showValue && row('value')}
      <div
        ref={pad}
        // (Low is on the left and high on the right on every page, as on a piano.)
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
        onFocus={onFocus}
        onBlur={onBlur}
        className={`relative touch-none rounded-[20px] select-none [-webkit-tap-highlight-color:transparent] ${ownHeight(className) || /(^|\s)!?aspect-/.test(className) ? 'min-h-20 flex-1' : 'h-44'} ${off ? 'cursor-not-allowed opacity-40' : `${readOnly ? '' : 'cursor-grab active:cursor-grabbing has-[:disabled]:cursor-not-allowed'} ${OFF_AROUND}`}`}
      >
        <Face size={size} parts={value.map((at) => partOf(at, scale))} zero={scale.min < 0 && scale.max > 0 ? partOf(0, scale) : 0} curve={curve} hand={hand} color={color} />
        {bands.map(({ label, detail }, i) => (
          // (A field of its own, or they would share the one around them all: its name, its id.)
          <Field key={i} className="contents">
            <Slider<number>
              // (A group in a group would be said twice.)
              render={(props) => <div {...props} role="presentation" />}
              value={value[i]!}
              onValueChange={(next, { reason }) => {
                // (Not a form's reset: that is put back here. A screen reader's gesture comes this way.)
                if (reason === 'reset' || reason === 'restore') return
                set(i, next)
                end()
              }}
              min={scale.min}
              max={scale.max}
              step={scale.step}
              orientation="vertical"
              format={(at: number) => [write(at), unit].filter(Boolean).join(' ')}
              locale={locale}
              disabled={off}
              readOnly={readOnly}
              name={name}
              form={form}
              className="contents"
            >
              <SliderTrack
                className="pointer-events-none absolute! inset-y-2 w-5 -translate-x-1/2 rounded-[10px] not-in-data-by-hand:has-[:focus-visible]:outline-2 not-in-data-by-hand:has-[:focus-visible]:outline-offset-2 not-in-data-by-hand:has-[:focus-visible]:outline-[#3291FF]"
                style={{ left: `${((i + 0.5) / bands.length) * 100}%` }}
              >
                <SliderThumb aria-label={[label, detail].filter(Boolean).join(' ')} className="size-px" />
              </SliderTrack>
            </Slider>
          </Field>
        ))}
      </div>
      {showValue && row('label')}
    </div>
  )
}

export default GlassEqualizer
