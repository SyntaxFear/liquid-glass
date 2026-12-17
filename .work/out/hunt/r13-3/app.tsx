import { useEffect, useRef, useState } from 'react'
import { Link, Outlet, RouterProvider, createHashHistory, createRootRoute, createRoute, createRouter, useNavigate, useRouter, useRouterState } from '@tanstack/react-router'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNavbar, GlassNavbarActions, GlassNavbarAction, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassSidebar, GlassSidebarContent, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassNavigationMenu, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuTrigger, GlassNavigationMenuLink } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassBreadcrumb } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassTopLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

const W: any = window
export const wait = (n: number) => new Promise((r) => setTimeout(r, n))
const Q = new URLSearchParams(location.search)
const links = ['/', '/list', '/slow', '/things', '/wait']
const o = [{ value: 'all', label: 'All' }, { value: 'open', label: 'Open' }, { value: 'done', label: 'Done' }]
function Shell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname }), busy = useRouterState({ select: (s) => s.status === 'pending' }), go = useNavigate()
  W.go = (to: string) => go({ to }); W.toast = toast
  useEffect(() => { W.nav = (W.nav ?? 0) + 1 }, [pathname])
  return (
    <GlassSidebarProvider>
      <GlassSidebar className="w-56"><GlassSidebarContent aria-label="Side"><GlassSidebarMenu>{links.map((h) => <GlassSidebarMenuItem key={h}><GlassSidebarMenuButton asChild current={pathname === h}><Link to={h}>{'side ' + h}</Link></GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
      <div className="min-w-0 flex-1">
        <GlassTopLoadingBar loading={busy} />
        <GlassNavbar><GlassNavbarBrand asChild><Link to="/">Home</Link></GlassNavbarBrand><GlassNavbarLinks>{links.map((h) => <GlassNavbarLink key={h} asChild current={pathname === h}><Link to={h}>{'nav ' + h}</Link></GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassCommandDialog items={links.map((h) => ({ value: h, label: 'Go ' + h, onSelect: () => (Q.has('ret') ? go({ to: h }) : void go({ to: h })) }))}><GlassDialogTrigger>Cmd</GlassDialogTrigger></GlassCommandDialog><GlassNavbarAction asChild><Link to="/list">New</Link></GlassNavbarAction></GlassNavbarActions></GlassNavbar>
        <div className="flex gap-3 p-3"><GlassSidebarTrigger />
          <GlassMenu><GlassMenuTrigger>Lay menu</GlassMenuTrigger><GlassMenuContent>{links.map((h) => <GlassMenuItem key={h} asChild><Link to={h}>{'menu ' + h}</Link></GlassMenuItem>)}</GlassMenuContent></GlassMenu>
          <GlassNavigationMenu aria-label="Site"><GlassNavigationMenuItem value="a"><GlassNavigationMenuTrigger>More</GlassNavigationMenuTrigger><GlassNavigationMenuContent>{links.map((h) => <GlassNavigationMenuLink key={h} asChild><Link to={h}>{'more ' + h}</Link></GlassNavigationMenuLink>)}</GlassNavigationMenuContent></GlassNavigationMenuItem></GlassNavigationMenu>
          <GlassPopover><GlassPopoverTrigger>Lay pop</GlassPopoverTrigger><GlassPopoverContent aria-label="pop">{links.map((h) => <Link key={h} to={h} className="block p-1">{'pop ' + h}</Link>)}</GlassPopoverContent></GlassPopover>
        </div>
        <main id="main" className="flex flex-col gap-4 p-6"><Outlet /></main>
      </div>
      <GlassToaster />
    </GlassSidebarProvider>
  )
}
const Home = () => <h1>Home page</h1>
const Slow = () => <h1>Slow page</h1>
/** The address holds what filters the list, and the loader asks for it. */
function List() {
  const s = listRoute.useSearch(), data = listRoute.useLoaderData(), go = listRoute.useNavigate()
  const set = (x: any) => go({ search: (p: any) => ({ ...p, ...x }), replace: true })
  W.search = s
  return (
    <>
      <h1>List page</h1>
      <div className="flex flex-wrap gap-3">
        <input aria-label="native" className="border" value={s.nat} onChange={(e) => set({ nat: e.target.value })} />
        <GlassInput aria-label="find" value={s.find} onValueChange={(find) => set({ find })} />
        <GlassTabs aria-label="State" options={o} value={s.tab} onValueChange={(tab) => set({ tab })} />
        <GlassSelect label="Kind" options={o} value={s.kind} onValueChange={(kind) => set({ kind })} />
      </div>
      <GlassItemGroup aria-label="Rows">{data.map((n: string) => <GlassItem key={n} asChild title={n}><Link to="/list/$id" params={{ id: n }} search={(p: any) => p} /></GlassItem>)}</GlassItemGroup>
      <GlassPagination pages={9} page={s.page} getHref={(p) => `#/list?page=${p}`} onPageChange={(page) => set({ page })} />
      <Outlet />
    </>
  )
}
/** A dialog with an address of its own, and a sheet one step further in. */
function Row() { const { id } = rowRoute.useParams(), r = useRouter(), d = rowRoute.useLoaderData(); return <GlassDialog open onOpenChange={(open) => { if (!open) r.history.back() }}><GlassDialogContent><GlassDialogTitle>Row {id}</GlassDialogTitle><GlassDialogDescription>{d}</GlassDialogDescription><Link to="/list/$id/edit" params={{ id }}>Edit it</Link><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter><Outlet /></GlassDialogContent></GlassDialog> }
function Edit() { const r = useRouter(); return <GlassSheet open onOpenChange={(open) => { if (!open) r.history.back() }}><GlassSheetContent><GlassSheetTitle>Edit sheet</GlassSheetTitle><GlassInput aria-label="Title" defaultValue="x" /><GlassSheetFooter><GlassSheetClose>Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet> }
/** Everything that opens, on a page that goes away. */
function Things() {
  const go = useNavigate(), leave = async (ms = 0) => { if (ms) await wait(ms); go({ to: '/' }) }
  return (
    <div className="flex flex-wrap gap-4">
      <GlassDialog><GlassDialogTrigger>dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Delete it</GlassDialogTitle><GlassInput aria-label="in dialog" /><GlassSelect label="In" options={o} /><GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose onClick={() => leave()}>leave</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet><GlassSheetTrigger>sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Sheet it</GlassSheetTitle><GlassButton onClick={() => leave(300)}>leave</GlassButton></GlassSheetContent></GlassSheet>
      <GlassPopover><GlassPopoverTrigger>popover</GlassPopoverTrigger><GlassPopoverContent aria-label="p"><Link to="/">leave</Link></GlassPopoverContent></GlassPopover>
      <GlassMenu><GlassMenuTrigger>menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => leave(200)}>leave</GlassMenuItem></GlassMenuContent></GlassMenu>
      <GlassTooltip><GlassTooltipTrigger asChild><GlassButton asChild><Link to="/">tooltip</Link></GlassButton></GlassTooltipTrigger><GlassTooltipContent>Tip words</GlassTooltipContent></GlassTooltip>
      <p><GlassHoverCard><GlassHoverCardTrigger asChild><Link to="/">hover</Link></GlassHoverCardTrigger><GlassHoverCardContent>Card words</GlassHoverCardContent></GlassHoverCard></p>
      <GlassPopconfirm title="Sure?" confirmLabel="leave" onConfirm={() => leave(400)}>popconfirm</GlassPopconfirm>
      <GlassSelect label="Kind" options={o} />
    </div>
  )
}
/** Work that ends after the page has gone. */
function Wait() {
  const bad = Q.has('bad'), slow = async () => { W.began = (W.began ?? 0) + 1; await wait(1500); W.ended = (W.ended ?? 0) + 1; if (bad) throw new Error('late no') }
  return (
    <div className="flex w-96 flex-col gap-4">
      <GlassActionButton onAction={slow} pendingLabel="Saving" successLabel="Saved" errorLabel="No">act</GlassActionButton>
      <GlassButton onClick={slow}>plain</GlassButton>
      <GlassSlideToConfirm onConfirm={slow}>slide</GlassSlideToConfirm>
      <GlassPopconfirm title="Sure?" confirmLabel="yes" onConfirm={slow}>ask</GlassPopconfirm>
      <GlassForm aria-label="F" onSubmit={slow}><GlassField name="n"><GlassFieldLabel>N</GlassFieldLabel><GlassInput defaultValue="v" /><GlassFieldError /></GlassField><GlassFormSubmit>send</GlassFormSubmit></GlassForm>
      <GlassEditableText label="Name" defaultValue="Editable" onSave={slow} />
      <GlassItemGroup aria-label="Items">{['A', 'B'].map((n) => <GlassItem key={n} title={'Item ' + n} swipeActions={[{ label: 'Remove', removes: true, onSelect: slow }]} />)}</GlassItemGroup>
      <GlassMenu><GlassMenuTrigger>pick</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={slow as any}>do it</GlassMenuItem></GlassMenuContent></GlassMenu>
      <GlassFileUpload upload={slow as any} hint="up" />
    </div>
  )
}
const Pending = () => <GlassSkeleton loading lines={4} label="Loading"><i /></GlassSkeleton>
const root = createRootRoute({ component: Shell })
const mk = (path: string, component: any, ms = 0, more: any = {}) => createRoute({ getParentRoute: () => root, path, component, loader: async () => { if (ms) await wait(ms); return null }, ...more })
const listRoute = createRoute({ getParentRoute: () => root, path: '/list', component: List, validateSearch: (s: any) => ({ page: Number(s.page ?? 1), find: String(s.find ?? ''), nat: String(s.nat ?? ''), tab: String(s.tab ?? 'all'), kind: (s.kind ?? null) as string | null }), loaderDeps: ({ search }) => search, loader: async ({ deps }) => { W.loads = (W.loads ?? 0) + 1; await wait(500); return [1, 2, 3].map((n) => `${deps.tab}-${deps.page}.${n}${deps.find ? ' ' + deps.find : ''}`) } })
const rowRoute = createRoute({ getParentRoute: () => listRoute, path: '$id', component: Row, loader: async () => { await wait(300); return 'Loaded words' } })
const editRoute = createRoute({ getParentRoute: () => rowRoute, path: 'edit', component: Edit })
let router: any
export function App() {
  router ??= createRouter({ history: createHashHistory(), routeTree: root.addChildren([mk('/', Home), listRoute.addChildren([rowRoute.addChildren([editRoute])]), mk('/slow', Slow, 1200), mk('/things', Things), mk('/wait', Wait)]) as any, defaultPendingComponent: Pending, defaultPendingMs: 200, defaultPendingMinMs: 300, defaultViewTransition: Q.has('vt'), scrollRestoration: true })
  W.router = router
  return <RouterProvider router={router} />
}
