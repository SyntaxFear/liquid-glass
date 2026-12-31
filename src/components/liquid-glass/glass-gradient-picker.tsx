'use client'

// GlassGradientPicker — a gradient put together by hand: a button that shows it, and the pane it is made in,
// which swells out of the button.
//
//   ( ◐ Linear 90° ⌄ )
//   (  ▭▭▭◯▭▭▭▭▭●▭▭▭▭▭▭▭●▭  )      its colours: drag one, press between them for another
//   ( ( ◐ 90°   Linear ⇅ ) (🗑)(＋) )      how it turns, which kind it is, one colour less or more
//   (  ┌──────────────────┐  )
//   (  │         ◯        │  )      Color Picker's own pane, for the colour that is picked above
//   (  └──────────────────┘  )
//
//   <GlassGradientPicker aria-label="Cover" value={cover} onValueChange={setCover} />
//   <GlassGradientPanel defaultValue="linear-gradient(90deg, #ff2d55, #6155f5)" onValueCommit={save} />
//
// GlassGradientPanel is the same pane, always open, in the page.
//
// The value is a CSS gradient, going in and coming out: `linear-gradient(90deg, #ff2d55 0%, #6155f5 100%)`,
// ready for `style={{ background: value }}`. Going in it may have sides and turns (`to right`), names of colours, and
// places in percent, as angles or none; `parseGradient` and `formatGradient` do the same for you. It is one gradient,
// not a stack of them, and does not repeat; places go from 0 to 100 %. What cannot be read (places in px, `calc()`,
// `currentColor`) is shown as the default, and `parseGradient` gives `undefined` for it.
// The colours are chosen in GlassColorPicker's own mixer, so its `swatches`, its field, its pipette and its words
// (`areaLabel`, `valueLabel`, `hueLabel`, `alphaLabel`, `formatLabel`, `pickLabel`, `swatchesLabel`) are taken here
// too. UI SDK owns that and the pane's popover; the bar with its drops is the controls' own
// renderer (controls/glass), the pane the kit's engine. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 the drops are plain rings and the pane is frosted.
// COPY VERBATIM. MIT, see LICENSE.

import { isComposing } from '@ui-sdk/core'
import { convertColor, formatColor, parseColor } from '@ui-sdk/react/color'
import { ColorPicker, type ColorPickerState } from '@ui-sdk/react/color-picker'
import { Field, useFieldControl } from '@ui-sdk/react/field'
import { Popover, PopoverContent, PopoverTrigger, createPopoverController } from '@ui-sdk/react/popover'
import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type PointerEvent, type RefObject } from 'react'

import { roundRect } from './controls/glass/draw'
import { PRESS as SWELL, pressedLens, saturate, stepSpring, type Spring } from './controls/glass/physics'
import { ControlCanvas, useGlassCanvas } from './controls/glass/useGlassCanvas'
import { useElementSize } from './controls/shared'
import type { GlassTempo } from './engine'
import { useAsked } from './glass-asked'
import { BUTTON_FALLBACK } from './glass-button'
import { GlassCard } from './glass-card'
import { DROP, Mixer, OPTICS, SQUARES, UNITS, useMixer, type Shared as Colors } from './glass-color-picker'
import { INPUT_SHAKE, type GlassInputSize } from './glass-input'
import { useBoth, inlineFit, FIELD_BOX, FIELD_TEXT, FITS_PLACE, FOCUS, givesWay, Glyph, keepsTap, noWider, mostly, onlyMost, OPENED_ROOM, across, ownWidth, PRESS, SURFACE_INK, useGoesAlong } from './glass-parts'
import { GlassPopupAnchor, GlassPopupSurface, SURFACE_CARD, useGlassPopup } from './glass-popup'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { GlassSoftButton } from './glass-soft-button'
import type { GlassSurface } from './glass-surface'

export type GlassGradientType = 'linear' | 'radial' | 'conic'

/** One colour of a gradient, and where it stands: `at` from 0 to 1. */
export type GlassGradientStop = { color: string; at: number }

export type GlassGradient = {
  type: GlassGradientType
  /** In degrees, clockwise, 0 is up: the way a linear one goes, where a conic one begins. */
  angle: number
  /** What else CSS says before the colours and nobody changes here: `circle at top`, `at 30% 40%`, `in oklch`. */
  rest?: string
  stops: GlassGradientStop[]
}

/** A gradient of yours: CSS, and its name for a screen reader (by default its kind and its colours). */
export type GlassGradientPreset = string | { value: string; label: string }

type Shared = {
  /** The gradient, as CSS, when it is yours to keep. */
  value?: string
  /** The gradient at first, when the picker keeps it itself, and the one a form's reset goes back to. Default: from pink to indigo. */
  defaultValue?: string
  /** Runs with the new gradient, as CSS, all the while it changes. */
  onValueChange?: (value: string) => void
  /** Runs with it once a drop is let go, a key comes up, a button is pressed: for saving. */
  onValueCommit?: (value: string) => void
  /** Which kinds there are to choose from. Default all three: `linear`, `radial`, `conic`. With one the button for it goes. */
  types?: GlassGradientType[]
  /** So many colours at most. Default 8. (There are always two.) */
  maxStops?: number
  /** Gradients of yours, under the pane: a press takes one. */
  presets?: GlassGradientPreset[]
  /** What the three kinds are called. Default `{ linear: 'Linear', radial: 'Radial', conic: 'Conic' }`. */
  typeNames?: Record<GlassGradientType, string>
  /** What the button that changes the kind is called, before its name. Default `'Type'`. */
  typeLabel?: string
  /** The accessible name of the angle. Default `'Angle'`. */
  angleLabel?: string
  /** What each colour on the bar is called, before its number. Default `'Color stop'`. */
  stopLabel?: string
  /** The accessible name of the button that adds a colour. Default `'Add a color'`. */
  addLabel?: string
  /** The accessible name of the button that takes the picked one away. Default `'Remove this color'`. */
  removeLabel?: string
  /** The accessible name of your own gradients. Default `'Presets'`. */
  presetsLabel?: string
} & Omit<Colors, 'value' | 'defaultValue' | 'onValueChange' | 'onValueCommit'>

export type GlassGradientPanelProps = Shared & {
  /** On the pane: its width (18rem by default), its corners (`rounded-*`). */
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className' | 'defaultValue' | 'onChange'>

export type GlassGradientPickerProps = Shared & {
  /** 32, 40 or 48 px tall, as GlassInput. Default `md`. */
  size?: GlassInputSize
  /** Write its kind and its angle beside the disc. Default true; without it the button is a disc itself. */
  showValue?: boolean
  /** The accessible name of the button and of the pane, with the kind after it, where no `aria-label` says it. Default `'Choose a gradient'`. */
  chooseLabel?: string
  /** Whether the pane is open. Pass it to control it. */
  open?: boolean
  /** Whether it starts open. Default false. */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Which glass the button is made of: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** `quick`: it opens in 250 ms and shuts in 200. Default: the page's tempo (`setGlassTempo`), else `default`. */
  tempo?: GlassTempo
  /** On the button: its width (`w-full`), its corners (`rounded-*`) and its place. */
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className' | 'defaultValue' | 'onChange'>

// ── The gradient as CSS ─────────────────────────────────────────────────────

/** `text` in the pieces that `at` divides, brackets left whole. */
function pieces(text: string, at: RegExp) {
  const out = ['']
  let deep = 0
  for (const letter of text) {
    if (letter === '(') deep++
    if (letter === ')') deep--
    if (!deep && at.test(letter)) out.push('')
    else out[out.length - 1] += letter
  }
  return out.map((piece) => piece.trim()).filter(Boolean)
}

const TURNS: Record<string, number> = { deg: 1, turn: 360, rad: 180 / Math.PI, grad: 0.9 }
const SIDES: Record<string, number> = { top: 0, right: 90, bottom: 180, left: 270, 'right top': 45, 'bottom right': 135, 'bottom left': 225, 'left top': 315 }
/** `90deg`, `0.25turn` in degrees. */
function turned(word: string | undefined) {
  const [, n, unit] = /^([-+]?[\d.]+(?:e[-+]?\d+)?)(deg|turn|rad|grad)$/i.exec(word ?? '') ?? []
  return n && Number.isFinite(+n) ? +n * TURNS[unit.toLowerCase()] : undefined
}
/** An angle from 0 up to 360, to a tenth. */
const round = (angle: number) => Math.round((((angle % 360) + 360) % 360) * 10) % 3600 / 10
/** A place from 0 to 1, to a hundredth of a percent. */
const placed = (at: number) => Math.round(saturate(at) * 1e4) / 1e4

/** A gradient of CSS taken apart, or `undefined` where the text is none (or a stack of them, or one that repeats). */
export function parseGradient(text: string | undefined): GlassGradient | undefined {
  const [, type, body] = (/^\s*(linear|radial|conic)-gradient\(([\s\S]*)\)\s*$/i.exec(text ?? '') ?? []) as unknown as [string, string | undefined, string]
  if (!type || !body) return
  // (`a), b(c`: the first bracket was not closed by the last one.)
  let deep = 0
  for (const letter of body) if ((deep += letter === '(' ? 1 : letter === ')' ? -1 : 0) < 0) return
  const parts = pieces(body, /,/)
  const place = (word: string) => {
    const angle = turned(word)
    return /^[-+]?[\d.]+%$/.test(word) ? parseFloat(word) / 100 : angle !== undefined ? angle / 360 : +word === 0 ? 0 : undefined
  }
  const found: { color: string; at?: number }[] = []
  let [angle, rest] = [type.toLowerCase() === 'linear' ? 180 : 0, '']
  for (const [i, part] of parts.entries()) {
    const words = pieces(part, /\s/)
    const places: number[] = []
    for (let at; words.length > 1 && (at = place(words[words.length - 1])) !== undefined; words.pop()) places.unshift(at)
    const color = parseColor(words.join(' '))
    if (color) for (const at of places.length ? places : [undefined]) found.push({ color: formatColor(color, 'hex'), at })
    else if (!i) {
      const said = part.toLowerCase().replace(/\s+/g, ' ')
      const side = /\bto ((?:top|bottom|left|right)(?: (?:top|bottom|left|right))?)/.exec(said)
      const own = pieces(said, /\s/).find((word) => turned(word) !== undefined && !said.includes(`at ${word}`))
      angle = side ? (SIDES[side[1].split(' ').sort().join(' ')] ?? 180) : (turned(own) ?? angle)
      rest = type.toLowerCase() === 'radial' ? said : said.replace(side?.[0] ?? '', '').replace(own ?? '', '').replace(/\bfrom\b/, '').replace(/\s+/g, ' ').trim()
    }
    // (A place alone says where two colours meet halfway. It is let go; anything else is no gradient.)
    else if (words.length !== 1 || place(words[0]) === undefined) return
  }
  if (found.length < 2) return
  // As CSS does it: the first at the start, the last at the end, none before the one before it, and the ones that do not say share the room between.
  found[0].at ??= 0
  found[found.length - 1].at ??= 1
  for (let i = 0, from = -Infinity; i < found.length; i++) {
    const { at } = found[i]
    if (at !== undefined) from = found[i].at = Math.max(from, at)
    else {
      const next = found.findIndex((stop, at) => at > i && stop.at !== undefined)
      from = found[i].at = from + (Math.max(from, found[next].at!) - from) / (next - i + 1)
    }
  }
  return { type: type.toLowerCase() as GlassGradientType, angle: round(angle), ...(rest && { rest }), stops: found.map(({ color, at }) => ({ color, at: placed(at!) })) }
}

/** A gradient written as CSS, with its colours in hex and in the order they stand. */
export function formatGradient({ type, angle, rest = '', stops }: GlassGradient) {
  const how = type === 'radial' ? rest || 'circle' : `${type === 'conic' ? `from ${round(angle)}` : round(angle)}deg${rest && ` ${rest}`}`
  const list = stops.map(({ color, at }) => ({ color, at: placed(at) })).sort((a, b) => a.at - b.at)
  return `${type}-gradient(${how}, ${list.map(({ color, at }) => `${color} ${+(at * 100).toFixed(2)}%`).join(', ')})`
}

const FIRST: GlassGradient = { type: 'linear', angle: 90, stops: [{ color: '#ff2d55', at: 0 }, { color: '#6155f5', at: 1 }] }
const TYPES: GlassGradientType[] = ['linear', 'radial', 'conic']

/** The row with `gone` of it taken out at `i`, and others put there. */
const put = (stops: GlassGradientStop[], i: number, gone: number, ...others: GlassGradientStop[]) => [...stops.slice(0, i), ...others, ...stops.slice(i + gone)]

/** The colour between the stops at `at`, as the browser mixes it. */
function between(stops: GlassGradientStop[], at: number) {
  const next = stops.findIndex((stop) => stop.at > at)
  const [a, b] = next < 0 ? [stops[stops.length - 1], stops[stops.length - 1]] : [stops[Math.max(0, next - 1)], stops[next]]
  const part = b.at > a.at ? saturate((at - a.at) / (b.at - a.at)) : 0
  const [from, to] = [a, b].map(({ color }) => {
    const { coords, alpha } = convertColor(parseColor(color)!, 'srgb')
    return [...coords.map((n) => (n ?? 0) * alpha), alpha]
  })
  const [r, g, blue, alpha] = from.map((n, i) => n + (to[i] - n) * part)
  // (A clear one has no colour left to tell: the nearer one's.)
  if (!alpha) return part < 0.5 ? a.color : b.color
  return formatColor({ space: 'srgb', coords: [r / alpha, g / alpha, blue / alpha], alpha }, 'hex')
}

// gradient-ok: a gradient is what is chosen here. Its colours from left to right, whichever way it turns.
const along = (stops: GlassGradientStop[], end = 0) => `linear-gradient(to right, ${stops.map(({ color, at }) => `${color} calc(${end}px + (100% - ${2 * end}px) * ${at})`).join(', ')})`
const HAIRLINE = 'forced-color-adjust-none [print-color-adjust:exact] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.2)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)]'

/** The gradient as it is, small. */
function Disc({ value, className }: { value: string; className: string }) {
  return <span aria-hidden className={`block shrink-0 rounded-full ${HAIRLINE} ${className}`} style={{ background: `${value}, ${SQUARES}` }} />
}

// ── The bar ─────────────────────────────────────────────────────────────────

/** The bar is as tall as a field; the colours that are not picked are dots of this many px. A press this near one takes it. */
const BAR = { tall: 40, dot: 18, near: 16 }
/** How fast the drop follows the pointer: RangeSlider's. */
const FOLLOW = 30
/** The keys move a colour by this much, and by the larger one with Shift. */
const STEP = { small: 0.01, large: 0.1 }

/** The colours in a well: dots, and Color Picker's drop on the one that is picked. */
function Face({ stops, picked, held }: { stops: GlassGradientStop[]; picked: number; held: RefObject<boolean> }) {
  const [box, { width: w }] = useElementSize<HTMLDivElement>()
  const h = BAR.tall
  const x = stops[picked].at
  const sim = useRef({ x: { x, v: 0 } as Spring, press: { x: 0, v: 0 } as Spring })
  const unit = DROP.held / UNITS
  const { canvasRef, failed } = useGlassCanvas({
    width: w + 2 * DROP.room,
    height: h + 2 * DROP.room,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim.current
      const press = held.current ? 1 : 0
      if (reduced) {
        sim.current = { x: { x, v: 0 }, press: { x: press, v: 0 } }
        return false
      }
      const across = stepSpring(s.x, x, FOLLOW, 1, dt)
      return stepSpring(s.press, press, SWELL.omega, SWELL.zeta, dt) || across
    },
    draw(bg, fg, _tokens, theme) {
      const s = sim.current
      const long = w - 2 * DROP.end
      const cy = DROP.room + h / 2
      const placeOf = (at: number) => DROP.room + DROP.end + at * long
      bg.save()
      roundRect(bg, DROP.room, DROP.room, w, h, h / 2)
      bg.clip()
      bg.fillStyle = '#fff'
      bg.fillRect(DROP.room, DROP.room, w, h)
      bg.fillStyle = '#8e8e93'
      // (On the squares CSS lays, which are counted from the middle.)
      for (let row = -5; row < 5; row++) for (let at = DROP.room + ((w / 2) % 8) - 8 + (row & 1 ? 0 : 4); at < DROP.room + w; at += 8) bg.fillRect(at, cy + row * 4, 4, 4)
      const across = bg.createLinearGradient(placeOf(0), 0, placeOf(1), 0)
      for (const { color, at } of stops) across.addColorStop(at, color)
      bg.fillStyle = across
      bg.fillRect(DROP.room, DROP.room, w, h)
      bg.restore()
      roundRect(bg, DROP.room + 0.5, DROP.room + 0.5, w - 1, h - 1, h / 2)
      bg.strokeStyle = theme === 'dark' ? 'rgb(255 255 255 / 0.12)' : 'rgb(0 0 0 / 0.1)'
      bg.stroke()
      // Its edge: a white line in a dark hairline, one of which stands out on any colour.
      const ring = (ctx: CanvasRenderingContext2D, cx: number, rx: number, ry: number) => {
        for (const [width, inside, colour] of [[1, -0.5, 'rgb(0 0 0 / 0.35)'], [2.5, 1.25, '#fff']] as const) {
          ctx.beginPath()
          ctx.ellipse(cx, cy, Math.max(0, rx - inside), Math.max(0, ry - inside), 0, 0, 2 * Math.PI)
          ctx.lineWidth = width
          ctx.strokeStyle = colour
          ctx.stroke()
        }
      }
      for (const [i, { at }] of stops.entries()) if (i !== picked) ring(bg, placeOf(at), BAR.dot / 2, BAR.dot / 2)
      const cx = placeOf(s.x.x)
      const lens = pressedLens(s.press.x, { w: (DROP.rest / DROP.held) * UNITS, h: (DROP.rest / DROP.held) * UNITS }, { w: UNITS, h: UNITS }, 0, OPTICS)
      const pull = Math.min(0.06, Math.abs(s.x.v * long) * 1e-4)
      const [stretchX, stretchY] = [1 + pull, 1 - pull * 0.45]
      ring(fg, cx, lens.hx * unit * stretchX, lens.hy * unit * stretchY)
      return { ...lens, mag: DROP.zoom, radius: lens.hx, x: cx / unit, y: cy / unit, stretchX, stretchY, shiftX: 0 }
    },
  })
  return (
    <div ref={box} aria-hidden className="pointer-events-none absolute inset-0">
      <span className={`absolute inset-0 rounded-full ${HAIRLINE}`} style={{ background: `${along(stops, DROP.end)}, ${SQUARES}` }} />
      <ControlCanvas ref={canvasRef} aria-hidden className="absolute max-w-none" style={{ left: -DROP.room, top: -DROP.room, width: w + 2 * DROP.room, height: h + 2 * DROP.room, visibility: failed ? 'hidden' : undefined }} />
      {failed &&
        stops.map(({ at }, i) => (
          <span key={i} className={`absolute top-1/2 -translate-1/2 rounded-full border-[2.5px] border-white shadow-[0_0_0_1px_rgb(0_0_0/0.35),0_1px_4px_rgb(0_0_0/0.3)] ${i === picked ? 'z-1 size-[26px]' : 'size-[18px]'}`} style={{ left: `calc(${DROP.end}px + (100% - ${2 * DROP.end}px) * ${at})` }} />
        ))}
    </div>
  )
}

type Maker = ReturnType<typeof useMaker>

function Bar({ value, now, picked, pick, ask, begin, end, off, readOnly, max, stopLabel }: Pick<Maker, 'value' | 'now' | 'picked' | 'pick' | 'ask' | 'begin' | 'end' | 'off' | 'readOnly' | 'max'> & { stopLabel: string }) {
  const bar = useRef<HTMLDivElement>(null)
  const held = useRef(false)
  /** A key is down that moves one. (What a hand did is told as it lets go; a press on the mixer takes the focus from here when its colour has begun to change already.) */
  const keyed = useRef(false)
  const drag = useRef<{ id: number; dx: number; x: number; moved: boolean; before: GlassGradient; was: number } | null>(null)
  const { stops } = value
  useEffect(() => {
    if (bar.current) keepsTap(bar.current)
  }, [])
  const buttons = () => bar.current!.querySelectorAll<HTMLButtonElement>('button')
  /** The one that is picked has the focus, also where it has gone past another, was added or has taken the place of one that is gone. */
  const goes = useRef(false)
  useLayoutEffect(() => {
    if (!goes.current && !bar.current!.contains(document.activeElement)) return
    goes.current = false
    buttons()[picked]?.focus({ preventScroll: true })
  }, [picked, stops.length])
  const locked = () => readOnly || buttons()[0].matches(':disabled')

  /** The colour `i` goes to `at`; it is picked, wherever that is in the row now. */
  const move = (i: number, at: number) => {
    const from = now()
    const stop = { ...from.stops[i], at: placed(at) }
    const others = from.stops.filter((_, other) => other !== i)
    const to = others.filter((other, n) => other.at < stop.at || (other.at === stop.at && n < i)).length
    pick((latestPicked.current = to))
    // (It takes the place of the one that was picked: nothing is picked anew, and the focus still goes along.)
    if (to === picked && bar.current!.contains(document.activeElement)) buttons()[to]?.focus({ preventScroll: true })
    ask({ ...from, stops: put(others, to, 0, stop) })
  }

  const from = (event: PointerEvent) => {
    const { left, width } = bar.current!.getBoundingClientRect()
    const zoom = width / bar.current!.offsetWidth || 1
    return { at: (event.clientX - left - DROP.end * zoom) / Math.max(1, width - 2 * DROP.end * zoom), long: Math.max(1, width / zoom - 2 * DROP.end) }
  }
  const letGo = () => {
    drag.current = null
    held.current = false
    end()
  }
  const latest = useRef(letGo)
  latest.current = letGo
  useEffect(() => {
    if (drag.current && (off || readOnly)) latest.current()
  }, [off, readOnly])
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (event.button !== 0 || off || buttons()[0].matches(':disabled') || (d && event.currentTarget.hasPointerCapture(d.id))) return
    event.preventDefault()
    event.currentTarget.dataset.byHand = ''
    const { at, long } = from(event)
    const before = now()
    const list = before.stops
    const far = (i: number) => Math.abs(list[i].at - at) * long
    // (Of two in one place, the one that is picked, else the one on the side of the pointer.)
    let near = list.reduce((best, _, i) => (far(i) < far(best) || (far(i) === far(best) && at > list[i].at) ? i : best), 0)
    if (picked < list.length && far(picked) <= DROP.rest / 2) near = picked
    const adds = far(near) > BAR.near && list.length < max && !readOnly
    goes.current = adds
    if (!readOnly) {
      event.currentTarget.setPointerCapture(event.pointerId)
      begin()
      held.current = true
      drag.current = { id: event.pointerId, dx: adds || far(near) > BAR.near ? 0 : at - list[near].at, x: event.clientX, moved: false, before, was: picked }
    }
    if (adds) {
      const to = list.filter((stop) => stop.at <= at).length
      pick(to)
      ask({ ...before, stops: put(list, to, 0, { color: between(list, saturate(at)), at: Math.round(saturate(at) * 100) / 100 }) })
    } else {
      pick(near)
      buttons()[near]?.focus({ preventScroll: true })
      if (!readOnly && far(near) > BAR.near) move(near, Math.round(saturate(at) * 100) / 100)
    }
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || event.pointerId !== d.id) return
    if (locked()) return letGo()
    if (!d.moved && Math.abs(event.clientX - d.x) < 3) return
    d.moved = true
    move(Math.min(latestPicked.current, now().stops.length - 1), Math.round(saturate(from(event).at - d.dx) * 100) / 100)
  }
  // (Which one is picked, before React has drawn it: moves come faster.)
  const latestPicked = useRef(picked)
  latestPicked.current = picked
  const undo = () => {
    pick(drag.current!.was)
    ask(drag.current!.before)
    letGo()
  }
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current || event.pointerId !== drag.current.id) return
    // Called off by the system: as it was.
    if (event.type === 'pointercancel') undo()
    else letGo()
  }

  const remove = (i: number) => {
    const at = now()
    if (at.stops.length < 3) return
    const to = Math.min(i, at.stops.length - 2)
    // (Now, for the last one takes the focus with it.)
    buttons()[to]?.focus({ preventScroll: true })
    pick(to)
    ask({ ...at, stops: put(at.stops, i, 1) })
    end()
  }
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    delete event.currentTarget.dataset.byHand
    const { key } = event
    if (key === 'Escape' && drag.current) {
      event.preventDefault()
      event.stopPropagation()
      return undo()
    }
    if (event.metaKey || event.ctrlKey || event.altKey) return
    const way = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10, Home: -Infinity, End: Infinity }[key]
    const gone = key === 'Delete' || key === 'Backspace'
    if (!way && !gone) return
    event.preventDefault()
    if (locked() || drag.current) return
    // (The one with the focus: Tab goes past the others without picking them, so that the way to the mixer keeps the one that is.)
    const i = Math.min([...buttons()].indexOf(event.target as HTMLButtonElement), now().stops.length - 1)
    if (i < 0) return
    if (gone) return remove(i)
    const step = Math.abs(way!) === 1 ? (event.shiftKey ? STEP.large : STEP.small) * way! : Number.isFinite(way) ? Math.sign(way!) * STEP.large : way!
    keyed.current = true
    move(i, now().stops[i].at + step)
  }
  return (
    // (A press on the colours is no choice of the pane's: said to be off, it does not flood the glass with light.)
    <div
      ref={bar}
      dir="ltr"
      data-glass-pick=""
      data-disabled=""
      data-drawer-no-drag=""
      data-carousel-no-drag=""
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onLostPointerCapture={onPointerUp}
      onKeyDown={onKeyDown}
      onKeyUp={() => {
        keyed.current = false
        if (!drag.current) end()
      }}
      onBlur={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return
        delete event.currentTarget.dataset.byHand
        if (keyed.current && !drag.current) end()
        keyed.current = false
      }}
      className={`relative h-10 touch-none select-none active:z-1 [-webkit-tap-highlight-color:transparent] ${off ? 'cursor-not-allowed' : readOnly ? '' : 'cursor-grab active:cursor-grabbing'}`}
    >
      <Face stops={stops} picked={picked} held={held} />
      {stops.map(({ color, at }, i) => (
        // kit-ok: no button to press but a drop on the bar, drawn by the canvas: a native one is turned off by the fieldset around it, by itself
        <button
          key={i}
          type="button"
          role="slider"
          aria-label={`${stopLabel} ${i + 1}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(at * 100)}
          aria-valuetext={`${Math.round(at * 100)}%, ${color.toUpperCase()}`}
          aria-readonly={readOnly || undefined}
          disabled={off}
          aria-current={i === picked || undefined}
          // (By Enter, Space or a screen reader; a hand goes to the bar.)
          onClick={() => drag.current || pick(i)}
          className={`pointer-events-none absolute top-1/2 size-[26px] -translate-1/2 rounded-full ${FOCUS} in-data-by-hand:outline-none!`}
          style={{ left: `calc(${DROP.end}px + (100% - ${2 * DROP.end}px) * ${at})` }}
        />
      ))}
    </div>
  )
}

// ── Under the bar ───────────────────────────────────────────────────────────

/** The gradient as it is, its angle, and which kind it is. Shaped as the field Color Picker writes a colour in. */
function How({ value, now, ask, end, off, readOnly, types, typeNames, typeLabel, angleLabel }: Pick<Maker, 'value' | 'now' | 'ask' | 'end' | 'off' | 'readOnly'> & Required<Pick<Shared, 'types' | 'typeNames' | 'typeLabel' | 'angleLabel'>>) {
  const [typed, setTyped] = useState<string | null>(null)
  const field = useRef<HTMLDivElement>(null)
  const take = () => {
    if (typed === null) return
    const [n] = /[-+]?\d+(?:[.,]\d+)?/.exec(typed) ?? []
    setTyped(null)
    if (n) {
      ask({ ...now(), angle: round(+n.replace(',', '.')) })
      end()
    }
    // What is no angle goes back to the one there is, and the field says so as GlassInput does.
    else if (!matchMedia('(prefers-reduced-motion: reduce)').matches) field.current?.animate(INPUT_SHAKE.x.map((x) => ({ transform: `translateX(${x}px)`, easing: INPUT_SHAKE.ease })), { duration: INPUT_SHAKE.ms })
  }
  const keys = (event: KeyboardEvent) => {
    const way = { ArrowUp: 1, ArrowDown: -1 }[event.key]
    if (way && !readOnly && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault()
      setTyped(null)
      const { angle } = now()
      return ask({ ...now(), angle: round(event.shiftKey ? (Math.round(angle / 15) + way) * 15 : angle + way) })
    }
    if (typed === null || isComposing(event) || (event.key !== 'Enter' && event.key !== 'Escape')) return
    // The first Enter takes the angle and the first Escape puts the old one back: the form and the pane wait for a second.
    event.preventDefault()
    event.stopPropagation()
    if (event.key === 'Enter') take()
    else setTyped(null)
  }
  const { type, angle } = value
  return (
    <div ref={field} className={`${FIELD_BOX} flex-1 basis-38 ps-2 pe-1`}>
      <Disc value={formatGradient(value)} className="size-6" />
      {type === 'radial' ? (
        <span className="flex-1" />
      ) : (
        <input
          role="spinbutton"
          aria-label={angleLabel}
          aria-valuenow={angle}
          aria-valuetext={`${angle}°`}
          inputMode="numeric"
          value={typed ?? `${angle}°`}
          onChange={(event) => setTyped(event.target.value)}
          onFocus={(event) => event.target.select()}
          onBlur={() => {
            take()
            end()
          }}
          onKeyDown={keys}
          onKeyUp={(event) => event.key.startsWith('Arrow') && end()}
          readOnly={readOnly}
          disabled={off}
          autoComplete="off"
          dir="ltr"
          className={`h-full w-0 min-w-7! tracking-tight tabular-nums disabled:cursor-not-allowed rtl:text-end ${FIELD_TEXT}`}
        />
      )}
      {types.length > 1 && (
        <GlassSoftButton
          aria-label={`${typeLabel}, ${typeNames[type]}`}
          disabled={off || readOnly}
          onClick={() => {
            const next = types[(types.indexOf(type) + 1) % types.length]
            // (What was said of the old kind alone, `circle at top`, does not go with the new one.)
            ask({ type: next, angle: now().angle, stops: now().stops })
            end()
          }}
          className="min-w-0 shrink! gap-1! ps-2.5! pe-1.5! disabled:opacity-100!"
        >
          <span className="min-w-0 truncate">{typeNames[type]}</span>
          <Glyph name="chevrons-up-down" className="size-4! opacity-60" />
        </GlassSoftButton>
      )}
    </div>
  )
}

/** What the button and the pane have in common. */
function useMaker(props: Shared, root: RefObject<HTMLDivElement | null>) {
  const {
    value: given,
    defaultValue,
    onValueChange,
    onValueCommit,
    types = TYPES,
    maxStops = 8,
    presets,
    typeNames = { linear: 'Linear', radial: 'Radial', conic: 'Conic' },
    typeLabel = 'Type',
    angleLabel = 'Angle',
    stopLabel = 'Color stop',
    addLabel = 'Add a color',
    removeLabel = 'Remove this color',
    presetsLabel = 'Presets',
    disabled,
    readOnly = false,
    name,
    form,
    alpha = true,
    ...others
  } = props
  const field = useFieldControl()
  const off = !!disabled || !!field?.disabled
  // (Without `alpha` a clear colour is taken as it would be opaque.)
  const read = (text: string | undefined) => {
    const found = parseGradient(text) ?? FIRST
    return alpha ? found : { ...found, stops: found.stops.map((stop) => ({ ...stop, color: stop.color.slice(0, 7) })) }
  }
  const asked = useAsked<GlassGradient>({
    given: given === undefined ? undefined : read(given),
    initial: read(defaultValue),
    resets: defaultValue !== undefined,
    keyOf: formatGradient,
    onChange: (next) => onValueChange?.(formatGradient(next)),
    onCommit: (next) => onValueCommit?.(formatGradient(next)),
    root,
    inputs: '[data-gradient]',
  })
  const [chosen, pick] = useState(0)
  const { value } = asked
  const picked = Math.min(chosen, value.stops.length - 1)
  // (The mixer is Color Picker's, for one colour of it, and in no form.)
  const { rest, root: color, mixer } = useMixer({ ...others, alpha, readOnly, disabled: off, value: value.stops[picked].color })
  const paint = (next: string) => {
    const at = asked.now()
    asked.ask({ ...at, stops: at.stops.map((stop, i) => (i === Math.min(picked, at.stops.length - 1) ? { ...stop, color: next } : stop)) })
  }
  return {
    ...asked,
    rest,
    picked,
    pick,
    off,
    readOnly,
    read,
    max: Math.max(2, maxStops || 0),
    css: formatGradient(value),
    names: { types: types.length ? types : TYPES, typeNames, typeLabel, angleLabel },
    words: { stopLabel, addLabel, removeLabel, presetsLabel },
    presets,
    color: { ...color, onValueChange: paint, onValueCommit: (next: string) => (paint(next), asked.end()) },
    mixer: { ...mixer, onTake: (next: Parameters<typeof mixer.onTake>[0]) => (paint(formatColor(alpha ? next : { ...next, alpha: 1 }, 'hex')), asked.end()) },
    sent: { name: name ?? field?.name, form, disabled: off },
    field,
  }
}

/** The turn each part arrives in, as Color Picker's: the ones next to the button first, whichever side of it the pane is on. */
const TURN = ['[--glass-i:0] in-data-[side=top]:[--glass-i:5]', '[--glass-i:1] in-data-[side=top]:[--glass-i:4]', '[--glass-i:5] in-data-[side=top]:[--glass-i:0]']
const MIXED = '*:nth-1:[--glass-i:2]! *:nth-2:[--glass-i:3]! *:nth-3:[--glass-i:4]! *:nth-4:[--glass-i:5]! in-data-[side=top]:*:nth-1:[--glass-i:3]! in-data-[side=top]:*:nth-2:[--glass-i:2]! in-data-[side=top]:*:nth-3:[--glass-i:1]! in-data-[side=top]:*:nth-4:[--glass-i:0]!'

function Pane({ maker, className = '' }: { maker: Maker; className?: string }) {
  const { value, now, ask, end, begin, picked, pick, off, readOnly, read, max, css, names, words, presets, color, mixer } = maker
  const { stops } = value
  const row = useRef<HTMLDivElement>(null)
  const still = off || readOnly
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div ref={row} data-glass-list="" className={`flex flex-col gap-3 ${off ? 'opacity-40' : 'in-[fieldset:disabled]:opacity-40'}`}>
        <div data-glass-part="" className={TURN[0]}>
          <Bar {...{ value, now, ask, end, begin, picked, pick, off, readOnly, max }} stopLabel={words.stopLabel} />
        </div>
        <div data-glass-part="" className={`flex flex-wrap items-center gap-2 ${TURN[1]}`}>
          <How {...{ value, now, ask, end, off, readOnly }} {...names} />
          <GlassSoftButton
            iconOnly
            size="lg"
            aria-label={words.removeLabel}
            disabled={still || stops.length < 3}
            onClick={() => {
              const at = now()
              const i = Math.min(picked, at.stops.length - 1)
              // (With two left it goes off, and a button that is off loses the focus.)
              if (at.stops.length === 3) row.current?.querySelector<HTMLElement>('[role=slider]')?.focus({ preventScroll: true })
              pick(Math.min(i, at.stops.length - 2))
              ask({ ...at, stops: put(at.stops, i, 1) })
              end()
            }}
            className={off ? 'disabled:opacity-100!' : 'in-[fieldset:disabled]:opacity-100!'}
          >
            <Glyph name="trash" />
          </GlassSoftButton>
          <GlassSoftButton
            iconOnly
            size="lg"
            aria-label={words.addLabel}
            disabled={still || stops.length >= max}
            onClick={() => {
              const at = now()
              const i = Math.min(picked, at.stops.length - 1)
              // Halfway to the next one, or from the one before.
              const [a, b] = i < at.stops.length - 1 ? [i, i + 1] : [i - 1, i]
              // (At the most it goes off, and a button that is off loses the focus.)
              if (at.stops.length === max - 1) row.current?.querySelector<HTMLElement>('[role=slider]')?.focus({ preventScroll: true })
              const middle = placed(Math.round(((at.stops[a].at + at.stops[b].at) / 2) * 100) / 100)
              const to = saturate(Math.min(at.stops[b].at, Math.max(at.stops[a].at, middle)))
              pick(b)
              ask({ ...at, stops: put(at.stops, b, 0, { color: between(at.stops, to), at: to }) })
              end()
            }}
            className={off ? 'disabled:opacity-100!' : 'in-[fieldset:disabled]:opacity-100!'}
          >
            <Glyph name="plus" />
          </GlassSoftButton>
        </div>
      </div>
      {/* (A field of its own, or the mixer would take the name and the label of the one around the picker.) */}
      <Field className="contents">
        <ColorPicker {...color} render={(props) => <div {...props} role="presentation" />} className="contents">
          {(state: ColorPickerState) => <Mixer state={state} {...mixer} className={MIXED} />}
        </ColorPicker>
      </Field>
      {!!presets?.length && (
        <div role="group" aria-label={words.presetsLabel} data-glass-part="" className={`${TURN[2]} grid grid-cols-[repeat(auto-fill,24px)] justify-between gap-x-1.5 gap-y-2 ${off ? 'opacity-40' : 'in-[fieldset:disabled]:opacity-40'}`}>
          {presets.map((preset, i) => {
            const { value: given, label } = typeof preset === 'string' ? { value: preset, label: undefined } : preset
            if (!parseGradient(given)) return null
            const own = read(given)
            const text = formatGradient(own)
            return (
              // kit-ok: Color Picker's own swatch, with a gradient in it
              <button
                key={i}
                type="button"
                data-glass-pick=""
                aria-label={label ?? `${names.typeNames[own.type]}, ${own.stops.map((stop) => stop.color.toUpperCase()).join(', ')}`}
                aria-pressed={text === css}
                disabled={off}
                onClick={() => {
                  if (readOnly) return
                  pick(0)
                  ask(own)
                  end()
                }}
                className={`relative size-6 cursor-pointer rounded-full after:absolute after:-inset-1 disabled:cursor-not-allowed ${readOnly ? 'cursor-default' : PRESS} ${FOCUS}`}
              >
                <Disc value={text} className="size-6" />
                <span className={`absolute inset-0 grid place-items-center text-white drop-shadow-[0_0_1.5px_rgb(0_0_0/0.8)] transition-[opacity,scale] duration-150 motion-reduce:scale-100 ${text === css ? '' : 'scale-50 opacity-0'}`}>
                  <Glyph name="check" strokeWidth={3} className="size-3.5" />
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

/** What the form reads. */
const Sent = ({ maker }: { maker: Maker }) => <input type="hidden" data-gradient="" value={maker.css} {...maker.sent} />

/** The element for yours and for the picker's own. */

/** The pane alone, always open, in the page. */
export function GlassGradientPanel({ className = '', ref, ...props }: GlassGradientPanelProps) {
  const root = useRef<HTMLDivElement>(null)
  const maker = useMaker(props, root)
  const width = ownWidth(className) ? across(className) : onlyMost(className) ? mostly(className, 'w-[min(18rem,100%)]') : 'w-72'
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[32px]'
  const rest = { ...maker.rest, 'data-slot': 'color-picker' }
  const own = { ...(maker.field ? maker.field.props(rest) : rest), ref: useBoth(ref, root) }
  return (
    // (12 px of room around it, one of which is the card's border.)
    <GlassCard {...SURFACE_CARD} role="group" {...own} className={`${noWider(className)} min-w-0 p-[11px] ${width} ${corners} ${className}`}>
      <Pane maker={maker} />
      <Sent maker={maker} />
    </GlassCard>
  )
}

/** The disc beside its words, and `alone`, where it is nearly the whole button (Color Picker's). */
const SIZES: Record<GlassInputSize, { box: string; pad: string; disc: string; alone: string; text: string }> = {
  sm: { box: 'h-8', pad: 'ps-2 pe-3 gap-2', disc: 'size-4', alone: 'size-5', text: 'text-[13px]' },
  md: { box: 'h-10', pad: 'ps-2.5 pe-4 gap-2.5', disc: 'size-5', alone: 'size-6.5', text: 'text-sm' },
  lg: { box: 'h-12', pad: 'ps-3 pe-4.5 gap-3', disc: 'size-6', alone: 'size-8', text: 'text-[16px]' },
}

/** The button that shows the gradient, and the pane that opens out of it. */
export function GlassGradientPicker({ size = 'md', showValue = true, chooseLabel = 'Choose a gradient', open, defaultOpen, onOpenChange, surface, tempo, className = '', 'aria-label': label, ref, ...props }: GlassGradientPickerProps) {
  const root = useRef<HTMLDivElement>(null)
  const maker = useMaker(props, root)
  const popup = useGlassPopup({ surface, tempo })
  const pane = useGoesAlong({ open, defaultOpen, onOpenChange }, createPopoverController)
  const s = SIZES[size]
  const hold = useBoth(ref, root)
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-full'
  const name = label ?? chooseLabel
  const { type, angle } = maker.value
  const text = `${maker.names.typeNames[type]}${type === 'radial' ? '' : ` ${angle}°`}`
  // (Said to be one, for that is how UI SDK's label finds a group whose button it is to give the focus.)
  const own = { ...maker.rest, 'aria-label': label, 'data-slot': 'color-picker' }
  return (
    <div role="group" {...(maker.field ? maker.field.props(own) : own)} ref={hold} className={`${onlyMost(className) ? FITS_PLACE : `${inlineFit(className)} ${noWider(className)} ${givesWay(className)}`} shrink-0 ${corners} ${className}`}>
      <Popover {...pane}>
        <PopoverTrigger
          data-glass-host=""
          // (Said, though a button has it anyway: it is how a press on a GlassField's label finds the button.)
          tabIndex={0}
          aria-label={`${name}, ${text}`}
          disabled={maker.off}
          className={`inline-flex min-w-0 flex-1 cursor-pointer items-center rounded-[inherit] font-medium whitespace-nowrap select-none ${FOCUS} disabled:cursor-not-allowed disabled:opacity-40 ${BUTTON_FALLBACK} ${s.box} ${s.text} ${showValue ? s.pad : 'aspect-square justify-center'} ${SURFACE_INK}`}
        >
          <GlassPopupAnchor popup={popup} />
          <Disc value={maker.css} className={showValue ? s.disc : s.alone} />
          {showValue && (
            <>
              <span className="min-w-0 truncate tabular-nums">{text}</span>
              <Glyph name="chevron-down" className="ms-auto opacity-60" />
            </>
          )}
        </PopoverTrigger>
        <PopoverContent data-glass-popup="" data-glass-skip="" aria-label={name} align={showValue ? 'start' : 'center'} sideOffset={12} className={`group/glass flex w-72 max-w-[calc(100vw-1rem)] flex-col rounded-[32px] ${OPENED_ROOM} ${SURFACE_INK}`}>
          <GlassPopupSurface popup={popup} />
          {/* (With less room than it is tall it scrolls, as Color Picker's pane.) */}
          <Pane maker={maker} className={`min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain rounded-[inherit] p-3 *:shrink-0 ${NO_BARS}`} />
          <GlassScrollBar />
        </PopoverContent>
      </Popover>
      {/* (Here and not in the pane, which is gone while it is shut.) */}
      <Sent maker={maker} />
    </div>
  )
}

export default GlassGradientPicker
