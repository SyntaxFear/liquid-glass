'use client'

// GlassTooltip — a few words on a small pane of glass, beside the control they are about. Rest the
// pointer on the control, or reach it with Tab, and the pane grows out of it, a little past its
// size, then settled; leave, and it is gone in a quarter of the time. It names a button that is
// only an icon, or adds what the button's own label has no room for.
//
//   <GlassTooltip shortcut="mod+k">
//     <GlassTooltipTrigger asChild>
//       <GlassButton size="icon" aria-label="Search"><SearchIcon /></GlassButton>
//     </GlassTooltipTrigger>
//     <GlassTooltipContent>Search <GlassTooltipShortcut /></GlassTooltipContent>
//   </GlassTooltip>
//
// The trigger is a GlassButton (`asChild` puts it on your own element). The next tooltip along a
// row opens at once, with no motion, so a toolbar reads as one tooltip that follows the pointer.
// A tooltip is words only: anything to press goes in a GlassPopover. A touch screen has no pointer
// to rest: what must be known there is on the page, or on an info button of its own (`toggleable`).
// UI SDK owns the behaviour (the delay, the group, positioning, Escape, ARIA); the kit's engine
// owns the material: the glass of every surface that opens over the page. Needs @ui-sdk/core and
// @ui-sdk/react. Without WebGL2 it is a plain frosted panel.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Tooltip, TooltipContent, TooltipShortcut, TooltipTrigger, type TooltipProps } from '@ui-sdk/react/tooltip'
import { Children, type ComponentProps, type ReactElement, type ReactNode } from 'react'

import { GlassButton, type GlassButtonProps } from './glass-button'
import { GlassCard } from './glass-card'
import { SURFACE_CARD } from './glass-popup'

export { createTooltipController } from '@ui-sdk/react/tooltip'

export type GlassTooltipProps = TooltipProps

export type GlassTooltipTriggerProps = {
  children?: ReactNode
  /** Render the trigger on the single child element (your own button, a GlassButtonGroupItem) instead of a GlassButton. */
  asChild?: boolean
  className?: string
} & Pick<GlassButtonProps, 'material' | 'size' | 'icon' | 'iconPosition' | 'tint' | 'pull'> &
  Omit<ComponentProps<typeof TooltipTrigger>, 'children' | 'className' | 'render'>

export type GlassTooltipContentProps = {
  children?: ReactNode
  className?: string
} & Omit<ComponentProps<typeof TooltipContent>, 'children' | 'className' | 'render'>

/**
 * In: up from 92% on Dialog's spring (omega 16, zeta 0.6), out of the control it belongs to, while
 * it fades up. Out: to 97% and gone in 150 ms. One that takes over from another is simply there.
 */
// (One literal: Tailwind reads class names from the source as they are written.)
const MOTION =
  'origin-(--transform-origin) [transition:opacity_.2s_ease-out,scale_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] data-[starting-style]:scale-[0.92] data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[ending-style]:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)] data-[instant]:[transition:none]! motion-reduce:scale-100!'

export function GlassTooltip(props: GlassTooltipProps) {
  return <Tooltip {...props} />
}

/** The control the words are about: a GlassButton, with its props. */
export function GlassTooltipTrigger({ children, asChild = false, className, material, size, icon, iconPosition, tint, pull, ...rest }: GlassTooltipTriggerProps) {
  if (asChild) return <TooltipTrigger render={Children.only(children) as ReactElement} {...rest} />
  return (
    <TooltipTrigger render={<GlassButton material={material} size={size} icon={icon} iconPosition={iconPosition} tint={tint} pull={pull} className={className} />} {...rest}>
      {children}
    </TooltipTrigger>
  )
}

/** The words, over the control unless `side` says otherwise (it flips when there is no room); 16rem wide at most. */
export function GlassTooltipContent({ children, className = '', sideOffset = 10, collisionPadding = 8, ...rest }: GlassTooltipContentProps) {
  return (
    <TooltipContent
      // The glass around it does not picture it.
      data-glass-skip=""
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      render={
        <GlassCard
          {...SURFACE_CARD}
          className={`group/glass w-max max-w-[min(16rem,calc(100vw-1rem))] ${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[16px]'} px-3 py-1.5 text-[13px] leading-5 font-medium text-pretty overflow-visible! outline-none ${MOTION} ${className}`}
        />
      }
      {...rest}
    >
      {children}
    </TooltipContent>
  )
}

/** The keys that do the same (the tooltip's `shortcut`), written as the visitor's own keyboard has them. */
export function GlassTooltipShortcut({ className = '', ...rest }: { className?: string } & Omit<ComponentProps<typeof TooltipShortcut>, 'className' | 'render'>) {
  return <TooltipShortcut className={`ml-1.5 opacity-60 ${className}`} {...rest} />
}

export default GlassTooltip
