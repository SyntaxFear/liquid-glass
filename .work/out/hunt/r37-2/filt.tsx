'use client'
import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ShoppingBag02Icon, Timer02Icon, Sun03Icon, Wifi01Icon } from '@hugeicons/core-free-icons'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const day = (n: number) => new Date(Date.UTC(2026, 11, 20 + n)).toISOString().slice(0, 10)
const MANY: GlassGanttTask[] = Array.from({ length: 14 }, (_, i) => ({ value: `t${i}`, label: ['Boat to Poti', 'Truck to Tbilisi', 'Post to Batumi', 'Collect at the pier'][i % 4] + ` ${i + 1}`, start: day(i * 2), end: day(i * 2 + 2 + (i % 3)), progress: Math.max(0, 100 - i * 20), after: i % 3 ? `t${i - 1}` : undefined, tone: (['blue', 'orange', 'green'] as const)[i % 3] }))
const SHOPS = [{ name: 'Batumi', zone: 'Asia/Tbilisi', used: 31e9 }, { name: 'Lisbon', zone: 'Europe/Lisbon', used: 58e9 }, { name: 'Halifax', zone: 'America/Halifax', used: 4e9 }]
export const Admin = () => {
  const [at, setAt] = useState('plan'), [tasks, setTasks] = useState(MANY), [find, setFind] = useState(''), [sky, setSky] = useState<string | undefined>('linear-gradient(90deg, #ff2d55, #6155f5)'), [list, setList] = useState<string[]>([])
  return (
    <GlassSidebarProvider>
      <GlassSidebar><GlassSidebarContent><GlassSidebarGroup><GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>{[['plan', 'Deliveries'], ['shops', 'Shops'], ['offer', 'Offers']].map(([v, n]) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton current={at === v} onClick={() => setAt(v)}><HugeiconsIcon icon={v === 'plan' ? Timer02Icon : ShoppingBag02Icon} /> {n}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent><GlassSidebarFooter><p className="px-3 text-xs">Emre Demir</p></GlassSidebarFooter></GlassSidebar>
      <GlassSidebarInset>
        <GlassScrollProgress />
        <header className="flex items-center gap-3 p-4"><GlassSidebarTrigger /><h1 className="flex-1 text-xl font-semibold">{at}</h1>
          <GlassPopover><GlassPopoverTrigger>Quick</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>Quick</GlassPopoverTitle><GlassControlCenter variant="bare" aria-label="Quick"><GlassControlToggle columns={2} label="Wi-Fi" icon={<HugeiconsIcon icon={Wifi01Icon} />} defaultPressed /><GlassControlSlider label="Light" icon={<HugeiconsIcon icon={Sun03Icon} />} defaultValue={50} /><GlassControlSlider label="Heat" tone="orange" icon={<HugeiconsIcon icon={Sun03Icon} />} defaultValue={20} /></GlassControlCenter></GlassPopoverContent></GlassPopover></header>
        <div className="flex flex-col gap-6 p-4">
          {at === 'plan' && <><GlassInput aria-label="Find a boat" value={find} onValueChange={setFind} className="w-60" /><GlassPanel className="p-4"><GlassGanttChart aria-label="Deliveries" now="2026-12-30" tasks={tasks.filter((t) => String(t.label).toLowerCase().includes(find.toLowerCase()))} onTaskChange={(t) => setTasks((a) => a.map((x) => (x.value === t.value ? t : x)))} /></GlassPanel><GlassPanel className="p-4"><GlassFlowDiagram aria-label="A parcel" orientation="horizontal" data={[{ from: 'Order', to: 'Room on the boat?' }, { from: 'Room on the boat?', to: 'Load', label: 'Yes' }, { from: 'Room on the boat?', to: 'Truck', label: 'No' }, { from: 'Truck', to: 'Customs' }, { from: 'Load', to: 'Customs' }, { from: 'Customs', to: 'Shop' }]} /></GlassPanel></>}
          {at === 'shops' && <><GlassTable><GlassTableHeader><GlassTableRow><GlassTableHead>Shop</GlassTableHead><GlassTableHead>Time</GlassTableHead><GlassTableHead>Pictures</GlassTableHead><GlassTableHead>News</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{SHOPS.map((s) => <GlassTableRow key={s.name}><GlassTableCell>{s.name}</GlassTableCell><GlassTableCell><GlassAnalogClock variant="bare" size="sm" timeZone={s.zone} className="my-2" /></GlassTableCell><GlassTableCell><GlassStorageMeter aria-label={s.name} tube={false} legend={false} size="sm" max={64e9} data={[{ label: 'Pictures', value: s.used }]} className="w-48" /></GlassTableCell><GlassTableCell><GlassFollowButton variant="soft" size="sm" aria-label={`Follow ${s.name}`} /></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>
            <GlassTransferList aria-label="Open today" options={SHOPS.map((s) => ({ value: s.name, label: s.name }))} value={list} onValueChange={setList} /></>}
          {at === 'offer' && <div className="flex flex-wrap items-start gap-6"><GlassCoupon offer="20% off" title="Your first order" description="On everything but gift cards" code="HELLO20" expires="2027-01-31" className="w-96 max-w-full" /><GlassTicket title="Open day" description="North Pier" details={[{ label: 'Day', value: '3 May' }]} number="LH-12" code="lh-12" className="w-96 max-w-full" /><GlassGradientPicker aria-label="Ground" value={sky} onValueChange={setSky} /><div className="h-16 w-60 rounded-2xl" style={{ background: sky }} />
            <GlassDialog><GlassDialogTrigger>Try the cart</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>The cart</GlassDialogTitle><div className="flex flex-col gap-4"><GlassShoppingCart variant="bare" title={null} aria-label="Cart" items={[{ id: 'a', title: 'Enamel mug', price: 24, quantity: 2 }, { id: 'b', title: 'Rope', price: 18 }]} onQuantityChange={() => {}} onCheckout={() => {}}><GlassCoupon offer="20%" title="First order" code="HELLO20" onApply={() => new Promise((r) => setTimeout(r, 400))} /></GlassShoppingCart><GlassGradientPicker aria-label="Ground 2" /></div></GlassDialogContent></GlassDialog></div>}
        </div>
      </GlassSidebarInset>
    </GlassSidebarProvider>
  )
}
