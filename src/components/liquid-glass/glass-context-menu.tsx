'use client'

// GlassContextMenu — the menu of the thing under the pointer. Press it with the right button and the
// glass grows out of that very point: it is thrown down (or up, where there is no room), swells into
// the menu and settles, on Menu's own spring; closing, it shrinks back into the point and is gone.
//
//   <GlassContextMenu>
//     <GlassContextMenuTrigger asChild>
//       <button>Itinerary.pdf</button>
//     </GlassContextMenuTrigger>
//     <GlassContextMenuContent>
//       <GlassMenuItem onSelect={open}>Open</GlassMenuItem>
//       <GlassMenuItem onSelect={rename}>Rename</GlassMenuItem>
//       <GlassMenuSeparator />
//       <GlassMenuItem destructive onSelect={remove}>Delete</GlassMenuItem>
//     </GlassContextMenuContent>
//   </GlassContextMenu>
//
// What stands in it are GlassMenu's own parts (glass-menu.tsx): items, checkboxes, radios, groups,
// submenus and shortcuts. A long press opens it on a touch screen, Shift+F10 or the menu key on what
// has the focus. The trigger is any area, or your own element with `asChild`; while its menu is out
// a soft wash lies on it, so one sees what the menu is about. In a list each row has a menu of its
// own: closed, it has no glass and costs next to nothing.
//
// A finger and a keyboard do not find a hidden menu by themselves: what it holds must be somewhere
// else too (a button with three dots, GlassMenu). UI SDK's Menu owns the behaviour (the press, the
// place, the keys, typing to an item, focus, ARIA); the kit's engine owns the material. Needs
// @ui-sdk/core and @ui-sdk/react. Under reduced motion it is there and gone at once. Without WebGL2
// it is a plain frosted list. COPY VERBATIM. MIT, see LICENSE.

import { MenuContextTrigger } from '@ui-sdk/react/menu'
import { useContext, useRef, type ComponentProps, type ReactNode } from 'react'

import { GlassMenu, GlassMenuContent, type GlassMenuContentProps, type GlassMenuProps } from './glass-menu'
import { FOCUS, onlyChild } from './glass-parts'
import { GlassPopupAnchor, GlassPopupContext } from './glass-popup'

export { createMenuController } from '@ui-sdk/react/menu'

/** GlassMenu's, `tempo` among them. (It has no button, so there is no glass to choose; and it is never a sheet.) */
export type GlassContextMenuProps = Omit<GlassMenuProps, 'surface' | 'presentation' | 'items' | 'itemShortcuts'>

export type GlassContextMenuTriggerProps = {
  children?: ReactNode
  /** Put it on the single child element (a row, a card, a link) instead of a `div` around it. Default false. */
  asChild?: boolean
  /** The browser's own menu opens there instead. Default false. */
  disabled?: boolean
  className?: string
} & Omit<ComponentProps<typeof MenuContextTrigger>, 'children' | 'className' | 'render'>

/** Its children are GlassMenu's parts. */
export type GlassContextMenuContentProps = Omit<GlassMenuContentProps, 'side' | 'align'>

export function GlassContextMenu(props: GlassContextMenuProps) {
  return <GlassMenu {...props} />
}

/**
 * The wash on what the menu is about, over everything in it, so it shows on a picture too; and on a
 * touch screen a long press opens the menu and selects no text. A GlassItem's own wash under the pointer
 * steps aside for it: there is one, not two.
 */
const TARGET =
  'after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-current/10 after:opacity-0 after:transition-opacity after:duration-150 data-[open]:after:opacity-100 data-[open]:[&_[data-glass-item-press]]:before:bg-transparent! pointer-coarse:select-none pointer-coarse:[-webkit-touch-callout:none]'

/** What the menu is about: an area, or your own element (`asChild`). Where nothing in it takes the focus, give it a `tabIndex={0}` for the keyboard. */
export function GlassContextMenuTrigger({ children, asChild = false, className = '', onContextMenu, ...rest }: GlassContextMenuTriggerProps) {
  const popup = useContext(GlassPopupContext)
  const was = useRef(false)
  const own = asChild ? onlyChild<{ className?: string }>(children) : undefined
  const place = /(^|\s)!?(absolute|fixed|sticky)(\s|$)/.test(`${own?.props.className ?? ''} ${className}`) ? '' : 'relative'
  return (
    <MenuContextTrigger
      render={own}
      onContextMenu={(event) => {
        onContextMenu?.(event)
        // Pressed somewhere else while it is out, it comes again from there.
        popup?.again()
      }}
      className={`${place} ${TARGET} ${FOCUS} ${className}`}
      {...rest}
      onTouchStart={(event) => {
        rest.onTouchStart?.(event)
        was.current = event.currentTarget.hasAttribute('data-open')
      }}
      onTouchEnd={(event) => {
        rest.onTouchEnd?.(event)
        // (The finger that held it open lifts: that is no press. In a dialog or a sheet its click would count as one beside the menu, and shut it.)
        if (!was.current && event.currentTarget.hasAttribute('data-open') && event.cancelable) event.preventDefault()
      }}
    >
      {own ? undefined : children}
    </MenuContextTrigger>
  )
}

/** The menu, at the point that was pressed: below it and after it, or on the other side where there is no room. Longer than the screen, it scrolls. */
export function GlassContextMenuContent({ className = '', sideOffset = 4, 'aria-label': label = 'Context menu', ...rest }: GlassContextMenuContentProps) {
  const popup = useContext(GlassPopupContext)
  return (
    <GlassMenuContent
      aria-label={label}
      sideOffset={sideOffset}
      className={className}
      behind={
        popup && (
          // The point, 48 px round it so the glass's edge is a menu's (its height says how deep that is). UI SDK writes where on the menu it lies.
          <span aria-hidden className="pointer-events-none absolute -top-6 -left-6 size-12 [translate:var(--transform-origin)]">
            <GlassPopupAnchor popup={popup} bare />
          </span>
        )
      }
      {...rest}
    />
  )
}

export default GlassContextMenu
