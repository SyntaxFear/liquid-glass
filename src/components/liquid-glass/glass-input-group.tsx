'use client'

// GlassInputGroup — one field of glass that holds an input and the controls that belong to it.
//
//   ( https://  acme.co                 [ Copy ] )      a text, the input, a button
//   ( 72                            |  [ kg  ⌄ ] )      a hairline, a menu for the unit
//
//   ( Tell them what changed.                    )
//   ( [ + ]                     128 / 280 [Send] )      under a textarea, the controls are its bar
//
//   <GlassInputGroup>
//     <GlassInputGroupText>https://</GlassInputGroupText>
//     <GlassInputGroupInput aria-label="Link" value={link} readOnly />
//     <GlassInputGroupButton onClick={copy}>{copied ? 'Copied' : 'Copy'}</GlassInputGroupButton>
//   </GlassInputGroup>
//
// GlassInput's `start` and `end` are only read; what stands here can be pressed. The glass is
// GlassInput's, and so are the text, the sizes and the shake, so the two stand in one form as one
// material. The controls lie in it as soft fills, never as glass on glass: a GlassInputGroupButton is
// 8 px less tall than the field and 4 px in from its end, round in its round end. Put
// GlassInputGroupTextarea in place of the input and the group is a block: what comes after the
// text stands in a bar under it (`className="ms-auto"` sends one to the end), and the glass grows
// with the lines.
//
// A list of choices (a unit, a currency) opens out of the whole field: wrap the group in a
// GlassDropdownMenu and put its trigger on a button in it, as with a GlassButtonGroup.
//
//   <GlassDropdownMenu>
//     <GlassInputGroup>
//       <GlassInputGroupInput inputMode="decimal" aria-label="Weight" />
//       <GlassDropdownMenuTrigger asChild><GlassInputGroupButton aria-label="Unit">{unit}</GlassInputGroupButton></GlassDropdownMenuTrigger>
//     </GlassInputGroup>
//     <GlassDropdownMenuContent align="end">…</GlassDropdownMenuContent>
//   </GlassDropdownMenu>
//
// Wrap it in a GlassField for a label, a hint and errors. UI SDK owns the behaviour (the native
// field, a press on a text that goes to it, the form, the Field it is in); the kit's engine draws the
// glass. Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a plain frosted field.
// COPY VERBATIM. MIT, see LICENSE.

import { useFieldControl } from '@ui-sdk/react/field'
import { Input, InputGroup } from '@ui-sdk/react/input'
import { Textarea } from '@ui-sdk/react/textarea'
import { cloneElement, createContext, useContext, useImperativeHandle, useMemo, useRef, type ButtonHTMLAttributes, type ComponentProps, type HTMLAttributes, type ReactNode } from 'react'

import { useGrow } from './glass-grow'
import { GlassInputDroplet, GlassInputRoom, INPUT_GLASS, INPUT_SIZES, useInputShake, type GlassInputDropletProps, type GlassInputSize } from './glass-input'
import { GlassLayer, GlassSwap, offProps, type GlassMaterial } from './glass-layer'
import { AUTOFILL, inline, LINE, ownHeight, softButton, upTo, TypedInput, TypedTextarea, onlyChild } from './glass-parts'
import { GlassPopupAnchor, GlassPopupContext } from './glass-popup'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'
import { TEXTAREA_SIZES } from './glass-textarea'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export { createInputController } from '@ui-sdk/react/input'

export type GlassInputGroupProps = {
  /** The input, and what belongs to it, in reading order. */
  children?: ReactNode
  /** 32, 40 or 48 px tall, as GlassInput. Default `md`. */
  size?: GlassInputSize
  /** Turns off the input and every button in it. Default `false`; a GlassField's `disabled` does it too. */
  disabled?: boolean
  /** Shake from side to side when the value fails its check, as GlassInput does; inside a Field the whole Field shakes. Default `true`. */
  shake?: boolean
  /** A clear button that pinches off the group's end as a droplet, as GlassInput's does: `out` while there is something to clear, and the button's own props (`onClick`, an `aria-label`; `as` for UI SDK's clear part). Default none. */
  droplet?: Omit<GlassInputDropletProps, 'size'>
  /** `glass`: a field on the page. `soft`: a quiet fill with no glass of its own, for inside something that is glass or a panel already, a row of a list. (A list that opens out of the field needs `glass`.) Default `glass`. */
  variant?: 'glass' | 'soft'
  /** Glass look. Default `clear`: frosts and bends what is behind. `tinted` takes the field's own `bg-*` class. */
  material?: GlassMaterial
  /** Which glass (clear): `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** On the glass: its width (`w-80`, `w-full`; 18rem by default), its corners (`rounded-*`) and, for tinted glass, its `bg-*`. */
  className?: string
} & Omit<ComponentProps<typeof InputGroup>, 'children' | 'className' | 'render'>

export type GlassInputGroupInputProps = { className?: string } & Omit<ComponentProps<typeof Input>, 'className' | 'size' | 'render'>

export type GlassInputGroupTextareaProps = {
  /** The lines it has room for while empty. Default 2. */
  rows?: number
  /** The lines it grows to; past them the text scrolls. Default 8. */
  maxRows?: number
  className?: string
} & Omit<ComponentProps<typeof Textarea>, 'className' | 'render' | 'rows' | 'autoResize'>

export type GlassInputGroupTextProps = { className?: string } & Omit<HTMLAttributes<HTMLSpanElement>, 'className'>

export type GlassInputGroupButtonProps = {
  children?: ReactNode
  /** Put the button on the single child element (a router `<Link>`) instead of a `<button>`. Default `false`. */
  asChild?: boolean
  /** Your room at its ends takes the place of its own: `px-0` makes it a disc, for an icon (with an `aria-label`). */
  className?: string
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>

type Group = { size: GlassInputSize; disabled: boolean }
const GroupContext = createContext<Group>({ size: 'md', disabled: false })

// What lies in the glass at each size: a button 8 px less tall than the field (GlassSoftButton's of 32 and 40 px,
// and in the smallest field its 28 px one, 4 px lower), and a hairline half as tall as that.
const buttons: Record<GlassInputSize, string> = {
  // 24 px, which the kit's own four sizes do not have: 4 px in on every side, its round end runs along the field's of 32
  sm: `${softButton('sm')} h-6! min-w-6`,
  md: `${softButton('md')} min-w-8`,
  lg: `${softButton('lg')} min-w-10`,
}
/** The room at its ends, which gives way to yours. */
const ROOM = /(?<=^|\s)px-\S+/
const rules: Record<GlassInputSize, string> = { sm: 'h-3', md: 'h-4', lg: 'h-5' }

// In a row: a text or the input keeps an input's room at the field's end, a button only 4 px (the
// glass's border is one of them), and two buttons side by side stand 4 px apart. (A hidden input at
// the end, which a form reads, is not the last thing in it.)
const ROW =
  'flex h-full items-center gap-x-2 has-[>[data-slot=input-group-button]:first-child]:ps-[3px]! has-[>[data-slot=input-group-button]:nth-last-child(1_of_:not([type=hidden]))]:pe-[3px]! [&>[data-slot=input-group-button]+[data-slot=input-group-button]]:-ms-1'
// Round a textarea: the text has the whole width, and what comes after it wraps into a bar, 4 px in on every side.
const BLOCK = 'has-[textarea]:h-auto! has-[textarea]:flex-wrap has-[textarea]:px-[3px]! has-[textarea]:pb-[3px]'
// Round a part that has lines of its own (`data-input-group-lines`: chips that wrap, with the input among them): as tall as they are.
const LINES = 'has-[>[data-input-group-lines]]:h-auto!'

/** The look of the text in it, for an input of another part of UI SDK (GlassCombobox's). */
export const INPUT_TEXT = `min-w-0 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${AUTOFILL}`

export function GlassInputGroup({ children, size = 'md', disabled = false, shake = true, droplet, variant = 'glass', material = 'clear', surface, className = '', ref, ...rest }: GlassInputGroupProps) {
  const s = INPUT_SIZES[size]
  const made = useGlassSurface(surface, DEFAULT_SURFACE)
  const soft = variant === 'soft'
  // Under a GlassDropdownMenu the field is the menu's anchor: the list swells out of its body.
  const popup = useContext(GlassPopupContext)
  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const group = useMemo(() => ({ size, disabled: off }), [size, off])
  const host = useRef<HTMLDivElement>(null)
  const inside = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => host.current as HTMLDivElement, [])
  useInputShake(host, shake)
  // Round a textarea the glass follows the lines; round an input there is nothing to follow.
  useGrow(host, inside)

  // (Off, there is nothing to press.)
  const out = !!droplet?.out && !off
  const drop = droplet ? (out ? 'apart' : 'merged') : 'none'
  // Your width, or 18rem; your corners, or an input's.
  const width = upTo(className, 'w-72')
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : TEXTAREA_SIZES[size].corners
  return (
    <InputGroup
      ref={host}
      data-glass-host={soft ? undefined : ''}
      className={`group/glass group/input [:where(&)]:relative ${inline(className)} ${ownHeight(className) ? 'shrink-0' : ''} cursor-text has-[:is(input,textarea):disabled]:cursor-not-allowed has-[:is(input,textarea):disabled]:opacity-40 ${corners} ${width} ${soft ? 'border border-transparent bg-current/5' : material === 'tinted' ? 'border border-transparent' : INPUT_GLASS.fallback.clear} ${className}`}
      {...rest}
    >
      {/* The glass must be the host's first child. Still under the pointer, as a field is. */}
      {soft ? null : popup ? <GlassPopupAnchor popup={popup} field droplet={drop} glass={INPUT_GLASS} /> : <GlassLayer material={material} surface={made} tint={INPUT_GLASS.tint} blur={INPUT_GLASS.blur} swell={false} droplet={drop} optics={INPUT_GLASS.optics} />}
      {/* The text is cut to the glass while its edge is on the way to a new line. (Not the host itself: its glass reaches past its edge.) */}
      <div className="h-full w-full min-w-0 overflow-clip rounded-[inherit]">
        <div ref={inside} style={{ height: s.h - 2, paddingInline: s.pad }} className={`${ROW} ${BLOCK} ${LINES} ${s.icon} ${TEXTAREA_SIZES[size].text}`}>
          <GroupContext.Provider value={group}>
            {children}
          </GroupContext.Provider>
          {droplet && <GlassInputRoom size={size} out={out} className={popup ? '-ms-2' : '-ml-2 rtl:order-first'} />}
        </div>
      </div>
      {/* (Centred by its margins: under a list the glass moves what is in it by `translate`. GlassPopupAnchor lets it out at the text's end, GlassLayer on the right.) */}
      {droplet && <GlassInputDroplet size={size} className={`inset-y-0 my-auto ${popup ? '-end-px' : '-right-px'}`} {...droplet} out={out} />}
    </InputGroup>
  )
}

/** The input: UI SDK's, with every native prop. It takes the room that is left. */
export function GlassInputGroupInput({ disabled, className = '', ...rest }: GlassInputGroupInputProps) {
  const group = useContext(GroupContext)
  return <Input render={<TypedInput />} disabled={disabled || group.disabled} className={`h-full flex-1 text-ellipsis ${INPUT_TEXT} ${className}`} {...rest} />
}

/** A text of more than one line, as GlassTextarea's. The controls after it stand in a bar under it. */
export function GlassInputGroupTextarea({ rows = 2, maxRows = 8, disabled, className = '', style, ...rest }: GlassInputGroupTextareaProps) {
  const group = useContext(GroupContext)
  return (
    // (Out over the bar's 3 px on both sides: the text stands where an input's does.)
    <div className={`-mx-[3px] w-[calc(100%+6px)] shrink-0 ${TEXTAREA_SIZES[group.size].above}`}>
      <Textarea
        render={<TypedTextarea />}
        autoResize
        rows={rows}
        disabled={disabled || group.disabled}
        className={`block w-full resize-none ${TEXTAREA_SIZES[group.size].beside} ${NO_BARS} ${INPUT_TEXT} ${className}`}
        style={{ minHeight: `${rows}lh`, maxHeight: `${Math.max(rows, maxRows)}lh`, ...style }}
        {...rest}
      />
      <GlassScrollBar />
    </div>
  )
}

/** What is only read: `https://`, a unit, a count, the keys of a shortcut; as quiet as GlassInput's `start` and `end`. A press on it goes to the input. */
export function GlassInputGroupText({ className = '', ...rest }: GlassInputGroupTextProps) {
  return <span className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap tabular-nums opacity-60 select-none group-has-[textarea]/input:px-3 ${className}`} {...rest} />
}

/** A control of the field: GlassSoftButton's soft capsule in its glass. A label or an icon that changes comes in as in every glass button. */
export function GlassInputGroupButton({ children, asChild = false, type = 'button', disabled, className = '', ...rest }: GlassInputGroupButtonProps) {
  const { size, disabled: off } = useContext(GroupContext)
  const look = /(^|\s)!?p[xse]?-/.test(className) ? buttons[size].replace(ROOM, '') : buttons[size]
  // (A press anywhere in the field's height is meant for it. In a field that is off it is dimmed once, with the field. Its ring stands inside its edge: the glass cuts what is outside.)
  const shared = {
    ...rest,
    'data-slot': 'input-group-button',
    'data-glass-pick': '',
    className: `${look} after:absolute after:-inset-y-1 after:inset-x-0 focus-visible:-outline-offset-2! group-has-[:is(input,textarea):disabled]/input:opacity-100! ${className}`,
  }
  if (asChild) {
    const child = onlyChild<{ className?: string }>(children)
    return cloneElement(child, { ...shared, ...offProps(child, disabled || off || undefined), className: `${shared.className} ${child.props.className ?? ''}` } as Record<string, unknown>)
  }
  return (
    // GlassSoftButton's classes and not the part itself, because the room at its ends is yours to replace without a `!`
    <button type={type} disabled={disabled || off} {...shared}>
      <GlassSwap>{children}</GlassSwap>
    </button>
  )
}

/** A hairline between two of them. */
export function GlassInputGroupSeparator({ className = '' }: { className?: string }) {
  const { size } = useContext(GroupContext)
  return <span aria-hidden className={`w-px shrink-0 ${rules[size]} ${LINE} ${className}`} />
}

export default GlassInputGroup
