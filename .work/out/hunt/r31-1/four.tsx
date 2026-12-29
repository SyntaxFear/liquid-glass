import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger, GlassSheetBody } from '@/components/liquid-glass/glass-sheet'
import { useState } from 'react'
const B = () => <><span aria-hidden className="absolute top-0 left-10 -z-10 size-52 rounded-full bg-[#0a84ff]" /><span aria-hidden className="absolute top-60 left-[28rem] -z-10 size-72 rounded-full bg-[#ff375f]" /></>
export const Glass = () => {
  const [items, set] = useState(() => [{ id: '1', people: [{ name: 'Ana' }, { name: 'Luka' }, { name: 'Mia' }, { name: 'Emre' }], action: 'joined', time: Date.now() - 4e5 }, { id: '2', people: [{ name: 'Nino' }], action: 'left a note', body: 'See you on Monday', time: Date.now() - 9e5 }])
  return <main className="relative isolate grid grid-cols-2 gap-5 p-6"><B /><GlassTicket variant="glass" title="Open air" description="Pier 4" details={[{ label: 'Day', value: '3 May' }, { label: 'From', value: '10:00' }]} code="https://a.example/1" number="A-1"><GlassSoftButton onClick={() => set((l) => [{ id: String(l.length + 1), people: [{ name: 'You' }], action: 'came', time: Date.now() }, ...l])}>I am here</GlassSoftButton></GlassTicket>
    <GlassPanel className="p-4"><GlassTreemap aria-label="Disk" height={200} defaultActive={0} data={[{ label: 'A', children: [{ label: 'Films', value: 9 }, { label: 'Songs', value: 4 }] }, { label: 'B', children: [{ label: 'Apps', value: 5 }] }]} /></GlassPanel>
    <GlassPanel className="p-4"><GlassActivityFeed aria-label="Pier" hold items={items} /></GlassPanel>
    <GlassPanel className="p-4"><GlassSankeyChart aria-label="Flow" height={180} defaultActive="Budget" data={[{ from: 'Pay', to: 'Budget', value: 30 }, { from: 'Budget', to: 'Rent', value: 12 }, { from: 'Budget', to: 'Food', value: 18 }]} /></GlassPanel>
    <GlassUserMenu details align="start" user={{ name: 'Ana Beridze', email: 'ana@example.com', status: 'online' }}><GlassMenuItem>Settings</GlassMenuItem><GlassMenuItem>Sign out</GlassMenuItem></GlassUserMenu></main>
}
// What somebody may never have tried: the feed's names and the ticket's code in a sheet with its own list, many tiles and flows with one name
export const Odd = () => <main className="p-4"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Today</GlassSheetTitle><GlassSheetBody><GlassTreemap aria-label="T" data={Array.from({ length: 60 }, (_, i) => ({ label: `Part ${i}`, value: 100 / (i + 1) }))} /><GlassSankeyChart aria-label="S" data={[...Array.from({ length: 9 }, (_, i) => ({ from: `Shop number ${i}`, to: 'All', value: i + 1 })), { from: 'All', to: 'Tax', value: 9 }, { from: 'All', to: 'Rest', value: 36 }]} /><GlassTicket title="T" code="abc" /><GlassTicket title="T" code="abc" /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
