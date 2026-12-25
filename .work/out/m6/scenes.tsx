// @ts-nocheck
import { useRef, useState } from 'react'
import * as K from '@/components/liquid-glass'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassContextMenu, GlassContextMenuTrigger, GlassContextMenuContent } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup } from '@/components/liquid-glass/glass-toolbar'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassCommand, GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassSidebar, GlassSidebarContent, GlassSidebarGroup, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassStepper, GlassStepperPanel } from '@/components/liquid-glass/glass-stepper'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger, createConfirm } from '@/components/liquid-glass/glass-dialog'
const ask = createConfirm()
const P = ({ children, className = '' }: any) => <div className={`min-h-dvh bg-[#eef0f4] p-6 text-neutral-950 dark:bg-[#0c0d10] dark:text-white ${className}`}>{children}</div>
const w: any = window
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
/** One handler for every menu: what it does is ?how= */
const how = new URLSearchParams(location.search).get('lang')
const Ask = () => <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Delete this board?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
export function menus() {
  const [n, setN] = useState('')
  const kinds: any = {
    ask: async () => setN((await ask()) ? 'deleted' : 'kept'),
    slow: async () => { await wait(1500); setN('slow done') },
    late: async () => { await wait(700); setN((await ask()) ? 'deleted' : 'kept') },
    rejects: async () => { await wait(50); throw new Error('NO') },
    throws: () => { throw new Error('OUCH') },
    prevents: async (e: any) => { e?.preventDefault?.(); await wait(50) },
  }
  const go = (e?: any) => { w.ran = (w.ran ?? 0) + 1; return kinds[w.how](e) }
  const items = <><GlassMenuItem>Rename</GlassMenuItem><GlassMenuItem onSelect={go}>Delete the board</GlassMenuItem><GlassMenuItem closeOnSelect={false} onSelect={go}>Stays the board</GlassMenuItem></>
  return <P><div className="flex flex-wrap items-center gap-3">
    <GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent>{items}</GlassMenuContent></GlassMenu>
    <GlassDropdownMenu><GlassDropdownMenuTrigger>Dropdown</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>Rename</GlassDropdownMenuItem><GlassDropdownMenuItem onSelect={go}>Delete the board</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
    <GlassMenubar aria-label="bar"><GlassMenubarMenu><GlassMenubarTrigger>File</GlassMenubarTrigger><GlassMenubarContent>{items}</GlassMenubarContent></GlassMenubarMenu></GlassMenubar>
    <GlassSplitButton aria-label="s" menuLabel="Split" actions={[{ value: 'a', label: 'Send' }, { value: 'b', label: 'Delete the board' }]} onAction={go} />
    <GlassContextMenu><GlassContextMenuTrigger asChild><button id="ctx" className="h-12 w-40 rounded-xl bg-black/10">Context</button></GlassContextMenuTrigger><GlassContextMenuContent>{items}</GlassContextMenuContent></GlassContextMenu>
    <div className="w-24"><GlassToolbar aria-label="tools" moreLabel="Tools"><GlassToolbarGroup><GlassToolbarButton label="Undo undo" onSelect={() => {}} /></GlassToolbarGroup><GlassToolbarGroup><GlassToolbarButton label="Delete the board" onSelect={go} /></GlassToolbarGroup></GlassToolbar></div>
    <output>{n}</output></div>
    <GlassItemGroup className="mt-4 w-96"><GlassItem title="A row" moreLabel="Row" swipeActions={[{ label: 'Delete the board', onSelect: go }]} /></GlassItemGroup>
    <GlassFloatingActionButton label="Fab" className="right-6 bottom-6" actions={[{ label: 'Delete the board', icon: <i />, onSelect: go }, { label: 'x', icon: <i /> }]} />
    <Ask /></P>
}
export function palette() {
  const [n, setN] = useState('')
  const go = (h: string) => async () => { if (h === 'ask') return setN((await ask()) ? 'deleted' : 'kept'); await wait(50); throw new Error('NO ' + h) }
  return <P><GlassButton id="b">x</GlassButton><GlassCommandDialog shortcut="mod+k" items={[{ value: 'r', label: 'Rejects', shortcut: 'mod+shift+y', onSelect: go('r') }, { value: 'a', label: 'Asks', onSelect: () => void go('ask')() }]} />
    <GlassSearch label="Find" className="mt-4" layers={[{ value: 'l', label: 'L', items: [{ value: 'one', label: 'One result' }] }]} onAction={async () => { await wait(50); throw new Error('NO search') }} /><output>{n}</output><Ask /></P>
}
export function lists() {
  const no = async () => { await wait(20); throw new Error('NO list') }
  return <P className="flex flex-col gap-4"><GlassSelect label="Sel" options={[{ value: 'a', label: 'Alpha' }]} onValueChange={no} /><GlassListbox aria-label="lb" options={[{ value: 'b', label: 'Beta' }]} onValueChange={no} /></P>
}
export function row() {
  return <P><div className="flex flex-wrap items-center gap-2">
    <GlassButton>Save</GlassButton>
    <GlassMenu><GlassMenuTrigger aria-label="menu" className="h-10 w-10 px-0">···</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassPopover><GlassPopoverTrigger aria-label="popover" className="h-10">Remind</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>x</GlassPopoverTitle><GlassPopoverClose className="h-8 px-3">Fine</GlassPopoverClose></GlassPopoverContent></GlassPopover>
    <GlassDropdownMenu><GlassDropdownMenuTrigger aria-label="dropdown" className="h-8 w-8 px-0">···</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>One</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
    <GlassButton aria-label="button" size="lg" className="h-10 w-10 px-0">···</GlassButton>
    <GlassButton aria-label="child" size="lg" asChild><a href="#x" className="h-10 px-3">Link</a></GlassButton>
    <GlassButton aria-label="plain">Save</GlassButton>
    <GlassButton aria-label="sm" className="sm:h-12">Later</GlassButton>
    <GlassSoftButton aria-label="soft" size="lg" className="h-8 px-2">Soft</GlassSoftButton>
    <GlassSoftButton aria-label="softplain" size="lg">Soft</GlassSoftButton>
    <GlassButtonGroup aria-label="g" size="lg"><GlassButtonGroupItem aria-label="item" className="h-8 px-1">Item</GlassButtonGroupItem></GlassButtonGroup>
    <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>t</GlassDialogTitle><GlassDialogFooter><GlassDialogClose aria-label="close" className="h-10 px-2">Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div></P>
}
export function bar() { return <div className="min-h-dvh bg-[#eef0f4] text-neutral-950 dark:bg-[#0c0d10] dark:text-white"><div className="flow-root"><GlassNavbar><GlassNavbarBrand href="#">Tide</GlassNavbarBrand><GlassNavbarLinks><GlassNavbarLink href="#a" current>One</GlassNavbarLink></GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction className="px-0 h-8" aria-label="act">x</GlassNavbarAction></GlassNavbarActions></GlassNavbar></div></div> }
export function table() { return <P><GlassDataTable aria-label="t" filterable columns={[{ accessor: 'n', header: 'Name' }, { accessor: 'c', header: 'City', hideable: true }]} data={[{ id: '1', n: 'Ana', c: 'Batumi' }, { id: '2', n: 'Levan', c: 'Tbilisi' }]} rowId={(r: any) => r.id} toolbar={<><GlassButton>Export all</GlassButton><GlassButton>New task</GlassButton></>} /></P> }
export function side() {
  const [page, go] = useState('home')
  return <GlassSidebarProvider><div className="flex min-h-dvh bg-[#eef0f4] text-neutral-950 dark:bg-[#0c0d10] dark:text-white"><GlassSidebar><GlassSidebarContent aria-label="Main"><GlassSidebarGroup><GlassSidebarMenu>
    {['home', 'inbox', 'files'].map((v) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton current={page === v} onClick={() => go(v)}>{v}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}
    <GlassSidebarMenuItem><GlassSidebarMenuButton onClick={() => (w.plain = 1)}>does something</GlassSidebarMenuButton></GlassSidebarMenuItem>
    <GlassSidebarMenuItem collapsible><GlassSidebarMenuButton current={false}>folds</GlassSidebarMenuButton></GlassSidebarMenuItem>
  </GlassSidebarMenu></GlassSidebarGroup></GlassSidebarContent></GlassSidebar><main className="p-6"><GlassSidebarTrigger /><h1 className="mt-4 text-xl">{page}</h1></main></div></GlassSidebarProvider>
}
export function step() { const s = [{ value: 'a', label: 'Address' }, { value: 'b', label: 'Payment' }]; return <P><div className="w-[34rem] max-w-full"><GlassStepper aria-label="s" steps={s}><GlassStepperPanel value="a"><div id="in" className="rounded-xl bg-black/10 p-4 dark:bg-white/10">Street, number, city</div></GlassStepperPanel><GlassStepperPanel value="b">b</GlassStepperPanel></GlassStepper><GlassStepper aria-label="s2" className="mt-8" steps={s}><GlassStepperPanel value="a" className="pt-2"><div id="in2">own</div></GlassStepperPanel></GlassStepper></div></P> }
export function warns() {
  const [t, setT] = useState('a')
  return <P className="flex flex-col gap-6"><GlassTabBar aria-label="tb" value={t} onValueChange={setT} items={[{ value: 'a', label: 'A', icon: <i /> }, { value: 'b', label: 'B', icon: <i /> }]} /><GlassTabBar aria-label="tb2" items={[{ value: 'a', label: 'A', icon: <i /> }, { value: 'b', label: 'B', icon: <i /> }]} />
    <GlassCalendar month="2026-10" onMonthChange={() => {}} /><GlassCalendar defaultMonth="2026-11" />
    <GlassTimeline aria-label="tl" items={[{ id: '1', title: 'Paid', time: '2026-12-01T10:00:00Z' }]} /></P>
}
export function asks() { return <P><GlassMenu><GlassMenuTrigger>Board</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Rename the board</GlassMenuItem><GlassMenuItem destructive onSelect={async () => { await ask() }}>Delete the board</GlassMenuItem></GlassMenuContent></GlassMenu><Ask /></P> }
