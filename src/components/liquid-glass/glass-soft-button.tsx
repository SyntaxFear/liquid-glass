'use client'

// GlassSoftButton — the button that lies on glass: a soft fill in the colour of the words around it.
// Toast's actions, Popover's and Dialog's look like this; here it is a part of its own, for a panel,
// a card or a row of yours. On the page itself a button is glass: GlassButton.
//
//   <GlassSoftButton>Undo</GlassSoftButton>
//   <GlassSoftButton variant="bare" iconOnly aria-label="Close"><Glyph name="close" /></GlassSoftButton>
//   <GlassSoftButton asChild><a href="/trips">All trips</a></GlassSoftButton>
//
// Its words change letter by letter and its icon rises in, as GlassButton's do (GlassSwap): give it another
// text or another icon. What changes only its class or its props stays the same element, so a chevron still
// turns, and what is inside an element of yours changes as you have it.
//
// It draws no glass. A press lights the glass it lies on where it lands: the engine does that for
// whatever carries `data-glass-pick`. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Children, cloneElement, isValidElement, type ComponentProps, type MouseEvent, type ReactElement, type ReactNode } from 'react'

import { GlassSwap } from './glass-layer'
import { softButton, type SoftSize, type SoftVariant } from './glass-parts'

export type GlassSoftButtonProps = {
  /** 28, 32, 40 or 48 px tall: beside a line of text, on a toast or a row, on a popover, on a dialog. Default `md`. */
  size?: SoftSize
  /** `quiet`: a soft fill. `bare`: no fill, for a close or one of many. `solid`: blue, the one that is meant. `destructive`: red words on the soft fill. Default `quiet`. */
  variant?: SoftVariant
  /** An icon alone, in a circle; give it an `aria-label`. Default false. */
  iconOnly?: boolean
  /** Your own element (a link) with the button's look. Default false. */
  asChild?: boolean
} & ComponentProps<'button'>

/** The same text, or the same element: its type, its key, and which icon it is (`name` of Glyph, `icon` of an icon set). Only what React would build anew, or another icon, is something else. */
function isSame(a: ReactNode, b: ReactNode): boolean {
  if (!isValidElement<{ name?: unknown; icon?: unknown }>(a) || !isValidElement<{ name?: unknown; icon?: unknown }>(b)) return Object.is(a, b)
  return a.type === b.type && a.key === b.key && a.props.name === b.props.name && a.props.icon === b.props.icon
}

export function GlassSoftButton({ size = 'md', variant = 'quiet', iconOnly = false, asChild = false, className = '', type = 'button', children, ...rest }: GlassSoftButtonProps) {
  if (asChild) {
    const child = Children.only(children) as ReactElement<{ className?: string }>
    // (A link knows no `disabled`: it says so, is out of reach of Tab and goes nowhere.)
    const { disabled, ...others } = rest
    const off = child.type !== 'a' ? { disabled } : disabled ? { 'aria-disabled': true, tabIndex: -1, onClick: (event: MouseEvent) => event.preventDefault() } : {}
    return cloneElement(child, { ...others, ...off, 'data-glass-pick': '', className: `${softButton(size, variant, iconOnly)} ${child.props.className ?? ''} ${className}` } as Record<string, unknown>)
  }
  return (
    <button data-glass-pick="" type={type} className={`${softButton(size, variant, iconOnly)} ${className}`} {...rest}>
      <GlassSwap same={isSame}>{children}</GlassSwap>
    </button>
  )
}

export default GlassSoftButton
