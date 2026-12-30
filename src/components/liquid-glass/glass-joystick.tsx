'use client'

// GlassJoystick — a stick that is pushed in any direction and springs back when it is let go.
//
//     ╭──  ˄  ──╮       hold the stick and push it: the ring takes colour on the side it leans to, the
//    │  ˂  ◯  ˃  │      more the further it is out. Held, it turns to clear glass and swells
//     ╰──  ˅  ──╯       with the keyboard: hold an arrow key, two for a slant, Shift for half the way
//
//   <GlassJoystick label="Camera" onValueChange={({ x, y }) => turn(x, y)} />
//   <GlassJoystick aria-label="Move" onHold={({ x, y }, seconds) => move(x * 200 * seconds, y * 200 * seconds)} />
//
// It says how far and where to: `x` and `y` from −1 to 1, right and up are more, and never further out than 1
// in any direction. `onValueChange` runs when that changes, and with 0 and 0 as it is let go; `onHold` runs on
// every frame while it is out of the middle, for whatever has to keep moving under a still hand.
// It has no value to keep: it is always back in the middle when nobody holds it, also when the window loses the
// focus, when it is turned off and when it is taken away. For two values that stay where they are put, take an XY Pad.
//
// It is drawn by the renderer of RangeSlider and Knob (`controls/`), with their springs and their glass. The
// label is UI SDK's Field; there is no joystick in it, so the hand and the keys are the kit's own.
// Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion the stick follows at once and is back at once.
// Without WebGL2 it is a plain white disc in the same ring.
// COPY VERBATIM. MIT, see LICENSE.

import { Field, FieldLabel, useFieldControl } from '@ui-sdk/react/field'
import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

import { scaleOptics } from './controls/glass/draw'
import { PRESS, pressedLens, sliderOptics, stepSpring, type Spring } from './controls/glass/physics'
import { glassTokens } from './controls/glass/tokens'
import { ControlCanvas, useGlassCanvas } from './controls/glass/useGlassCanvas'
import { usePageLocale } from './glass-dates'
import { inlineFit, givesWay, INK, keepsTap, noWider, OFF_AROUND, SPRING } from './glass-parts'

export type GlassJoystickSize = 'sm' | 'md' | 'lg'

/** Where the stick is: from −1 to 1, right and up are more. In the middle both are 0. */
export type GlassJoystickValue = { x: number; y: number }

export type GlassJoystickProps = {
  /** Runs when the stick leans another way or further, and with `{ x: 0, y: 0 }` as it is let go. */
  onValueChange?: (value: GlassJoystickValue) => void
  /** Runs on every frame while it is out of the middle, with the seconds since the last one: for what keeps moving. */
  onHold?: (value: GlassJoystickValue, seconds: number) => void
  /** Which ways it goes: `both` (default), `x` for left and right alone, `y` for up and down. */
  axis?: 'both' | 'x' | 'y'
  /** It leans only 4 or 8 ways. Default: any. */
  directions?: 4 | 8
  /** How far out (0 to 1) it still counts as the middle, for a hand that is not quite still. Default 0.1. */
  deadZone?: number
  /** 96, 132 or 176 px across. Default `md`. */
  size?: GlassJoystickSize
  /** Its name, under it. Without one it is named by `aria-label` or the GlassField around it. */
  label?: ReactNode
  /** How a screen reader says where it is. Default: both as a percentage. */
  format?: (value: GlassJoystickValue) => string
  /** The language of those figures. Default: the page's. */
  locale?: string
  /** Colour of the ring where it leans: a hex, rgb() or named colour, not a CSS variable. Default: the kit's blue. */
  color?: string
  /** It cannot be pushed, and is dimmed. Default false. */
  disabled?: boolean
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
  /** On the whole of it: its place. */
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className' | 'color' | 'defaultValue' | 'onChange'>

// ── The numbers ─────────────────────────────────────────────────────────────

/** Each size in px: the stick's disc, the whole of it, and its ring (Knob's three); the label. */
const SIZES: Record<GlassJoystickSize, { disc: number; box: number; ring: number; mark: number; label: string }> = {
  sm: { disc: 40, box: 96, ring: 5, mark: 12, label: 'text-xs' },
  md: { disc: 56, box: 132, ring: 7, mark: 14, label: 'text-[13px]' },
  lg: { disc: 80, box: 176, ring: 9, mark: 16, label: 'text-sm' },
}
/** The slider's design units: the disc is as tall as its lens. */
const DISC = 120
/** The canvas around the whole: a held stick at its furthest, and its shadow. */
const MARGIN = { x: 56, top: 56, bottom: 120 }
/** The disc while it is held (Knob's). */
const SWELL = 1.09
/** How it follows the hand (RangeSlider's), and how it springs back (Dialog's spring, `SPRING` in CSS). */
const FOLLOW = { omega: 30, zeta: 1 }
const BACK = { omega: 16, zeta: 0.6 }
/** The part of the ring that takes colour when it is all the way out: an eighth to either side. */
const LEAN = Math.PI / 4
/** The value goes in steps of this. */
const STEP = 0.01
/** The keys push it this far with Shift. */
const HALF = 0.5

const MIDDLE: GlassJoystickValue = { x: 0, y: 0 }
const KEYS: Record<string, readonly [number, number]> = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }

/** The marks: a grey on the page, and on glass its own ink, whatever is behind it. */
const MARKS = 'text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-inherit!'
/** How far the disc's middle goes from the middle (px): its edge then lies over the ring's outer one. */
const travel = ({ box, disc }: { box: number; disc: number }) => (box - disc) / 2
/** The four marks, and where each is: as chevrons that point outwards. */
const marks = (axis: 'both' | 'x' | 'y') => Object.values(KEYS).filter(([x]) => axis === 'both' || (axis === 'x') === !!x)
/** From the ring's middle to a mark's. */
const markAt = ({ box, ring, mark }: { box: number; ring: number; mark: number }) => box / 2 - ring - mark * 0.75
/** A chevron `size` px across that points along x, y (y is up), its middle at 0. */
const chevron = (x: number, y: number, size: number) => {
  const [out, side] = [size / 8, size / 4]
  const at = (along: number, across: number) => [x * along + y * across, -y * along + x * across] as const
  return [at(-out, -side), at(out, 0), at(-out, side)]
}

/** `deadZone`, whatever was given. */
const deadOf = (deadZone: number) => Math.min(0.9, Math.max(0, deadZone || 0))
/** How much a push that goes `far` out of 1 comes to: from the edge of the dead zone on it counts from 0, or it would start with a jump. */
const forceOf = (far: number, dead: number) => Math.max(0, (Math.min(1, far) - dead) / (1 - dead))

// ── The look ────────────────────────────────────────────────────────────────

type Hand = { held: boolean }

function Stick({ size, axis, dead, lean, held, hand, wake, color }: Required<Pick<GlassJoystickProps, 'axis'>> & Pick<GlassJoystickProps, 'color'> & {
  size: GlassJoystickSize
  /** So far out the ring takes no colour, for nothing is said. */
  dead: number
  /** Where it is shown to lean, and whether a hand or a key has it: for the plain one. */
  lean: GlassJoystickValue
  held: boolean
  /** The same, read on every frame. */
  hand: { current: Hand & { lean: GlassJoystickValue } }
  wake: { current: () => void }
}) {
  const s = SIZES[size]
  const { disc, box, ring } = s
  const unit = disc / DISC
  const middle = box / 2
  const radius = (box - ring) / 2
  const words = useRef<HTMLSpanElement>(null)
  const sim = useRef({ x: { x: 0, v: 0 } as Spring, y: { x: 0, v: 0 } as Spring, press: { x: 0, v: 0 } as Spring })
  const canvas = { width: box + MARGIN.x * 2 * unit, height: box + (MARGIN.top + MARGIN.bottom) * unit }

  const { canvasRef, invalidate, failed } = useGlassCanvas({
    ...canvas,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const now = sim.current
      const { lean, held } = hand.current
      if (reduced) {
        now.x = { x: lean.x, v: 0 }
        now.y = { x: lean.y, v: 0 }
        now.press = { x: held ? 1 : 0, v: 0 }
        return false
      }
      const { omega, zeta } = held ? FOLLOW : BACK
      const across = stepSpring(now.x, lean.x, omega, zeta, dt)
      const up = stepSpring(now.y, lean.y, omega, zeta, dt)
      return stepSpring(now.press, held ? 1 : 0, PRESS.omega, PRESS.zeta, dt) || across || up
    },
    draw(bg, _fg, tokens) {
      const now = sim.current
      const cx = MARGIN.x * unit + middle
      const cy = MARGIN.top * unit + middle
      const circle = (r: number, from = 0, to = Math.PI * 2) => {
        bg.beginPath()
        bg.arc(cx, cy, r, from, to)
      }
      circle(radius)
      bg.fillStyle = tokens.well
      bg.fill()
      bg.lineWidth = ring
      bg.lineCap = 'round'
      bg.strokeStyle = tokens.track
      bg.stroke()
      const out = forceOf(Math.hypot(now.x.x, now.y.x), dead)
      if (out > 0.02) {
        const angle = Math.atan2(-now.y.x, now.x.x)
        circle(radius, angle - LEAN * out, angle + LEAN * out)
        // (It comes up as it grows: a dot of full colour would jump from side to side as the stick swings about the middle.)
        bg.globalAlpha = Math.min(1, out * 4)
        bg.strokeStyle = color ?? tokens.accent
        bg.stroke()
        bg.globalAlpha = 1
      }
      bg.lineWidth = 2
      bg.lineJoin = 'round'
      // (As the words around it: on glass they go by what is behind that, and not by the page.)
      bg.strokeStyle = words.current ? getComputedStyle(words.current).color : tokens.textMuted
      for (const [x, y] of marks(axis)) {
        bg.beginPath()
        for (const [i, [dx, dy]] of chevron(x, y, s.mark).entries()) bg[i ? 'lineTo' : 'moveTo'](cx + x * markAt(s) + dx, cy - y * markAt(s) + dy)
        bg.stroke()
      }
      // At rest the slider's flat white thumb, held clear glass whose rim looks outwards, as Knob's does (a bend below 0): it gathers the colour of the ring.
      const o = scaleOptics({ ...sliderOptics, refraction: -sliderOptics.refraction }, SWELL)
      const lens = pressedLens(now.press.x, { w: DISC, h: DISC }, { w: DISC * SWELL, h: DISC * SWELL }, 1, o)
      return {
        ...lens,
        radius: lens.hx,
        x: (cx + now.x.x * travel(s)) / unit,
        y: (cy - now.y.x * travel(s)) / unit,
        stretchX: 1,
        stretchY: 1,
        shiftX: 0,
        frostCenter: '#ffffff',
        frostEdge: '#e9ebef',
      }
    },
  })
  useLayoutEffect(() => {
    wake.current = invalidate
  }, [wake, invalidate])
  // (The glass around it finds out only once it draws whether it is light or dark, and may change its mind.)
  useEffect(() => {
    const host = words.current?.closest('[data-glass-host]')
    if (!host) return
    const watch = new MutationObserver(invalidate)
    watch.observe(host, { attributeFilter: ['data-glass-tone'] })
    return () => watch.disconnect()
  }, [invalidate])

  const out = forceOf(Math.hypot(lean.x, lean.y), dead)
  const angle = (Math.atan2(-lean.y, lean.x) * 180) / Math.PI
  return (
    <span ref={words} className={MARKS}>
      <ControlCanvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute" style={{ left: -MARGIN.x * unit, top: -MARGIN.top * unit, ...canvas, visibility: failed ? 'hidden' : undefined }} />
      {/* Without WebGL2: the same in plain SVG. */}
      {failed && (
        <svg aria-hidden="true" viewBox={`${-middle} ${-middle} ${box} ${box}`} fill="none" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute inset-0 overflow-visible">
          <circle r={radius} strokeWidth={ring} className="fill-black/5 stroke-[#c6c5c9] dark:fill-white/5 dark:stroke-[#34353b] forced-colors:stroke-[GrayText]" />
          <circle
            r={radius}
            strokeWidth={ring}
            pathLength={360}
            strokeDasharray={`${(LEAN * out * 360) / Math.PI} 360`}
            transform={`rotate(${angle - (LEAN * out * 180) / Math.PI})`}
            stroke={color ?? glassTokens.light.accent}
            className={`transition-opacity duration-150 forced-colors:stroke-[Highlight] ${out > 0.02 ? '' : 'opacity-0'}`}
          />
          {marks(axis).map(([x, y]) => (
            <path key={`${x}${y}`} d={`M${chevron(x, y, s.mark).map(([dx, dy]) => `${x * markAt(s) + dx} ${-y * markAt(s) + dy}`).join('L')}`} strokeWidth={2} className="stroke-current forced-colors:stroke-[ButtonText]" />
          ))}
          <circle
            r={disc / 2 - 0.5}
            className={`fill-white stroke-black/10 forced-colors:fill-[ButtonText] ${held ? '' : 'motion-safe:transition-[translate] motion-safe:duration-[600ms]'}`}
            style={{ translate: `${lean.x * travel(s)}px ${-lean.y * travel(s)}px`, transitionTimingFunction: SPRING }}
          />
        </svg>
      )}
    </span>
  )
}

// ── What it says ────────────────────────────────────────────────────────────

const round = (n: number) => Math.round(n / STEP) * STEP
/** To two decimals, and no minus zero. */
const tidy = (n: number) => +round(n).toFixed(2) + 0

/** What a push of `x`, `y` (1 is all the way) comes to: how the stick is shown to lean, and what is said. */
function leaning(x: number, y: number, axis: 'both' | 'x' | 'y', directions: 4 | 8 | undefined, deadZone: number) {
  if (axis === 'x') y = 0
  if (axis === 'y') x = 0
  const far = Math.min(1, Math.hypot(x, y)) || 0
  if (!far) return { lean: MIDDLE, value: MIDDLE }
  let angle = Math.atan2(y, x)
  if (directions) angle = Math.round((angle / (2 * Math.PI)) * directions) * ((2 * Math.PI) / directions)
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)]
  const force = forceOf(far, deadOf(deadZone))
  return { lean: { x: cos * far, y: sin * far }, value: { x: tidy(cos * force), y: tidy(sin * force) } }
}

type PadProps = Pick<GlassJoystickProps, 'onValueChange' | 'onHold' | 'directions' | 'format' | 'locale' | 'color' | 'aria-label' | 'aria-labelledby' | 'aria-describedby'> &
  Required<Pick<GlassJoystickProps, 'axis' | 'deadZone' | 'size' | 'disabled'>>

function Pad({ onValueChange, onHold, axis, directions, deadZone, size, format, locale: ownLocale, color, disabled, ...names }: PadProps) {
  const locale = usePageLocale(ownLocale)
  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const pad = useRef<HTMLButtonElement>(null)
  const wake = useRef(() => {})
  const [shown, show] = useState({ lean: MIDDLE, held: false, value: MIDDLE })
  const hand = useRef({ lean: MIDDLE, held: false })
  const value = useRef(MIDDLE)
  /** The pointer that has it (one at a time), and where the disc was taken; the arrow keys that are down. */
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null)
  const keys = useRef({ down: new Set<string>(), half: false })
  const loop = useRef(0)
  const latest = useRef({ onValueChange, onHold })
  latest.current = { onValueChange, onHold }

  /** It leans to where the hand or the keys push it, or is let go. */
  const push = (x: number, y: number, held: boolean) => {
    const next = leaning(x, y, axis, directions, deadZone)
    hand.current = { lean: next.lean, held }
    const { x: was, y: wasUp } = value.current
    const other = next.value.x !== was || next.value.y !== wasUp
    if (other) value.current = next.value
    show({ ...next, held })
    wake.current()
    if (held && !loop.current) loop.current = requestAnimationFrame(run)
    if (other) latest.current.onValueChange?.(next.value)
  }
  /** What it is pushed to by the hand, before the axis and the directions have their say. */
  const by = useRef(MIDDLE)
  const letGo = () => {
    drag.current = null
    keys.current.down.clear()
    if (hand.current.held) push(0, 0, false)
  }
  const held = useRef(letGo)
  held.current = letGo

  // raf-ok: this is no motion of the glass, which has its own frame: it is the clock `onHold` promises.
  const last = useRef(0)
  const run = (now: number) => {
    // (Turned off while it is held, by itself or a fieldset around it: a button that is off hears no pointer that is lifted.)
    if (!pad.current || pad.current.matches(':disabled')) held.current()
    if (!hand.current.held) {
      loop.current = last.current = 0
      return
    }
    loop.current = requestAnimationFrame(run)
    // (After a pause, a tab that was hidden, it goes on and does not leap.)
    const seconds = last.current ? Math.min(0.1, (now - last.current) / 1000) : 1 / 60
    last.current = now
    if (value.current.x || value.current.y) latest.current.onHold?.(value.current, seconds)
  }
  useEffect(() => {
    if (off) held.current()
  }, [off])
  useEffect(() => {
    if (pad.current) keepsTap(pad.current)
    const away = () => held.current()
    window.addEventListener('blur', away)
    return () => {
      window.removeEventListener('blur', away)
      cancelAnimationFrame(loop.current)
      loop.current = last.current = 0
      drag.current = null
      hand.current = { lean: MIDDLE, held: false }
      // Taken away while it was pushed: whatever it steers has to hear that nobody does any more.
      const { x, y } = value.current
      value.current = MIDDLE
      if (x || y) latest.current.onValueChange?.(MIDDLE)
    }
  }, [])

  const s = SIZES[size]
  /** Where the pointer is from the middle, in the stick's own way (1 is all of it, y is up). */
  const from = (event: PointerEvent<HTMLButtonElement>) => {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const way = (travel(s) * width) / s.box || 1
    return { x: (event.clientX - left - width / 2) / way, y: -(event.clientY - top - height / 2) / way }
  }
  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (off || event.button !== 0 || (d && event.currentTarget.hasPointerCapture(d.id))) return
    const el = event.currentTarget
    // (No drag of the page's own, and in Safari a button does not take the focus: the keys go on from here. The ring is for them.)
    event.preventDefault()
    el.dataset.byHand = ''
    el.focus({ preventScroll: true })
    el.setPointerCapture(event.pointerId)
    keys.current.down.clear()
    const { x, y } = from(event)
    // Taken by the disc, it stays under the finger where it was taken. Beside it, it comes there.
    const on = Math.hypot(x, y) * travel(s) <= s.disc / 2
    drag.current = { id: event.pointerId, dx: on ? x : 0, dy: on ? y : 0 }
    by.current = on ? MIDDLE : { x, y }
    push(by.current.x, by.current.y, true)
  }
  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (!d || event.pointerId !== d.id) return
    const { x, y } = from(event)
    by.current = { x: x - d.dx, y: y - d.dy }
    push(by.current.x, by.current.y, true)
  }
  const onPointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerId === drag.current?.id) letGo()
  }

  const byKeys = () => {
    let [x, y] = [0, 0]
    for (const key of keys.current.down) {
      x += KEYS[key][0]
      y += KEYS[key][1]
    }
    if (axis === 'x') y = 0
    if (axis === 'y') x = 0
    const far = Math.hypot(x, y)
    // (Shift is half of what it says, wherever the dead zone ends.)
    const dead = deadOf(deadZone)
    const force = keys.current.half ? dead + (1 - dead) * HALF : 1
    push(far ? (x / far) * force : 0, far ? (y / far) * force : 0, keys.current.down.size > 0)
  }
  // Told to go other ways while it is held: it leans anew.
  const again = useRef(() => {})
  again.current = () => {
    if (drag.current) push(by.current.x, by.current.y, true)
    else if (keys.current.down.size) byKeys()
  }
  useEffect(() => again.current(), [axis, directions, deadZone])
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { down } = keys.current
    delete event.currentTarget.dataset.byHand
    if (event.key === 'Escape' && hand.current.held) {
      // It lets go, and what is around it stays open.
      event.preventDefault()
      event.stopPropagation()
      return letGo()
    }
    // (With one of these held a browser does not say that an arrow has come up.)
    if (event.metaKey || event.ctrlKey || event.altKey) return down.size ? letGo() : undefined
    if (drag.current) {
      // (The page does not scroll under a hand that has it.)
      if (KEYS[event.key]) event.preventDefault()
      return
    }
    if (event.key === 'Shift' && down.size) {
      keys.current.half = true
      return byKeys()
    }
    const way = KEYS[event.key]
    if (!way || (axis !== 'both' && (axis === 'x') !== !!way[0])) return
    event.preventDefault()
    if (event.repeat && down.has(event.key)) return
    down.add(event.key)
    keys.current.half = event.shiftKey
    byKeys()
  }
  const onKeyUp = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { down } = keys.current
    if (event.key === 'Shift' && down.size) keys.current.half = false
    else if (!down.delete(event.key)) return
    byKeys()
  }

  const percent = new Intl.NumberFormat(locale, { style: 'percent' })
  // (Of one that goes only one way, only that way.)
  const words = (axis === 'both' ? (['x', 'y'] as const) : [axis]).map((way) => percent.format(shown.value[way])).join(', ')
  const props = {
    ...names,
    // (A slider, as a colour's area is one: a screen reader then hands the arrow keys on. What it is worth is how far out it is, and the words say where to.)
    role: 'slider',
    'aria-valuemin': 0,
    'aria-valuemax': 100,
    'aria-valuenow': Math.round(Math.min(1, Math.hypot(shown.value.x, shown.value.y)) * 100),
    'aria-valuetext': format ? format(shown.value) : words,
    'aria-keyshortcuts': marks(axis).map(([x, y]) => Object.keys(KEYS).find((key) => KEYS[key][0] === x && KEYS[key][1] === y)).join(' '),
  }
  return (
    // kit-ok: no button to press but the stick itself: a native one is named by a label, and turned off by the fieldset around it, by itself
    <button
      {...(field ? field.props(props) : props)}
      ref={pad}
      type="button"
      disabled={off}
      data-drawer-no-drag=""
      data-carousel-no-drag=""
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onLostPointerCapture={onPointerUp}
      onContextMenu={(event) => drag.current && event.preventDefault()}
      onKeyDown={onKeyDown}
      onKeyUp={onKeyUp}
      onBlur={(event) => {
        delete event.currentTarget.dataset.byHand
        if (!drag.current) letGo()
      }}
      className="relative block shrink-0 cursor-grab touch-none rounded-full outline-none select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-40 not-data-by-hand:focus-visible:outline-2 not-data-by-hand:focus-visible:outline-offset-2 not-data-by-hand:focus-visible:outline-[#3291FF] not-data-by-hand:focus-visible:outline-solid"
      style={{ width: s.box, height: s.box }}
    >
      <Stick size={size} axis={axis} dead={deadOf(deadZone)} lean={shown.lean} held={shown.held} hand={hand} wake={wake} color={color} />
    </button>
  )
}

export function GlassJoystick({
  onValueChange,
  onHold,
  axis = 'both',
  directions,
  deadZone = 0.1,
  size = 'md',
  label,
  format,
  locale,
  color,
  disabled = false,
  'aria-label': ariaLabel,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  className = '',
  ...others
}: GlassJoystickProps) {
  // (Asked out here, for a field of its own keeps the one around it from it.)
  const around = useFieldControl()
  const off = disabled || !!around?.disabled
  const pad = <Pad {...{ onValueChange, onHold, axis, directions, deadZone, size, format, locale, color, disabled: off }} aria-label={ariaLabel} aria-labelledby={labelledBy} aria-describedby={describedBy} />
  const frame = `${inlineFit(className)} ${noWider(className)} min-w-min shrink-0 ${givesWay(className)} flex-col items-center gap-1.5 ${className}`
  // (In a field of yours it has none of its own, which would keep that one's name from it.)
  if (label === undefined) return <div {...others} className={frame}>{pad}</div>
  return (
    <Field {...others} disabled={off} className={frame}>
      {pad}
      <FieldLabel className={`text-center font-medium text-balance select-none ${off ? 'opacity-40' : OFF_AROUND} ${INK} ${SIZES[size].label}`}>{label}</FieldLabel>
    </Field>
  )
}

export default GlassJoystick
