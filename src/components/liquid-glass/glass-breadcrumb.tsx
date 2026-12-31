'use client'

// GlassBreadcrumb — where this page is: the levels above it, one link each, and the page itself last.
//
//   Trips  ›  Georgia  ›  Kazbegi  ›  Day 3        there is room for all of them
//   Trips  ›  (···)  ›  Day 3                      there is not: the middle folds into a menu
//
//   <GlassBreadcrumb>
//     <GlassBreadcrumbItem href="/trips" icon={<Map />}>Trips</GlassBreadcrumbItem>
//     <GlassBreadcrumbItem href="/trips/georgia">Georgia</GlassBreadcrumbItem>
//     <GlassBreadcrumbItem asChild><Link to="/trips/georgia/kazbegi">Kazbegi</Link></GlassBreadcrumbItem>
//     <GlassBreadcrumbItem>Day 3</GlassBreadcrumbItem>
//   </GlassBreadcrumb>
//
// The trail is as wide as what it stands in, and measures itself against that: the levels nearest the
// top fold first, the first and the last always stay, and a name with no room even then is cut short.
// `maxItems` folds the rest wherever there are more, room or not. The three dots are a GlassMenu:
// their glass grows into the list of what was folded, whose rows are the very same links.
// The trail is text to read, so it lies plain on the page. `variant="glass"` puts it in one clear
// body, as GlassButtonGroup does with its items, for a trail that stands over a picture or a map. The
// menu then grows out of the dots, and the body stays.
// There is no such part in UI SDK: the trail is the kit's own (a `nav` with a list, the last one
// marked `aria-current`); its menu is GlassMenu, which needs UI SDK's packages. Without WebGL2 the
// glass is a plain frosted pill. COPY VERBATIM. MIT, see LICENSE.

import { Children, Fragment, cloneElement, isValidElement, createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode, type RefObject } from 'react'

import { clamp } from './engine'
import { BUTTON_FALLBACK } from './glass-button'
import { GROUP_BODIES } from './glass-button-group'
import { GlassLayer } from './glass-layer'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from './glass-menu'
import { fitWidth, FOCUS, FullWidth, Glyph, INK, isFit, noWider, onlyChild, QUIET, QUIET_ON_GLASS } from './glass-parts'
import { GlassPopupAnchor, GlassPopupContext } from './glass-popup'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'
import { GlassSoftButton } from './glass-soft-button'

export type GlassBreadcrumbSize = 'sm' | 'md' | 'lg'

export type GlassBreadcrumbProps = {
  /** The levels, from the top down: a GlassBreadcrumbItem each. The last one is the page itself. */
  children?: ReactNode
  /** `plain` (default): words on the page. `glass`: the whole trail in one clear body. */
  variant?: 'plain' | 'glass'
  /** The height of a row, as Button Group's: 32, 40 or 48 px in glass, and its text. Default `md`. */
  size?: GlassBreadcrumbSize
  /** The most levels shown at once, the first and the last always among them (2 at least). The rest fold into the menu even where there is room. */
  maxItems?: number
  /** The accessible name of the three dots. Default `'Show more'`. */
  moreLabel?: string
  /** Which glass the body and the three dots are: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** On the trail: its width (`w-full` by default). */
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

export type GlassBreadcrumbItemProps = {
  children?: ReactNode
  /** An icon before the name (e.g. a Hugeicons icon). */
  icon?: ReactNode
  /** Render the level on the single child element (a router's `<Link>`) instead of an `<a>`. */
  asChild?: boolean
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'>

const sizes: Record<GlassBreadcrumbSize, { text: string; item: string; dots: string; more: number; edge: number }> = {
  // (`more`: the three dots with their margins and the chevron after them, in px: what folding costs before it gives any room back. `edge`: from the dots to the edge of the body around them.)
  sm: { text: 'text-[13px]', item: 'h-7 [&_svg]:size-3.5', dots: 'h-6! w-8!', more: 62, edge: 4 },
  md: { text: 'text-sm', item: 'h-8 [&_svg]:size-4', dots: 'h-7! w-9!', more: 66, edge: 6 },
  lg: { text: 'text-[15px]', item: 'h-10 [&_svg]:size-[18px]', dots: 'h-8! w-10!', more: 70, edge: 8 },
}

/** Where a level is drawn: in the row, or as a row of the menu it has folded into. */
type Place = { at: 'row' | 'menu'; current: boolean; size: GlassBreadcrumbSize; glass: boolean }
const PlaceContext = createContext<Place>({ at: 'row', current: false, size: 'md', glass: false })

/**
 * How many levels fold, counted from the second one down: `least` whatever the room, and past that
 * as many as it takes, by the width each has. `cut`: even so there is no room for the names left.
 */
function foldFor(widths: number[], room: number, more: number, least: number) {
  const width = (folded: number) => widths.reduce((sum, w, i) => (i > 0 && i <= folded ? sum : sum + w), folded ? more : 0)
  let folded = least
  while (folded < widths.length - 2 && width(folded) > room) folded++
  return { folded, cut: width(folded) > room, full: Math.ceil(width(0)) }
}

/** The levels that fold, measured: before the first paint, and again when the room or a name changes. `own`: it is as wide as its levels. */
function useFold(nav: RefObject<HTMLElement | null>, list: RefObject<HTMLElement | null>, more: number, least: number, own: boolean) {
  const [fit, setFit] = useState<ReturnType<typeof foldFor> | null>(null)
  const held = useRef(false)
  const measure = () => {
    if (!nav.current?.clientWidth || !list.current) return
    // Folded levels wait unseen beside the list, at their own width, so every one has a width to go by.
    const widths = [...nav.current.querySelectorAll<HTMLElement>('[data-crumb]')]
      .sort((a, b) => Number(a.dataset.crumb) - Number(b.dataset.crumb))
      .map((el) => {
        const name = el.querySelector<HTMLElement>('[data-crumb-name]')
        // (A name that is cut short is as wide as all of it. To the part of a px, as the trail around it is, or one as wide as its levels, `w-fit`, had no room for them.)
        return parseFloat(getComputedStyle(el).width) + (name ? name.scrollWidth - name.clientWidth : 0)
      })
    const body = list.current.parentElement
    // (As wide as its levels, the plain trail has the room by which it stands out too: its first level's. Without that it never had enough.)
    const around = body && body !== nav.current ? body.offsetWidth - list.current.offsetWidth : own ? parseFloat(getComputedStyle(list.current).marginInlineStart) : 0
    const next = foldFor(widths, parseFloat(getComputedStyle(nav.current).width) - around + 0.1, more, least)
    next.full = Math.ceil(next.full + around)
    held.current = nav.current.contains(document.activeElement)
    setFit((was) => (was?.folded === next.folded && was.cut === next.cut && was.full === next.full ? was : next))
  }
  // The level that had the focus has folded, or the dots have gone, and their menu: what stands there now has it, as in Toolbar.
  useLayoutEffect(() => {
    if (!held.current || document.activeElement !== document.body) return
    const there = fit?.folded ? '[aria-haspopup=menu]' : '[data-crumb]:not([data-crumb="0"]) :is(a[href],button)'
    list.current?.querySelector<HTMLElement>(there)?.focus()
  }, [list, fit])
  const latest = useRef(measure)
  latest.current = measure
  useLayoutEffect(() => latest.current())
  useEffect(() => {
    const observer = new ResizeObserver(() => latest.current())
    if (nav.current) observer.observe(nav.current)
    if (list.current) observer.observe(list.current)
    return () => observer.disconnect()
  }, [nav, list])
  return fit
}

/** The body of the `glass` variant. The menu has a glass of its own, so the trail stays while it is open. */
function Body({ surface, className, children }: { surface?: GlassSurface; className: string; children: ReactNode }) {
  const glass = useGlassSurface(surface, DEFAULT_SURFACE)
  return (
    <div data-glass-host="" className={`[:where(&)]:inline-flex max-w-full rounded-full font-medium ${BUTTON_FALLBACK} ${className}`}>
      {/* The glass layer must be the host's first child. It is a surface that holds choices: a press lights the glass around what is pressed, and not the whole trail. */}
      <GlassLayer surface={glass} swell={false} />
      {children}
    </div>
  )
}

/** Where the menu's glass comes out of the dots, which have none of their own in the body: their middle. */
function Anchor() {
  const popup = useContext(GlassPopupContext)
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      {popup && <GlassPopupAnchor popup={popup} bare />}
    </span>
  )
}

export function GlassBreadcrumb({ children, variant = 'plain', size = 'md', maxItems, moreLabel = 'Show more', surface, className = '', ...rest }: GlassBreadcrumbProps) {
  const nav = useRef<HTMLElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const s = sizes[size]
  const glass = variant === 'glass'
  const levels = levelsOf(children)
  const last = levels.length - 1
  const least = maxItems === undefined ? 0 : clamp(levels.length - Math.max(2, maxItems), 0, Math.max(0, last - 1))
  const fit = useFold(nav, list, s.more, least, isFit(className))
  const folded = clamp(fit?.folded ?? 0, least, Math.max(least, last - 1))
  const isFolded = (i: number) => i > 0 && i <= folded
  // (Its own state: a menu whose dots went, because there is room again, must not be open when they come back.)
  const [open, setOpen] = useState(false)
  if (open && !folded) setOpen(false)

  // (The dots are pressed a little past their edge too, for a finger: 42 px of 28.)
  const dots = `relative mx-1.5 before:absolute before:-inset-2 ${s.dots}`
  const chevron = <Glyph name="chevron-right" className="mx-0.5 size-3.5! opacity-60" />
  const level = (child: ReactNode, i: number, at: Place['at']) => (
    <PlaceContext.Provider key={i} value={{ at, current: i === last, size, glass }}>
      {child}
    </PlaceContext.Provider>
  )
  // (Around the dots alone: they come and go, each time with a menu of their own.)
  const menu = (inside: ReactNode) => (
    <GlassMenu key="more" surface={surface} open={open} onOpenChange={setOpen}>
      {inside}
    </GlassMenu>
  )
  const more = (
    <li key="more" className="flex shrink-0 items-center">
      {glass ? (
        <GlassMenuTrigger asChild>
          <GlassSoftButton size={size === 'lg' ? 'md' : 'sm'} variant="bare" iconOnly aria-label={moreLabel} className={`data-[open]:opacity-100 ${dots}`}>
            <Anchor />
            <Glyph name="more" />
          </GlassSoftButton>
        </GlassMenuTrigger>
      ) : (
        <GlassMenuTrigger aria-label={moreLabel} className={`px-0! ${dots}`}>
          <Glyph name="more" />
        </GlassMenuTrigger>
      )}
      {chevron}
      <GlassMenuContent sideOffset={glass ? 8 + s.edge : undefined}>{levels.map((child, i) => isFolded(i) && level(child, i, 'menu'))}</GlassMenuContent>
    </li>
  )
  const trail = (
    <ol ref={list} className={`flex min-w-0 items-center ${s.text} ${glass ? '' : '-ms-1.5 max-w-[calc(100%+0.375rem)]'}`}>
      {levels.map((child, i) =>
        isFolded(i) ? (
          i === 1 && menu(more)
        ) : (
          // (No room for the names left: the page's own gives way, and the first only past half of the trail.)
          <li key={i} data-crumb={i} className={`flex min-w-0 items-center ${i === last ? 'shrink-[9999]' : fit?.cut ? 'max-w-1/2' : ''}`}>
            {level(child, i, 'row')}
            {i < last && chevron}
          </li>
        ),
      )}
    </ol>
  )

  const width = `${fitWidth(className) ? '' : 'w-full'} ${noWider(className)}`
  return (
    // (Until it is measured nothing past its end shows, or widens the page.)
    <nav ref={nav} aria-label="Breadcrumb" className={`not-prose [:where(&)]:relative min-w-0 ${isFit(className) ? 'grid grid-cols-[minmax(0,1fr)] justify-items-start' : 'flex'} ${fit ? '' : 'overflow-x-clip'} ${width} ${className}`} {...rest}>
      {fit && isFit(className) && <FullWidth of={fit.full} />}
      {glass ? (
        <Body surface={surface} className={GROUP_BODIES[size].pad}>
          {trail}
        </Body>
      ) : (
        trail
      )}
      {folded > 0 && (
        <div aria-hidden className={`invisible absolute flex size-0 overflow-hidden ${glass ? 'font-medium' : ''} ${s.text}`}>
          {levels.map(
            (child, i) =>
              isFolded(i) && (
                <div key={i} data-crumb={i} className="flex shrink-0 items-center">
                  {level(child, i, 'row')}
                  {chevron}
                </div>
              ),
          )}
        </div>
      )}
    </nav>
  )
}

/** The levels, also those in a fragment (`{board && <>…</>}`). */
const levelsOf = (children: ReactNode): ReactNode[] => Children.toArray(children).flatMap((child) => (isValidElement<{ children?: ReactNode }>(child) && child.type === Fragment ? levelsOf(child.props.children) : [child]))

/** One level: a link with `href` (or your own, with `asChild`), plain words without. The last one is the page itself. */
export function GlassBreadcrumbItem({ children, icon, asChild = false, className = '', ...rest }: GlassBreadcrumbItemProps) {
  const { at, current, size, glass } = useContext(PlaceContext)
  const own = asChild ? onlyChild<{ className?: string; children?: ReactNode }>(children) : null
  const name = own ? own.props.children : children
  const link = own ?? (rest.href === undefined ? null : <a />)

  if (at === 'menu') {
    const row = (
      <>
        {icon}
        {name}
      </>
    )
    return link ? <GlassMenuItem asChild>{cloneElement(link, rest, row)}</GlassMenuItem> : <GlassMenuItem disabled>{row}</GlassMenuItem>
  }

  const ink = glass
    ? current ? '' : `${QUIET_ON_GLASS} ${link ? 'hover:opacity-100' : ''}`
    : current ? `font-medium ${INK}` : `${QUIET} ${link ? 'hover:text-neutral-900 dark:hover:text-white in-data-[glass-tone]:hover:text-inherit!' : ''}`
  return cloneElement(
    link ?? <span />,
    {
      ...rest,
      'aria-current': current ? 'page' : undefined,
      className: `[:where(&)]:inline-flex min-w-0 items-center gap-1.5 whitespace-nowrap transition-[color,opacity] duration-150 [&_svg]:shrink-0 rounded-full ${glass ? 'px-2.5' : 'px-1.5'} ${sizes[size].item} ${ink} ${FOCUS} ${own?.props.className ?? ''} ${className}`,
    } as Record<string, unknown>,
    icon,
    <span data-crumb-name="" className="truncate">
      {name}
    </span>,
  )
}

export default GlassBreadcrumb
