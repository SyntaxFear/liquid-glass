import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Calendar03Icon, Delete02Icon, Flag02Icon, InboxIcon, Route01Icon, Settings01Icon, Tag01Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarHeader, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarMenuSub, GlassSidebarMenuSubButton, GlassSidebarMenuSubItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassMenuItem, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarMenu } from '@/components/liquid-glass/glass-toolbar'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassTabs } from '@/components/liquid-glass'
import { GlassStepper, GlassStepperNext, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
const P = 'The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning.'
export default function App() {
  const [at, setAt] = useState('Inbox'), [tab, setTab] = useState('all'), [step, setStep] = useState('Delivery')
  const page = (name: string) => ({ href: '#h', current: name === at, onClick: (e: React.MouseEvent) => (e.preventDefault(), setAt(name)) })
  const row = (name: string, icon: any, subs?: string[], n?: number) => (
    <GlassSidebarMenuItem key={name} collapsible={!!subs} defaultOpen>
      <GlassSidebarMenuButton {...page(name)}><HugeiconsIcon icon={icon} />{name}</GlassSidebarMenuButton>
      {n && <GlassSidebarMenuBadge>{n}</GlassSidebarMenuBadge>}
      {subs && <GlassSidebarMenuSub>{subs.map((s) => <GlassSidebarMenuSubItem key={s}><GlassSidebarMenuSubButton {...page(s)}>{s}</GlassSidebarMenuSubButton></GlassSidebarMenuSubItem>)}</GlassSidebarMenuSub>}
    </GlassSidebarMenuItem>
  )
  return (
    <GlassSidebarProvider className="h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassSidebar className="w-60">
        <GlassSidebarHeader><GlassSidebarMenuButton size="lg" tooltip="Harbour"><span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[#1e6ef4] text-white">H</span><span className="font-semibold">Harbour</span></GlassSidebarMenuButton></GlassSidebarHeader>
        <GlassSidebarContent aria-label="Harbour">
          <GlassSidebarMenu>{row('Inbox', InboxIcon, undefined, 12)}{row('Calendar', Calendar03Icon)}{row('Routes', Route01Icon, ['Porto to Bergen', 'Batumi to Varna', 'Kobe to Busan'])}</GlassSidebarMenu>
          <GlassSidebarGroup collapsible><GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>{['Crew', 'Invoices', 'Settings', 'Harbours', 'Ropes', 'Lamps', 'Doors', 'Keys'].map((n) => row(n, Settings01Icon))}</GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter><GlassSidebarMenuButton size="lg" tooltip="Ines Duarte"><span className="size-8 shrink-0 rounded-full bg-teal-600" />Ines Duarte</GlassSidebarMenuButton></GlassSidebarFooter>
        <GlassSidebarRail />
      </GlassSidebar>
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-3">
        <div className="flex items-center gap-3"><GlassSidebarTrigger /><GlassBreadcrumb>{['Harbour', 'Porto', 'Boats'].map((n) => <GlassBreadcrumbItem key={n} href="#b">{n}</GlassBreadcrumbItem>)}<GlassBreadcrumbItem>{at}</GlassBreadcrumbItem></GlassBreadcrumb></div>
        <GlassMenubar aria-label="Boat">
          {['File', 'Edit', 'View', 'Window', 'Help'].map((w, i) => <GlassMenubarMenu key={w}><GlassMenubarTrigger>{w}</GlassMenubarTrigger><GlassMenubarContent>{Array.from({ length: 2 + i }, (_, k) => <GlassMenuItem key={k}>{w} {k + 1}</GlassMenuItem>)}<GlassMenuSub><GlassMenuSubTrigger>More of {w}</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem>One</GlassMenuItem><GlassMenuItem>Two</GlassMenuItem></GlassMenuSubContent></GlassMenuSub></GlassMenubarContent></GlassMenubarMenu>)}
        </GlassMenubar>
        <GlassToolbar variant="plain" aria-label="Mail">
          <GlassToolbarGroup priority={3} label="Mail"><GlassToolbarButton label="Archive" showLabel icon={<HugeiconsIcon icon={ArchiveIcon} />} /><GlassToolbarButton label="Delete" destructive icon={<HugeiconsIcon icon={Delete02Icon} />} /></GlassToolbarGroup>
          <GlassToolbarGroup priority={1} label="Later"><GlassToolbarButton label="Flag" icon={<HugeiconsIcon icon={Flag02Icon} />} /><GlassToolbarButton label="Invite" icon={<HugeiconsIcon icon={UserAdd01Icon} />} /></GlassToolbarGroup>
          <GlassToolbarMenu priority={2} label="Label" showLabel icon={<HugeiconsIcon icon={Tag01Icon} />}><GlassMenuItem>Travel</GlassMenuItem><GlassMenuItem>Receipts</GlassMenuItem></GlassToolbarMenu>
        </GlassToolbar>
        <GlassPanel className="min-h-0 w-full flex-1 text-sm leading-5">
          <GlassResizablePanels>
            <GlassResizablePanel defaultSize={40} minSize="140px" maxSize={60} collapsible>
              <GlassScrollArea aria-label="Letters" className="h-full rounded-s-[20px]" contentClassName="p-4 flex flex-col gap-3">
                <GlassTabs aria-label="Which" size="sm" value={tab} onValueChange={setTab} options={[{ value: 'all', label: 'All' }, { value: 'new', label: 'New' }]} />
                {Array.from({ length: 14 }, (_, i) => <p key={i} className="truncate">{i + 1}. {P}</p>)}
              </GlassScrollArea>
            </GlassResizablePanel>
            <GlassResizableHandle label="Resize" />
            <GlassResizablePanel minSize={30}>
              <GlassScrollArea aria-label="Letter" className="h-full rounded-e-[20px]" contentClassName="p-4 flex flex-col gap-4">
                <GlassStepper aria-label="Way" value={step} onValueChange={setStep} steps={['Address', 'Delivery', 'Payment'].map((v) => ({ value: v, label: v }))}><div className="mt-4 flex gap-2"><GlassStepperPrevious /><GlassStepperNext /></div></GlassStepper>
                <GlassSeparator>or</GlassSeparator>
                <GlassCollapsible><GlassCollapsibleTrigger>What it costs</GlassCollapsibleTrigger><GlassCollapsibleContent>{P} {P}</GlassCollapsibleContent></GlassCollapsible>
                {Array.from({ length: 6 }, (_, i) => <p key={i}>{P}</p>)}
                <GlassPagination size="sm" pages={9} defaultPage={2} />
              </GlassScrollArea>
            </GlassResizablePanel>
          </GlassResizablePanels>
          <GlassFloatingActionButton label="Write" className="absolute" actions={[{ label: 'Letter', icon: <HugeiconsIcon icon={InboxIcon} />, onSelect() {} }, { label: 'Date', icon: <HugeiconsIcon icon={Calendar03Icon} />, onSelect() {} }]} />
        </GlassPanel>
      </div>
    </GlassSidebarProvider>
  )
}
