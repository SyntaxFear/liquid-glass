'use client'

// GlassSidebar — the navigation of an app, down its side: where one is, and everywhere else one can go.
//
//   | ◆  Harbour       |    folded    | ◆ |      the names go and the icons stay where they are;
//   |                  |              |   |      each says its name when the pointer rests on it
//   | (▣ Inbox      12)|              |(▣)|
//   |  ▢ Drafts        |              | ▢ |      the highlight lies on the page one is on, and
//   |  ▢ Trips       ⌄ |              | ▢ |      slides to the next one, a little past it, then settled
//   |      Lisbon      |              |   |
//   | (●) Ines Duarte  |              |(●)|
//
//   <GlassSidebarProvider>
//     <GlassSidebar>
//       <GlassSidebarHeader>…</GlassSidebarHeader>
//       <GlassSidebarContent>
//         <GlassSidebarGroup>
//           <GlassSidebarGroupLabel>Mail</GlassSidebarGroupLabel>
//           <GlassSidebarGroupContent>
//             <GlassSidebarMenu>
//               <GlassSidebarMenuItem>
//                 <GlassSidebarMenuButton href="/inbox" current><InboxIcon /> Inbox</GlassSidebarMenuButton>
//                 <GlassSidebarMenuBadge>12</GlassSidebarMenuBadge>
//               </GlassSidebarMenuItem>
//             </GlassSidebarMenu>
//           </GlassSidebarGroupContent>
//         </GlassSidebarGroup>
//       </GlassSidebarContent>
//       <GlassSidebarFooter>…</GlassSidebarFooter>
//       <GlassSidebarRail />
//     </GlassSidebar>
//     <GlassSidebarInset><GlassSidebarTrigger /> …the page</GlassSidebarInset>
//   </GlassSidebarProvider>
//
// The parts have the names of shadcn/ui's Sidebar, so an app moves over by its imports (its `isActive` is
// `current` here, as on every link of the kit). Begin each row with an icon or an avatar: folded, that
// is what is left of it. A group (`collapsible`) folds under its label, and an item under its row.
// The trigger, ⌘B, and the rail at its edge, pressed or dragged, fold it to 64 px; the provider
// remembers it in this browser, and a page from a server has it right from the first paint. Under
// 768 px it is a GlassSheet from the same side, which the trigger brings and a link puts away.
//
// It is a GlassPanel along the edge of the page, since it is read all day; `variant="glass"` is a
// GlassCard that floats 12 px from the edges, for an app whose picture goes on behind it. UI SDK's Drawer, Tooltip and Shortcuts are in it:
// needs @ui-sdk/core and @ui-sdk/react. Under reduced motion nothing slides. Without WebGL2 the glass
// is a plain frosted panel. COPY VERBATIM. MIT, see LICENSE.

import { useShortcut } from '@ui-sdk/react/shortcuts'
import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { Children, cloneElement, createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type HTMLAttributes, type MouseEvent, type PointerEvent, type ReactElement, type ReactNode, type Ref, type RefObject } from 'react'

import { FOLD_QUICK } from './glass-alert'
import { BUTTON_SQUARE, GlassButton } from './glass-button'
import { GlassCard } from './glass-card'
import { GlassCounter } from './glass-counter'
import { followGlass, joined } from './glass-layer'
import { slideMark } from './glass-listbox'
import { GlassPanel } from './glass-panel'
import { EASE, FOCUS_INSIDE, FRAMED, Glyph, LINE, onlyChild, across, ownWidth, QUIET, ROW_CORNERS, STAYS, STAYS_IN, TURNS, useStays, useValue, useWritten } from './glass-parts'
import { GlassPopupAnchor, GlassPopupContext } from './glass-popup'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from './glass-sheet'
import { GlassSoftButton } from './glass-soft-button'
import { GlassTooltip, GlassTooltipContent, createTooltipController } from './glass-tooltip'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

type Box = { children?: ReactNode; className?: string } & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export type GlassSidebarProviderProps = {
  /** Whether it is open and not folded to its icons: yours to keep, with `onOpenChange`. */
  open?: boolean
  /** Whether it is open at first, when this browser remembers nothing. Default true. */
  defaultOpen?: boolean
  /** Runs when it folds and unfolds. */
  onOpenChange?: (open: boolean) => void
  /** Remembers it in this browser under this name. `null` remembers nothing, and where `open` is yours nothing is read. Default `glass-sidebar`. */
  storageKey?: string | null
  /** The keys that fold and unfold it. `null` for none. Default `mod+b`: ⌘B, or Ctrl+B. */
  shortcut?: string | null
} & Box

export type GlassSidebarProps = {
  /** What a screen reader calls the sheet on a phone. Default `Sidebar`. */
  label?: string
  /** The side of the page it stands on. Default `start`. */
  side?: 'start' | 'end'
  /** `plain` (default): a panel along the edge of the page. `glass`: a card that floats 12 px from the edges. */
  variant?: 'plain' | 'glass'
  /** On the whole of it: its width open (`w-72`; 16rem by default). */
  className?: string
} & Omit<Box, 'className'>

type Folds = {
  /** It can be folded, by its label (a group) or its row (an item). Default false. */
  collapsible?: boolean
  /** Whether it is open: yours to keep, with `onOpenChange`. */
  open?: boolean
  /** Whether it is open at first. Default true for a group, false for an item. */
  defaultOpen?: boolean
  /** Runs when it opens and folds. */
  onOpenChange?: (open: boolean) => void
}

export type GlassSidebarGroupProps = Folds & Box
export type GlassSidebarMenuItemProps = Folds & { children?: ReactNode; className?: string } & Omit<HTMLAttributes<HTMLLIElement>, 'children' | 'className'>

export type GlassSidebarMenuButtonProps = {
  /** An icon (or a GlassAvatar), then its name. */
  children?: ReactNode
  /** Where it goes. Without one it is a `<button>`. */
  href?: string
  /** It is the page one is on: the highlight lies on it. Default false. */
  current?: boolean
  /** 40 px, or 48 for a row with an avatar and two lines. Default `md`. */
  size?: 'md' | 'lg'
  /** Its name beside the folded sidebar. Default: the text of the row. */
  tooltip?: string
  /** Put it on the single child element (a router's link) instead. Default false. */
  asChild?: boolean
  /** What a screen reader says, before the row's name, for the button that folds an item whose row is a link. Default `Toggle`. */
  toggleLabel?: string
  disabled?: boolean
  target?: string
  rel?: string
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

export type GlassSidebarMenuSubButtonProps = Pick<GlassSidebarMenuButtonProps, 'children' | 'href' | 'current' | 'asChild' | 'disabled' | 'target' | 'rel' | 'className'> & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

export type GlassSidebarTriggerProps = {
  /** An icon of yours in place of its own. */
  children?: ReactNode
  /** What a screen reader says for it. Default `Toggle sidebar`. */
  label?: string
  /** Put it on the single child element instead of a GlassButton of its own: a GlassSoftButton, where it stands on glass (in a GlassNavbar: in its GlassNavbarActions). Default false. */
  asChild?: boolean
  className?: string
} & Omit<HTMLAttributes<HTMLButtonElement>, 'children' | 'className'>

export type GlassSidebarRailProps = { /** Its name in the page, for a test or a script: it is for the pointer alone, and a screen reader has the trigger. Default `Toggle sidebar`. */ label?: string; className?: string } & Omit<HTMLAttributes<HTMLButtonElement>, 'children' | 'className'>

// ── What it remembers ───────────────────────────────────────────────────────

type Sidebar = {
  state: 'expanded' | 'collapsed'
  open: boolean
  setOpen: (open: boolean) => void
  /** On a phone: whether its sheet is there. */
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  /** Folds and unfolds it, or brings its sheet on a phone. */
  toggleSidebar: () => void
}
const SidebarContext = createContext<(Sidebar & { storageKey: string | null }) | null>(null)

const useAround = () => {
  const sidebar = useContext(SidebarContext)
  if (!sidebar) throw new Error('useGlassSidebar and GlassSidebar’s parts stand in a <GlassSidebarProvider>.')
  return sidebar
}
/** The sidebar around: its state, and what changes it. */
export const useGlassSidebar: () => Sidebar = useAround

const never = () => () => {}
/** What is kept in the browser: `open`, `folded`, or nothing (never asked, a private window). */
const read = (key: string | null) => {
  try {
    return key && localStorage.getItem(key)
  } catch {
    return null
  }
}
const keep = (key: string | null, open: boolean) => {
  try {
    if (key) localStorage.setItem(key, open ? 'open' : 'folded')
  } catch {}
}
/** Run by the browser as it reads the page, on the element it is written in: folded last time, it is folded from the first paint. */
const WAS = `try{var s=document.currentScript.parentNode,k=localStorage.getItem(s.dataset.glassSidebar);if(k)s.toggleAttribute('data-sidebar-folded',k==='folded')}catch(e){}`

const PHONE = '(width < 48rem)'
const onPhone = (listener: () => void) => {
  const media = matchMedia(PHONE)
  media.addEventListener('change', listener)
  return () => media.removeEventListener('change', listener)
}

export function GlassSidebarProvider({ children, open: given, defaultOpen = true, onOpenChange, storageKey = 'glass-sidebar', shortcut = 'mod+b', className = '', ...rest }: GlassSidebarProviderProps) {
  const kept = useSyncExternalStore(never, () => read(storageKey), () => null)
  // (What was chosen belongs to its key: another one begins with what is kept under it.)
  const [own, setOwn] = useState<{ key: string | null; open: boolean } | null>(null)
  const open = given ?? (own?.key === storageKey ? own.open : kept ? kept === 'open' : defaultOpen)
  const [openMobile, setOpenMobile] = useState(false)
  const isMobile = useSyncExternalStore(onPhone, () => matchMedia(PHONE).matches, () => false)
  // (On a wide window there is no sheet, and none waits for a narrow one.)
  if (openMobile && !isMobile) setOpenMobile(false)
  const told = useRef(onOpenChange)
  told.current = onOpenChange
  const setOpen = useCallback(
    (next: boolean) => {
      setOwn({ key: storageKey, open: next })
      told.current?.(next)
    },
    [storageKey],
  )
  // It is remembered once it is so: where `open` is yours, you may have said no.
  useEffect(() => {
    if (own) keep(storageKey, open)
  }, [own, open, storageKey])
  // (What is kept says nothing where `open` is yours: no script is to fold it by that.)
  const yours = given !== undefined
  const sidebar = useMemo(
    () => ({
      state: open ? ('expanded' as const) : ('collapsed' as const),
      open,
      setOpen,
      openMobile,
      setOpenMobile,
      isMobile,
      toggleSidebar: () => (isMobile ? setOpenMobile((was) => !was) : setOpen(!open)),
      storageKey: yours ? null : storageKey,
    }),
    [open, setOpen, openMobile, isMobile, yours, storageKey],
  )
  const root = useRef<HTMLDivElement>(null)
  // (In a text of yours ⌘B is bold. In a dialog it is that dialog's.)
  useShortcut(shortcut, sidebar.toggleSidebar, { layer: root, when: () => !(document.activeElement as HTMLElement | null)?.isContentEditable, description: 'Toggle sidebar' })
  return (
    <SidebarContext.Provider value={sidebar}>
      <div ref={root} className={`flex ${across(className)} ${/(^|\s)!?(min-)?h-/.test(className) ? '' : 'min-h-svh'} ${className}`} {...rest}>
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

// ── The panel ───────────────────────────────────────────────────────────────

/** Where the rows are drawn. `folded`: only their icons are seen. `arrive`: the highlight is here now. `tip`: the name beside the icon. */
type Place = { sheet: boolean; folded: boolean; arrive: (mark: HTMLElement | null) => void; tip: { controller: ReturnType<typeof createTooltipController>; about: (name: string) => void } }
const PlaceContext = createContext<Place | null>(null)
const usePlace = () => {
  const place = useContext(PlaceContext)
  if (!place) throw new Error('GlassSidebar’s parts stand in a <GlassSidebar>.')
  return place
}

/**
 * Its width, open and folded. The icons keep their place on the way: 12 px of room, then 11 px in a row
 * 40 px wide that is as wide as the panel lets it be. Glass has its 12 px from the edge besides.
 */
const WIDTH = { plain: { open: 'w-64', folded: 'data-[sidebar-folded]:w-16' }, glass: { open: 'w-67', folded: 'data-[sidebar-folded]:w-19' } }
/** What is not the icon of its row: it fades and is cut, and never wraps. */
const NAMES = 'in-data-[sidebar-folded]:opacity-0! transition-opacity duration-150'
/** The picture its glass has of the page is wide enough for the glass at both widths. */
const SLACK = { x: 200 }

/** The highlight goes from the row it was on to the one it is on now, as Listbox's does. Each row has its own, so a group that folds above takes it along. */
function useHighlight() {
  const last = useRef<{ mark: HTMLElement; slide?: Animation } | null>(null)
  return useCallback((mark: HTMLElement | null) => {
    const from = last.current
    if (!mark || from?.mark === mark) return
    last.current = { mark }
    if (!from?.mark.isConnected || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    last.current.slide = slideMark(mark, from.mark, from.slide)
  }, [])
}

export function GlassSidebar({ children, label = 'Sidebar', side = 'start', variant = 'plain', className = '', ...rest }: GlassSidebarProps) {
  const { open, openMobile, setOpenMobile, storageKey } = useAround()
  const root = useRef<HTMLDivElement>(null)
  // (What stays is the panel in it.)
  const panes = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    panes.current = root.current?.querySelector<HTMLElement>(':scope > .sticky') ?? null
  }, [variant])
  useStays(panes)
  const written = useWritten()
  const [controller] = useState(createTooltipController)
  const [name, about] = useState('')
  const tip = useMemo(() => ({ controller, about }), [controller])
  const [here, there] = [useHighlight(), useHighlight()]
  const panel = useMemo(() => ({ sheet: false, folded: !open, arrive: here, tip }), [open, here, tip])
  const sheet = useMemo(() => ({ sheet: true, folded: false, arrive: there, tip }), [there, tip])
  // CSS makes it wider and narrower, and the glass goes with it.
  useLayoutEffect(() => {
    if (root.current) followGlass(root.current)
  }, [open])

  const glass = variant === 'glass'
  const width = WIDTH[variant]
  const inside = `sticky flex flex-col ${STAYS}`
  return (
    <>
      <div
        ref={root}
        data-glass-sidebar={storageKey ?? ''}
        data-sidebar-folded={open ? undefined : ''}
        data-side={side}
        // (A script may have folded it before React came.)
        suppressHydrationWarning
        className={`group/sidebar [:where(&)]:relative shrink-0 transition-[width] max-md:hidden ${EASE} ${ownWidth(className) ? across(className) : width.open} ${width.folded} ${side === 'end' ? 'order-1' : ''} ${glass ? `py-3 ${side === 'end' ? 'pe-3' : 'ps-3'}` : ''} ${className}`}
        {...rest}
      >
        {written && storageKey && (
          // (html-ok: a line of this file's own; the name is read from the element, not written into the script.)
          <script dangerouslySetInnerHTML={{ __html: WAS }} />
        )}
        <PlaceContext.Provider value={panel}>
          {glass ? (
            // (Its frostier end: the quiet words read over any colour, on dark glass too. Without WebGL2 a popup's frost, as Navbar's.)
            <GlassCard slack={SLACK} tintAmount="tinted" className={`${inside} [--glass-card-blur:16px]! top-3 h-[calc(100svh-1.5rem)] max-h-full rounded-[26px]`}>
              {children}
            </GlassCard>
          ) : (
            // (No corners: three of its sides are the page's own. The line at the fourth is the panel's.)
            <GlassPanel slack={SLACK} className={`${inside} top-0 h-svh max-h-full rounded-none`}>{children}</GlassPanel>
          )}
        </PlaceContext.Provider>
        <GlassTooltip controller={controller} type="description" disabled={open} delay={200}>
          {name && (
            <GlassTooltipContent side={side === 'end' ? 'start' : 'end'} sideOffset={14}>
              {name}
            </GlassTooltipContent>
          )}
        </GlassTooltip>
      </div>
      <GlassSheet side={side} open={openMobile} onOpenChange={setOpenMobile}>
        <GlassSheetContent data-sidebar-sheet="" className="w-[min(20rem,calc(100%-3rem))]! gap-0! p-0!">
          <GlassSheetTitle className="sr-only">{label}</GlassSheetTitle>
          <PlaceContext.Provider value={sheet}>{children}</PlaceContext.Provider>
        </GlassSheetContent>
      </GlassSheet>
    </>
  )
}

/** At the top: the app's name, a switch between workspaces, a search. It stays while the rest scrolls. */
export function GlassSidebarHeader({ className = '', ...rest }: Box) {
  return <div className={`flex shrink-0 flex-col gap-2 overflow-clip p-3 ${className}`} {...rest} />
}

/** At the foot: who is signed in. It stays while the rest scrolls. */
export function GlassSidebarFooter({ className = '', ...rest }: Box) {
  return <div className={`mt-auto flex shrink-0 flex-col gap-2 overflow-clip p-3 ${className}`} {...rest} />
}

/** The links, a `<nav>` that scrolls when there are more than fit. Name it with `aria-label`. */
// No GlassScrollArea: the nav is itself what scrolls and what your class is on, and folded, 64 px leave no room for a thumb
export function GlassSidebarContent({ className = '', 'aria-label': label = 'Main', ...rest }: Box) {
  return (
    <>
      <nav aria-label={label} className={`flex min-h-0 flex-1 flex-col gap-3 overflow-x-clip overflow-y-auto px-3 py-1 ${STAYS_IN} ${NO_BARS} ${className}`} {...rest} />
      <GlassScrollBar className="in-data-[sidebar-folded]:hidden" />
    </>
  )
}

/** The page beside it, a `<main>`: it takes the room that is left. */
export function GlassSidebarInset({ className = '', ...rest }: Box) {
  // (What you place in it, a bar at its foot say, stands in it and not in the window.)
  const place = /(^|\s)!?(absolute|fixed|sticky)(\s|$)/.test(className) ? '' : 'relative'
  return <main className={`${place} min-w-0 flex-1 ${className}`} {...rest} />
}

// ── What folds in it ────────────────────────────────────────────────────────

type Fold = { id: string; collapsible: boolean; open: boolean; toggle: () => void }
const useFolds = ({ collapsible = false, open, defaultOpen, onOpenChange }: Folds, first: boolean): Fold => {
  const id = useId()
  const [is, set] = useValue(open, defaultOpen ?? first, onOpenChange)
  return useMemo(() => ({ id, collapsible, open: !collapsible || is, toggle: () => set(!is) }), [id, collapsible, is, set])
}

/** What a group or an item folds: Alert's `FOLD_QUICK`. It is cut only while it is on its way, or the highlight could not slide in or out of it. */
function Folding({ id, open, folded = false, children }: { id: string; open: boolean; /** In a folded sidebar, whatever it is itself. */ folded?: boolean; children: ReactNode }) {
  const shown = open && !folded
  const root = useRef<HTMLDivElement>(null)
  // The focus does not go with what folds: what folds it, before it in the page, has it.
  useLayoutEffect(() => {
    if (!shown && root.current?.contains(document.activeElement)) root.current.parentElement?.closest('li,[role=group]')?.querySelector<HTMLElement>('a[href],button')?.focus()
  }, [shown])
  const [moves, setMoves] = useState(false)
  const [was, setWas] = useState(shown)
  if (was !== shown) {
    setWas(shown)
    setMoves(true)
  }
  return (
    <div
      ref={root}
      id={id}
      data-folded={open ? undefined : ''}
      inert={!shown}
      // (Its words are there before all of its height is.)
      onTransitionEnd={(event) => event.target === event.currentTarget && event.propertyName !== 'opacity' && setMoves(false)}
      className={FOLD_QUICK}
    >
      <div className={`min-h-0 ${moves || !shown ? 'overflow-clip' : ''}`}>{children}</div>
    </div>
  )
}

const GroupContext = createContext<Fold & { label: string; name: (id?: string) => void }>({ id: '', label: '', name: () => {}, collapsible: false, open: true, toggle: () => {} })

/** Links that belong together, under a GlassSidebarGroupLabel. */
export function GlassSidebarGroup({ collapsible, open, defaultOpen, onOpenChange, children, className = '', ...rest }: GlassSidebarGroupProps) {
  const fold = useFolds({ collapsible, open, defaultOpen, onOpenChange }, true)
  // (Not every group has a label.)
  const [named, name] = useState<string>()
  const group = useMemo(() => ({ ...fold, label: `${fold.id}label`, name }), [fold])
  return (
    <GroupContext.Provider value={group}>
      <div role="group" aria-labelledby={named} className={`[:where(&)]:relative ${className}`} {...rest}>
        {children}
      </div>
    </GroupContext.Provider>
  )
}

/** The name of a group; a button that folds it, where the group is `collapsible`. Folded, the sidebar has a hairline in its place, which is still that button. */
export function GlassSidebarGroupLabel({ children, className = '', ...rest }: Box) {
  const { id, label: own, name, collapsible, open, toggle } = useContext(GroupContext)
  const label = rest.id ?? own
  useLayoutEffect(() => (name(label), () => name(undefined)), [name, label])
  const look = `[:where(&)]:relative flex h-8 w-full items-center ps-[11px] pe-3 text-start text-xs font-medium whitespace-nowrap ${className}`
  const words = <span className={`min-w-0 truncate ${QUIET} ${NAMES}`}>{children}</span>
  const line = <span aria-hidden className={`absolute inset-x-2 top-1/2 h-px opacity-0 transition-opacity duration-150 in-data-[sidebar-folded]:opacity-100 ${LINE}`} />
  if (!collapsible)
    return (
      <div id={label} className={look} {...rest}>
        {words}
        {line}
      </div>
    )
  // A row of the list that folds what is under it, with a row's look, and no button on it
  return (
    <button
      type="button"
      data-glass-item=""
      id={label}
      aria-expanded={open}
      aria-controls={id}
      className={`cursor-pointer ${ROW_CORNERS} transition-[background-color] duration-150 hover:bg-current/10 ${look} ${FOCUS_INSIDE}`}
      {...(rest as HTMLAttributes<HTMLButtonElement>)}
      onClick={(event) => {
        rest.onClick?.(event as never)
        toggle()
      }}
    >
      {words}
      <Glyph name="chevron-down" className={`ms-auto opacity-60 transition-[rotate,opacity] in-data-[sidebar-folded]:opacity-0 duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${open ? '' : '-rotate-90 rtl:rotate-90'}`} />
      {line}
    </button>
  )
}

/** What a group holds: a GlassSidebarMenu. */
export function GlassSidebarGroupContent({ children, ...rest }: Box) {
  const { id, open } = useContext(GroupContext)
  return (
    <Folding id={id} open={open}>
      <div {...rest}>{children}</div>
    </Folding>
  )
}

// ── Its rows ────────────────────────────────────────────────────────────────

const ItemContext = createContext<Fold & { holds: boolean; claim: () => () => void }>({ id: '', collapsible: false, open: true, toggle: () => {}, holds: false, claim: () => () => {} })

/** A list of links: a GlassSidebarMenuItem each. */
export function GlassSidebarMenu({ className = '', ...rest }: { className?: string } & Omit<HTMLAttributes<HTMLUListElement>, 'className'>) {
  return <ul className={`flex flex-col gap-0.5 ${className}`} {...rest} />
}

/** One of them: a GlassSidebarMenuButton, with a GlassSidebarMenuBadge and a GlassSidebarMenuSub where it has them. */
export function GlassSidebarMenuItem({ collapsible, open, defaultOpen, onOpenChange, className = '', ...rest }: GlassSidebarMenuItemProps) {
  const fold = useFolds({ collapsible, open, defaultOpen, onOpenChange }, false)
  // The page one is on is among its sub-links: folded, the highlight lies on the item itself.
  const [holds, setHolds] = useState(false)
  const claim = useCallback(() => (setHolds(true), () => setHolds(false)), [])
  const item = useMemo(() => ({ ...fold, holds, claim }), [fold, holds, claim])
  return (
    <ItemContext.Provider value={item}>
      <li className={`group/item [:where(&)]:relative ${className}`} {...rest} />
    </ItemContext.Provider>
  )
}

/** The highlight of a row, under it. Seen where `on`; on its way to another row it is that row's own. */
function Mark({ on, tall }: { on: boolean; tall: string }) {
  const { arrive } = usePlace()
  const mark = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    if (on) arrive(mark.current)
  }, [on, arrive])
  return <span ref={mark} aria-hidden data-sidebar-mark="" className={`pointer-events-none absolute inset-x-0 top-0 ${ROW_CORNERS} ${FRAMED} bg-current/10 ${tall} ${on ? '' : 'opacity-0'}`} />
}

/** Heights: 40 px beside a page, 44 in the sheet of a phone. (`size="lg"`: 48.) */
const TALL = { md: 'h-10 in-data-[sidebar-sheet]:h-11', lg: 'h-12', sub: 'h-8 in-data-[sidebar-sheet]:h-11' }
const ROW = `[:where(&)]:relative flex w-full cursor-pointer items-center overflow-clip ${ROW_CORNERS} text-start font-medium aria-[current]:font-semibold whitespace-nowrap select-none transition-[background-color] duration-150 not-aria-[current]:not-disabled:not-aria-disabled:hover:bg-current/10 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 [&_svg]:shrink-0 ${FOCUS_INSIDE}`

/** The words of a row in elements of their own, so that they can fade and be cut. */
const parted = (children: ReactNode) =>
  Children.map(joined(children), (child) =>
    typeof child === 'string' || typeof child === 'number' ? (
      typeof child === 'string' && !child.trim() ? null : (
        <span className="min-w-0 truncate">{child}</span>
      )
    ) : (
      child
    ),
  )

type RowProps = Record<string, unknown> & { asChild?: boolean; children?: ReactNode; href?: string; disabled?: boolean; className: string; ref?: Ref<HTMLElement>; onClick?: (event: MouseEvent<HTMLElement>) => void }

/** One row: your element, a link, or a button. `also`: another part's props for the same element (the tooltip's), whose handlers run too. */
function Row({ asChild, children, href, disabled, also, more, ...props }: RowProps & { also?: Record<string, unknown>; more?: ReactNode }) {
  const child = asChild ? onlyChild<Partial<RowProps>>(children) : null
  // A row of the list, where it goes nowhere: a row's look, and no button on it
  const own = child ?? (href === undefined ? <button type="button" disabled={disabled} /> : <a href={disabled ? undefined : href} />)
  const refs = [child?.props.ref, props.ref, also?.ref as RowProps['ref']]
  const ref = useCallback((el: HTMLElement | null) => {
    for (const one of refs) {
      if (typeof one === 'function') one(el)
      else if (one) one.current = el
    }
  }, refs)
  const all: Record<string, unknown> = { 'data-glass-item': '', ...also, ...props, ref, className: `${props.className} ${child?.props.className ?? ''}` }
  for (const name of new Set([...Object.keys(also ?? {}), 'onClick'])) {
    const heard = [child?.props[name], props[name], also?.[name]].filter((one) => typeof one === 'function')
    if (/^on[A-Z]/.test(name) && heard.length > 1) all[name] = (event: unknown) => heard.forEach((one) => one(event))
  }
  // (A link cannot be `disabled`: it says so, is out of reach, and goes nowhere.)
  if (disabled && (child || href !== undefined)) Object.assign(all, { 'aria-disabled': true, tabIndex: -1, onClick: (event: MouseEvent) => event.preventDefault() })
  return cloneElement(own as ReactElement<Record<string, unknown>>, all, parted(child ? child.props.children : children), more)
}

/** A link or a button. In an item that is `collapsible` a button folds what is under it; a link keeps to its page and has a button for that beside it. */
export function GlassSidebarMenuButton({ current, size = 'md', tooltip, toggleLabel = 'Toggle', className = '', onClick, ...rest }: GlassSidebarMenuButtonProps) {
  const id = useId()
  const { setOpen, setOpenMobile } = useGlassSidebar()
  const { sheet, folded, tip } = usePlace()
  const item = useContext(ItemContext)
  // (In a GlassMenu it is its trigger, and the glass of the menu grows out of it.)
  const popup = useContext(GlassPopupContext)
  const goes = rest.href !== undefined || !!rest.asChild
  const folds = item.collapsible && !goes
  const press = (event: MouseEvent<HTMLElement>) => {
    onClick?.(event)
    // (A button that says whether one is there, `current`, is a place too: your code goes to it.)
    if ((goes || (current !== undefined && !folds)) && sheet && !event.metaKey && !event.ctrlKey && !event.shiftKey) setOpenMobile(false)
    if (!folds || event.defaultPrevented) return
    // Folded, there is no room under it: the sidebar opens, with what it holds.
    if (folded) setOpen(true)
    if (!folded || !item.open) item.toggle()
  }
  const chevron = <Glyph name="chevron-down" className={`${folds ? 'opacity-60' : ''} ${TURNS} ${item.open ? '' : '-rotate-90 rtl:rotate-90'}`} />
  const look = `${ROW} ${TALL[size]} ${size === 'lg' ? 'gap-3 ps-1 pe-2 text-[15px]' : `gap-2.5 ps-[11px] text-[15px] in-data-[sidebar-sheet]:text-base [&>svg]:size-[18px] ${folds ? 'pe-3' : item.collapsible ? 'pe-9 group-has-data-[sidebar-badge]/item:pe-17' : 'pe-3 group-has-data-[sidebar-badge]/item:pe-11'}`} [&>:not(:first-child)]:transition-opacity [&>:not(:first-child)]:duration-150 in-data-[sidebar-folded]:pe-0! in-data-[sidebar-folded]:[&>:not(:first-child)]:opacity-0 ${className}`
  const props = { ...rest, id: rest.id ?? id, 'aria-current': current ? 'page' : undefined, ...(folds ? { 'aria-expanded': item.open && !folded, 'aria-controls': item.id } : undefined), onClick: press, className: look }
  const more = (
    <>
      {folds && <span className="ms-auto flex group-has-data-[sidebar-badge]/item:ps-8">{chevron}</span>}
      {popup && (
        <span aria-hidden className="pointer-events-none absolute! inset-0">
          <GlassPopupAnchor popup={popup} bare />
        </span>
      )}
    </>
  )
  return (
    <>
      <Mark on={!!current || (item.holds && (folded || !item.open))} tall={TALL[size]} />
      {sheet ? (
        <Row {...props} more={more} />
      ) : (
        <TooltipTrigger
          controller={tip.controller}
          onPointerEnter={(event: PointerEvent<HTMLElement>) => tip.about(tooltip ?? event.currentTarget.textContent ?? '')}
          onFocus={(event) => tip.about(tooltip ?? event.currentTarget.textContent ?? '')}
          // (The tooltip shows the name the row already has: a screen reader is not told it twice.)
          render={({ 'aria-describedby': _, type: __, ...own }: Record<string, unknown>) => <Row {...props} also={own} more={more} />}
        />
      )}
      {item.collapsible && goes && (
        <GlassSoftButton
          size={sheet ? 'md' : 'sm'}
          variant="bare"
          iconOnly
          id={`${id}more`}
          aria-label={toggleLabel}
          aria-labelledby={`${id}more ${rest.id ?? id}`}
          aria-expanded={item.open}
          aria-controls={item.id}
          onClick={item.toggle}
          className="absolute! end-1.5 top-1.5 transition-[scale,opacity,visibility]! before:absolute before:-inset-1! in-data-[sidebar-folded]:invisible in-data-[sidebar-folded]:opacity-0!"
        >
          {chevron}
        </GlassSoftButton>
      )}
    </>
  )
}

/** A count at the end of the row: how much is new there. Given as a number, it rolls to the next one (GlassCounter). Folded, it is a dot on the icon. */
export function GlassSidebarMenuBadge({ children, className = '', ...rest }: { children?: ReactNode; className?: string } & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'className'>) {
  const { collapsible } = useContext(ItemContext)
  return (
    <>
      <span data-sidebar-badge="" className={`pointer-events-none absolute top-0 flex h-10 items-center text-[13px] font-medium tabular-nums in-data-[sidebar-sheet]:h-11 in-data-[sidebar-sheet]:text-sm ${collapsible ? 'end-9' : 'end-3'} ${QUIET} ${NAMES} ${className}`} {...rest}>
        {typeof children === 'number' ? <GlassCounter value={children} follow /> : children}
      </span>
      <span aria-hidden className="pointer-events-none absolute start-[25px] top-2 size-2 rounded-full bg-[#0088ff] opacity-0 transition-opacity duration-150 in-data-[sidebar-folded]:opacity-100 dark:bg-[#0091ff]" />
    </>
  )
}

/** The links under an item, in line with its name: a GlassSidebarMenuSubItem each. */
export function GlassSidebarMenuSub({ className = '', ...rest }: { className?: string } & Omit<HTMLAttributes<HTMLUListElement>, 'className'>) {
  const { id, open } = useContext(ItemContext)
  const { folded } = usePlace()
  return (
    // (In a folded sidebar by CSS, so that it is right before a script has run.)
    <div className="in-data-[sidebar-folded]:[&>div]:grid-rows-[minmax(0,0fr)] in-data-[sidebar-folded]:[&>div]:opacity-0">
      <Folding id={id} open={open} folded={folded}>
        <ul className={`flex flex-col gap-0.5 pt-0.5 ${className}`} {...rest} />
      </Folding>
    </div>
  )
}

export function GlassSidebarMenuSubItem({ className = '', ...rest }: { className?: string } & Omit<HTMLAttributes<HTMLLIElement>, 'className'>) {
  return <li className={`[:where(&)]:relative ${className}`} {...rest} />
}

/** A link under an item: a GlassSidebarMenuButton without an icon, 32 px tall. */
export function GlassSidebarMenuSubButton({ current = false, className = '', onClick, ...rest }: GlassSidebarMenuSubButtonProps) {
  const { setOpenMobile } = useGlassSidebar()
  const { sheet, folded } = usePlace()
  const { open, claim } = useContext(ItemContext)
  useLayoutEffect(() => (current ? claim() : undefined), [current, claim])
  return (
    <>
      <Mark on={current && open && !folded} tall={TALL.sub} />
      <Row
        {...rest}
        aria-current={current ? 'page' : undefined}
        onClick={(event) => {
          onClick?.(event)
          if (sheet && !event.metaKey && !event.ctrlKey && !event.shiftKey) setOpenMobile(false)
        }}
        className={`${ROW} ${TALL.sub} ps-[39px] pe-3 text-[13px] in-data-[sidebar-sheet]:text-[15px] ${className}`}
      />
    </>
  )
}

// ── What folds the whole of it ──────────────────────────────────────────────

/** The button that folds and unfolds it, and brings the sheet on a phone: a GlassButton, 40 px round. It stands anywhere in the provider. */
export function GlassSidebarTrigger({ children, label = 'Toggle sidebar', asChild = false, className = '', onClick, ...rest }: GlassSidebarTriggerProps) {
  const { open, openMobile, isMobile, toggleSidebar } = useGlassSidebar()
  const props = {
    ...rest,
    'aria-label': label,
    'aria-expanded': isMobile ? openMobile : open,
    onClick: (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event)
      toggleSidebar()
    },
  }
  if (asChild) {
    const child = onlyChild<HTMLAttributes<HTMLButtonElement>>(children)
    const own = child.props
    return cloneElement(child, { ...props, 'aria-label': own['aria-label'] ?? label, className: `${own.className ?? ''} ${className}`, onClick: (event) => (own.onClick?.(event), props.onClick(event)) })
  }
  return (
    <GlassButton {...props} onClick={(event) => props.onClick(event as MouseEvent<HTMLButtonElement>)} className={`${BUTTON_SQUARE.md} ${className}`}>
      {children ?? (
        // The kit's glyphs have no sidebar
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="rtl:-scale-x-100">
          <path d="M6.5 4.5h11a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3M9.5 4.5v15" />
        </svg>
      )}
    </GlassButton>
  )
}

/** Drags the edge: the width under the hand is written on the element, and past the middle of its way it is the other state. */
function useDrag(rail: RefObject<HTMLElement | null>) {
  const { open, setOpen } = useGlassSidebar()
  /** `asked`: what it was told last. (Where `open` is yours you may say no, or later: it is not asked again on every move.) */
  const held = useRef<{ x: number; from: number; least: number; most: number; way: number; id: number; asked: boolean } | null>(null)
  /** It has been dragged, so the click that ends the press is not a press. */
  const moved = useRef(false)
  const end = () => {
    const side = rail.current?.closest<HTMLElement>('[data-glass-sidebar]')
    held.current = null
    if (!side) return
    // From where the hand left it, CSS brings it to the width it has.
    Object.assign(side.style, { width: '', transition: '' })
    followGlass(side)
  }
  // (Taken away, or grown into a phone's sheet, under the hand.)
  useEffect(() => end, [])
  return {
    moved,
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      const side = event.currentTarget.closest<HTMLElement>('[data-glass-sidebar]')
      moved.current = false
      if (event.button || !side || held.current) return
      event.currentTarget.setPointerCapture(event.pointerId)
      // What it measures in each state, read off the page: your class may say.
      const folded = side.hasAttribute('data-sidebar-folded')
      const from = side.offsetWidth
      side.style.transition = 'none'
      const [least, most] = [true, false].map((is) => (side.toggleAttribute('data-sidebar-folded', is), side.offsetWidth))
      side.toggleAttribute('data-sidebar-folded', folded)
      // (Measured once more as it is, or it would set off from the last one.)
      void side.offsetWidth
      side.style.transition = ''
      held.current = { x: event.clientX, from, least, most, id: event.pointerId, asked: open, way: (getComputedStyle(side).direction === 'rtl' ? -1 : 1) * (side.dataset.side === 'end' ? -1 : 1) }
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const hand = held.current
      const side = event.currentTarget.closest<HTMLElement>('[data-glass-sidebar]')
      if (!hand || !side || event.pointerId !== hand.id) return
      const by = (event.clientX - hand.x) * hand.way
      if (!moved.current && Math.abs(by) < 4) return
      moved.current = true
      const width = Math.min(hand.most, Math.max(hand.least, hand.from + by))
      Object.assign(side.style, { width: `${width}px`, transition: 'none' })
      followGlass(side)
      const next = width > (hand.least + hand.most) / 2
      if (next === hand.asked) return
      hand.asked = next
      setOpen(next)
    },
    onPointerUp: end,
    onPointerCancel: end,
  }
}

/** The strip along its inner edge: a press folds and unfolds it, and so does dragging it. Put it last in the GlassSidebar. */
export function GlassSidebarRail({ label = 'Toggle sidebar', className = '', onClick, ...rest }: GlassSidebarRailProps) {
  const rail = useRef<HTMLButtonElement>(null)
  const { toggleSidebar } = useGlassSidebar()
  const { sheet } = usePlace()
  const { moved, ...drag } = useDrag(rail)
  if (sheet) return null
  // An edge that is dragged, and no button to see
  return (
    <button
      ref={rail}
      type="button"
      data-drawer-no-drag=""
      data-carousel-no-drag=""
      // (For the pointer alone: the trigger is what the keyboard and a screen reader have.)
      tabIndex={-1}
      aria-hidden
      aria-label={label}
      onClick={(event) => {
        onClick?.(event)
        if (!moved.current) toggleSidebar()
      }}
      className={`absolute inset-y-0 z-20 w-4 cursor-ew-resize touch-none after:absolute after:inset-y-0 after:start-1/2 after:w-0.5 after:-translate-x-1/2 after:rounded-full after:transition-[background-color] after:duration-150 hover:after:bg-current/15 active:after:bg-[#0088ff] dark:active:after:bg-[#0091ff] group-data-[side=end]/sidebar:-start-2 group-data-[side=start]/sidebar:-end-2 rtl:after:translate-x-1/2 pointer-coarse:w-6 ${className}`}
      {...drag}
      {...rest}
    />
  )
}

export default GlassSidebar
