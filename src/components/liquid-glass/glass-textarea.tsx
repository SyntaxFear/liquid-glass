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
import { useMemo, useRef, type ComponentProps } from 'react'

import { useGrow } from './glass-grow'
import { INPUT_GLASS, useInputShake, type GlassInputSize } from './glass-input'
import { GlassLayer, type GlassMaterial, type GlassOptics } from './glass-layer'
import { AUTOFILL, ownHeight, upTo, TypedTextarea } from './glass-parts'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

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
// 16 px on a phone, or iOS zooms in on focus: its line is taller there, and the room smaller.) The side room is the textarea's own: the
// box that scrolls reaches the glass's edge, and its bar lies in that room and not on the last letters.
const sizes: Record<GlassInputSize, { corners: string; text: string; above: string; beside: string }> = {
  sm: { corners: 'rounded-[16px]', text: 'text-[16px] leading-6 sm:text-[13px] sm:leading-5', above: 'py-[3px] sm:py-[5px]', beside: 'px-3' },
  md: { corners: 'rounded-[20px]', text: 'text-[16px] leading-6 sm:text-sm sm:leading-5', above: 'py-[7px] sm:py-[9px]', beside: 'px-4' },
  lg: { corners: 'rounded-[24px]', text: 'text-[16px] leading-6', above: 'py-[11px]', beside: 'px-[18px]' },
}
/** The same for the field that holds a text of more than one line and its controls (GlassInputGroup). */
export const TEXTAREA_SIZES = sizes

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

  // The text has its new line at once; the glass follows it (at `GROW` in glass-parts.tsx).
  useGrow(host, inside)

  // Your width, or 18rem; your corners, or an input's.
  const width = upTo(className, 'w-72')
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : s.corners
  return (
    <InputGroup
      ref={host}
      data-glass-host=""
      className={`group/glass relative inline-flex ${ownHeight(className) ? 'shrink-0' : ''} cursor-text items-start has-[textarea:disabled]:cursor-not-allowed has-[textarea:disabled]:opacity-40 ${corners} ${s.text} ${width} ${material === 'tinted' ? 'border border-transparent' : INPUT_GLASS.fallback.clear} ${className}`}
    >
      {/* The glass layer must be the host's first child. Still under the pointer, as a field is. */}
      <GlassLayer material={material} surface={made} tint={ownTint ?? INPUT_GLASS.tint} blur={ownBlur ?? INPUT_GLASS.blur} swell={false} optics={glass} />
      {/* The text is cut to the glass while its edge is on the way to a new line. (Not the host itself: its glass reaches past its edge. `clip`, not `hidden`: the caret would scroll that.) */}
      <div className="h-full w-full overflow-clip rounded-[inherit]">
        <div ref={inside} className={s.above}>
          <Textarea
            render={<TypedTextarea />}
            autoResize
            rows={rows}
            className={`block w-full min-w-0 resize-none ${s.beside} ${NO_BARS} bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${AUTOFILL} ${inputClassName}`}
            style={{ minHeight: `${rows}lh`, maxHeight: `${Math.max(rows, maxRows)}lh` }}
            {...rest}
          />
          <GlassScrollBar />
        </div>
      </div>
    </InputGroup>
  )
}

export default GlassTextarea
