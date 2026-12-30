'use client'

// GlassMenubar — File, Edit, View along the top of an app: words in one body of glass, and under
// each its menu.
//
//   ( File  Edit  View )        press a word and the glass of its menu grows out of it; move along
//     | New      ⌘ N |          the bar and that same glass goes with you, from menu to menu, and
//     | Open…    ⌘ O |          is as large as each of them on the way
//
//   ( Menu ⌄ )                  no room for the words: one menu, with a submenu for each of them
//
//   <GlassMenubar aria-label="Editor">
//     <GlassMenubarMenu>
//       <GlassMenubarTrigger>File</GlassMenubarTrigger>
//       <GlassMenubarContent>
//         <GlassMenuItem shortcut="mod+n" onSelect={create}>New<GlassMenuShortcut /></GlassMenuItem>
//         <GlassMenuItem onSelect={open}>Open…</GlassMenuItem>
//       </GlassMenubarContent>
//     </GlassMenubarMenu>
//   </GlassMenubar>
//
// What stands in the menus are GlassMenu's own parts (glass-menu.tsx): items, checkboxes, radios,
// groups, submenus and shortcuts. The bar measures itself against what it stands in, and folds into
// one GlassMenu where its words do not fit: the same children, each menu a submenu of it.
// A shortcut in a menu is only written there: bind it with UI SDK's useShortcut. `controller`
// (createMenubarController) puts the focus on the bar, for F10.
// UI SDK's Menubar and Menu own the behaviour (one tab stop, the arrow keys along the bar and through
// the menus, typing to an item, the way of the pointer to a menu, focus, ARIA); the kit's engine owns
// the material. Needs @ui-sdk/core and @ui-sdk/react. Opened or changed with the keyboard, and under
// reduced motion, a menu is there at once. Without WebGL2 it is a plain frosted bar and lists.
// COPY VERBATIM. MIT, see LICENSE.

import { Menu, MenuTrigger, createMenuController, type MenuProps, type MenuSubProps } from '@ui-sdk/react/menu'
import { Menubar, type MenubarController } from '@ui-sdk/react/menubar'
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentProps, type HTMLAttributes, type ReactNode, type RefObject } from 'react'

import { getGlassEngine, stepSpring, type GlassTempo, type Spring } from './engine'
import { BUTTON_FALLBACK } from './glass-button'
import { GlassLayer, OFF_AS_ONE } from './glass-layer'
import { GlassMenu, GlassMenuContent, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger, GlassMenuTrigger, type GlassMenuContentProps } from './glass-menu'
import { fitWidth, FOCUS_INSIDE, giveWay, Glyph, SETTLE, useGoesAlong, FullWidth, isFit, noWider } from './glass-parts'
import { GlassPopupAnchor, GlassPopupContext, useGlassPopup, type GlassPopup, type GlassTrip } from './glass-popup'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'

export { createMenubarController } from '@ui-sdk/react/menubar'

export type GlassMenubarSize = 'sm' | 'md' | 'lg'

export type GlassMenubarProps = {
  /** A GlassMenubarMenu each. */
  children?: ReactNode
  /** 32, 40 or 48 px tall, as GlassButtonGroup. Default `md`. */
  size?: GlassMenubarSize
  /** The words of the one menu it folds into where there is no room. Default `Menu`. */
  menuLabel?: string
  /** Stops every menu from opening. The words can still be reached. Default false. */
  disabled?: boolean
  /** Whether the arrow keys go round from the last menu to the first. Default true. */
  loop?: boolean
  /** Puts the focus on the bar, or closes its menu, from outside: createMenubarController(). */
  controller?: MenubarController
  /** `quick`: a menu opens in 250 ms and shuts in 200, the same motion played faster. Default: the page's tempo (`setGlassTempo`), else `default`, the time it was made with. */
  tempo?: GlassTempo
  /** Which glass the bar is: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** On the room it stands in (`w-full` by default): the bar is as wide as its words, and folds where they do not fit in it. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

/** One menu of the bar: a GlassMenubarTrigger and a GlassMenubarContent. */
export type GlassMenubarMenuProps = MenuSubProps

export type GlassMenubarTriggerProps = {
  /** The word, or an icon with an `aria-label`. */
  children?: ReactNode
  className?: string
} & Omit<ComponentProps<typeof MenuTrigger>, 'children' | 'className' | 'render' | 'controller' | 'payload'>

export type GlassMenubarContentProps = Omit<GlassMenuContentProps, 'side'>

// Button Group's body, its items and their text at each size; and the one button it folds into.
// (`pad`: the room round the words, 1 px of it the glass's border. GlassNavigationMenu's bar is the same.)
export const MENUBAR_SIZES: Record<GlassMenubarSize, { pad: number; body: string; word: string; folded: string }> = {
  sm: { pad: 2, body: 'h-8 px-px', word: 'h-7 gap-1.5 px-3 text-[13px] [&_svg]:size-3.5', folded: 'h-8! gap-1.5! ps-4! pe-3! text-[13px]! [&_svg]:size-3.5!' },
  md: { pad: 4, body: 'h-10 px-[3px]', word: 'h-8 gap-2 px-3.5 text-sm [&_svg]:size-4', folded: 'h-10! gap-1.5! ps-5! pe-3.5! text-sm!' },
  lg: { pad: 4, body: 'h-12 px-[3px]', word: 'h-10 gap-2 px-4.5 text-[15px] [&_svg]:size-[18px]', folded: 'gap-1.5! ps-6! pe-4!' },
}

// ── The glass that goes along the bar ───────────────────────────────────────

/**
 * The one surface the menus of a bar share. UI SDK gives each menu a popup of its own; as one takes
 * over from another under the pointer, the first is gone at once and the next is there at once, with
 * its glass where the first one's was: it goes from there to its own box, each side on a spring that
 * keeps its speed when one has already moved on to the next.
 */
export function createJourney() {
  const sides: Spring[] = [0, 1, 2, 3].map(() => ({ x: 0, v: 0 }))
  /** The menu that is out; what stops its glass on the way. */
  let out: HTMLElement | null = null
  let stop: (() => void) | null = null
  /** A menu has just been left for another one. */
  let left = false
  /** Those that were left: each stands as it is until the next one has its own glass. (More than one where the pointer runs along the bar faster than a menu gets there.) */
  const leaving = new Set<GlassPopup>()
  const box = (): GlassTrip['at'] => ({ L: sides[0].x, T: sides[1].x, W: sides[2].x, H: sides[3].x })
  const goals = (el: HTMLElement) => {
    const r = el.getBoundingClientRect()
    return [r.left, r.top, r.width, r.height]
  }
  const clear = () => {
    for (const popup of leaving) popup.atOnce()
    leaving.clear()
  }
  return {
    /** The pointer has left this menu for another: its glass is the next one's from here. */
    leave: (popup: GlassPopup) => {
      if (!out || !getGlassEngine() || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      if (!stop) goals(out).forEach((x, i) => Object.assign(sides[i], { x, v: 0 }))
      stop?.()
      stop = null
      left = true
      leaving.add(popup)
      popup.keep(true)
      // (The other one opens in the same breath, or, refused, not at all: then this one goes as it always does.)
      queueMicrotask(() => {
        if (left) for (const popup of leaving) popup.keep(false)
        if (left) leaving.clear()
        left = false
      })
    },
    /** This one opens: does it take over? */
    enter: (popup: GlassPopup) => {
      const takes = left
      left = false
      leaving.delete(popup)
      if (takes) popup.atOnce()
      return takes
    },
    /** Once its glass is there, those before it go. (Not sooner: a menu that opens for the first time may take several frames to be drawn.) */
    ready: (popup: GlassPopup) =>
      popup.whenDrawn(() => {
        for (const before of leaving) {
          // (It may have been left itself by now: then it stands until the one after it is there.)
          if (before === popup) return
          leaving.delete(before)
          before.atOnce()
        }
      }),
    /** The menus are shut, and nothing comes after them. */
    clear,
    /** Its surface is on the page. (`fades`: what is on it fades up as it takes over; GlassNavigationMenu's does more.) */
    arrive: (el: HTMLElement, popup: GlassPopup, taken: boolean, fades = true) => {
      out = el
      const engine = taken ? getGlassEngine() : null
      if (engine) {
        const from = box()
        popup.setTrip({ from, at: from })
        if (fades) el.querySelector('[data-glass-list]')?.animate({ opacity: [0, 1] }, { duration: 150, easing: 'ease-out' })
        const release = engine.drive((dt) => {
          const to = goals(el)
          // (It is still being placed.)
          if (to[2] < 2) return true
          const moving = to.map((goal, i) => stepSpring(sides[i], goal, SETTLE, Math.min(dt, 1 / 30))).some(Boolean)
          popup.setTrip(moving ? { from, at: box() } : null)
          if (!moving) stop = null
          return moving
        })
        stop = release
      }
      const mine = stop
      return () => {
        if (mine && stop === mine) stop = null
        mine?.()
        popup.setTrip(null)
        if (out === el) out = null
      }
    },
  }
}

// ── The bar ─────────────────────────────────────────────────────────────────

type Bar = { size: GlassMenubarSize; folded: boolean; tempo?: GlassTempo; journey: ReturnType<typeof createJourney> }
const BarContext = createContext<Bar | null>(null)
const useBar = () => {
  const bar = useContext(BarContext)
  if (!bar) throw new Error('GlassMenubar’s parts stand in a <GlassMenubar>.')
  return bar
}

/**
 * Press a word, go on to another one, down to a command and let go: that runs it. (UI SDK hears this
 * only within the menu that was pressed. In the capture phase, so that this menu has not answered yet.)
 */
function pressThrough(bar: HTMLElement) {
  let end: (() => void) | null = null
  const press = (down: PointerEvent) => {
    const word = down.target instanceof Element ? down.target.closest('[aria-haspopup]') : null
    end?.()
    if (!word || word.closest('[role="menu"]') || down.button !== 0) return
    const up = (event: PointerEvent) => {
      end?.()
      if (event.type !== 'pointerup' || event.timeStamp - down.timeStamp < 200 || word.getAttribute('aria-expanded') === 'true') return
      const item = event.target instanceof Element ? event.target.closest<HTMLElement>('[role^="menuitem"]') : null
      if (item && !item.matches('[aria-haspopup],[aria-disabled="true"]') && bar.querySelector('[aria-expanded="true"]')) item.click()
    }
    end = () => {
      end = null
      window.removeEventListener('pointerup', up, true)
      window.removeEventListener('pointercancel', up, true)
    }
    window.addEventListener('pointerup', up, true)
    window.addEventListener('pointercancel', up, true)
  }
  bar.addEventListener('pointerdown', press)
  return () => {
    end?.()
    bar.removeEventListener('pointerdown', press)
  }
}

/** Whether the words have no room, measured before the first paint and again when the room or a word changes. Null until then. */
function useFold(room: RefObject<HTMLElement | null>, words: RefObject<HTMLElement | null>) {
  const [folded, setFolded] = useState<boolean | null>(null)
  // As wide as the words were when they last stood there.
  const width = useRef(0)
  const held = useRef(false)
  useLayoutEffect(() => {
    const el = room.current
    if (!el) return
    // What had the focus is gone: what stands in its place has it.
    if (held.current && !el.contains(document.activeElement)) el.querySelector<HTMLElement>('[aria-haspopup]:not([tabindex="-1"])')?.focus()
    const measure = () => {
      if (!el.clientWidth) return
      if (words.current) width.current = words.current.offsetWidth
      held.current = el.contains(document.activeElement)
      setFolded(width.current > el.clientWidth)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    if (words.current) observer.observe(words.current)
    return () => observer.disconnect()
  }, [room, words, folded])
  return [folded, width.current] as const
}

export function GlassMenubar({ children, size = 'md', menuLabel = 'Menu', disabled = false, loop, controller, tempo, surface, className = '', 'aria-label': label = 'Main menu', ...rest }: GlassMenubarProps) {
  const room = useRef<HTMLDivElement>(null)
  const words = useRef<HTMLDivElement>(null)
  const [folded, full] = useFold(room, words)
  const [journey] = useState(createJourney)
  const bar = useMemo(() => ({ size, folded: !!folded, tempo, journey }), [size, folded, tempo, journey])
  const glass = useGlassSurface(surface, DEFAULT_SURFACE)
  const width = `${fitWidth(className) ? '' : 'w-full'} ${noWider(className)}`
  useEffect(() => (folded === false && words.current ? pressThrough(words.current) : undefined), [folded])
  return (
    // (Until it is measured nothing past its end shows, or widens the page.)
    <div ref={room} className={`min-w-0 ${isFit(className) ? 'grid grid-cols-[minmax(0,1fr)] justify-items-start' : 'flex'} items-start ${folded === null ? 'overflow-x-clip' : ''} ${width} ${className}`} {...rest}>
      {folded && isFit(className) && <FullWidth of={full} />}
      <BarContext.Provider value={bar}>
        {folded ? (
          <GlassMenu loop={loop} tempo={tempo} surface={surface}>
            <GlassMenuTrigger disabled={disabled} className={MENUBAR_SIZES[size].folded}>
              {menuLabel}
              <Glyph name="chevron-down" className="opacity-60" />
            </GlassMenuTrigger>
            <GlassMenuContent>{children}</GlassMenuContent>
          </GlassMenu>
        ) : (
          <Menubar
            ref={words}
            aria-label={label}
            disabled={disabled}
            loop={loop}
            controller={controller}
            data-glass-host=""
            className={`flex w-max shrink-0 ${OFF_AS_ONE} items-center rounded-full font-medium whitespace-nowrap select-none ${MENUBAR_SIZES[size].body} ${BUTTON_FALLBACK}`}
          >
            {/* The glass layer must be the host's first child. It holds still: a menu hangs from it. */}
            <GlassLayer surface={glass} swell={false} />
            {children}
          </Menubar>
        )}
      </BarContext.Provider>
    </div>
  )
}

/** One menu: in the bar with the glass they all share, or a submenu where the bar has folded. */
export function GlassMenubarMenu(props: GlassMenubarMenuProps) {
  return useBar().folded ? <GlassMenuSub {...props} /> : <Word {...props} />
}

/** Whether the menu that opens has taken over from another. */
const Taken = createContext<RefObject<boolean> | null>(null)

function Word({ children, onOpenChange, ...options }: GlassMenubarMenuProps) {
  const { tempo, journey } = useBar()
  const popup = useGlassPopup({ opening: 'grow', tempo })
  const taken = useRef(false)
  const change: MenuProps['onOpenChange'] = (open, details) => {
    onOpenChange?.(open, details)
    // (With the keyboard they change at once, as every menu does.)
    const goes = !details.canceled && !(details.event instanceof KeyboardEvent)
    if (open) taken.current = goes && journey.enter(popup)
    else if (goes && details.reason === 'submenu-switch') journey.leave(popup)
    else if (!details.canceled) journey.clear()
  }
  return (
    <Menu {...useGoesAlong({ onOpenChange: change, ...options }, createMenuController)}>
      <GlassPopupContext.Provider value={popup}>
        <Taken.Provider value={taken}>{children}</Taken.Provider>
      </GlassPopupContext.Provider>
    </Menu>
  )
}

/** The word in the bar that opens its menu. */
export function GlassMenubarTrigger({ children, className = '', ...rest }: GlassMenubarTriggerProps) {
  const { size, folded } = useBar()
  const popup = useContext(GlassPopupContext)
  if (folded)
    return (
      <GlassMenuSubTrigger disabled={rest.disabled} aria-label={rest['aria-label']}>
        {children}
      </GlassMenuSubTrigger>
    )
  return (
    <MenuTrigger
      data-glass-pick=""
      className={`[:where(&)]:relative [:where(&)]:inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color] duration-150 hover:bg-current/10 data-[disabled]:cursor-not-allowed data-[disabled]:bg-transparent data-[disabled]:opacity-40 data-[open]:bg-current/10 [&_svg]:shrink-0 ${giveWay(className, MENUBAR_SIZES[size].word)} ${FOCUS_INSIDE} ${className}`}
      {...rest}
    >
      {/* The middle of it is the word's lower edge: there its menu grows out of, and covers no letter. */}
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-full">
        {popup && <GlassPopupAnchor popup={popup} bare />}
      </span>
      {children}
    </MenuTrigger>
  )
}

/** In a menu that has opened: says so to the others, and brings the glass over from the one before it. */
function Arrival({ popup }: { popup: GlassPopup }) {
  const { journey } = useBar()
  const taken = useContext(Taken)
  const ref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const el = ref.current?.parentElement
    if (el) return journey.arrive(el, popup, !!taken?.current)
  }, [journey, popup, taken])
  useEffect(() => journey.ready(popup), [journey, popup])
  return <span ref={ref} hidden />
}

/** The menu under its word, in line with the bar. Longer than the screen, it scrolls. */
export function GlassMenubarContent({ className = '', ...rest }: GlassMenubarContentProps) {
  const { size, folded } = useBar()
  const popup = useContext(GlassPopupContext)
  if (folded) return <GlassMenuSubContent className={className}>{rest.children}</GlassMenuSubContent>
  const { pad } = MENUBAR_SIZES[size]
  return <GlassMenuContent sideOffset={8 + pad} alignOffset={-pad} className={className} behind={popup && <Arrival popup={popup} />} {...rest} />
}

export default GlassMenubar
