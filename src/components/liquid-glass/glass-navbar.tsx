'use client'

// GlassNavbar — the bar at the top of a site: its name, its links and what one comes to do, in one
// floating pill of glass that the page goes by under.
//
//   ( ◆ Wayfare      (Trips)  Places  Journal      Book )      at the top of the page, 56 px
//   ( ◆ Wayfare      (Trips)  Places  Journal      Book )      scrolled: 48 px, and frostier
//   ( ◆ Wayfare                                 Book  = )      no room for the links: they are in
//                                                              a sheet, pulled in by the two lines
//
//   <GlassNavbar>
//     <GlassNavbarBrand href="/"><Logo /> Wayfare</GlassNavbarBrand>
//     <GlassNavbarLinks>
//       <GlassNavbarLink href="/trips" current>Trips</GlassNavbarLink>
//       <GlassNavbarLink asChild><Link to="/places">Places</Link></GlassNavbarLink>
//     </GlassNavbarLinks>
//     <GlassNavbarActions>
//       <GlassNavbarAction variant="solid" asChild><a href="/book">Book</a></GlassNavbarAction>
//     </GlassNavbarActions>
//   </GlassNavbar>
//   <main id="main">…</main>
//
// Put it first in the page: it takes its own room there, and stays at the top of the window as the
// page goes by. `variant="bar"` is a strip from side to side, `hideOnScroll` takes it out of the way
// while the page is scrolled down. The current link lies under Tabs' highlight, which travels to the
// next one. The links are written once: under 768 px, and wherever they do not fit beside the name
// and the actions, they stand in a GlassSheet. What a link opens a panel for is GlassNavigationMenu,
// which stands in the bar in place of GlassNavbarLinks.
// Its first stop for Tab is a link past it, to the page's `<main id="main">` (`skipTo`). Give the page
// `scroll-pt-20`, so that what is jumped to does not end up under the bar.
// GlassSheet is UI SDK's Drawer: needs @ui-sdk/core and @ui-sdk/react. Under reduced motion it changes
// its size at once and only fades out of the way. Without WebGL2 it is a plain frosted bar.
// COPY VERBATIM. MIT, see LICENSE.

import { DrawerClose } from '@ui-sdk/react/drawer'
import { Children, cloneElement, createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type HTMLAttributes, type MouseEvent, type ReactElement, type ReactNode, type RefObject } from 'react'

import { getGlassEngine, stepSpring, type Spring } from './engine'
import { GlassCard, type GlassCardProps } from './glass-card'
import { followGlass, joined } from './glass-layer'
import { GlassLens } from './glass-lens'
import { FOCUS_INSIDE, SETTLE, TONE, giveWay, softButton, goesWith, STAYS, useScrolledDown, useStays, across, ownWidth, onlyChild } from './glass-parts'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from './glass-sheet'
import { GlassSoftButton } from './glass-soft-button'

export type GlassNavbarProps = {
  /** A GlassNavbarBrand, GlassNavbarLinks and GlassNavbarActions, any of them. */
  children?: ReactNode
  /** `pill` (default): it floats, 12 px from the edges. `bar`: a strip from side to side. */
  variant?: 'pill' | 'bar'
  /** It goes out of the way while the page is scrolled down, and is back on the way up. Default false. */
  hideOnScroll?: boolean
  /** Where the link past the bar goes: the address of the page's content. `null` leaves that link out. Default `#main`. */
  skipTo?: string | null
  /** The words of that link, seen when Tab reaches it. Default `Skip to content`. */
  skipLabel?: string
  /** On the whole of it: its width (66rem at most), its place (`fixed`, `top-14` under a banner), its layer (`z-*`). */
  className?: string
} & Pick<GlassCardProps, 'surface'> &
  Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

export type GlassNavbarBrandProps = {
  /** The site's mark and its name. */
  children?: ReactNode
  /** Put it on the single child element (a router's link) instead of an `<a>`. Default false. */
  asChild?: boolean
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'>

export type GlassNavbarLinksProps = {
  /** A GlassNavbarLink each. */
  children?: ReactNode
  /** What a screen reader calls the links. Default `Main`. */
  'aria-label'?: string
  /** The name of the button that brings the sheet, and the sheet's title. Default `Menu`. */
  menuLabel?: string
  /** The name of the button that closes it. Default `Close`. */
  closeLabel?: string
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

export type GlassNavbarLinkProps = {
  children?: ReactNode
  /** It is the page one is on: it lies under the highlight. Default false. */
  current?: boolean
  /** Put it on the single child element (a router's link) instead of an `<a>`. Default false. */
  asChild?: boolean
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'>

export type GlassNavbarActionsProps = { children?: ReactNode; className?: string } & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export type GlassNavbarActionProps = {
  children?: ReactNode
  /** `quiet` (default), a soft fill, or `solid`, the one thing the site is for. */
  variant?: 'quiet' | 'solid'
  /** Put it on the single child element (a link) instead of a `<button>`. Default false. */
  asChild?: boolean
  className?: string
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>

/** It pictures this much more of the page above and below itself, and reads from that as the page goes by. */
const SLACK = { y: 128, fixedWidth: true }
/** Scrolled this far (px) it is the smaller one; and past the second, more than its own height, it may go. */
const FROM = { small: 8, away: 80 }
/** How much of the material it is made of (GlassCard's `tintAmount`), at the top of the page and scrolled. */
const AMOUNT = [0.5, 1]
/**
 * 56 px, 48 scrolled, and the room at its ends with it, so that the 40 px controls keep the same
 * distance to its edge all round. `--glass-navbar` is how far along it is, 0–1.
 */
const SIZE = 'h-[calc(56px-8px*var(--glass-navbar,0))]'
const ENDS = 'px-[calc(7px-4px*var(--glass-navbar,0))]'
/** Its corners, and its edge until the glass draws one. A strip is longer than the page is wide, so that its two ends are out of sight. */
const LOOK = {
  // A white bar over a white page has no edge without it, before the glass draws and where it never does: GlassCard's own look has none on a light page
  pill: 'rounded-full shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_8px_24px_rgb(0_0_0/0.08)] dark:shadow-none',
  bar: '-mx-6 rounded-none border-0! shadow-[0_0.5px_0_rgb(0_0_0/0.15)] dark:shadow-[0_0.5px_0_rgb(255_255_255/0.2)]',
}

/** The links in the middle of the bar, whatever is at its two ends. Without them the name has all the room that is left, and is cut where that is too little. */
const COLUMNS = 'grid h-full grid-cols-[1fr_auto_1fr_auto] items-center max-md:grid-cols-[minmax(0,1fr)_0_auto_auto] data-[folded]:grid-cols-[minmax(0,1fr)_0_auto_auto]'

/** The bar's own state, for its parts. `claim`: this link is the current one, until what it gives back is called. */
const Bar = createContext<{ claim: (id: string) => () => void } | null>(null)
/** In the sheet: closes it. In the bar itself: null. */
const InSheet = createContext<(() => void) | null>(null)

/** For a part that stands in a bar (GlassNavigationMenu): whether it does, and whether it is in the bar's sheet. */
export const useNavbar = () => ({ inBar: !!useContext(Bar), closeSheet: useContext(InSheet) })
/** What is seen where the links have room, and what is where they have none. */
export const WITH_ROOM = 'max-md:hidden in-data-[folded]:hidden'
const WITHOUT_ROOM = 'hidden! max-md:inline-flex! in-data-[folded]:inline-flex!'

// ── The bar ─────────────────────────────────────────────────────────────────

/** How far the page has gone by under it: 0 at the top, 1 scrolled, 2 past its own height. */
function useDepth(root: RefObject<HTMLElement | null>) {
  const [depth, setDepth] = useState(0)
  const hear = (at: number) => setDepth(at > FROM.away ? 2 : at > FROM.small ? 1 : 0)
  const down = useScrolledDown(root, true, hear)
  // (A page that comes back where it was left may have scrolled before anybody listened.)
  useLayoutEffect(() => {
    const bar = root.current
    for (let el = bar?.parentElement; bar && el; el = el.parentElement) if (el.scrollTop > 0 && !goesWith(bar, el)) return hear(el.scrollTop)
  }, [root])
  return { depth, down }
}

/** Its size and its frost go to where `small` says, on the engine's frame, and turn round from where they are. */
function useShrink(inside: RefObject<HTMLElement | null>, small: boolean) {
  const [amount, setAmount] = useState(AMOUNT[0])
  const spring = useRef<Spring>({ x: 0, v: 0 })
  useLayoutEffect(() => {
    const host = inside.current?.parentElement
    const at = spring.current
    const goal = small ? 1 : 0
    if (!host || (at.x === goal && !at.v)) return
    const write = () => {
      host.style.setProperty('--glass-navbar', at.x.toFixed(4))
      host.dispatchEvent(new Event('glass-measure'))
      // (In steps of a twentieth: each is a render of the glass, though not of what is on it.)
      setAmount(Math.round((AMOUNT[0] + (AMOUNT[1] - AMOUNT[0]) * at.x) * 20) / 20)
    }
    const land = () => {
      Object.assign(at, { x: goal, v: 0 })
      write()
    }
    const engine = getGlassEngine()
    if (!engine || matchMedia('(prefers-reduced-motion: reduce)').matches) return land()
    return engine.drive((dt) => {
      const moving = stepSpring(at, goal, SETTLE, Math.min(dt, 1 / 30))
      if (moving) write()
      else land()
      return moving
    })
  }, [inside, small])
  return amount
}

/** Whether what stands in the bar is wider than the bar. It is measured with all of it there: folded, the links say nothing about the room they need. */
function useFolded(row: RefObject<HTMLElement | null>, children: ReactNode) {
  const [folded, setFolded] = useState(false)
  const measure = useCallback(() => {
    const el = row.current
    if (!el?.clientWidth) return
    const was = el.hasAttribute('data-folded')
    el.removeAttribute('data-folded')
    // (What is pressed a little past its edge reaches 2 px past the bar's, and is no reason to fold.)
    // (Its parts are asked and not scrollWidth, which counts what stands out of them too: the number on a bell.)
    const { left, right } = el.getBoundingClientRect()
    const wide = [...el.children].some((part) => {
      const box = part.getBoundingClientRect()
      return box.width > 0 && (box.left < left - 2 || box.right > right + 2)
    })
    el.toggleAttribute('data-folded', was)
    setFolded(wide)
  }, [row])
  // (Out of sight, other links are no change of size.)
  useLayoutEffect(measure, [measure, children])
  useLayoutEffect(() => {
    const el = row.current
    if (!el) return
    const sizes = new ResizeObserver(measure)
    const watch = () => {
      sizes.disconnect()
      for (const part of [el, ...el.children]) sizes.observe(part)
    }
    watch()
    // (A part may come later than the bar: an action, once somebody has signed in.)
    const parts = new MutationObserver(watch)
    parts.observe(el, { childList: true })
    return () => {
      sizes.disconnect()
      parts.disconnect()
    }
  }, [row, measure])
  return folded
}

/** The glass and what is on it. (A part of its own, so that its size and its frost change without the page around it.) */
function Body({ small, variant, surface, children }: { small: boolean; variant: 'pill' | 'bar'; surface: GlassNavbarProps['surface']; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null)
  const amount = useShrink(row, small)
  const folded = useFolded(row, children)
  const [current, setCurrent] = useState<string | null>(null)
  const bar = useMemo(
    () => ({
      claim: (id: string) => {
        setCurrent(id)
        return () => setCurrent((is) => (is === id ? null : is))
      },
    }),
    [],
  )
  return (
    <GlassCard
      surface={surface}
      tintAmount={amount}
      slack={SLACK}
      // (Its frost before the glass draws, and where it never does: a popup's 16 px. A card's 3 are too few for text that goes by under words.)
      className={`${SIZE} ${ENDS} ${LOOK[variant]} [--glass-card-blur:16px]!`}
    >
      <GlassLens value={current} orientation="horizontal" options="[data-glass-navbar-link]" surface="hybrid" />
      <div ref={row} data-folded={folded ? '' : undefined} className={`${COLUMNS} ${variant === 'bar' ? 'mx-auto max-w-5xl px-6' : ''}`}>
        <Bar.Provider value={bar}>{children}</Bar.Provider>
      </div>
    </GlassCard>
  )
}

/** The link past the bar jumps by itself; this puts the focus there too, which not every browser does for what cannot have it. */
function goPast(to: string) {
  const content = document.getElementById(to.replace(/^#/, ''))
  if (!content) return
  if (!content.hasAttribute('tabindex')) Object.assign(content, { tabIndex: -1 }).style.outline = 'none'
  content.focus({ preventScroll: true })
}

export function GlassNavbar({ children, variant = 'pill', hideOnScroll = false, skipTo = '#main', skipLabel = 'Skip to content', surface, className = '', ...rest }: GlassNavbarProps) {
  const root = useRef<HTMLElement>(null)
  const { depth, down } = useDepth(root)
  useStays(root)
  const away = hideOnScroll && down && depth === 2
  // CSS takes it away and back, and the glass goes with it.
  useLayoutEffect(() => {
    if (root.current) followGlass(root.current)
  }, [away])

  const has = (what: string) => new RegExp(`(^|\\s)!?(${what})(-|\\s|$)`).test(className)
  // (`fixed`: it lies over the page and takes no room of it.)
  const over = has('fixed|absolute')
  const place = `${over ? 'inset-x-0' : has('relative|static') ? '' : 'sticky'} ${has('z') ? '' : 'z-40'} min-w-0 ${ownWidth(className) ? across(className) : 'w-full'}`
  // (On a phone 8 px from the edges, as the sheet is that its links are in.)
  const pill = `pointer-events-none mx-auto px-2 *:pointer-events-auto md:px-3 ${over || has('mt|m') ? '' : 'mt-[max(0.5rem,env(safe-area-inset-top))] md:mt-3'} ${has('top') ? '' : 'top-[max(0.5rem,env(safe-area-inset-top))] md:top-3'} ${has('max-w') ? '' : 'max-w-[66rem]'}`
  // (Cut at its top only once the glass draws: under a clip-path a CSS frost has no page behind it to blur.)
  const bar = `${has('top') ? '' : 'top-0'} has-[[data-glass-ready]]:[clip-path:inset(0_0_-6rem)]`
  return (
    <header
      ref={root}
      // No glass pictures it: it stands over the page, its own glass included.
      data-glass-skip=""
      // It is cut at its sides, or its glass, which is drawn a little past its edge, would widen the page.
      className={`h-14 overflow-x-clip ${place} ${variant === 'pill' ? pill : bar} ${className}`}
      {...rest}
    >
      {/* What goes out of the way, a little further than it is tall, shadow and all. It is there for whoever comes to it with Tab, and while something of it is open. (Not the header itself: where that is says which page goes by under it.) */}
      <div
        data-away={away ? '' : undefined}
        className={`relative [transition:translate_.25s_cubic-bezier(0.2,0.8,0.2,1)] motion-safe:data-away:not-has-[:focus-visible,[aria-expanded=true]]:-translate-y-[calc(100%+2.5rem)] motion-reduce:[transition:opacity_.15s_ease-out] motion-reduce:data-away:not-has-[:focus-visible,[aria-expanded=true]]:opacity-0 ${STAYS}`}
      >
        {skipTo !== null && (
          <a href={skipTo} onClick={() => goPast(skipTo)} className={`absolute start-2 top-2 z-10 flex h-10 items-center rounded-full px-4 text-sm font-semibold not-focus-visible:sr-only ${TONE.neutral.solid} ${FOCUS_INSIDE}`}>
            {skipLabel}
          </a>
        )}
        <Body small={depth > 0} variant={variant} surface={surface}>
          {children}
        </Body>
      </div>
    </header>
  )
}

// ── Its parts ───────────────────────────────────────────────────────────────

/** The look on the child of yours, or on an element of the bar's own. Both presses run. */
function put(own: ReactElement, asChild: boolean, children: ReactNode, props: Record<string, unknown> & { className: string; onClick?: (event: MouseEvent<HTMLAnchorElement & HTMLButtonElement>) => void }, inside: (words: ReactNode) => ReactNode) {
  const child = asChild ? onlyChild<{ className?: string; children?: ReactNode; onClick?: typeof props.onClick }>(children) : null
  if (!child) return cloneElement(own, props, inside(children))
  const press = child.props.onClick
  const { onClick } = props
  return cloneElement(
    child as ReactElement<Record<string, unknown>>,
    {
      ...props,
      className: `${props.className} ${child.props.className ?? ''}`,
      onClick: !press ? onClick : (event: Parameters<typeof press>[0]) => (press(event), onClick?.(event)),
      // (A link cannot be `disabled`: it says so, is out of reach, and goes nowhere.)
      ...(props.disabled ? { disabled: undefined, 'aria-disabled': true, tabIndex: -1, onClick: (event: MouseEvent) => event.preventDefault() } : undefined),
    },
    inside(child.props.children),
  )
}

const plain = (words: ReactNode) => words

/** The site's name, at the start: a link to its first page. */
export function GlassNavbarBrand({ children, asChild = false, className = '', ...rest }: GlassNavbarBrandProps) {
  return put(
    <a />,
    asChild,
    children,
    { ...(asChild ? undefined : { href: '/' }), ...rest, className: `col-start-1 row-start-1 ${giveWay(className, 'h-10 px-3')} [:where(&)]:inline-flex items-center justify-self-start gap-2 max-md:max-w-full in-data-[folded]:max-w-full rounded-full text-[15px] font-semibold whitespace-nowrap [&_svg]:size-5 [&_svg]:shrink-0 ${FOCUS_INSIDE} ${className}` },
    (words) => Children.map(joined(words), (word) => (typeof word === 'string' && word.trim() ? <span className="truncate">{word}</span> : word)),
  )
}

/** The sections of the site, in the middle; without room for them, in a sheet behind a button at the end. */
export function GlassNavbarLinks({ children, 'aria-label': label = 'Main', menuLabel, closeLabel, className = '', ...rest }: GlassNavbarLinksProps) {
  return (
    <>
      <nav aria-label={label} className={`col-start-2 row-start-1 mx-3 ${WITH_ROOM} ${className}`} {...rest}>
        <ul className="flex items-center gap-1">{children}</ul>
      </nav>
      <GlassNavbarMenu label={menuLabel} closeLabel={closeLabel}>
        <nav aria-label={label}>
          <ul className="flex flex-col gap-1">{children}</ul>
        </nav>
      </GlassNavbarMenu>
    </>
  )
}

/** A control of the bar is pressed 2 px past its edge too: 44 px for a thumb. */
const EDGE_ROOM = 'before:absolute before:-inset-0.5'

/** Two lines that turn into a cross. `under`: they lie where the sheet's own will be, and are lines while it is open only where the sheet does not cover them: it is 32rem wide at most. */
// The kit's glyphs have no such mark, and one path cannot turn into the other: each line is an element that moves
function Lines({ crossed, under = false }: { crossed: boolean; under?: boolean }) {
  const line = 'absolute inset-x-0 top-1/2 -mt-px h-0.5 rounded-full bg-current transition-[translate,rotate] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none'
  return (
    <span aria-hidden className="relative block size-[18px]">
      <span className={`${line} ${crossed ? `rotate-45 ${under ? 'min-[34rem]:-translate-y-[3.5px] min-[34rem]:rotate-0' : ''} motion-safe:starting:-translate-y-[3.5px] motion-safe:starting:rotate-0` : '-translate-y-[3.5px]'}`} />
      <span className={`${line} ${crossed ? `-rotate-45 ${under ? 'min-[34rem]:translate-y-[3.5px] min-[34rem]:rotate-0' : ''} motion-safe:starting:translate-y-[3.5px] motion-safe:starting:rotate-0` : 'translate-y-[3.5px]'}`} />
    </span>
  )
}

/** Where there is no room for the links: the button at the end of the bar, and the sheet that it brings. (GlassNavigationMenu's too.) */
export function GlassNavbarMenu({ children, label = 'Menu', closeLabel = 'Close' }: { children?: ReactNode; label?: string; closeLabel?: string }) {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  // There is room again: the button goes, and its sheet with it.
  useEffect(() => {
    const el = button.current
    if (!el) return
    const observer = new ResizeObserver(() => {
      if (!el.offsetWidth) setOpen(false)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  const close = useMemo(() => () => setOpen(false), [])
  return (
    <GlassSheet side="top" open={open} onOpenChange={setOpen}>
      <GlassSheetTrigger asChild>
        <GlassSoftButton ref={button} size="lg" variant="bare" iconOnly aria-label={label} className={`col-start-4 row-start-1 ms-1 ${EDGE_ROOM} ${WITHOUT_ROOM}`}>
          <Lines crossed={open} under />
        </GlassSoftButton>
      </GlassSheetTrigger>
      {/* (Its cross lies where the button of a bar on a phone is.) */}
      <GlassSheetContent className="gap-2! px-2! pt-2!">
        <div className="flex items-center justify-between ps-4">
          <GlassSheetTitle>{label}</GlassSheetTitle>
          <DrawerClose aria-label={closeLabel} data-glass-pick="" className={`${softButton('lg', 'bare', true)} ${EDGE_ROOM}`}>
            <Lines crossed={open} />
          </DrawerClose>
        </div>
        <GlassSheetBody className="mx-0! px-0!">
          <InSheet.Provider value={close}>{children}</InSheet.Provider>
        </GlassSheetBody>
      </GlassSheetContent>
    </GlassSheet>
  )
}

/** A row of the sheet. */
export const SHEET_ROW = `flex min-h-12 items-center gap-3 rounded-2xl px-4 py-2 text-[17px] leading-6 font-medium ${FOCUS_INSIDE}`

/** One section of the site. */
export function GlassNavbarLink(props: GlassNavbarLinkProps) {
  return (
    <li>
      <NavbarAnchor {...props} />
    </li>
  )
}

/** The link itself, without its place in a list: GlassNavigationMenu has one of its own. */
export function NavbarAnchor({ children, current = false, asChild = false, className = '', onClick, ...rest }: GlassNavbarLinkProps) {
  const id = useId()
  const bar = useContext(Bar)
  const close = useContext(InSheet)
  const claims = current && !close
  useLayoutEffect(() => (claims ? bar?.claim(id) : undefined), [claims, bar, id])

  const props = { ...rest, 'aria-current': current ? 'page' : undefined, onClick }
  return close
    ? put(
        <a />,
        asChild,
        children,
        {
          ...props,
          'data-glass-item': '',
          onClick: (event) => {
            onClick?.(event)
            // (Opened in a tab of its own, it leaves this page as it is.)
            if (!event.metaKey && !event.ctrlKey && !event.shiftKey) close()
          },
          className: `${SHEET_ROW} transition-[background-color] duration-150 hover:bg-current/10 aria-[current]:bg-current/10 aria-[current]:font-semibold ${className}`,
        },
        plain,
      )
    : put(
        <a />,
        asChild,
        children,
        {
          ...props,
          'data-glass-navbar-link': '',
          className: `[:where(&)]:relative ${giveWay(className, 'h-10 px-4')} [:where(&)]:inline-flex items-center rounded-full text-sm font-semibold whitespace-nowrap select-none ${FOCUS_INSIDE} ${className}`,
        },
        (words) => (
          <>
            {current && <span aria-hidden data-glass-highlight="" className="absolute inset-0 rounded-full bg-black/[0.075] dark:bg-black/[0.34] [[data-glass-tone=light]_&]:bg-black/[0.075] [[data-glass-tone=dark]_&]:bg-black/[0.34] [[data-glass-moving]_&]:opacity-0" />}
            <span className="relative z-20">{words}</span>
          </>
        ),
      )
}

/** What one comes to do, at the end: GlassNavbarActions, an avatar. They stay in the bar on a phone: hide what has no room there with `max-md:hidden`. */
export function GlassNavbarActions({ children, className = '', ...rest }: GlassNavbarActionsProps) {
  return (
    <div className={`col-start-3 row-start-1 flex items-center gap-1 justify-self-end ${className}`} {...rest}>
      {children}
    </div>
  )
}

/** A button of the bar: GlassSoftButton's look at 40 px, since glass never lies on glass. */
export function GlassNavbarAction({ children, variant = 'quiet', asChild = false, className = '', ...rest }: GlassNavbarActionProps) {
  return put(
    // GlassSoftButton's classes, for they go on your element or on this one (`put`)
    <button type="button" />,
    asChild,
    children,
    {
      ...rest,
      'data-glass-pick': '',
      // (Yours in place of its height and its room at the sides: the order of the classes would not say which one wins.)
      className: `${giveWay(className, softButton('lg', variant))} ${/(^|\s)!?px?-/.test(className) ? 'min-w-10' : ''} ${EDGE_ROOM} ${className}`,
    },
    plain,
  )
}

export default GlassNavbar
