'use client'

// GlassColorPicker — a colour chosen by hand: a button that shows it, and the pane it is mixed in,
// which swells out of the button.
//
//   ( ● #1E6EF4 )
//   (  ┌──────────────────┐  )      how vivid it is across, how bright it is up
//   (  │            ◯     │  )
//   (  └──────────────────┘  )
//   (  (⌖)  ━━━━━━━◯━━━━━━   )      the hue, and under it how opaque it is; the pipette takes a
//   (       ━━━━━━━━━━━━━◯   )      colour from the screen, where the browser can
//   (  ( ● #1E6EF4   HEX ⇅ ) )      read it or write it: hex, rgb or hsl
//   (  ● ● ● ● ● ● ● ●       )      your own colours
//
//   <GlassColorPicker aria-label="Label colour" value={color} onValueChange={setColor} />
//   <GlassColorPicker alpha={false} swatches={['#ff383c', { value: '#34c759', label: 'Grass' }]} />
//   <GlassColorPanel value={color} onValueChange={setColor} onValueCommit={save} />
//
// GlassColorPanel is the same pane, always open, in the page. What is dragged is a drop of clear glass
// that shows the colour under it larger, as RangeSlider's thumb does while it is held; held, it swells.
//
// The value is any CSS colour going in, and hex coming out: `#1e6ef4`, or `#1e6ef4cc` when it is not
// opaque. The field only writes the same colour another way. (`formatColor(parseColor(value)!, 'oklch')` of
// `@ui-sdk/react/color` turns it into whatever else you store.) `onValueChange` runs all the while a drop
// moves, `onValueCommit` once it is let go. A GlassField around either gives it a label.
// UI SDK owns the behaviour (Color Picker: the drag, the keys on each axis, the pipette, the swatches, the
// form, ARIA; Popover: the pane, its focus and its place); the drops are the controls' own renderer
// (controls/glass), the pane the kit's engine. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 the drops are plain rings and the pane is frosted.
// COPY VERBATIM. MIT, see LICENSE.

import { isComposing } from '@ui-sdk/core'
import { contrastRatio, convertColor, formatColor, parseColor, type Color } from '@ui-sdk/react/color'
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerEyeDropper,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatchItem,
  ColorPickerSwatches,
  createColorPickerController,
  type ColorPickerState,
} from '@ui-sdk/react/color-picker'
import { Popover, PopoverContent, PopoverTrigger, createPopoverController } from '@ui-sdk/react/popover'
import { memo, useLayoutEffect, useRef, useState, useSyncExternalStore, type HTMLAttributes, type KeyboardEvent, type PointerEvent } from 'react'

import { roundRect } from './controls/glass/draw'
import { PRESS as SWELL, pressedLens, sliderOptics, stepSpring, type Spring } from './controls/glass/physics'
import { ControlCanvas, useGlassCanvas } from './controls/glass/useGlassCanvas'
import { tellForm, useElementSize } from './controls/shared'
import type { GlassTempo } from './engine'
import { BUTTON_FALLBACK } from './glass-button'
import { GlassCard } from './glass-card'
import { INPUT_SHAKE, type GlassInputSize } from './glass-input'
import { inlineFit, FIELD_BOX, FIELD_TEXT, FOCUS, Glyph, OPENED_ROOM, PRESS, SURFACE_INK, softButton, useGoesAlong, useValue, across, ownWidth, noWider, FITS_PLACE, givesWay, mostly, onlyMost } from './glass-parts'
import { GlassPopupAnchor, GlassPopupSurface, SURFACE_CARD, useGlassPopup } from './glass-popup'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { GlassSoftButton } from './glass-soft-button'
import type { GlassSurface } from './glass-surface'

/** How the field writes the colour. */
export type GlassColorFormat = 'hex' | 'rgb' | 'hsl'

/** A colour of yours: any CSS colour, and its name for a screen reader (by default a few English words that describe it). */
export type GlassColorSwatch = string | { value: string; label: string }

export type Shared = {
  /** The colour, in any CSS form, when it is yours to keep. */
  value?: string
  /** The colour at first, when the picker keeps it itself, and the one a form's reset goes back to. Default `#0088ff`. */
  defaultValue?: string
  /** Runs with the new colour, in hex, all the while it changes. */
  onValueChange?: (value: string) => void
  /** Runs with the colour once a drop is let go, a key pressed, a swatch or a written colour taken: for saving. */
  onValueCommit?: (value: string) => void
  /** Whether it can be less than opaque. Default true; `false` takes the track away and the value is always six digits. */
  alpha?: boolean
  /** Your own colours, under the field: a press takes one. */
  swatches?: GlassColorSwatch[]
  /** How the field writes the colour at first: `hex` (default), `rgb` or `hsl`. The button at its end changes it; the value stays hex. */
  format?: GlassColorFormat
  disabled?: boolean
  /** It can be read and copied, and not changed. Default false. */
  readOnly?: boolean
  /** The form gets the colour under this name. Default: the name of the GlassField around it. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** The accessible name of the large area. Default `'Saturation and brightness'`. */
  areaLabel?: string
  /** The accessible name of the first track. Default `'Hue'`. */
  hueLabel?: string
  /** The accessible name of the second track. Default `'Opacity'`. */
  alphaLabel?: string
  /** The accessible name of the field. Default `'Color'`. */
  valueLabel?: string
  /** What the button that changes how the field writes is called, before `HEX`, `RGB` or `HSL`. Default `'Format'`. */
  formatLabel?: string
  /** The accessible name of the pipette. Default `'Pick from the screen'`. */
  pickLabel?: string
  /** The accessible name of your own colours. Default `'Swatches'`. */
  swatchesLabel?: string
}

export type GlassColorPanelProps = Shared & {
  /** On the pane: its width (17rem by default), its corners (`rounded-*`). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange'>

export type GlassColorPickerProps = Shared & {
  /** 32, 40 or 48 px tall, as GlassInput. Default `md`. */
  size?: GlassInputSize
  /** Write the colour beside its disc. Default true; without it the button is a disc itself. */
  showValue?: boolean
  /** The accessible name of the button and of the pane, with the colour after it, where no `aria-label` says it. Default `'Choose a color'`. */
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
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange'>

// ── The colour ──────────────────────────────────────────────────────────────

const BLUE = '#0088ff'
const hexOf = (text: string | undefined, alpha: boolean) => {
  const color = parseColor(text ?? '') ?? parseColor(BLUE)!
  return formatColor(alpha ? color : { ...color, alpha: 1 }, 'hex')
}
/** The three numbers of a colour. (A grey has no hue: 0.) */
const channels = (color: Color, space: Color['space']) => convertColor(color, space).coords.map((n) => n ?? 0)

const FORMATS: GlassColorFormat[] = ['hex', 'rgb', 'hsl']
/** The colour as the field has it: `#1E6EF4`, `30 110 244`, `217 91% 54% / 80%`. */
function write(color: Color, format: GlassColorFormat) {
  if (format === 'hex') return formatColor(color, 'hex').toUpperCase()
  const [a, b, c] = channels(color, format === 'rgb' ? 'srgb' : 'hsl')
  const text = format === 'rgb' ? [a, b, c].map((n) => Math.round(n * 255)).join(' ') : `${Math.round(a)} ${Math.round(b)}% ${Math.round(c)}%`
  return color.alpha < 1 ? `${text} / ${Math.round(color.alpha * 100)}%` : text
}
/** What somebody wrote: any CSS colour, digits without their `#`, or the bare numbers of an rgb or an hsl. */
const read = (text: string, format: GlassColorFormat) => parseColor(text) ?? parseColor(`#${text.trim()}`) ?? parseColor(`${format === 'hsl' ? 'hsl' : 'rgb'}(${text})`)

// gradient-ok: the area and the tracks are the colours one chooses from, and the squares under a clear colour are how it is seen to be clear.
export const SQUARES = 'repeating-conic-gradient(#8e8e93 0 25%, #fff 0 50%) 50% / 8px 8px'
const flat = (color: string) => `linear-gradient(${color}, ${color}), ${SQUARES}`

/** A disc of a colour. The hairline keeps a white one in sight. */
function Disc({ color, className }: { color: string; className: string }) {
  return <span aria-hidden className={`block shrink-0 rounded-full forced-color-adjust-none [print-color-adjust:exact] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.2)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)] ${className}`} style={{ background: color.length > 7 ? flat(color) : color }} />
}

// ── The wells and their drops ───────────────────────────────────────────────

/**
 * A drop is round, `rest` px across and `held` px while it is held, and shows what is under it `1 + zoom`
 * times as large. `end` is how far the colours' two ends stand in from the well's, so that the drop's middle
 * is always on the colour it says and the drop at rest never leaves the well; `room` is the canvas around the
 * well, for a held drop and its shadow.
 */
export const DROP = { rest: 26, held: 44, zoom: 1.2, end: 13, room: 30 }
/** The slider's lens is 120 units tall, and this drop is that lens. Nothing shades it: it shows a colour somebody is choosing. */
export const UNITS = 120
export const OPTICS = { ...sliderOptics, topReflection: 0, innerShading: 0.04, blurCenter: 0 }
/** How fast it follows the pointer: RangeSlider's. */
const FOLLOW = 30

const CORNER = 20
const HUES = [0, 60, 120, 180, 240, 300, 360]
type Kind = 'area' | 'hue' | 'alpha'

/** The same colours in CSS: there before the glass draws, and what is left without WebGL2. */
const css = {
  area: (tint: string) => `linear-gradient(to top, #000 ${DROP.end}px, #0000 calc(100% - ${DROP.end}px)), linear-gradient(to var(--on), #fff ${DROP.end}px, ${tint} calc(100% - ${DROP.end}px))`,
  hue: () => `linear-gradient(to var(--on), ${HUES.map((h, i) => `hsl(${h} 100% 50%) calc(${DROP.end}px + (100% - ${2 * DROP.end}px) * ${i / 6})`).join()})`,
  alpha: (tint: string) => `linear-gradient(to var(--on), ${tint}00 ${DROP.end}px, ${tint} calc(100% - ${DROP.end}px)), ${SQUARES}`,
}

function paint(ctx: CanvasRenderingContext2D, kind: Kind, tint: string, w: number, h: number, rtl: boolean, line: string) {
  const across = rtl ? ctx.createLinearGradient(w - DROP.end, 0, DROP.end, 0) : ctx.createLinearGradient(DROP.end, 0, w - DROP.end, 0)
  const fill = (style: CanvasGradient | string) => {
    ctx.fillStyle = style
    ctx.fillRect(0, 0, w, h)
  }
  ctx.save()
  roundRect(ctx, 0, 0, w, h, kind === 'area' ? CORNER : h / 2)
  ctx.clip()
  if (kind === 'hue') {
    HUES.forEach((hue, i) => across.addColorStop(i / 6, `hsl(${hue} 100% 50%)`))
    fill(across)
  } else if (kind === 'alpha') {
    fill('#fff')
    ctx.fillStyle = '#8e8e93'
    // (On the squares CSS lays, which are counted from the middle.)
    for (let y = h / 2 - 8; y < h; y += 4) for (let x = (w / 2) % 8 - 8 + (Math.round((y - h / 2) / 4) & 1 ? 0 : 4); x < w; x += 8) ctx.fillRect(x, y, 4, 4)
    across.addColorStop(0, `${tint}00`)
    across.addColorStop(1, tint)
    fill(across)
  } else {
    across.addColorStop(0, '#fff')
    across.addColorStop(1, tint)
    fill(across)
    const down = ctx.createLinearGradient(0, DROP.end, 0, h - DROP.end)
    down.addColorStop(0, '#0000')
    down.addColorStop(1, '#000')
    fill(down)
  }
  ctx.restore()
  roundRect(ctx, 0.5, 0.5, w - 1, h - 1, kind === 'area' ? CORNER - 0.5 : h / 2)
  ctx.strokeStyle = line
  ctx.stroke()
}

type WellProps = {
  kind: Kind
  /** Where the drop stands, from 0 to 1: across, in the direction of the text, and up. */
  x: number
  y?: number
  /** The colour of its far end, in six digits. */
  tint?: string
  locked: boolean
  label: string
  /** The value as it is read out. */
  text: string
}

const HIT = 'h-full cursor-grab select-none before:absolute active:cursor-grabbing [-webkit-tap-highlight-color:transparent] data-[disabled]:cursor-not-allowed data-[readonly]:cursor-default'

/** Colours in a well, and the drop that is on one of them. */
const Well = memo(function Well({ kind, x, y = 0.5, tint = '', locked, label, text }: WellProps) {
  const [box, { width: w, height: h }] = useElementSize<HTMLDivElement>()
  const sim = useRef({ x: { x, v: 0 } as Spring, y: { x: y, v: 0 } as Spring, press: { x: 0, v: 0 } as Spring, held: false })
  const rtl = useRef(false)
  useLayoutEffect(() => {
    if (box.current) rtl.current = getComputedStyle(box.current).direction === 'rtl'
  })

  const unit = DROP.held / UNITS
  const { canvasRef, failed } = useGlassCanvas({
    width: w + 2 * DROP.room,
    height: h + 2 * DROP.room,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim.current
      const press = s.held ? 1 : 0
      if (reduced) {
        s.x = { x, v: 0 }
        s.y = { x: y, v: 0 }
        s.press = { x: press, v: 0 }
        return false
      }
      const across = stepSpring(s.x, x, FOLLOW, 1, dt)
      const up = stepSpring(s.y, y, FOLLOW, 1, dt)
      const swelling = stepSpring(s.press, press, SWELL.omega, SWELL.zeta, dt)
      return across || up || swelling
    },
    draw(bg, fg, _tokens, theme) {
      const s = sim.current
      bg.translate(DROP.room, DROP.room)
      paint(bg, kind, tint, w, h, rtl.current, theme === 'dark' ? 'rgb(255 255 255 / 0.12)' : 'rgb(0 0 0 / 0.1)')
      const long = { x: w - 2 * DROP.end, y: h - 2 * DROP.end }
      const cx = DROP.room + DROP.end + (rtl.current ? 1 - s.x.x : s.x.x) * long.x
      const cy = kind === 'area' ? DROP.room + DROP.end + (1 - s.y.x) * long.y : DROP.room + h / 2
      const lens = pressedLens(s.press.x, { w: (DROP.rest / DROP.held) * UNITS, h: (DROP.rest / DROP.held) * UNITS }, { w: UNITS, h: UNITS }, 0, OPTICS)
      // Drawn out by its own speed, as the slider's lens is.
      const pull = (v: number) => Math.min(0.06, Math.abs(v) * 1e-4)
      const fast = { x: pull(s.x.v * long.x), y: kind === 'area' ? pull(s.y.v * long.y) : 0 }
      const stretchX = 1 + fast.x - fast.y * 0.45
      const stretchY = 1 + fast.y - fast.x * 0.45
      // Its edge: a white line in a dark hairline, one of which stands out on any colour.
      const edge = (width: number, inside: number, color: string) => {
        fg.beginPath()
        fg.ellipse(cx, cy, Math.max(0, lens.hx * unit * stretchX - inside), Math.max(0, lens.hy * unit * stretchY - inside), 0, 0, 2 * Math.PI)
        fg.lineWidth = width
        fg.strokeStyle = color
        fg.stroke()
      }
      edge(1, -0.5, 'rgb(0 0 0 / 0.35)')
      edge(2.5, 1.25, '#fff')
      return { ...lens, mag: DROP.zoom, radius: lens.hx, x: cx / unit, y: cy / unit, stretchX, stretchY, shiftX: 0 }
    },
  })

  const hold = (event: PointerEvent) => {
    if (event.button !== 0 || locked || sim.current.held) return
    sim.current.held = true
    // (UI SDK gives the drop the focus. The ring is for the keyboard: it comes with the first key.)
    box.current?.setAttribute('data-by-hand', '')
    const { pointerId } = event
    const release = (up: globalThis.PointerEvent) => {
      if (up.pointerId !== pointerId) return
      sim.current.held = false
      window.removeEventListener('pointerup', release, true)
      window.removeEventListener('pointercancel', release, true)
    }
    window.addEventListener('pointerup', release, true)
    window.addEventListener('pointercancel', release, true)
  }
  const drop = `size-[26px] -translate-1/2 rounded-full rtl:translate-x-1/2 ${FOCUS} in-data-by-hand:outline-none! ${failed ? 'border-[2.5px] border-white shadow-[0_0_0_1px_rgb(0_0_0/0.35),0_1px_4px_rgb(0_0_0/0.3)]' : ''}`
  const thumb = {
    'aria-label': label,
    onKeyDown: () => box.current?.removeAttribute('data-by-hand'),
    // (UI SDK says the value in English words. Numbers are read out in any language.)
    render: (props: HTMLAttributes<HTMLDivElement>) => <div {...props} aria-valuetext={text} />,
  }
  return (
    // (A press on the colours is no choice of the pane's: said to be off, it does not flood the glass with light.)
    <div ref={box} data-glass-pick="" data-disabled="" className={`relative [--on:right] active:z-1 rtl:[--on:left] ${kind === 'area' ? 'h-40' : 'h-3'}`}>
      <span aria-hidden className={`absolute inset-0 forced-color-adjust-none [print-color-adjust:exact] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] ${kind === 'area' ? 'rounded-[20px]' : 'rounded-full'}`} style={{ background: css[kind](tint) }} />
      <ControlCanvas ref={canvasRef} aria-hidden className="pointer-events-none absolute max-w-none" style={{ left: -DROP.room, top: -DROP.room, width: w + 2 * DROP.room, height: h + 2 * DROP.room, visibility: failed ? 'hidden' : undefined }} />
      {/* UI SDK reads the pointer against its own box (which it makes `relative`): as wide as the colours go, and pressed as far as the well. */}
      <div className={`absolute ${kind === 'area' ? 'inset-[13px]' : 'inset-x-[13px] inset-y-0'}`}>
        {kind === 'area' ? (
          <ColorPickerArea data-drawer-no-drag="" data-carousel-no-drag="" onPointerDown={hold} className={`before:-inset-[13px] ${HIT}`}>
            <ColorPickerAreaThumb {...thumb} className={drop} />
          </ColorPickerArea>
        ) : (
          <ColorPickerSlider channel={kind} data-drawer-no-drag="" data-carousel-no-drag="" onPointerDown={hold} className={`before:-inset-x-[13px] before:-inset-y-2 ${HIT}`}>
            <ColorPickerSliderThumb {...thumb} className={`top-1/2 ${drop}`} />
          </ColorPickerSlider>
        )}
      </div>
    </div>
  )
})

// ── The field ───────────────────────────────────────────────────────────────

/** The colour, written: any CSS colour can be typed or pasted over it, and is taken by Enter or when the field is left. */
function ValueField({ color, format: first, locked, disabled, onTake, valueLabel, formatLabel }: { color: Color; format: GlassColorFormat; locked: boolean; disabled: boolean; onTake: (color: Color) => void; valueLabel: string; formatLabel: string }) {
  const [format, setFormat] = useState(first)
  const [typed, setTyped] = useState<string | null>(null)
  const field = useRef<HTMLDivElement>(null)
  const take = () => {
    if (typed === null) return
    const next = read(typed, format)
    setTyped(null)
    if (next) {
      onTake(next)
      // (Set from here, UI SDK tells the form nothing. It is told as a drag tells it: by the input it reads, once that has the colour.)
      const input = field.current?.closest('[data-slot=color-picker]')?.querySelector('input[type=hidden]')
      tellForm(input, 'input', 'change')
    }
    // What is no colour goes back to the one there is, and the field says so as GlassInput does.
    else if (!matchMedia('(prefers-reduced-motion: reduce)').matches) field.current?.animate(INPUT_SHAKE.x.map((x) => ({ transform: `translateX(${x}px)`, easing: INPUT_SHAKE.ease })), { duration: INPUT_SHAKE.ms })
  }
  const keys = (event: KeyboardEvent) => {
    if (typed === null || isComposing(event) || (event.key !== 'Enter' && event.key !== 'Escape')) return
    // The first Enter takes the colour and the first Escape puts the old one back: the form and the pane wait for a second.
    event.preventDefault()
    event.stopPropagation()
    if (event.key === 'Enter') take()
    else setTyped(null)
  }
  return (
    <div ref={field} className={`${FIELD_BOX} ps-2 pe-1`}>
      <Disc color={formatColor(color, 'hex')} className="size-6" />
      <input
        aria-label={valueLabel}
        value={typed ?? write(color, format)}
        onChange={(event) => setTyped(event.target.value)}
        onFocus={(event) => event.target.select()}
        onBlur={take}
        onKeyDown={keys}
        readOnly={locked}
        disabled={disabled}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        dir="ltr"
        className={`h-full tracking-tight tabular-nums disabled:cursor-not-allowed rtl:text-end ${FIELD_TEXT}`}
      />
      <GlassSoftButton
        aria-label={`${formatLabel}, ${format.toUpperCase()}`}
        disabled={disabled}
        onClick={() => {
          take()
          setFormat(FORMATS[(FORMATS.indexOf(format) + 1) % FORMATS.length])
        }}
        // (One width for all three names.)
        className="w-[68px] gap-1! px-0! disabled:opacity-100!"
      >
        {format.toUpperCase()}
        <Glyph name="chevrons-up-down" className="size-4! opacity-60" />
      </GlassSoftButton>
    </div>
  )
}

// ── The pane ────────────────────────────────────────────────────────────────

const never = () => () => {}
/** Whether the browser can take a colour from the screen (Chrome and Edge on a computer). */
const usePipette = () => useSyncExternalStore(never, () => 'EyeDropper' in window, () => false)

/** The turn each part of the pane arrives in: the ones next to the button first, whichever side of it the pane is on. */
const TURN = ['[--glass-i:0] in-data-[side=top]:[--glass-i:3]', '[--glass-i:1] in-data-[side=top]:[--glass-i:2]', '[--glass-i:2] in-data-[side=top]:[--glass-i:1]', '[--glass-i:3] in-data-[side=top]:[--glass-i:0]']

type MixerProps = Required<Pick<Shared, 'alpha' | 'format' | 'areaLabel' | 'hueLabel' | 'alphaLabel' | 'valueLabel' | 'formatLabel' | 'pickLabel' | 'swatchesLabel'>> & Pick<Shared, 'swatches'> & { state: ColorPickerState; onTake: (color: Color) => void }

export function Mixer({ state, onTake, alpha, format, swatches, areaLabel, hueLabel, alphaLabel, valueLabel, formatLabel, pickLabel, swatchesLabel, className = '' }: MixerProps & { className?: string }) {
  const pipette = usePipette()
  const locked = state.disabled || state.readOnly
  // (The drops stand where UI SDK has them, which knows more than the value does: the hue of a grey. A parent that refuses the change has its own colour shown.)
  const color = formatColor(state.color, 'hex') === state.value ? state.color : (parseColor(state.value) ?? state.color)
  const [hue, saturation, brightness] = channels(color, 'hsv')
  const percent = (n: number) => `${Math.round(n)}%`
  return (
    <div data-glass-list="" className={`flex flex-col gap-3 ${state.disabled ? 'opacity-40' : ''} ${className}`}>
      <div data-glass-part="" className={TURN[0]}>
        <Well kind="area" x={saturation / 100} y={brightness / 100} tint={formatColor({ space: 'hsv', coords: [hue, 100, 100], alpha: 1 }, 'hex')} locked={locked} label={areaLabel} text={`${percent(saturation)}, ${percent(brightness)}`} />
      </div>
      <div data-glass-part="" className={`flex min-h-10 items-center gap-3 ${TURN[1]}`}>
        {pipette && (
          <ColorPickerEyeDropper data-glass-pick="" aria-label={pickLabel} className={`${softButton('lg', 'quiet', true)} disabled:opacity-100! [&_svg]:size-[18px]!`}>
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m11.5 6.5 6 6M14 9l1.8 1.8M15 7.5l2.3-2.3a2.1 2.1 0 0 1 3 3L18 10.500M12.700 7.900 5 15.600V19h3.400l7.700-7.700M5 19l-1.500 1.500" />
            </svg>
          </ColorPickerEyeDropper>
        )}
        <div className="flex flex-1 flex-col gap-4">
          <Well kind="hue" x={hue / 360} locked={locked} label={hueLabel} text={`${Math.round(hue)}°`} />
          {alpha && <Well kind="alpha" x={color.alpha} tint={formatColor({ ...color, alpha: 1 }, 'hex')} locked={locked} label={alphaLabel} text={percent(color.alpha * 100)} />}
        </div>
      </div>
      <div data-glass-part="" className={TURN[2]}>
        <ValueField color={color} format={format} locked={locked} disabled={state.disabled} onTake={onTake} valueLabel={valueLabel} formatLabel={formatLabel} />
      </div>
      {!!swatches?.length && (
        <ColorPickerSwatches aria-label={swatchesLabel} className={`grid grid-cols-[repeat(auto-fill,24px)] justify-between gap-x-1.5 gap-y-2 ${TURN[3]}`}>
          {swatches.map((swatch, i) => {
            const { value: given, label } = typeof swatch === 'string' ? { value: swatch, label: undefined } : swatch
            const own = parseColor(given)
            // (Without the second track a clear one is taken as it would be opaque.)
            const value = own && !alpha ? hexOf(given, false) : given
            return (
              <ColorPickerSwatchItem key={i} value={value} {...(label ? { 'aria-label': label } : {})} className={`group/swatch relative size-6 forced-color-adjust-none cursor-pointer rounded-full after:absolute after:-inset-1 data-[disabled]:cursor-not-allowed data-[readonly]:cursor-default ${PRESS} ${FOCUS}`}>
                <Disc color={own ? hexOf(given, alpha) : '#ffffff'} className="size-6" />
                {/* (White or black, whichever is read on it.) */}
                <span className={`absolute inset-0 grid scale-50 place-items-center opacity-0 transition-[opacity,scale] duration-150 group-data-[selected]/swatch:scale-100 group-data-[selected]/swatch:opacity-100 motion-reduce:scale-100 ${own && own.alpha > 0.5 && contrastRatio(own, parseColor('#fff')!) > 2.4 ? 'text-white' : 'text-black'}`}>
                  <Glyph name="check" strokeWidth={3} className="size-3.5" />
                </span>
              </ColorPickerSwatchItem>
            )
          })}
        </ColorPickerSwatches>
      )}
    </div>
  )
}

/** What the button and the pane have in common: the value, and what UI SDK's root is given. */
export function useMixer({ value: given, defaultValue, onValueChange, onValueCommit, alpha = true, swatches, format = 'hex', disabled, readOnly, name, form, areaLabel = 'Saturation and brightness', hueLabel = 'Hue', alphaLabel = 'Opacity', valueLabel = 'Color', formatLabel = 'Format', pickLabel = 'Pick from the screen', swatchesLabel = 'Swatches', ...rest }: Shared) {
  const [controller] = useState(createColorPickerController)
  const [own, setOwn] = useValue(given, hexOf(defaultValue, alpha), onValueChange)
  const value = hexOf(own, alpha)
  const commit = (next: string) => onValueCommit?.(hexOf(next, alpha))
  const take = (color: Color) => {
    const next = hexOf(formatColor(color, 'hex'), alpha)
    if (next !== value && controller.setValue(next, { reason: 'input-commit' })) commit(next)
  }
  return {
    rest,
    value,
    root: {
      controller,
      // (One or the other: a colour that is not yours UI SDK keeps, and a form's reset goes back to the first one.)
      ...(given === undefined ? { defaultValue: hexOf(defaultValue, alpha) } : { value }),
      onValueChange: (next: string) => setOwn(hexOf(next, alpha)),
      onValueCommit: commit,
      disabled,
      readOnly,
      name,
      form,
    },
    mixer: { onTake: take, alpha, swatches, format, areaLabel, hueLabel, alphaLabel, valueLabel, formatLabel, pickLabel, swatchesLabel },
  }
}


/** The pane alone, always open, in the page. */
export function GlassColorPanel({ className = '', ...props }: GlassColorPanelProps) {
  const { rest, root, mixer } = useMixer(props)
  const width = ownWidth(className) ? across(className) : onlyMost(className) ? mostly(className, 'w-[min(17rem,100%)]') : 'w-68'
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[32px]'
  return (
    // (12 px of room around it, one of which is the card's border.)
    <ColorPicker {...rest} {...root} render={<GlassCard {...SURFACE_CARD} />} className={`${noWider(className)} min-w-0 p-[11px] ${width} ${corners} ${className}`}>
      {(state: ColorPickerState) => <Mixer state={state} {...mixer} />}
    </ColorPicker>
  )
}

/** The disc beside its value, and `alone`, where it is nearly the whole button. */
const SIZES: Record<GlassInputSize, { box: string; pad: string; disc: string; alone: string; text: string }> = {
  sm: { box: 'h-8', pad: 'ps-2 pe-3 gap-2', disc: 'size-4', alone: 'size-5', text: 'text-[13px]' },
  md: { box: 'h-10', pad: 'ps-2.5 pe-4 gap-2.5', disc: 'size-5', alone: 'size-6.5', text: 'text-sm' },
  lg: { box: 'h-12', pad: 'ps-3 pe-4.5 gap-3', disc: 'size-6', alone: 'size-8', text: 'text-[16px]' },
}

/** The button that shows the colour, and the pane that opens out of it. */
export function GlassColorPicker({ size = 'md', showValue = true, chooseLabel = 'Choose a color', open, defaultOpen, onOpenChange, surface, tempo, className = '', 'aria-label': label, ...props }: GlassColorPickerProps) {
  const { rest, root, mixer, value } = useMixer(props)
  const popup = useGlassPopup({ surface, tempo })
  const pane = useGoesAlong({ open, defaultOpen, onOpenChange }, createPopoverController)
  const s = SIZES[size]
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-full'
  const name = label ?? chooseLabel
  return (
    <ColorPicker {...rest} {...root} aria-label={label} className={`${onlyMost(className) ? FITS_PLACE : `${inlineFit(className)} ${noWider(className)} ${givesWay(className)}`} shrink-0 ${corners} ${className}`}>
      {(state: ColorPickerState) => (
        <Popover {...pane}>
          <PopoverTrigger
            data-glass-host=""
            // (Said, though a button has it anyway: it is how a press on a GlassField's label finds the button.)
            tabIndex={0}
            aria-label={`${name}, ${value.toUpperCase()}`}
            disabled={state.disabled}
            className={`inline-flex min-w-0 flex-1 cursor-pointer items-center rounded-[inherit] font-medium whitespace-nowrap select-none ${FOCUS} disabled:cursor-not-allowed disabled:opacity-40 ${BUTTON_FALLBACK} ${s.box} ${s.text} ${showValue ? s.pad : 'aspect-square justify-center'} ${SURFACE_INK}`}
          >
            <GlassPopupAnchor popup={popup} />
            <Disc color={value} className={showValue ? s.disc : s.alone} />
            {showValue && (
              <>
                <span className="tabular-nums">{value.toUpperCase()}</span>
                <Glyph name="chevron-down" className="ms-auto opacity-60" />
              </>
            )}
          </PopoverTrigger>
          <PopoverContent data-glass-popup="" data-glass-skip="" aria-label={name} align={showValue ? 'start' : 'center'} sideOffset={12} className={`group/glass flex w-68 max-w-[calc(100vw-1rem)] flex-col rounded-[32px] ${OPENED_ROOM} ${SURFACE_INK}`}>
            <GlassPopupSurface popup={popup} />
            {/* (With less room than it is tall it scrolls, as Date Picker's pane.) */}
            <Mixer state={state} {...mixer} className={`min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain rounded-[inherit] p-3 *:shrink-0 ${NO_BARS}`} />
            <GlassScrollBar />
          </PopoverContent>
        </Popover>
      )}
    </ColorPicker>
  )
}

export default GlassColorPicker
