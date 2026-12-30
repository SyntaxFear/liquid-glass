import { useState } from 'react'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const w = window as any
const say = (...x: unknown[]) => { (w.said ??= []).push(x.length > 1 ? x : x[0]) }
/** A page's state, set from the test: set({ … }) in one render. */
const useS = (first: any) => { const [s, set] = useState<any>(first); w.put = (x: any) => set((o: any) => ({ ...o, ...x })); w.now = s; return [s, (x: any) => set((o: any) => ({ ...o, ...x }))] as const }

export function ListAdd() {
  const [items, set] = useState(() => Array.from({ length: 200 }, (_, i) => ({ id: i, name: `Order ${i}` })))
  const [list] = useState(createVirtualListController)
  const add = (align?: any) => { set([...items, { id: items.length, name: `Order ${items.length}` }]); list.scrollTo(items.length, { align }) }
  return <div className="w-80"><button data-add="" onClick={() => add()}>Add</button><button data-end="" onClick={() => add('end')}>Add</button><button data-many="" onClick={() => { const more = Array.from({ length: 50 }, (_, i) => ({ id: 1000 + i, name: `Late ${i}` })); set([...items, ...more]); list.scrollTo(items.length, { align: 'start' }) }}>Many</button>
    <GlassVirtualList aria-label="Orders" controller={list} items={items} itemKey={(o) => o.id} className="h-72">{(o) => <GlassItem title={o.name} />}</GlassVirtualList></div>
}
export function ListAny() {
  const [s] = useS({ n: 300, from: 0, est: 48 }), [list] = useState(createVirtualListController); w.list = list
  return <div className="w-80"><GlassVirtualList aria-label="Orders" controller={list} estimatedSize={s.est} items={Array.from({ length: s.n }, (_, i) => ({ id: s.from + i }))} itemKey={(o) => o.id} className="h-72" onReachEnd={s.more ? () => say('more') : undefined}>{(o) => <GlassItem title={`Order ${o.id}`} onClick={() => say(o.id)} />}</GlassVirtualList></div>
}
export function Gallery() {
  const [i, set] = useState(1), q = new URLSearchParams(location.search)
  return <div className="w-96"><button data-next="" onClick={() => set(i === 1 ? 2 : 1)}>next</button><GlassMagnifier zoom={2.5} rest={q.get('rest') ? { x: 50, y: 50 } : undefined} detail={`https://cdn.test/big${i}.svg`} className="aspect-[3/2]"><img src={`https://cdn.test/small${i}.svg`} alt="shoe" /></GlassMagnifier></div>
}
export function Lens() { const [s] = useS({ zoom: 2, size: 'md', disabled: false, rest: undefined }); return <div className="w-96"><GlassMagnifier zoom={s.zoom} size={s.size} disabled={s.disabled} rest={s.rest} className="aspect-[3/2]"><img src={s.src ?? '/a.svg'} alt="x" /></GlassMagnifier></div> }
export function Forget() {
  const { choice, ask, forget } = useCookieConsent()
  return <div><button data-ask="" onClick={ask}>ask</button><button data-forget="" onClick={forget}>forget</button><p data-choice="">{JSON.stringify(choice)}</p>
    <GlassDialog><GlassDialogTrigger data-settings="">Settings</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><button data-ask2="" onClick={ask}>Cookies</button></GlassDialogContent></GlassDialog>
    <GlassCookieConsent onConsent={(c) => say(c)} categories={[{ id: 'necessary', label: 'Necessary', required: true }, { id: 'statistics', label: 'Statistics' }]} /></div>
}
export function Consent() {
  const [s, set] = useS({ choice: null, cats: [{ id: 'necessary', label: 'Necessary', required: true }, { id: 'statistics', label: 'Statistics' }], align: 'start', refuse: false }), { ask } = useCookieConsent()
  return <div><button data-ask="" onClick={ask}>ask</button><p>{'words '.repeat(300)}</p><GlassCookieConsent align={s.align} categories={s.cats} choice={s.choice} onConsent={(c) => { say(c); s.refuse || set({ choice: c }) }} labels={s.labels}>{s.text}</GlassCookieConsent></div>
}
export function Pad() { const [s, set] = useS({ value: '', type: 'digits', max: 4, disabled: false, size: 'md' }); return <form onChange={() => say('form')}><p data-v="">{String(s.value)}</p><GlassNumberKeypad name="pin" size={s.size} letters={s.letters} corner={s.corner} places={s.places} required value={s.free ? undefined : s.value} type={s.type} maxLength={s.max} disabled={s.disabled} locale={s.locale} onComplete={(v) => { say('complete', v); s.clear && set({ value: '', disabled: true }) }} onValueChange={(v) => { say(v); s.refuse || set({ value: v }) }} /></form> }
const A = [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal', children: [{ value: 'lis', label: 'Lisbon' }, { value: 'opo', label: 'Porto' }] }, { value: 'ge', label: 'Georgia' }] }, { value: 'as', label: 'Asia', children: [{ value: 'jp', label: 'Japan' }] }]
const B = [{ value: 'fruit', label: 'Fruit', children: [{ value: 'fig', label: 'Fig' }] }, { value: 'salt', label: 'Salt' }]
w.A = A; w.B = B
export function Casc() { const [s, set] = useS({ options: A, value: ['eu', 'pt', 'lis'] }); return <form data-f=""><GlassCascader aria-label="Place" name="place" options={s.options} value={s.value} anyLevel={s.any} search={s.search} size={s.size} readOnly={s.ro} disabled={s.disabled} onValueChange={(v, o) => { say(v, o.map((x) => x.label)); s.refuse || set({ value: v }) }} /></form> }
export function Watch() { const [s, set] = useS({ running: false, laps: [] }); return <GlassStopwatch size={s.size} precision={s.precision} variant={s.variant} lappable={s.lappable} running={s.free ? undefined : s.running} laps={s.free ? undefined : s.laps} disabled={s.disabled} onRunningChange={(r, ms) => { say('run', r, Math.round(ms)); s.refuse || set({ running: r }) }} onLapsChange={(l) => { say('laps', l.length); s.refuse || set({ laps: l }) }} onReset={() => say('reset')} /> }
const R = { US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }], CA: [{ value: 'QC', label: 'Quebec' }] }
export function Addr() { const [s, set] = useS({ value: { country: 'US', line1: '1 Main', city: 'Reno', region: 'CA', postalCode: '90000' }, regions: R }); return <form className="w-96"><GlassAddressInput aria-label="A" name="a" size={s.size} required={s.required} disabled={s.disabled} readOnly={s.ro} countries={s.countries} regions={s.regions} value={s.value} onValueChange={(v) => { say(v); s.refuse || set({ value: v }) }} loadOptions={s.load ? async (q: string) => [{ value: '1', label: q + ' Street 1', address: { country: 'FR', city: 'Lyon', postalCode: '69001' } }] : undefined} /></form> }
export function Clock() { const [s, set] = useS({ cities: [{ timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Tokyo' }] }); return <div className="w-80"><GlassWorldClock cities={s.cities} at={s.at} home={s.home} seconds={s.seconds} hour12={s.hour12} size={s.size} locale={s.locale} variant={s.variant} onRemove={s.rm ? (c) => set({ cities: s.cities.filter((x: any) => x !== c) }) : undefined} /></div> }
const P = [{ value: 'solo', title: 'Solo', price: { month: 10, year: 8 }, features: ['1 seat'] }, { value: 'team', title: 'Team', price: { month: 20, year: 16 }, originalPrice: { month: 25, year: 20 }, highlighted: true, badge: 'Most', features: ['10 seats'] }]
w.P = P
export function Price() { const [s, set] = useS({ plans: P, period: 'month', currency: 'USD' }); return <GlassPricingTable variant={s.variant} plans={s.plans} periods={s.periods ?? [{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a month, yearly' }]} period={s.period} currency={s.currency} currentPlan={s.current} currentPeriod={s.cp} onPeriodChange={(p) => { say(p); s.refuse || set({ period: p }) }} onChoose={async (p, per) => { say(p, per); await new Promise((r) => setTimeout(r, 500)); if (s.fail) return false; set({ current: p, cp: per }) }} /> }
const L = (n: number, k = 'app') => Array.from({ length: n }, (_, i) => ({ value: k + i, label: `${k} ${i}` }))
w.L = L
export function Apps() { const [s, set] = useS({ apps: L(7), value: 'app1', columns: 3 }); return <GlassAppSwitcher size={s.size} variant={s.variant} align={s.align} apps={s.apps} value={s.value} columns={s.columns} open={s.open} onOpenChange={s.ctl ? (o) => { say('open', o); set({ open: o }) } : undefined} onValueChange={(v) => { say(v); s.refuse || set({ value: v }) }}>{s.foot}</GlassAppSwitcher> }
export function Docky() { const [s] = useS({ n: 5, size: 'lg' }); return <div className="pt-40"><GlassDock size={s.size} magnify={s.magnify} aria-label="Apps">{Array.from({ length: s.n }, (_, i) => <GlassDockItem key={i} label={`App ${i}`} icon={<b>{i}</b>} badge={s.badge} running={s.running} disabled={s.off === i} onSelect={() => { say(i); return s.slow ? new Promise((r) => setTimeout(r, 700)) : undefined }} />)}</GlassDock></div> }
export function Rec() { const [s, set] = useS({ value: 'mod+k' }); return <GlassShortcutRecorder aria-label="Search" name="k" size={s.size} bare={s.bare} disabled={s.disabled} value={s.value} refuse={(k) => k === 'mod+s' && 'Used by Save'} onRecordingChange={(r) => say('rec', r)} onValueChange={(v) => { say(v); s.refuse || set({ value: v }) }} /> }
const F = (n: number, k = 'File') => Array.from({ length: n }, (_, i) => ({ name: `${k} ${i}.txt`, src: new Blob([`${k} text ${i}`], { type: 'text/plain' }) }))
w.F = F
export function Look() { const [s, set] = useS({ files: F(4), index: undefined }); return <GlassQuickLook files={s.files} index={s.index} open={s.open} onOpenChange={s.ctl ? (o) => { say('open', o); set({ open: o }) } : undefined} onIndexChange={(i) => { say(i); s.keep && set({ index: i }) }} actions={<button data-del="" onClick={() => set({ files: s.files.filter((_: any, i: number) => i !== (s.index ?? 0)) })}>Del</button>}>{s.files.map((f: any, i: number) => <GlassQuickLookItem key={f.name} index={i} />)}</GlassQuickLook> }
export function Card() { const [s, set] = useS({ price: 24, currency: 'EUR', soldOut: false, title: 'Mug' }); return <div className="w-60"><GlassProductCard variant={s.variant} title={s.title} price={s.price} originalPrice={s.was} currency={s.currency} soldOut={s.soldOut} badge={s.badge} rating={s.rating} description={s.text} onAdd={async () => { say('add'); await new Promise((r) => setTimeout(r, 400)); s.last && set({ soldOut: true }); if (s.fail) throw new DOMException('x', 'AbortError') }} /></div> }
export function None() { return <p>none</p> }
