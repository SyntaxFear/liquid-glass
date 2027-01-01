'use client'

// GlassHotspot — a point on a picture that says more: a small button of glass right on the thing it is
// about, and a card beside it when it is pressed.
//
//   <GlassHotspots aria-label="The boat">
//     <img src="/boat.jpg" width={1200} height={800} alt="A sailing boat by the shore" className="w-full" />
//     <GlassHotspot x={42} y={30} label="Sail">
//       <GlassPopoverTitle>Sail</GlassPopoverTitle>
//       <GlassPopoverDescription>Cotton, sewn by hand in Batumi.</GlassPopoverDescription>
//     </GlassHotspot>
//   </GlassHotspots>
//
// `x` and `y` are the place in the box, in per cent from its left and its top, on a page of either way: a
// picture is not turned round. So let the picture fill the box uncut (`w-full`, and not `object-cover`), and
// give it its `width` and `height`, or the points stand in a heap until it is there. A point at the very edge
// keeps itself inside.
// Until it was opened once, a ring goes out from it now and then. What is on the card is yours: the parts
// of GlassPopover (Title, Description, Close) work in it. Without children it is a plain button with your `onClick`.
// The point is a GlassButton, the card GlassCard; UI SDK's Popover owns the place, the top layer, the focus,
// Escape and the press beside it. It needs @ui-sdk/core and @ui-sdk/react. Under reduced motion the ring
// stands still. Without WebGL2 both are plain and frosted. COPY VERBATIM. MIT, see LICENSE.

import { Popover, PopoverContent, PopoverTrigger, type PopoverProps } from '@ui-sdk/react/popover'
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'

import { GlassButton, type GlassButtonProps } from './glass-button'
import { GlassCard } from './glass-card'
import { Glyph, noWider, OPENED_ROOM, across, ownWidth, POP, TURNS } from './glass-parts'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { SURFACE_CARD } from './glass-surface'

export type GlassHotspotsProps = ComponentProps<'div'>

/** The box: the picture, and the points on it. As wide as its place. */
export function GlassHotspots({ className = '', ...rest }: GlassHotspotsProps) {
  return <div role="group" className={`[:where(&)]:relative isolate ${across(className)} ${noWider(className)} [&>img]:block ${className}`} {...rest} />
}

export type GlassHotspotProps = {
  /** From the left of the box, in per cent. */
  x: number
  /** From its top, in per cent. */
  y: number
  /** What is there: the name of the point and of its card. */
  label: string
  /** On the card. Without it the point is a button of its own, with your `onClick`. */
  children?: ReactNode
  /** In the point, in place of the plus: a number, a letter, an icon. */
  mark?: ReactNode
  /** Which side of the point the card stands on; it changes over where there is no room. Default `bottom`. */
  side?: 'top' | 'right' | 'bottom' | 'left'
  /** How the card lines up with the point. Default `center`. */
  align?: 'start' | 'center' | 'end'
  /** A ring goes out from it until it was opened once. Default true. */
  pulse?: boolean
  /** On the card: its width (`w-*`; 16rem by default). */
  cardClassName?: string
} & Pick<PopoverProps, 'open' | 'defaultOpen' | 'onOpenChange' | 'controller'> &
  Omit<GlassButtonProps, 'children' | 'size' | 'icon' | 'iconPosition' | 'asChild' | 'pull'>

const PULSE = '@keyframes glass-hotspot{0%{scale:.7;opacity:.7}45%,to{scale:1.5;opacity:0}}'
/** Where it is: with its whole button inside the box. (The button is 2rem.) */
const at = (share: number) => `clamp(1.25rem, ${Math.min(100, Math.max(0, share || 0))}%, 100% - 1.25rem)`

export function GlassHotspot({ x, y, label, children, mark, side = 'bottom', align = 'center', pulse = true, cardClassName = '', open, defaultOpen, onOpenChange, controller, className = '', ...rest }: GlassHotspotProps) {
  const [seen, setSeen] = useState(!!defaultOpen)
  // (Opened from outside, it was opened.)
  if (open && !seen) setSeen(true)
  const opens = children != null && children !== false
  // (On a phone there is room for the card on neither side of a point in the middle: there it stands under it.)
  const [under, setUnder] = useState(false)
  const measure = (el: HTMLDivElement) => {
    const look = () => {
      const at = el.parentElement?.closest<HTMLElement>('[data-glass-hotspot-card]'), from = place.current?.getBoundingClientRect()
      if (at && from) setUnder(Math.max(from.left, document.documentElement.clientWidth - from.right) < at.offsetWidth + 18)
    }
    look()
    // (Open from the start, the card is there before the point is; and a phone is turned.)
    const size = new ResizeObserver(look)
    size.observe(document.documentElement)
    return () => size.disconnect()
  }
  const place = useRef<HTMLDivElement>(null)
  // (Opened by a press somewhere else on the page, its picture may be out of sight. A page that opens its points by itself, one after the other, pulls nobody back to them.)
  const was = useRef(open)
  useEffect(() => {
    const at = open && !was.current && place.current?.getBoundingClientRect()
    was.current = open
    if (at && /^(click|key|pointer)/.test(window.event?.type ?? '') && (at.bottom < 0 || at.top > innerHeight)) place.current?.scrollIntoView({ block: 'center' })
  }, [open])
  // (Without WebGL2 a button is 10% white on a dark page. Here it lies on a picture, as bright as that is: it is as dark as a field.)
  const ground = (rest.material ?? 'clear') === 'clear' && !/(^|[\s:])!?bg-/.test(className) ? 'dark:not-data-glass-ready:bg-neutral-900/70' : ''
  const point = (
    <GlassButton
      size="sm"
      // (It marks a place: it does not leave it.)
      pull={false}
      aria-label={label}
      // (A finger needs more than it shows.)
      className={`group/point w-8 px-0! before:absolute before:-inset-[7px] before:rounded-full ${ground} ${className}`}
      {...rest}
    >
      {mark ?? <Glyph name="plus" className={`${TURNS} group-data-[open]/point:rotate-45`} />}
    </GlassButton>
  )
  return (
    <div ref={place} data-glass-hotspot="" className="group/spot absolute -mt-4 -ml-4 grid size-8 place-items-center" style={{ left: at(x), top: at(y) }}>
      {pulse && !seen && !rest.disabled && (
        <>
          <style href="glass-hotspot" precedence="default">
            {PULSE}
          </style>
          {/* kit-ok: a ring of light over a picture. (Not all of them at once.) */}
          <span aria-hidden data-glass-skip="" className="pointer-events-none absolute -inset-1.5 rounded-full bg-white opacity-40 group-has-[button[data-open]]/spot:hidden ring-1 ring-black/20 motion-safe:animate-[glass-hotspot_3s_ease-out_infinite]" style={{ animationDelay: `${-(((x * 7 + y * 13) % 30) / 10 || 0)}s` }} />
        </>
      )}
      {opens ? (
        <Popover
          {...{ open, defaultOpen, controller }}
          onOpenChange={(open, details) => {
            // (The second half of a double click on the point: it does not take the card back.)
            if (!open && details.reason === 'trigger-press' && (details.event as MouseEvent | undefined)?.detail === 2) return details.cancel()
            setSeen(true)
            onOpenChange?.(open, details)
          }}
        >
          <PopoverTrigger render={point} />
          <PopoverContent
            // (The glass around it does not picture it.)
            data-glass-skip=""
            aria-label={label}
            data-glass-hotspot-card=""
            side={under && (side === 'left' || side === 'right') ? 'bottom' : side}
            align={align}
            sideOffset={10}
            render={<GlassCard {...SURFACE_CARD} className={`group/glass fixed top-0 left-0 ${ownWidth(cardClassName) ? '' : 'w-64'} ${noWider(cardClassName, 'max-w-[calc(100vw-1rem)]')} ${OPENED_ROOM} rounded-[26px] text-start whitespace-normal text-[15px] leading-5 wrap-break-word overflow-visible! outline-none ${POP} ${cardClassName}`} />}
          >
            <div ref={measure} className={`flex max-h-[inherit] flex-col gap-3 overflow-x-hidden overflow-y-auto overscroll-contain rounded-[inherit] p-4 *:shrink-0 ${NO_BARS}`}>{children}</div>
            <GlassScrollBar />
          </PopoverContent>
        </Popover>
      ) : (
        point
      )}
    </div>
  )
}

export default GlassHotspot
