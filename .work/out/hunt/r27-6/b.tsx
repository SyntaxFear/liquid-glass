import { useState } from 'react'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
const say = (x: unknown) => { ((window as any).said ??= []).push(x) }
const later = <T,>(ms: number, v?: T, bad?: unknown) => new Promise<T | undefined>((y, n) => setTimeout(() => (bad ? n(bad) : y(v)), ms))
const start = [{ id: 'a', title: 'Wool blanket', description: 'Grey, large', price: 48, originalPrice: 60, quantity: 2, max: 5, href: '#a' }, { id: 'b', title: 'Lantern', price: 19.9 }, { id: 'c', title: 'Map of Svaneti', price: 7.5, soldOut: true }]
export const Cart = () => {
  const [items, set] = useState(start), [off, setOff] = useState(0)
  return <div className="max-w-md p-4"><GlassShoppingCart items={items} adjustments={[{ id: 'd', label: 'Delivery', amount: 5 }, ...(off ? [{ id: 'o', label: 'SPRING', amount: -off }] : [])]}
    onQuantityChange={(id, quantity) => { say([id, quantity]); set((l) => l.map((x) => (x.id === id ? { ...x, quantity } : x))) }}
    onRemove={async (id) => { await later(150); set((l) => l.filter((x) => x.id !== id)) }} onCheckout={async () => { say('pay'); await later(400, 0, items.length < 2 ? undefined : new Error('card')) }}>
    <button onClick={() => setOff(10)}>code</button></GlassShoppingCart><button onClick={() => set((l) => [...l, { id: 'z' + l.length, title: 'New thing', price: 3 }])}>Add</button></div>
}
export const Spaces = () => {
  const [all, setAll] = useState([{ value: '1', name: 'Wayfare', detail: '12 people' }, { value: '2', name: 'Night Shift', detail: '3 people' }, { value: '3', name: 'Broken', detail: 'Fails' }]), [v, setV] = useState('1')
  return <div className="flex flex-wrap items-center gap-3 p-4">
    <GlassWorkspaceSwitcher workspaces={all} value={v} onValueChange={async (n) => { say(n); await later(400, 0, n === '3' && new Error('x')); setV(n) }} onAdd={() => { const n = String(all.length + 1); setAll([...all, { value: n, name: 'New ' + n, detail: '1 person' }]); setV(n) }} />
    <GlassWorkspaceSwitcher label="Own" workspaces={all} onValueChange={(n) => later(300, 0, n === '3' && new Error('x'))} />
    <GlassSelect aria-label="Sel" options={[{ value: 'a', label: 'Private' }]} defaultValue="a" /><GlassButton>Btn</GlassButton><GlassWorkspaceSwitcher compact workspaces={all} label="C" /></div>
}
export const Clocks = () => {
  const [c, set] = useState([{ timeZone: 'Asia/Tokyo' }, { timeZone: 'Asia/Kolkata' }, { timeZone: 'America/New_York', name: 'New York' }]), [z, setZ] = useState<string | null>(null)
  return <div className="grid max-w-sm gap-3 p-4"><GlassTimeZonePicker aria-label="Add a place" value={z} onValueChange={(t) => { setZ(null); if (t) set((l) => [...l, { timeZone: t }]) }} /><GlassWorldClock cities={c} onRemove={(x) => { say(x.timeZone); set((l) => l.filter((y) => y !== x)) }} aria-label="Places" seconds /></div>
}
const json = { id: 7, name: 'Ada', tags: ['a', 'b'], address: { city: 'Tbilisi', zip: '0105', geo: { lat: 41.7, lng: 44.8 } }, note: null, ok: true, url: 'https://example.com/a?b=c', big: 12345678901, orders: Array.from({ length: 300 }, (_, i) => ({ id: i, total: i * 3, state: i % 2 ? 'open' : 'paid' })), empty: {}, none: [] }
export const Json = () => { const [d, set] = useState<any>(json); return <div className="max-w-xl p-4"><button onClick={() => set({ ...json, name: 'Bea', id: 8 })}>Reload</button><GlassJsonViewer data={d} title="user.json" search="Find" /></div> }
export const Party = () => { const [n, set] = useState(false), [o, setO] = useState(false); return <div className="flex gap-3 p-40"><GlassConfetti active={n} onEnd={() => { say('end'); set(false) }}><GlassButton onClick={() => set(true)}>Like</GlassButton></GlassConfetti><GlassButton onClick={() => setO(true)}>Dlg</GlassButton><GlassDialog open={o} onOpenChange={setO}><GlassDialogContent><GlassDialogTitle>Won</GlassDialogTitle><button onClick={(e) => void throwConfetti(e.currentTarget)}>Throw</button></GlassDialogContent></GlassDialog></div> }
export const Langs = () => { const [l, set] = useState('en'); return <div className="flex flex-wrap items-center gap-3 p-4"><GlassLanguageSwitcher languages={['en', 'de', 'ka', 'pt-BR']} value={l} onValueChange={(x) => { say(x); set(x) }} /><GlassLanguageSwitcher aria-label="Two" languages={['en', 'de', 'ka', 'ar']} onValueChange={(x) => { document.documentElement.lang = x; document.documentElement.dir = x === 'ar' ? 'rtl' : 'ltr' }} /><GlassPanel className="p-2"><GlassLanguageSwitcher aria-label="Icon" variant="plain" display="icon" languages={['en', 'de']} /></GlassPanel><GlassButton>Btn</GlassButton></div> }
export const Links = () => { const q = new URLSearchParams(location.search); const to = (l: string) => { const u = new URLSearchParams(q); u.set('lang', l); return `index.html?${u}` }; return <div className="flex items-center gap-3 p-4"><p>{q.get('lang') === 'de' ? 'Guten Tag' : 'Good day'}</p><GlassLanguageSwitcher languages={['en', 'de', 'ka'].map((value) => ({ value, href: to(value) }))} /></div> }
