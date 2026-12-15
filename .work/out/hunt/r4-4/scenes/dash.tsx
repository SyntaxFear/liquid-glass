import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, InboxIcon, Settings01Icon, UserIcon } from '@hugeicons/core-free-icons'
import { GlassTabs, GlassCard, GlassPanel, GlassButton } from '@/components/liquid-glass'
import { GlassSidebar, GlassSidebarContent, GlassSidebarHeader, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger, GlassSidebarFooter } from '@/components/liquid-glass/glass-sidebar'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup } from '@/components/liquid-glass/glass-toolbar'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassAspectRatio } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
const P = 'The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning.'
const Icon = ({ i }: any) => <HugeiconsIcon icon={i} />
function Settings() {
  const [tab, setTab] = useState('general')
  return <GlassDialog><GlassDialogTrigger>Open settings</GlassDialogTrigger><GlassDialogContent className="w-[min(92vw,34rem)]">
    <GlassDialogTitle>Settings</GlassDialogTitle><GlassDialogDescription>For this workspace.</GlassDialogDescription>
    <div className="flex flex-col gap-4 px-2 pt-3">
      <GlassBreadcrumb size="sm"><GlassBreadcrumbItem href="#">Harbour</GlassBreadcrumbItem><GlassBreadcrumbItem href="#">Team and the people in it</GlassBreadcrumbItem><GlassBreadcrumbItem>Settings</GlassBreadcrumbItem></GlassBreadcrumb>
      <GlassTabs aria-label="Part" size="sm" value={tab} onValueChange={setTab} options={[{ value: 'general', label: 'General' }, { value: 'team', label: 'Team' }, { value: 'bill', label: 'Billing' }]} />
      {tab === 'general' && <GlassScrollArea aria-label="General" className="max-h-56"><div className="flex flex-col gap-3">{[1, 2, 3].map((n) => <GlassCollapsible key={n}><GlassCollapsibleTrigger>Section {n}</GlassCollapsibleTrigger><GlassCollapsibleContent>{P}</GlassCollapsibleContent></GlassCollapsible>)}<p>{P}</p></div></GlassScrollArea>}
      {tab === 'team' && <GlassAccordion variant="tiles">{['Roles', 'Invitations', 'Teams'].map((n) => <GlassAccordionItem key={n} value={n}><GlassAccordionTrigger>{n}</GlassAccordionTrigger><GlassAccordionContent>{P}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>}
      {tab === 'bill' && <GlassStepper aria-label="Plan" steps={['Plan', 'Card', 'Done'].map((v) => ({ value: v, label: v }))}>{['Plan', 'Card', 'Done'].map((v) => <GlassStepperPanel key={v} value={v} className="py-3">{v}: {P}</GlassStepperPanel>)}<div className="flex gap-2"><GlassStepperPrevious size="sm" /><GlassStepperNext size="sm" /></div></GlassStepper>}
      <GlassPagination size="sm" pages={12} />
    </div>
    <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid">Save</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
}
function Orders() {
  const [n, setN] = useState(97), [page, setPage] = useState(10)
  return <GlassPanel className="p-4"><div className="flex items-center justify-between gap-3"><b>Orders</b><GlassButton size="sm" onClick={() => setN(n > 20 ? 7 : 97)}>Filter</GlassButton></div><GlassSeparator className="my-3" /><p>{n} orders</p><div className="mt-3 flex items-center justify-between gap-3"><span className="shrink-0 text-sm">Page {page}</span><GlassPagination className="justify-end" total={n} pageSize={10} page={page} onPageChange={setPage} /></div></GlassPanel>
}
const Parts = ({ id }: { id: string }) => {
  const [t, setT] = useState('a')
  return <div className="flex flex-col gap-5 p-4">
    <GlassTabs aria-label={id} className="self-start" value={t} onValueChange={setT} options={[{ value: 'a', label: 'Day' }, { value: 'b', label: 'Week' }, { value: 'c', label: 'Month' }]} />
    <GlassMenubar aria-label={id + 'm'}>{['File', 'Edit', 'View'].map((w) => <GlassMenubarMenu key={w}><GlassMenubarTrigger>{w}</GlassMenubarTrigger><GlassMenubarContent><GlassMenuItem>{w} one</GlassMenuItem><GlassMenuItem>{w} two</GlassMenuItem></GlassMenubarContent></GlassMenubarMenu>)}</GlassMenubar>
    <GlassToolbar aria-label={id + 't'}><GlassToolbarGroup label="Mail"><GlassToolbarButton label="Archive" showLabel icon={<Icon i={ArchiveIcon} />} /><GlassToolbarButton label="Inbox" icon={<Icon i={InboxIcon} />} /></GlassToolbarGroup></GlassToolbar>
    <GlassBreadcrumb variant="glass">{['Home', 'Shop', 'Shoes', 'Men', 'Boots'].map((x) => <GlassBreadcrumbItem key={x} href="#">{x}</GlassBreadcrumbItem>)}</GlassBreadcrumb>
    <GlassPagination pages={9} />
    <GlassStepper aria-label={id + 's'} defaultValue="Delivery" steps={['Address', 'Delivery', 'Payment'].map((v) => ({ value: v, label: v }))} />
    <GlassAccordion variant="tiles" defaultValue="Bus?">{['Bus?', 'Train?'].map((n) => <GlassAccordionItem key={n} value={n}><GlassAccordionTrigger>{n}</GlassAccordionTrigger><GlassAccordionContent>{P}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>
    <div className="grid grid-cols-2 gap-3"><GlassCard className="p-4"><b>Card</b><p>Three nights</p></GlassCard><GlassPanel className="p-4"><b>Panel</b><p>Two guests</p></GlassPanel></div>
    <GlassCollapsible defaultOpen><GlassCollapsibleTrigger>Costs</GlassCollapsibleTrigger><GlassCollapsibleContent>{P}</GlassCollapsibleContent></GlassCollapsible>
    <GlassSeparator>or</GlassSeparator>
    <GlassMarquee>{['Harbourline', 'Kite & Co', 'Old Bridge'].map((n) => <b key={n}>{n}</b>)}</GlassMarquee>
    <GlassCarousel aria-label={id + 'c'} slideSize="180px"><GlassCarouselSlides>{[1, 2, 3].map((n) => <GlassCarouselItem key={n}><div className="grid h-24 place-items-center rounded-2xl bg-teal-700 text-white">{n}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>
    <GlassAspectRatio ratio={3} caption="By the sea"><div className="bg-amber-600" /></GlassAspectRatio>
  </div>
}
export default function Dash() {
  const m = new URLSearchParams(location.search).get('m')
  const [at, setAt] = useState('Orders')
  if (m === 'two') return <div className="grid min-h-dvh gap-0 bg-white text-neutral-900 min-[700px]:grid-cols-2"><div className="min-w-0"><Parts id="l" /></div><div className="dark min-w-0 bg-[#1c1d20] text-white" data-theme="dark"><Parts id="d" /></div></div>
  return <GlassSidebarProvider storageKey={null} className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
    <GlassSidebar variant={m === 'glass' ? 'glass' : 'plain'}><GlassSidebarHeader><GlassSidebarMenuButton size="lg"><Icon i={UserIcon} />Harbour and its very long workspace name</GlassSidebarMenuButton></GlassSidebarHeader><GlassSidebarContent><GlassSidebarMenu>{['Orders', 'Customers and their addresses', 'Reports', 'Settings'].map((n) => <GlassSidebarMenuItem key={n}><GlassSidebarMenuButton href="#x" current={at === n} onClick={(e) => (e.preventDefault(), setAt(n))}><Icon i={Settings01Icon} />{n}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent><GlassSidebarFooter>v2</GlassSidebarFooter></GlassSidebar>
    <div className="min-w-0 flex-1"><GlassNavbar variant="bar" className="z-20"><GlassSidebarTrigger /><GlassNavbarBrand href="#">Harbour</GlassNavbarBrand><GlassNavbarLinks>{['Home', 'Boats', 'Crew', 'Prices'].map((n, i) => <GlassNavbarLink key={n} href="#" current={!i}>{n}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction variant="solid">New</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
      <main id="main" className="grid gap-4 p-4 min-[1100px]:grid-cols-[2fr_1fr]"><Orders /><GlassCard className="p-4"><Settings /></GlassCard><div className="min-w-0"><Parts id="p" /></div></main></div>
    <GlassFloatingActionButton label="New order" extended actions={[{ label: 'Order', icon: <Icon i={InboxIcon} />, onSelect() {} }, { label: 'Customer', icon: <Icon i={UserIcon} />, onSelect() {} }]} />
  </GlassSidebarProvider>
}
