import { useEffect, useRef, useState } from 'react'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubTrigger, GlassMenuSubContent, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuCheckboxItem } from '@/components/liquid-glass/glass-menu'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'

// A small investor: shares by country or as one list, a search, new prices while reading
const base = [{ label: 'Tech', children: [{ label: 'Orchard', value: 5200 }, { label: 'Northwind', value: 2100 }] }, { label: 'Energy', children: [{ label: 'Tide', value: 900 }, { label: 'Sun & Co', value: 1400 }] }, { label: 'Cash', value: 800 }]
export const Shares = () => {
  const [by, setBy] = useState('group'), [k, setK] = useState(1), [at, setAt] = useState<number | null>(null)
  useEffect(() => { const t = setInterval(() => setK((x) => x + 0.03), 400); return () => clearInterval(t) }, [])
  const data = base.map((g: any) => g.children ? { ...g, children: g.children.map((c: any, i: number) => ({ ...c, value: c.value * (i ? k : 1) })) } : g)
  return <main className="p-4"><GlassTabs aria-label="By" value={by} onValueChange={setBy} options={[{ value: 'group', label: 'Groups' }, { value: 'flat', label: 'All' }]} /><p data-here="">{at ?? '-'}</p>
    <GlassTreemap aria-label="Shares" height={260} data={by === 'group' ? data : data.flatMap((g: any) => g.children ?? [g])} onActiveChange={setAt} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} /></main>
}
// A wallet: two tickets, the gate reads one, a dialog shows the code
export const Wallet = () => {
  const [used, setUsed] = useState(false)
  const T = (p: any) => <GlassTicket title="Kutaisi to Batumi" description="Coach 4, by the window" details={[{ label: 'Passenger', value: 'Nino Kapanadze' }, { label: 'Leaves', value: <time dateTime="08:12">08:12</time> }, { label: 'Platform', value: 3 as any }, { label: 'Date', value: 'Sat, 14 Mar' }]} code="https://rail.example/t/12" number="KB-12" {...p} />
  return <main className="flex max-w-lg flex-col gap-4 p-4"><T status={used ? 'used' : 'valid'}><GlassDialog><GlassDialogTrigger>Show large</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>At the gate</GlassDialogTitle><T /><GlassDialogClose onClick={() => setUsed(true)}>Done</GlassDialogClose></GlassDialogContent></GlassDialog><GlassSoftButton>Send to a friend</GlassSoftButton></T><T details={[]} description={undefined} number={undefined} /><T code={undefined} number={undefined} details={[{ label: 'Day', value: '3 May' }]} /></main>
}
// The team's bell and the page of a project: post, like, undo, filter by person
let n = 100
export const Project = () => {
  const now = useRef(Date.now()).current
  const [items, set] = useState<GlassActivityEntry[]>(() => [{ id: 'a', people: [{ name: 'Mia', href: '#mia' }], action: 'uploaded a plan', time: now - 6e5, body: <img alt="plan" width={200} height={80} src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='80'><rect width='200' height='80' fill='teal'/></svg>" /> }, { id: 'b', people: [{ name: 'Luka' }], action: 'closed it', time: now - 9e6, unread: true }, { id: 'c', people: [{ name: 'Mia' }], action: 'opened it', time: now - 2e8 }])
  const [text, setText] = useState('')
  const post = () => { set((l) => [{ id: `n${n++}`, people: [{ name: 'You' }], action: 'wrote', time: Date.now(), body: <div><p>{text}</p><GlassSoftButton size="sm" onClick={() => set((l2) => l2.slice(1))}>Undo</GlassSoftButton></div> }, ...l]); setText('') }
  return <main className="max-w-md p-4"><GlassPopover><GlassPopoverTrigger>Bell</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>News</GlassPopoverTitle><div className="max-h-60 overflow-auto"><GlassActivityFeed size="sm" aria-label="News" items={items} /></div></GlassPopoverContent></GlassPopover>
    <GlassTextarea aria-label="Say" value={text} onChange={(e: any) => setText(e.target.value)} /><GlassButton onClick={post}>Post</GlassButton><GlassButton onClick={() => set((l) => l.map((x) => ({ ...x, unread: false })))}>Read all</GlassButton>
    <GlassActivityFeed aria-label="Project" items={items} className="mt-6" /></main>
}
// An app's bar: theme in a submenu, two accounts, signing out asks first
export const App = () => {
  const [who, setWho] = useState<string | null>('w'), [theme, setTheme] = useState('auto'), [mail, setMail] = useState(true), [ask, setAsk] = useState(false)
  const accounts = [{ value: 'w', name: 'Mariam Lomidze-Abashidze', email: 'mariam.lomidze.abashidze@verylongcompany.example', status: 'online' as const }, { value: 'p', name: 'Mariam', email: 'm@home.example' }]
  return <main><GlassNavbar><GlassNavbarBrand href="#top">Harbour</GlassNavbarBrand><GlassNavbarActions><GlassUserMenu variant="plain" details user={accounts.find((a) => a.value === who) ?? null}>
    <GlassMenuSub><GlassMenuSubTrigger>Theme</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuRadioGroup value={theme} onValueChange={setTheme}><GlassMenuRadioItem value="auto">Auto</GlassMenuRadioItem><GlassMenuRadioItem value="dark">Dark</GlassMenuRadioItem></GlassMenuRadioGroup></GlassMenuSubContent></GlassMenuSub>
    <GlassMenuCheckboxItem checked={mail} onCheckedChange={setMail}>Letters by mail</GlassMenuCheckboxItem><GlassMenuSeparator /><GlassUserMenuAccounts accounts={accounts} value={who ?? undefined} onValueChange={setWho} /><GlassMenuSeparator />{who ? <GlassMenuItem onSelect={() => setAsk(true)}>Sign out</GlassMenuItem> : <GlassMenuItem onSelect={() => setWho('w')}>Sign in</GlassMenuItem>}</GlassUserMenu></GlassNavbarActions></GlassNavbar>
    <p data-s="">{`${who} ${theme} ${mail}`}</p><GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Sign out?</GlassDialogTitle><GlassDialogClose onClick={() => setWho(null)}>Yes, sign out</GlassDialogClose></GlassDialogContent></GlassDialog></main>
}
// Energy of a house, by the hour of a slider
export const House = () => {
  const [h, setH] = useState(12), [at, setAt] = useState<any>(null)
  const sun = Math.max(0, Math.round(Math.sin(((h - 6) / 12) * Math.PI) * 40) / 10)
  return <main className="max-w-xl p-4"><RangeSlider label="Hour" min={0} max={23} value={h} onChange={(v: any) => setH(v)} /><p data-h="">{h}</p><p data-here="">{String(at)}</p>
    <GlassSankeyChart aria-label="Energy" onActiveChange={setAt} format={(v: number) => v.toFixed(1) + ' kW'} data={[{ from: 'Sun', to: 'House', value: sun }, { from: 'Grid', to: 'House', value: Math.max(0, 2.6 - sun) }, { from: 'Sun', to: 'Battery', value: Math.max(0, sun - 2.6) }, { from: 'House', to: 'Heating', value: 1.4 }, { from: 'House', to: 'Kitchen', value: 0.8 }, { from: 'House', to: 'Car', value: 0.4 }]} /></main>
}
