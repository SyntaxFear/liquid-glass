import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
const w = window as any; w.log = []; const wait = (n: number) => new Promise<void>((r) => setTimeout(r, n))
const P = ['Ana Beridze', 'Ben Okri', 'Cy Young', 'Dee Dee', 'Eve Hall']
const make = (i: number): GlassActivityEntry => ({ id: `e${i}`, people: [{ name: P[i % 5], href: '#' + P[i % 5][0] }], action: `did thing ${i}`, time: Date.UTC(2026, 11, 28) - (100 - i) * 36e5, unread: i > 98, group: i < 90 && i > 84 ? 'like' : undefined })
const useAll = () => { const [items, set] = useState(() => Array.from({ length: 20 }, (_, k) => make(100 - k))); const [n, setN] = useState(101); w.more = () => { set((a) => [make(n), ...a]); setN(n + 1) }; w.items = items; return [items, set] as const }
const Feed = ({ hold = true, menu = false }) => { const [items, set] = useAll(); const [older, setOlder] = useState(0); return <GlassActivityFeed aria-label="Activity" hold={hold} items={menu ? items.map((x) => ({ ...x, body: <div className="flex gap-2"><GlassSoftButton size="sm" onClick={() => { set((a) => a.filter((y) => y.id !== x.id)); toast('Gone') }}>Hide {x.id}</GlassSoftButton><GlassSoftButton size="sm" onClick={() => set((a) => a.map((y) => y.id === x.id ? { ...y, unread: !y.unread } : y))}>Seen {x.id}</GlassSoftButton></div> })) : items} onLoadMore={older < 2 ? async () => { await wait(300); setOlder(older + 1); set((a) => [...a, ...Array.from({ length: 5 }, (_, k) => make(80 - older * 5 - k))]) } : undefined} /> }
export const Bell = () => <main className="p-4"><GlassToaster /><GlassPopover><GlassPopoverTrigger data-open="">Bell</GlassPopoverTrigger><GlassPopoverContent className="w-80 p-0"><GlassPopoverTitle className="p-4">News</GlassPopoverTitle><GlassScrollArea data-box="" aria-label="News" className="h-80" contentClassName="p-4"><Feed /></GlassScrollArea></GlassPopoverContent></GlassPopover></main>
export const Drawer = () => <main className="p-4"><GlassSheet side={innerWidth < 500 ? 'bottom' : 'right'}><GlassSheetTrigger data-open="">Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>News</GlassSheetTitle><GlassSheetBody data-box=""><Feed /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const Page = () => { const [tab, setTab] = useState('feed'); return <><style>{'html{scroll-padding-top:5rem!important}'}</style><GlassToaster /><GlassNavbar><GlassNavbarBrand href="#">Harbour</GlassNavbarBrand></GlassNavbar><main className="mx-auto max-w-lg p-4"><GlassTabs aria-label="Views" value={tab} onValueChange={setTab} options={[{ value: 'feed', label: 'Feed' }, { value: 'other', label: 'Other' }]} /><div style={{ display: tab === 'feed' ? 'block' : 'none' }}><Feed menu /></div><GlassButton data-after="">After</GlassButton></main></> }
export const Look = () => { const [items] = useAll(); return <main className="grid grid-cols-2 gap-4 bg-[#7a4fb0] p-4"><GlassPanel className="p-4"><GlassActivityFeed aria-label="A" items={items.slice(0, 5)} /></GlassPanel></main> }
