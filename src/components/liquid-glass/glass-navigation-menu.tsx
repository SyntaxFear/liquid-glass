'use client'

// GlassNavigationMenu — the links of a site, with a panel of glass behind some of them.
//
//   ( Travel ⌄   Learn ⌄   Prices )      rest on a word, or press it, and the glass of its panel grows
//     | ▢ Routes      | ~~~~~ |           out of it; move along the bar and that same glass goes with
//     |   Every line  | ~~~~~ |           you, from panel to panel, and is as large as each on the way
//     | ▢ Stations    | Spring|
//
//   <GlassNavigationMenu aria-label="Main">
//     <GlassNavigationMenuItem>
//       <GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger>
//       <GlassNavigationMenuContent className="w-[30rem] sm:grid-cols-2">
//         <GlassNavigationMenuLink href="/routes" icon={<RouteIcon />} description="Every line on one map">Routes</GlassNavigationMenuLink>
//         <GlassNavigationMenuCard href="/spring" media={<Picture />} description="Six trains, one ticket">Spring by rail</GlassNavigationMenuCard>
//       </GlassNavigationMenuContent>
//     </GlassNavigationMenuItem>
//     <GlassNavigationMenuItem>
//       <GlassNavigationMenuLink href="/prices">Prices</GlassNavigationMenuLink>
//     </GlassNavigationMenuItem>
//   </GlassNavigationMenu>
//
// Alone it is a bar of its own, Menubar's body. In a GlassNavbar it stands in place of
// GlassNavbarLinks and has no glass of its own; without room for its words its panels are lists in
// the bar's sheet, one under the other. What is in a panel are links, to places: commands are a
// GlassMenubar's. Without a script the words are links or open their panel by CSS, under the pointer
// or with Tab.
// UI SDK's Navigation Menu owns the behaviour (when a panel opens and closes, the safe way of the
// pointer to it, the keys, the focus, touch, ARIA); the kit's engine owns the material. Needs
// @ui-sdk/core and @ui-sdk/react. Opened or changed with the keyboard, and under reduced motion, a
// panel is there at once. Without WebGL2 it is a plain frosted bar and panels.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, createNavigationMenuController, type NavigationMenuProps } from '@ui-sdk/react/navigation-menu'
import { cloneElement, createContext, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type AnchorHTMLAttributes, type ComponentProps, type HTMLAttributes, type ReactNode, type RefObject } from 'react'

import { BUTTON_FALLBACK } from './glass-button'
import { GlassLayer } from './glass-layer'
import { MENU_SCROLLS } from './glass-menu'
import { MENUBAR_SIZES, createJourney } from './glass-menubar'
import { GlassNavbarMenu, NavbarAnchor, WITH_ROOM, useNavbar, type GlassNavbarLinksProps } from './glass-navbar'
import { FOCUS_INSIDE, giveWay, Glyph, LIST_SURFACE, noWider, ownWidth, QUIET_ON_GLASS, SLIDE, TURNS, Holding, useHold, useHoldsFocus, onlyChild } from './glass-parts'
import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup, type GlassPopup } from './glass-popup'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'
import { GlassScrollBar } from './glass-scroll-bar'
import { useSideFade } from './glass-side-fade'

export { createNavigationMenuController } from '@ui-sdk/react/navigation-menu'

/** UI SDK's options come with it: `value`, `defaultValue`, `onValueChange`, `delay`, `closeDelay`, `openOnHover`, `closeOnSelect`, `controller`. */
export type GlassNavigationMenuProps = {
  /** A GlassNavigationMenuItem each. */
  children?: ReactNode
  /** 32, 40 or 48 px tall, as GlassMenubar. In a GlassNavbar its words are that bar's. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** Which glass the bar is: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  className?: string
} & Pick<GlassNavbarLinksProps, 'menuLabel' | 'closeLabel'> &
  Omit<NavigationMenuProps, 'children' | 'className' | 'render' | 'orientation'>

export type GlassNavigationMenuItemProps = {
  /** A GlassNavigationMenuLink, or a GlassNavigationMenuTrigger and its GlassNavigationMenuContent. */
  children?: ReactNode
  /** What `value` calls it. */
  value?: string
  className?: string
} & Omit<HTMLAttributes<HTMLLIElement>, 'children' | 'className'>

export type GlassNavigationMenuTriggerProps = { children?: ReactNode; className?: string } & Omit<ComponentProps<typeof NavigationMenuTrigger>, 'children' | 'className' | 'render'>

export type GlassNavigationMenuContentProps = {
  /** GlassNavigationMenuLink, GlassNavigationMenuCard, or anything of yours. */
  children?: ReactNode
  /** On what is in the panel, a grid: its width (`w-[30rem]`) and its columns (`sm:grid-cols-2`). */
  className?: string
} & Omit<ComponentProps<typeof NavigationMenuContent>, 'children' | 'className' | 'render' | 'keepMounted' | 'hiddenUntilFound' | 'container'>

export type GlassNavigationMenuLinkProps = {
  /** Where it goes, in a word or two. */
  children?: ReactNode
  /** In a panel: an icon before it. */
  icon?: ReactNode
  /** In a panel: a line of text under it. */
  description?: ReactNode
  /** It is the page one is on. Default false. */
  current?: boolean
  /** Put it on the single child element (a router's link) instead of an `<a>`. Default false. */
  asChild?: boolean
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'>

export type GlassNavigationMenuCardProps = Omit<GlassNavigationMenuLinkProps, 'icon' | 'media'> & {
  /** What it shows over its name: a picture, some shapes of yours. */
  media?: ReactNode
}

// ── One glass for all the panels ────────────────────────────────────────────

/** How far (px) the contents of two panels slide as one gives way to the other, and how: the new one as every plain part of the kit moves, the old one gone sooner. */
const CROSS = { by: 12, in: SLIDE, out: { duration: 150, easing: 'cubic-bezier(0.23,1,0.32,1)' } }

type Panels = {
  /** The glass that goes along the bar, as Menubar's. */
  journey: ReturnType<typeof createJourney>
  popups: Map<string, GlassPopup>
  /** Whether the panel that opens has taken over from another, and what was in that one. */
  taken: RefObject<boolean>
  last: RefObject<HTMLElement | null>
}
const PanelsContext = createContext<Panels | null>(null)
/** Its size, where it is a bar of its own; null in a GlassNavbar. */
const BarContext = createContext<'sm' | 'md' | 'lg' | null>(null)
/** Its panel is around: not in the bar any more. */
const InPanel = createContext(false)
const ItemContext = createContext<{ popup: GlassPopup | null }>({ popup: null })

/** What was in the panel before leaves this one as a copy, on the way it goes; what is in this one comes from the other side. */
function cross(list: HTMLElement, inside: HTMLElement, before: HTMLElement, by: number) {
  inside.animate({ opacity: [0, 1], translate: [`${by}px 0`, '0 0'] }, CROSS.in)
  if (!before.isConnected) return
  const copy = before.cloneNode(true) as HTMLElement
  copy.inert = true
  copy.ariaHidden = 'true'
  for (const el of [copy, ...copy.querySelectorAll('[id]')]) el.removeAttribute('id')
  Object.assign(copy.style, { position: 'absolute', top: '0', left: '0', width: `${before.offsetWidth}px`, maxWidth: 'none' })
  list.append(copy)
  copy.animate({ opacity: [1, 0], translate: ['0 0', `${-by}px 0`] }, { ...CROSS.out, fill: 'forwards' }).onfinish = () => copy.remove()
}

/** In a panel that has opened: brings the glass over from the one before it. */
function Arrival({ popup }: { popup: GlassPopup }) {
  const panels = useContext(PanelsContext)
  const ref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const el = ref.current?.parentElement
    const list = el?.querySelector<HTMLElement>('[data-glass-list]')
    const inside = list?.firstElementChild as HTMLElement | null
    if (!panels || !el || !list || !inside) return
    const { journey, taken, last } = panels
    const before = last.current
    last.current = inside
    const stop = journey.arrive(el, popup, taken.current, false)
    if (taken.current && before && before !== inside) cross(list, inside, before, CROSS.by * (el.dataset.motion === 'from-start' ? -1 : 1) * (getComputedStyle(el).direction === 'rtl' ? -1 : 1))
    return stop
  }, [panels, popup])
  useEffect(() => panels?.journey.ready(popup), [panels, popup])
  return <span ref={ref} hidden />
}

// ── The bar ─────────────────────────────────────────────────────────────────

const byKey = (event: unknown) => event instanceof KeyboardEvent || (event instanceof MouseEvent && event.type === 'click' && event.detail === 0)

/**
 * As wide as its words, and no wider than its place: said by its most, which also holds where it stands at `left-1/2`.
 * With a width of yours of any kind (`max-w-md`, `sm:w-60`, `grow`) it is `fit`, round a track that may be nothing:
 * `w-max`, or words that count as its least, would hold the track of a grid around it open.
 */
const barWidth = (className: string) => {
  const has = (what: string) => new RegExp(`(^|\\s)([^\\s&*]*:)?!?(${what})`).test(className)
  const width = !has('(max-)?w-|size-|basis-|flex-|grow') ? 'w-full max-w-max' : `${ownWidth(className) || has('flex-1') ? '' : 'w-fit'} ${noWider(className)}`
  return `grid grid-cols-[minmax(0,max-content)] ${width}`
}

export function GlassNavigationMenu({ children, size = 'md', surface, menuLabel, closeLabel, className = '', value, defaultValue, onValueChange, controller, 'aria-label': label = 'Main', ...rest }: GlassNavigationMenuProps) {
  const { inBar } = useNavbar()
  const taken = useRef(false)
  const last = useRef<HTMLElement>(null)
  const [panels] = useState<Panels>(() => ({ journey: createJourney(), popups: new Map(), taken, last }))
  const at = useRef(value ?? defaultValue ?? null)
  if (value !== undefined) at.current = value
  const [change, hold] = useHoldsFocus<string | null, Parameters<NonNullable<NavigationMenuProps['onValueChange']>>[1]>((next, details) => {
    onValueChange?.(next, details)
    if (details.canceled) return
    const [from, to] = [at.current, next].map((one) => (one === null ? undefined : panels.popups.get(one)))
    if (value === undefined) at.current = next
    // Under the pointer it is one glass; with the keyboard they change at once, as every menu does.
    const goes = !!from && !!to && from !== to && !byKey(details.event)
    if (goes) panels.journey.leave(from)
    else panels.journey.clear()
    taken.current = goes && panels.journey.enter(to)
    // (As a panel goes UI SDK puts the focus on its word. Where nothing had it, nothing is to have it.)
    const word = document.activeElement as HTMLElement | null
    // (A word that was pressed or reached with the keys while another's panel is open keeps it.)
    if (from && to && from !== to && word?.closest('[data-slot=navigation-menu-trigger]')) queueMicrotask(() => word.focus({ preventScroll: true }))
    if (goes && document.activeElement === document.body) queueMicrotask(() => (document.activeElement as HTMLElement | null)?.blur())
  })
  const glass = useGlassSurface(surface, DEFAULT_SURFACE)
  // In a GlassNavbar that has no room for the words any more, none of their panels stays behind.
  const [own] = useState(createNavigationMenuController)
  const menu = controller ?? own
  const list = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const el = list.current
    if (!inBar || !el) return
    const observer = new ResizeObserver(() => {
      if (!el.offsetWidth) menu.close()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [inBar, menu])
  // (Narrower than its words, the bar scrolls sideways: they fade where there are more, over 72 px, or the fade could lie in the space between two words, where nobody sees it.)
  useSideFade(list, !inBar, 0, 72)
  const state = { value, defaultValue, onValueChange: change, controller: menu, 'aria-label': label }
  const words = <NavigationMenuList ref={list} className={`flex items-center ${inBar ? 'gap-1' : 'overflow-x-auto overflow-y-hidden rounded-full [scrollbar-width:none] [@media(scripting:none)]:overflow-visible'}`}>{children}</NavigationMenuList>

  if (inBar)
    return (
      <PanelsContext.Provider value={panels}>
        <NavigationMenu {...state} className={`col-start-2 row-start-1 mx-3 ${WITH_ROOM} ${className}`} {...rest}>
          <Holding value={hold}>{words}</Holding>
        </NavigationMenu>
        <GlassNavbarMenu label={menuLabel} closeLabel={closeLabel}>
          <nav aria-label={label}>
            <ul className="flex flex-col gap-1">{children}</ul>
          </nav>
        </GlassNavbarMenu>
      </PanelsContext.Provider>
    )
  return (
    <PanelsContext.Provider value={panels}>
      <BarContext.Provider value={size}>
        <NavigationMenu
          {...state}
          data-glass-host=""
          className={`${barWidth(className)} min-w-0 items-center rounded-full ${MENUBAR_SIZES[size].body} ${BUTTON_FALLBACK} ${className}`}
          {...rest}
        >
          {/* The glass layer must be the host's first child. It holds still: a panel hangs from it. */}
          <GlassLayer surface={glass} swell={false} />
          <Holding value={hold}>{words}</Holding>
        </NavigationMenu>
      </BarContext.Provider>
    </PanelsContext.Provider>
  )
}

/** One word of the bar: a link, or a trigger with its panel. */
export function GlassNavigationMenuItem({ value, className = '', ...rest }: GlassNavigationMenuItemProps) {
  const id = useId()
  const name = value ?? id
  const panels = useContext(PanelsContext)
  const { closeSheet } = useNavbar()
  const popup = useGlassPopup({ opening: 'grow' })
  useLayoutEffect(() => {
    if (closeSheet || !panels) return
    panels.popups.set(name, popup)
    return () => void panels.popups.delete(name)
  }, [closeSheet, panels, name, popup])
  const item = useMemo(() => ({ popup }), [popup])
  if (closeSheet) return <li className={className} {...rest} />
  return (
    <ItemContext.Provider value={item}>
      <NavigationMenuItem value={name} className={`group/word relative shrink-0 ${className}`} {...rest} />
    </ItemContext.Provider>
  )
}

/** A word in the bar: Menubar's at each size, or a link's of the GlassNavbar, which has no fill under the pointer, as Tabs'. */
const useWord = (className = '') => {
  const size = useContext(BarContext)
  return `relative inline-flex shrink-0 cursor-pointer items-center rounded-full whitespace-nowrap select-none transition-[background-color] duration-150 ${giveWay(className, size ? `font-medium hover:bg-current/10 ${MENUBAR_SIZES[size].word}` : 'h-10 gap-1.5 px-4 text-sm font-semibold')} ${FOCUS_INSIDE}`
}

/** The word that opens a panel: under the pointer, with a press, or with ↓. */
export function GlassNavigationMenuTrigger({ children, className = '', ...rest }: GlassNavigationMenuTriggerProps) {
  const { closeSheet } = useNavbar()
  const { popup } = useContext(ItemContext)
  const size = useContext(BarContext)
  const word = useWord(className)
  // In the sheet its links are in sight, under its name; those of a word that is off are not there either.
  if (closeSheet) return <p data-off={rest.disabled ? '' : undefined} className={`px-4 pt-4 pb-1 text-[13px] leading-5 font-medium ${rest.disabled ? 'opacity-40' : QUIET_ON_GLASS}`}>{children}</p>
  return (
    <NavigationMenuTrigger className={`group/open ${word} disabled:cursor-not-allowed disabled:bg-transparent disabled:opacity-40 data-[open]:bg-current/10 ${className}`} {...rest}>
      {/* The middle of it is the word's lower edge: there its panel grows out of, as Menubar's menus. */}
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-full">
        {popup && <GlassPopupAnchor popup={popup} bare />}
      </span>
      {children}
      <Glyph name="chevron-down" className={`-me-1 ${size === 'sm' ? 'size-3.5!' : 'size-4!'} opacity-60 ${TURNS} group-data-[open]/open:rotate-180`} />
    </NavigationMenuTrigger>
  )
}

const INSIDE = 'grid max-w-[calc(100vw-2rem)] gap-1'

/** The panel of a word, in line with the bar, or under the middle of its word in a GlassNavbar. It is as large as what is in it; longer than the screen, it scrolls. */
export function GlassNavigationMenuContent({ children, className = '', align, sideOffset, alignOffset, ...rest }: GlassNavigationMenuContentProps) {
  const { closeSheet } = useNavbar()
  const { popup } = useContext(ItemContext)
  const size = useContext(BarContext)
  const hold = useHold()
  if (closeSheet || !popup) return <div className="flex flex-col gap-1 [[data-off]+&]:hidden">{children}</div>
  const pad = size ? MENUBAR_SIZES[size].pad : 8
  const inside = (
    <InPanel.Provider value={true}>
      <div className={`${INSIDE} ${/(^|\s)!?(min-|max-)?w-/.test(className) ? '' : 'w-80'} ${className}`}>{children}</div>
    </InPanel.Provider>
  )
  return (
    <>
      <NavigationMenuContent data-glass-popup="" data-glass-skip="" align={align ?? (size ? 'start' : 'center')} sideOffset={sideOffset ?? 8 + pad} alignOffset={alignOffset ?? (size ? -pad : 0)} collisionPadding={8} className={`group/glass ${LIST_SURFACE} ${MENU_SCROLLS} p-2!`} {...rest}>
        <GlassPopupSurface popup={popup} />
        <Arrival popup={popup} />
        <div data-glass-list="" onFocusCapture={hold?.onFocusCapture} className="relative">
          {inside}
        </div>
        <GlassScrollBar />
      </NavigationMenuContent>
      {/* (Read by a browser without scripts alone, and never written by React in a page.) */}
      <noscript>
        <div className="absolute start-0 top-full z-10 hidden rounded-3xl border border-black/10 bg-white/90 p-2 text-[15px] text-neutral-900 backdrop-blur-xl group-focus-within/word:block group-hover/word:block dark:border-white/15 dark:bg-[#282828]/90 dark:text-white">{inside}</div>
      </noscript>
    </>
  )
}

// ── What is in a panel ──────────────────────────────────────────────────────

/** Your element or an `<a>`, as UI SDK's link: pressed, it closes the panel. */
function Anchor({ asChild, children, inside, current, className, row = false, ...rest }: Omit<GlassNavigationMenuLinkProps, 'icon' | 'description'> & { inside: (words: ReactNode) => ReactNode; /** A row of a panel, and no word of the bar. */ row?: boolean }) {
  const child = asChild ? onlyChild<{ children?: ReactNode }>(children) : <a />
  return (
    <NavigationMenuLink current={current} render={child} className={className} {...(row ? { 'data-glass-item': '' } : { 'data-glass-pick': '' })} {...rest}>
      {inside(asChild ? child.props.children : children)}
    </NavigationMenuLink>
  )
}

/** The child of yours with an icon before its words. */
const withIcon = (icon: ReactNode, asChild: boolean, children: ReactNode) => {
  if (!icon) return children
  const child = asChild ? onlyChild<{ children?: ReactNode }>(children) : null
  return child ? (
    cloneElement(child, undefined, icon, child.props.children)
  ) : (
    <>
      {icon}
      {children}
    </>
  )
}

/** A link: a word of the bar, or in a panel a row with its icon and a line of text. */
export function GlassNavigationMenuLink({ children, icon, description, current = false, asChild = false, className = '', ...rest }: GlassNavigationMenuLinkProps) {
  const { inBar, closeSheet } = useNavbar()
  const panel = useContext(InPanel)
  const word = useWord(className)
  if (closeSheet)
    return (
      <NavbarAnchor current={current} asChild={asChild} className={`[&>svg]:size-5 [&>svg]:shrink-0 ${className}`} {...rest}>
        {withIcon(icon, asChild, children)}
      </NavbarAnchor>
    )
  if (!panel && inBar)
    return (
      <NavigationMenuLink current={current} render={<NavbarAnchor current={current} asChild={asChild} className={className} {...rest} />}>
        {children}
      </NavigationMenuLink>
    )
  if (!panel) return <Anchor current={current} asChild={asChild} className={`${word} aria-[current]:bg-current/10 ${className}`} inside={(words) => words} {...rest}>{children}</Anchor>
  return (
    <Anchor
      row
      current={current}
      asChild={asChild}
      className={`flex min-h-12 items-start gap-3 rounded-2xl p-3 text-start transition-[background-color] duration-150 hover:bg-current/10 aria-[current]:bg-current/10 [&_svg]:shrink-0 ${description ? '' : 'items-center'} ${FOCUS_INSIDE} ${className}`}
      inside={(words) => (
        <>
          {icon && <span className={`grid shrink-0 place-items-center [&_svg]:size-5 ${description ? 'h-5' : ''}`}>{icon}</span>}
          <span className="min-w-0">
            <span className={`block text-[15px] leading-5 ${current ? 'font-semibold' : 'font-medium'}`}>{words}</span>
            {description && <span className="mt-0.5 block text-[13px] leading-[18px] text-pretty opacity-60">{description}</span>}
          </span>
        </>
      )}
      {...rest}
    >
      {children}
    </Anchor>
  )
}

/** FOCUS_INSIDE over what fills the card: an outline of its own would lie under the picture. */
const FOCUS_OVER = "outline-none after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-solid focus-visible:after:-outline-offset-2 focus-visible:after:outline-[#3291FF]"

/** What the panel is proud of: a picture, a name and a line of text, as tall as the links beside it. */
export function GlassNavigationMenuCard({ children, media, description, current = false, asChild = false, className = '', ...rest }: GlassNavigationMenuCardProps) {
  const { closeSheet } = useNavbar()
  if (closeSheet)
    return (
      <NavbarAnchor current={current} asChild={asChild} className={className} {...rest}>
        {children}
      </NavbarAnchor>
    )
  return (
    <Anchor
      current={current}
      asChild={asChild}
      className={`relative flex min-h-40 flex-col overflow-clip rounded-2xl bg-current/10 text-start transition-[background-color] duration-150 hover:bg-current/15 ${FOCUS_OVER} ${className}`}
      inside={(words) => (
        <>
          <span className="relative block min-h-20 flex-1 overflow-clip">{media}</span>
          <span className="block p-3">
            <span className={`block text-[15px] leading-5 ${current ? 'font-semibold' : 'font-medium'}`}>{words}</span>
            {description && <span className="mt-0.5 block text-[13px] leading-[18px] text-pretty opacity-60">{description}</span>}
          </span>
        </>
      )}
      {...rest}
    >
      {children}
    </Anchor>
  )
}

export default GlassNavigationMenu
