'use client'

// GlassTextarea — a field of liquid glass for more than one line, that grows with what is written.
//
//   empty     ( Add a note                 )
//   written   ( The gate code is 4821.     )
//             ( Ring twice, the bell is    )        each new line stretches the glass down
//             ( quiet.|                    )        to make room; past `maxRows` it scrolls
//
//   <GlassTextarea placeholder="Add a note" aria-label="Note" />
//   <GlassTextarea rows={1} maxRows={6} submitShortcut="enter" onSubmit={send} aria-label="Message" />
//
// It is GlassInput's glass, text and corners, so the two stand in one form as one material: with
// `rows={1}` it is exactly as tall as an input of its size. Wrap it in UI SDK's Field for a visible
// label, a description and errors, as GlassInput is. A value that fails its check shakes the field
// (`shake`), and GlassInputError is its message too.
//
//   <Field name="note">
//     <FieldLabel>Note</FieldLabel>
//     <GlassTextarea required />
//     <GlassInputError match="valueMissing">Write a note.</GlassInputError>
//   </Field>
//
// Every native textarea prop goes to the textarea itself (name, required, maxLength…), and so do UI
// SDK's `value`, `defaultValue`, `onValueChange`, `controller`, `submitShortcut` and `onSubmit`.
// UI SDK's Textarea owns the behaviour (the native field, its size, the form, the Field it is in);
// the kit's engine draws the glass and moves its edge. Still under the pointer, as a field is.
// Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a plain frosted field.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { InputGroup } from '@ui-sdk/react/input'
import { Textarea } from '@ui-sdk/react/textarea'
import { useLayoutEffect, useMemo, useRef, type ComponentProps } from 'react'

import { getGlassEngine, stepSpring, type Spring } from './engine'
import { INPUT_GLASS, useInputShake, type GlassInputSize } from './glass-input'
import { GlassLayer, type GlassMaterial, type GlassOptics } from './glass-layer'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'

export { createInputController } from '@ui-sdk/react/input'

export type GlassTextareaProps = {
  /** The text, its room and the corners, as GlassInput's. Default `md`. */
  size?: GlassInputSize
  /** The lines it has room for while empty. Default 3. */
  rows?: number
  /** The lines it grows to; past them the text scrolls. Default 8. */
  maxRows?: number
  /** Shake from side to side when the value fails its check (a submit, or a Field's `invalid`); inside a Field the whole Field shakes, its label and message too. Default `true`. */
  shake?: boolean
  /** Glass look. Default `clear`: frosts and bends what is behind. `tinted` takes the field's own `bg-*` class. */
  material?: GlassMaterial
  /** Which glass (clear): `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid` (`liquid` where you tint or tune the glass yourself). */
  surface?: GlassSurface
  /** Clear glass: how much tint covers the backdrop (0–1, default 0.74, as GlassInput's). */
  tint?: number
  /** Clear glass: how much the backdrop is frosted, in px like CSS `blur()` (default 3.5, as GlassInput's). */
  blur?: number
  /** Fine-tuning of the glass (see GlassOptics). */
  optics?: GlassOptics
  /** On the glass: its width (`w-80`, `w-full`; 18rem by default), its corners (`rounded-*`) and, for tinted glass, its `bg-*`. */
  className?: string
  /** On the native textarea inside. */
  inputClassName?: string
} & Omit<ComponentProps<typeof Textarea>, 'className' | 'render' | 'rows' | 'autoResize'>

// GlassInput's text and side room; the room above and below makes one line, with the glass's 1 px
// border, as tall as an input of the size, and the corners are that input's ends. (The text is
// 16 px on a phone, or iOS zooms in on focus: its line is taller there, and the room smaller.)
const sizes: Record<GlassInputSize, { corners: string; text: string; room: string }> = {
  sm: { corners: 'rounded-[16px]', text: 'text-[16px] leading-6 sm:text-[13px] sm:leading-5', room: 'px-3 py-[3px] sm:py-[5px]' },
  md: { corners: 'rounded-[20px]', text: 'text-[16px] leading-6 sm:text-sm sm:leading-5', room: 'px-4 py-[7px] sm:py-[9px]' },
  lg: { corners: 'rounded-[24px]', text: 'text-[16px] leading-6', room: 'px-[18px] py-[11px]' },
}

/**
 * The glass's lower edge following the lines: critically damped, within 2% of its place by 250 ms
 * (Search's quick opening). It never swings: a line is written many times a minute.
 */
const GROW = { omega: Math.sqrt(545), zeta: 1 }

export function GlassTextarea({
  size = 'md',
  rows = 3,
  maxRows = 8,
  shake = true,
  material = 'clear',
  surface,
  tint: ownTint,
  blur: ownBlur,
  optics,
  className = '',
  inputClassName = '',
  ...rest
}: GlassTextareaProps) {
  const s = sizes[size]
  // (A tint, a frost or optics of yours are those of `liquid`.)
  const made = useGlassSurface(surface, ownTint === undefined && ownBlur === undefined && !optics ? DEFAULT_SURFACE : 'liquid')
  const glass = useMemo<GlassOptics>(() => ({ ...INPUT_GLASS.optics, ...optics, dark: { ...INPUT_GLASS.optics.dark, ...optics?.dark } }), [optics])
  const host = useRef<HTMLDivElement>(null)
  const inside = useRef<HTMLDivElement>(null)
  useInputShake(host, shake)

  // The text has its new line at once; the glass follows it, on the engine's frame (before the
  // glass draws, so it has the host's size of that same frame). The height stays written at rest:
  // left to CSS, the host would be at its new size for a moment before the glass sets off.
  useLayoutEffect(() => {
    const el = host.current
    const text = inside.current
    if (!el || !text) return
    const spring: Spring = { x: 0, v: 0 }
    let goal = 0
    let width = 0
    let release: (() => void) | null = null
    const land = () => {
      release?.()
      release = null
      spring.v = 0
      el.style.height = `${goal}px`
      el.dispatchEvent(new Event('glass-measure'))
    }
    const observer = new ResizeObserver(() => {
      // (Out of sight it has no size: it keeps the one it had.)
      if (!text.offsetHeight) return
      const next = text.offsetHeight + el.offsetHeight - el.clientHeight
      const from = goal
      if (next === from && text.offsetWidth === width) return
      const engine = getGlassEngine()
      // The first size, a new width and a new size of text: at once, as is everything under reduced motion.
      const still = !from || text.offsetWidth !== width || !engine || matchMedia('(prefers-reduced-motion: reduce)').matches
      goal = next
      width = text.offsetWidth
      if (still) return land()
      if (!release) spring.x = from
      el.style.height = `${spring.x.toFixed(2)}px`
      release ??= engine.drive((dt) => {
        if (!release) return false
        const moving = stepSpring(spring, goal, GROW, Math.min(dt, 1 / 30))
        el.style.height = `${spring.x.toFixed(2)}px`
        el.dispatchEvent(new Event('glass-measure'))
        if (!moving) land()
        return moving
      })
    })
    observer.observe(text)
    return () => {
      observer.disconnect()
      release?.()
      release = null
      el.style.height = ''
    }
  }, [])

  // Your width, or 18rem; your corners, or an input's.
  const width = /(^|\s)!?(w-|max-w-full)/.test(className) ? '' : 'w-72 max-w-full'
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : s.corners
  return (
    <InputGroup
      ref={host}
      data-glass-host=""
      className={`group/glass relative inline-flex shrink-0 cursor-text items-start has-[textarea:disabled]:cursor-not-allowed has-[textarea:disabled]:opacity-40 ${corners} ${s.text} ${width} ${material === 'tinted' ? 'border border-transparent' : INPUT_GLASS.fallback.clear} ${className}`}
    >
      {/* The glass layer must be the host's first child. Still under the pointer, as a field is. */}
      <GlassLayer material={material} surface={made} tint={ownTint ?? INPUT_GLASS.tint} blur={ownBlur ?? INPUT_GLASS.blur} swell={false} optics={glass} />
      {/* The text is cut to the glass while its edge is on the way to a new line. (Not the host itself: its glass reaches past its edge. `clip`, not `hidden`: the caret would scroll that.) */}
      <div className="h-full w-full overflow-clip rounded-[inherit]">
        <div ref={inside} className={s.room}>
          <Textarea
            autoResize
            rows={rows}
            className={`block w-full min-w-0 resize-none bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${inputClassName}`}
            style={{ minHeight: `${rows}lh`, maxHeight: `${Math.max(rows, maxRows)}lh` }}
            {...rest}
          />
        </div>
      </div>
    </InputGroup>
  )
}

export default GlassTextarea
