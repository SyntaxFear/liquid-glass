'use client'

// GlassPopover — a small surface its button unfolds into, right where the button is. The popover
// grows around the button (`over="edge"`: from its edge), thrown a little way by its own weight
// and coming up into place from below (`from="top"`: down from above),
// then settled. The button lets go of its label, its glass gives way to the card and the
// content fades up and comes into focus inside, moving with the glass. The light the press let in grows with it, and its shadow goes
// along. Closing is a calmer motion of its own: the content fades first, the surface slides back
// into the button, slowing as it lands, and the button's label comes back letter by letter
// (GlassPopup with `opening: 'morph'`, `glass-popup.tsx`).
//
//   <GlassPopover>
//     <GlassPopoverTrigger>Remind me</GlassPopoverTrigger>
//     <GlassPopoverContent>
//       <GlassPopoverTitle>Remind me</GlassPopoverTitle>
//       <GlassPopoverClose onClick={() => remind('1h')}>In an hour</GlassPopoverClose>
//       <GlassPopoverClose onClick={() => remind('tomorrow')}>Tomorrow morning</GlassPopoverClose>
//     </GlassPopoverContent>
//   </GlassPopover>
//
// UI SDK owns the behaviour (the top layer, positioning, focus, Escape, the outside press, ARIA);
// the kit's engine owns the material. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted panel.

import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger, createPopoverController, type PopoverProps } from '@ui-sdk/react/popover'
import { useContext, type ButtonHTMLAttributes, type ComponentProps, type ReactNode } from 'react'

import type { GlassTempo } from './engine'
import { AsOpen, giveWay, noWider, OPENED_ROOM, across, ownWidth, useGoesAlong, Holding, useHold, useHoldsFocus } from './glass-parts'
import { GlassPopupAnchor, GlassPopupContext, GlassPopupSurface, OVER_CENTER, OVER_EDGE, OVER_ROOM, spellLabel, useGlassPopup } from './glass-popup'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import type { GlassSurface } from './glass-surface'

export type GlassPopoverProps = PopoverProps & {
  /**
   * Which way the popover comes into place. `bottom` (default): the button is thrown up and the
   * popover comes up from below. `top`: the button is thrown down and it comes down from above.
   */
  from?: 'top' | 'bottom'
  /** `quick`: it opens in 250 ms and shuts in 200 (Emil Kowalski's timings for a list that opens), the same motion played faster. Default: the page's tempo (`setGlassTempo`), else `default`, the time it was made with. */
  tempo?: GlassTempo
  /** Which glass the control is made of: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
}

export type GlassPopoverTriggerProps = { children?: ReactNode; className?: string } & Omit<ComponentProps<typeof PopoverTrigger>, 'children' | 'className' | 'render'>

export type GlassPopoverContentProps = {
  children?: ReactNode
  className?: string
  /**
   * Where the popover lies over its button. `center` (default): around it, the button in its
   * middle. `edge`: from the button's own edge, growing away from it (see `side`).
   */
  over?: 'center' | 'edge'
  /** With `over="edge"`: which way the popover grows from its button, down (`bottom`) or up (`top`). It flips when there is no room. */
  side?: 'top' | 'bottom'
} & Omit<ComponentProps<typeof PopoverContent>, 'children' | 'className' | 'render' | 'side' | 'inline'>

export type GlassPopoverCloseProps = {
  /** `quiet`: a soft button in the popover's own tone. `solid`: the main action. */
  variant?: 'quiet' | 'solid'
  className?: string
} & Omit<ComponentProps<typeof PopoverClose>, 'className' | 'render'>

/**
 * The popover lies over its button, whatever the button's height: UI SDK keeps that height on the
 * content (`--anchor-height`). Edge on edge, it is pulled back by all of it, from whichever side
 * it landed on. Centred, by half of it and then by half of its own height. Always with a
 * transform: UI SDK places the box as if it had none, while a margin it would take for its own
 * error and undo the moment the button moves (a hover's swell), a button's height off.
 */
const OVER = {
  center: OVER_CENTER,
  edge: OVER_EDGE,
}

/**
 * Taller than the window, its content scrolls. Only then is it a box that scrolls: one cuts what stands out
 * over its edge, and a focus ring or the glass of a button of yours does.
 */
function scrollsWhenCut(list: HTMLElement | null) {
  if (!list) return
  const size = new ResizeObserver(() => list.toggleAttribute('data-cut', list.scrollHeight > list.clientHeight + 8))
  size.observe(list)
  return () => size.disconnect()
}

export function GlassPopover({ children, from = 'bottom', tempo, surface, ...options }: GlassPopoverProps) {
  const popup = useGlassPopup({ opening: 'morph', from, tempo, surface })
  const [change, hold] = useHoldsFocus(options.onOpenChange)
  return (
    <Popover {...useGoesAlong(options, createPopoverController)} onOpenChange={change}>
      <Holding value={hold}>
        <GlassPopupContext.Provider value={popup}>{children}</GlassPopupContext.Provider>
      </Holding>
    </Popover>
  )
}

/** The button that unfolds into the popover: Select's button, in Button's glass with its light and shadow. */
export function GlassPopoverTrigger({ children, className = '', ...rest }: GlassPopoverTriggerProps) {
  const popup = useContext(GlassPopupContext)
  return (
    <PopoverTrigger
      data-glass-host=""
      className={`${giveWay(className, 'h-12 px-5')} [:where(&)]:inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 text-[15px] font-medium whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0 ${className}`}
      {...rest}
    >
      {popup && <GlassPopupAnchor popup={popup} />}
      {/* One element: the label goes as the glass leaves, and its text comes back letter by letter. */}
      <span className="inline-flex items-center gap-[inherit] align-middle">{spellLabel(children)}</span>
    </PopoverTrigger>
  )
}

/** The popover, around its button (`over="edge"`: from its edge) and centred on it unless `align` says otherwise. Its children are yours. Pass `sideOffset` to place it yourself. */
export function GlassPopoverContent({ children, className = '', over = 'center', side = 'bottom', align = 'center', sideOffset, ...rest }: GlassPopoverContentProps) {
  const popup = useContext(GlassPopupContext)
  const hold = useHold()
  // (With less room of yours at the sides than the scroll box takes for its focus rings, it would reach out of the pane.)
  const thin = /(^|\s)!?px?-(0|px|[012]\.5|[12])(\s|$)/.test(className)
  return (
    <PopoverContent
      data-glass-popup=""
      data-glass-skip=""
      side={over === 'center' ? 'bottom' : side}
      align={align}
      sideOffset={sideOffset ?? 0}
      className={`group/glass flex ${ownWidth(className) ? across(className) : 'w-72 has-[[data-slot=calendar]:not([data-slot=popover-content]_[data-slot=popover-content]_*)]:w-min [[data-slot=popover-content]_&]:has-data-[slot=calendar]:w-min'} ${noWider(className, 'max-w-[calc(100vw-1rem)]')} flex-col [:where(&)]:text-start [:where(&)]:whitespace-normal rounded-[26px] ${/(^|\s)!?p-/.test(className) ? '' : 'p-4'} text-[15px] wrap-break-word text-neutral-900 outline-none dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${sideOffset === undefined ? `${OVER[over]} ${OVER_ROOM[over]}` : OPENED_ROOM} ${className}`}
      {...(rest['aria-label'] && { 'aria-labelledby': '' })}
      {...rest}
    >
      {({ open }) => (
        <>
          {popup && <GlassPopupSurface popup={popup} />}
          {/* A group or a menu of your own inside the popover is not this popover's anchor. */}
          <GlassPopupContext.Provider value={null}>
            <div ref={scrollsWhenCut} data-glass-list="" onFocusCapture={hold?.onFocusCapture} className={`flex min-h-0 flex-col gap-3 *:shrink-0 ${thin ? '' : 'data-cut:-mx-3 data-cut:px-3'} data-cut:overflow-x-hidden data-cut:overflow-y-auto data-cut:overscroll-contain ${NO_BARS}`}>
              <AsOpen open={open || !!rest.keepMounted}>{children}</AsOpen>
            </div>
            <GlassScrollBar />
          </GlassPopupContext.Provider>
        </>
      )}
    </PopoverContent>
  )
}

/** Names the popover (an `h2`). */
export function GlassPopoverTitle({ className = '', ...rest }: { className?: string } & Omit<ComponentProps<typeof PopoverTitle>, 'className' | 'render'>) {
  return <PopoverTitle className={`px-1 text-base font-semibold tracking-tight ${className}`} {...rest} />
}

/** Says what the popover is for (a `p`). */
export function GlassPopoverDescription({ className = '', ...rest }: { className?: string } & Omit<ComponentProps<typeof PopoverDescription>, 'className' | 'render'>) {
  return <PopoverDescription className={`-mt-2 px-1 text-sm leading-relaxed opacity-70 ${className}`} {...rest} />
}

/**
 * A button that closes the popover; `onClick` runs as it does. With `type="submit"` it submits the form around it
 * instead, and a `<form method="dialog">` closes the popover once it is valid.
 */
export function GlassPopoverClose({ variant = 'quiet', className = '', type, ...rest }: GlassPopoverCloseProps) {
  const look =
    variant === 'solid'
      ? 'bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 group-data-[glass-tone=light]/glass:bg-neutral-900 group-data-[glass-tone=light]/glass:text-white group-data-[glass-tone=light]/glass:hover:bg-neutral-800 group-data-[glass-tone=dark]/glass:bg-white group-data-[glass-tone=dark]/glass:text-neutral-900 group-data-[glass-tone=dark]/glass:hover:bg-neutral-200'
      : 'bg-current/10 hover:bg-current/15'
  const classes = `${giveWay(className, 'h-10 px-5')} [:where(&)]:inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold whitespace-nowrap outline-none transition-[background-color,scale] duration-150 select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 [&_svg]:size-4 [&_svg]:shrink-0 ${look} ${className}`
  // A press lights the surface where it lands, as a choice in a menu does.
  if (type === 'submit') return <button data-glass-pick="" type="submit" className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} />
  return <PopoverClose data-glass-pick="" className={classes} {...rest} />
}

export default GlassPopover
