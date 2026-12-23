'use client'

// Behaviour (role, keyboard, the hidden input a form reads) comes from UI SDK's checkbox.
// Needs @ui-sdk/core and @ui-sdk/react.

import { Checkbox as CheckboxControl } from '@ui-sdk/react/checkbox'
import { useId, useImperativeHandle, useLayoutEffect, useRef, type ComponentProps, type ReactNode } from 'react'

import { roundRect, scaleOptics } from './glass/draw'
import { PRESS, pressedLens, saturate, sliderOptics, stepSpring, type Spring } from './glass/physics'
import { glassTokens, type GlassTokens } from './glass/tokens'
import { ControlCanvas, useGlassCanvas } from './glass/useGlassCanvas'
import { FILLED, INK, QUIET, useInputShake } from '../glass-parts'
import { focusRing, useSyncedState, type Theme } from './shared'

export type CheckboxProps = {
  checked?: boolean
  onChange?: (checked: boolean) => void
  /** Text beside the box. Without it the box stands alone, for a GlassField around it to name. */
  label?: string
  description?: string
  theme?: Theme
  /** Colour of the box while checked: a hex, rgb() or named colour, not a CSS variable. Defaults to the kit's blue. */
  color?: string
  shape?: 'rounded' | 'circle'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  /** Submits with the form around it under this name while checked. */
  name?: string
  /** The form around it is not sent until it is checked; it says so and shakes. Default false. */
  required?: boolean
  /** Lens swell while pressed. */
  swell?: number
}

const boxSizes = { sm: 18, md: 22, lg: 28 }
/** The check of the plain look, in a box of 100. */
const CHECK = 'M23 52 42 70 79 30'
// A 100-unit glass cap over a recessed box.
const BOX = 100
const MARGIN = { x: 40, top: 40, bottom: 120 }
// The cap overhangs the box and bends it at rest too, so the glass always reads as glass.
const CAP = 1.2
const REST_BEND = 0.55

/** Shared by Checkbox and RadioGroup: a glass cap over a recessed box whose mark draws beneath it. */
export function useGlassCap({
  box,
  radius,
  on,
  pressed,
  swell,
  color,
  drawMark,
  mark,
}: {
  box: number
  radius: number
  on: boolean
  pressed: () => boolean
  swell: number
  color?: string
  drawMark: (ctx: CanvasRenderingContext2D, progress: number, cx: number, cy: number, box: number, tokens: GlassTokens) => void
  /** The mark of the plain CSS look, shown where there is no WebGL2. */
  mark: ReactNode
}) {
  const unit = box / BOX
  const sim = useRef({ fill: { x: on ? 1 : 0, v: 0 } as Spring, press: { x: 0, v: 0 } as Spring })
  const size = { width: (BOX + MARGIN.x * 2) * unit, height: (BOX + MARGIN.top + MARGIN.bottom) * unit }

  const { canvasRef, failed } = useGlassCanvas({
    ...size,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim.current
      if (reduced) {
        s.fill = { x: on ? 1 : 0, v: 0 }
        s.press = { x: pressed() ? 1 : 0, v: 0 }
        return false
      }
      const a = stepSpring(s.fill, on ? 1 : 0, 18, 1, dt)
      const b = stepSpring(s.press, pressed() ? 1 : 0, PRESS.omega, PRESS.zeta, dt)
      return a || b
    },
    draw(bg, _fg, tokens) {
      const s = sim.current
      const x = MARGIN.x * unit
      const y = MARGIN.top * unit
      const r = (radius / BOX) * box
      // Recessed box, accent fill, then the mark — all beneath the glass.
      roundRect(bg, x, y, box, box, r)
      bg.fillStyle = tokens.well
      bg.fill()
      const p = saturate(s.fill.x)
      if (p > 0) {
        bg.save()
        bg.globalAlpha = p
        roundRect(bg, x, y, box, box, r)
        bg.fillStyle = color ?? tokens.accent
        bg.fill()
        drawMark(bg, p, x + box / 2, y + box / 2, box, tokens)
        bg.restore()
      }
      const scaled = scaleOptics(sliderOptics, (BOX * CAP * swell) / 120)
      const o = { ...scaled, restRefraction: scaled.refraction * REST_BEND, cornerRadius: radius * CAP * swell }
      const lens = pressedLens(s.press.x, { w: BOX * CAP, h: BOX * CAP }, { w: BOX * CAP * swell, h: BOX * CAP * swell }, 0, o)
      lens.radius = radius * (lens.hy / (BOX / 2))
      return { ...lens, x: MARGIN.x + BOX / 2, y: MARGIN.top + BOX / 2, stretchX: 1, stretchY: 1, shiftX: 0 }
    },
  })

  const canvas: ReactNode = (
    <>
      <ControlCanvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{ left: -MARGIN.x * unit, top: -MARGIN.top * unit, ...size, visibility: failed ? 'hidden' : undefined }}
      />
      {/* Without WebGL2: the same box and mark in plain CSS. */}
      {failed && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 border ${on ? `border-transparent ${FILLED}` : 'border-black/45 dark:border-white/45'}`}
          style={{ borderRadius: (radius / BOX) * box, backgroundColor: on ? (color ?? glassTokens.light.accent) : undefined }}
        >
          {on && mark}
        </span>
      )}
    </>
  )
  return canvas
}

/** The corners of a box (× 1/100 of it). */
const ROUND = 30

/** A checkbox' box under its cap of glass, with the check that draws itself in: what goes in the button (GlassChoiceCard's too). */
export function useCheckCap(cap: { box: number; radius?: number; on: boolean; pressed: () => boolean; swell: number; color?: string }) {
  return useGlassCap({
    radius: ROUND,
    ...cap,
    drawMark(ctx, progress, cx, cy, b) {
      if (progress <= 0.02) return
      // The check stroke draws itself in as the fill arrives.
      const pts = [
        [-0.27, 0.02],
        [-0.08, 0.2],
        [0.29, -0.2],
      ].map(([px, py]) => [cx + px * b, cy + py * b])
      const l1 = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1])
      const l2 = Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1])
      ctx.save()
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = b * 0.13
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.setLineDash([l1 + l2, l1 + l2])
      ctx.lineDashOffset = (l1 + l2) * (1 - progress)
      ctx.beginPath()
      ctx.moveTo(pts[0][0], pts[0][1])
      ctx.lineTo(pts[1][0], pts[1][1])
      ctx.lineTo(pts[2][0], pts[2][1])
      ctx.stroke()
      ctx.restore()
    },
    mark: (
      <svg viewBox="0 0 100 100" fill="none" stroke="#ffffff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" className="absolute -inset-px forced-colors:stroke-[HighlightText]">
        <path d={CHECK} />
      </svg>
    ),
  })
}

export function Checkbox({
  checked: own,
  onChange,
  label,
  description,
  theme,
  color,
  shape = 'rounded',
  size = 'md',
  disabled = false,
  name,
  required,
  swell = 1.18,
}: CheckboxProps) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const [on, setOn] = useSyncedState(own === undefined ? true : own, onChange, root, own !== undefined)
  useInputShake(root, true)
  const box = boxSizes[size]
  const pressedRef = useRef(false)
  const canvas = useCheckCap({ box, radius: shape === 'circle' ? BOX / 2 : ROUND, on, pressed: () => pressedRef.current, swell, color })

  return (
    <div ref={root} data-theme={theme} className="inline-flex max-w-full items-start gap-3 align-middle">
      <CheckboxControl
        id={id}
        checked={on}
        onCheckedChange={(next) => setOn(next === true)}
        disabled={disabled}
        name={name}
        required={required}
        onPointerDown={() => (pressedRef.current = true)}
        onPointerUp={() => (pressedRef.current = false)}
        onPointerLeave={() => (pressedRef.current = false)}
        onPointerCancel={() => (pressedRef.current = false)}
        className={`peer/box relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`}
        style={{ width: box, height: box, borderRadius: shape === 'circle' ? box / 2 : box * 0.3 }}
      >
        {canvas}
      </CheckboxControl>
      {label && (
        <label htmlFor={id} className="relative flex min-w-0 cursor-pointer flex-col wrap-break-word justify-center select-none peer-aria-disabled/box:cursor-not-allowed peer-aria-disabled/box:opacity-40" style={{ minHeight: box }}>
          <span className={`text-[13px] leading-5 font-medium ${INK}`}>{label}</span>
          {description && <span className={`text-[12px] ${QUIET}`}>{description}</span>}
        </label>
      )}
    </div>
  )
}

export type CheckboxPlainProps = {
  /** Some of what it stands for is chosen, and some is not: a line in place of the check. Default false. */
  mixed?: boolean
  /** On the box: where it stands. */
  className?: string
} & Omit<ComponentProps<'input'>, 'type' | 'size' | 'className'>

/**
 * The `sm` box in plain DOM, for where there are many of them (the rows of a table): the browser's own
 * input under the look the glass has at rest, with no canvas and no renderer. A hundred are there in a
 * seventh of the time. It has no label beside it: name it with `aria-label` or `aria-labelledby`.
 */
export function CheckboxPlain({ mixed = false, className = '', onChange, ref, ...rest }: CheckboxPlainProps) {
  const input = useRef<HTMLInputElement>(null)
  // (The browser takes the line away on a press, whether or not the change is taken. And a form's reset puts a
  // box back to where it began: one whose `checked` is yours is to stay as you say.)
  const line = () => {
    if (!input.current) return
    input.current.indeterminate = mixed
    if (rest.checked !== undefined) input.current.defaultChecked = rest.checked
  }
  useLayoutEffect(line)
  useImperativeHandle(ref, () => input.current!, [])
  return (
    <span className={`relative inline-block size-[18px] shrink-0 ${className}`}>
      {/* (18 px to see, 44 to press.) */}
      <input
        ref={input}
        type="checkbox"
        onChange={(event) => {
          onChange?.(event)
          line()
        }}
        className="peer absolute -inset-[13px] m-0 size-11 cursor-pointer appearance-none outline-none disabled:cursor-not-allowed"
        {...rest}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-[1.8px] rounded-[6.5px] bg-[#cdcdd2] shadow-[inset_0_1px_1px_rgb(0_0_0/0.2),inset_1px_0_0.75px_rgb(200_222_255/0.85),inset_-1px_0_0.75px_rgb(255_255_255/0.85),inset_0_-1px_0.75px_rgb(255_255_255/0.5),inset_0_4px_4px_rgb(0_20_60/0.07),0_3px_4px_rgb(0_0_0/0.07)] dark:shadow-[inset_1px_0_0.75px_rgb(110_160_230/0.5),inset_-1px_0_0.75px_rgb(255_255_255/0.45),inset_0_-1px_0.75px_rgb(255_255_255/0.3),inset_0_0_0_0.5px_rgb(255_255_255/0.22),inset_0_4px_4px_rgb(0_20_60/0.12)] transition-[background-color,scale] duration-150 peer-checked:bg-[#3291FF] peer-indeterminate:bg-[#3291FF] peer-enabled:peer-active:scale-110 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#3291FF] peer-disabled:opacity-40 motion-reduce:scale-100! dark:bg-[#1f2023] forced-colors:border forced-colors:peer-checked:bg-[Highlight]! forced-colors:peer-indeterminate:bg-[Highlight]! peer-checked:[print-color-adjust:exact] peer-indeterminate:[print-color-adjust:exact]"
      />
      <svg aria-hidden viewBox="0 0 100 100" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute inset-0 size-full! opacity-0 transition-opacity duration-150 peer-checked:opacity-100 peer-indeterminate:opacity-100 forced-colors:stroke-[HighlightText]">
        <path d={mixed ? 'M28 50h44' : CHECK} />
      </svg>
    </span>
  )
}

export default Checkbox
