import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, CargoShipIcon, InboxIcon, Invoice01Icon, Route01Icon, Settings01Icon, UserGroupIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarHeader, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarMenuSub, GlassSidebarMenuSubButton, GlassSidebarMenuSubItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

const work = [
  { name: 'Inbox', icon: InboxIcon, count: 12 },
  { name: 'Calendar', icon: Calendar03Icon },
  { name: 'Routes', icon: Route01Icon, routes: ['Porto to Bergen', 'Batumi to Varna', 'Kobe to Busan'] },
]
const office = [
  { name: 'Crew', icon: UserGroupIcon },
  { name: 'Invoices', icon: Invoice01Icon, count: 3 },
  { name: 'Settings', icon: Settings01Icon },
]

// Press another page and the highlight slides there. Then fold it: with the button in the page, with
// ⌘B, or by its edge, which can be pressed and dragged. The icons keep their place, and each says its
// name when the pointer rests on it. On a phone the button brings it in from the side.
export default function Demo() {
  const [at, setAt] = useState('Inbox')
  const page = (name: string) => ({ href: '#harbour', current: name === at, onClick: (event: React.MouseEvent) => (event.preventDefault(), setAt(name)) })
  const links = (list: typeof work) =>
    list.map(({ name, icon, count, routes }) => (
      <GlassSidebarMenuItem key={name} collapsible={!!routes} defaultOpen>
        <GlassSidebarMenuButton {...page(name)}>
          <HugeiconsIcon icon={icon} />
          {name}
        </GlassSidebarMenuButton>
        {count && <GlassSidebarMenuBadge>{count}</GlassSidebarMenuBadge>}
        {routes && (
          <GlassSidebarMenuSub>
            {routes.map((route) => (
              <GlassSidebarMenuSubItem key={route}>
                <GlassSidebarMenuSubButton {...page(route)}>{route}</GlassSidebarMenuSubButton>
              </GlassSidebarMenuSubItem>
            ))}
          </GlassSidebarMenuSub>
        )}
      </GlassSidebarMenuItem>
    ))
  return (
    // A page
    <GlassSidebarProvider storageKey="harbour-sidebar" className="h-[34.5rem] max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassSidebar className="w-60">
        <GlassSidebarHeader>
          <GlassSidebarMenuButton size="lg" href="#harbour" onClick={(event) => event.preventDefault()} tooltip="Harbour">
            <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[#1e6ef4] text-white">
              <HugeiconsIcon icon={CargoShipIcon} size={18} />
            </span>
            <span className="font-semibold">Harbour</span>
          </GlassSidebarMenuButton>
        </GlassSidebarHeader>
        <GlassSidebarContent aria-label="Harbour">
          <GlassSidebarMenu>{links(work)}</GlassSidebarMenu>
          <GlassSidebarGroup collapsible>
            <GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel>
            <GlassSidebarGroupContent>
              <GlassSidebarMenu>{links(office)}</GlassSidebarMenu>
            </GlassSidebarGroupContent>
          </GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter>
          <GlassSidebarMenuButton size="lg" tooltip="Ines Duarte">
            <GlassAvatar name="Ines Duarte" className="size-8" aria-hidden />
            <span className="min-w-0 leading-[18px]">
              <span className="block truncate">Ines Duarte</span>
              <span className="block truncate text-xs font-normal opacity-70">Porto, day shift</span>
            </span>
          </GlassSidebarMenuButton>
        </GlassSidebarFooter>
        <GlassSidebarRail />
      </GlassSidebar>
      <div id="harbour" className="min-w-0 flex-1 p-3">
        <GlassSidebarTrigger />
        <div className="px-3 pt-4">
          <h3 className="truncate text-[22px] leading-7 font-semibold">{at}</h3>
          <div aria-hidden className="mt-5 flex flex-col gap-3">
            {[72, 100, 88, 94].map((width) => (
              <span key={width} className="h-3 rounded-full bg-current/10" style={{ width: `${width}%` }} />
            ))}
          </div>
        </div>
      </div>
    </GlassSidebarProvider>
  )
}
