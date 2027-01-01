'use client'

// GlassTooltip — a few words on a small pane of glass, beside the control they are about. Rest the
// pointer on the control, or reach it with Tab, and the pane grows out of it, a little past its
// size, then settled; leave, and it is gone in a quarter of the time. It names a button that is
// only an icon, or adds what the button's own label has no room for.
//
//   <GlassTooltip shortcut="mod+k">
//     <GlassTooltipTrigger asChild>
//       <GlassButton className="w-10 !px-0" aria-label="Search"><SearchIcon /></GlassButton>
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
// COPY VERBATIM. MIT, see LICENSE.

import { Tooltip, TooltipContent, TooltipShortcut, TooltipTrigger, createTooltipController, type TooltipProps } from '@ui-sdk/react/tooltip'
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'

import { GlassButton, type GlassButtonProps } from './glass-button'
import { GlassCard } from './glass-card'
import { giveWay, noWider, onlyChild, ownHeight, ownWidth, POP, useGoesAlong } from './glass-parts'
import { SURFACE_CARD } from './glass-surface'

export { createTooltipController }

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

export function GlassTooltip(props: GlassTooltipProps) {
  const own = useGoesAlong(props, createTooltipController)
  const { controller, delay = 600, onOpenChange } = own
  // (A menu of the right button takes the pointer: the control is never left, and its words would lie over the menu.)
  const menu = useRef(-Infinity)
  useEffect(() => {
    const shut = () => {
      menu.current = performance.now()
      if (controller.isOpen()) controller.close()
    }
    document.addEventListener('contextmenu', shut)
    return () => document.removeEventListener('contextmenu', shut)
  }, [controller])
  return (
    <Tooltip
      {...own}
      onOpenChange={(open, details) => {
        if (open && details.reason === 'trigger-hover' && performance.now() - menu.current < delay) return details.cancel()
        onOpenChange?.(open, details)
      }}
    />
  )
}

/** The control the words are about: a GlassButton, with its props. */
export function GlassTooltipTrigger({ children, asChild = false, className, material, size, icon, iconPosition, tint, pull, ...rest }: GlassTooltipTriggerProps) {
  if (asChild) return <TooltipTrigger render={onlyChild(children)} {...rest} />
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
          className={`group/glass ${giveWay(className, 'w-max px-3 py-1.5')} ${noWider(className, ownWidth(className) ? 'max-w-[calc(100vw-1rem)]' : 'max-w-[min(16rem,calc(100vw-1rem))]')} ${ownHeight(className) ? 'max-h-(--available-height)' : ''} ${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[16px]'} text-[13px] leading-5 font-medium text-pretty wrap-anywhere overflow-visible! outline-none ${POP} ${className}`}
        />
      }
      {...rest}
    >
      {children}
    </TooltipContent>
  )
}

/**
 * One tooltip for a whole list, where every trigger brings its words as its `payload` (a row's name, a date): it stands
 * beside the list, and its pane is in the page once one of them was reached.
 */
export function GlassTooltipShared({ controller }: { controller: ReturnType<typeof createTooltipController> }) {
  const [words, setWords] = useState<unknown>()
  // (What it is about may leave the page under the pointer, and tells nobody.)
  const about = useRef<EventTarget | null | undefined>(null)
  useEffect(() => {
    if (about.current instanceof Element && !about.current.isConnected && controller.isOpen()) controller.setOpen(false)
  })
  return (
    <GlassTooltip controller={controller} type="description" onOpenChange={(_, { event }) => void (about.current = event?.target)} onPayloadChange={(next, { event }) => {
      about.current = event?.target
      setWords(next)
    }}>
      {words ? <GlassTooltipContent>{words as string}</GlassTooltipContent> : null}
    </GlassTooltip>
  )
}

/** The keys that do the same (the tooltip's `shortcut`), written as the visitor's own keyboard has them. */
export function GlassTooltipShortcut({ className = '', ...rest }: { className?: string } & Omit<ComponentProps<typeof TooltipShortcut>, 'className' | 'render'>) {
  return <TooltipShortcut className={`ms-1.5 opacity-50 ${className}`} {...rest} />
}

export default GlassTooltip
