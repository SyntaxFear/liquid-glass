import { useMemo, useState } from 'react'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassQuickLook, GlassQuickLookItem, createDialogController } from '@/components/liquid-glass/glass-quick-look'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (...v: unknown[]) => void (w.said = [...(w.said ?? []), v])
const useP = (first: any = {}) => { const [p, set] = useState<any>(first); w.set = (n: any) => set((o: any) => ({ ...o, ...n })); return p }
export const Tint = () => <main className="grid gap-4 p-6"><GlassMaskedInput aria-label="a" mask="####" material="tinted" className="bg-emerald-600 text-white" defaultValue="12" /><GlassMaskedInput aria-label="b" mask="####" material="tinted" className="bg-amber-200 text-black rounded-xl" /><GlassMaskedInput aria-label="c" mask="####" surface="liquid" defaultValue="12" /><GlassMaskedInput aria-label="d" mask="####" surface="frosted" /></main>
const svg = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#0a7"/><circle cx="300" cy="200" r="120" fill="#fc3"/></svg>')
const txt = (s: string) => 'data:text/plain,' + encodeURIComponent(s)
const FILES = [
  { src: svg, name: 'Harbour.svg', size: 2_480_000, thumbnail: svg },
  { src: txt('a;b\n1;2'), name: 'Costs.csv', size: 1_240 },
  { src: svg, name: 'noending', type: 'image/svg+xml', size: 10 },
  { src: txt('const a = 1\n'), name: 'a.ts', description: <b>My line</b> },
  { name: 'Own.xyz', content: <p id="own">own view</p> },
  { name: 'Waits.png' }, { name: 'None.png', src: '' }, { name: 'Deck.key', src: txt('x'), size: 0 },
  { name: 'typed', type: 'text/plain', src: txt('typed text') },
]
const ctl = typeof window === 'undefined' ? (undefined as any) : createDialogController()
const Row = () => <div className="flex flex-wrap gap-2">{FILES.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div>
export const Look = () => {
  const p = useP(); const files = useMemo(() => FILES, [])
  return <main className="p-6"><GlassQuickLook files={files} onIndexChange={(i) => log('i', i)} onOpenChange={(o) => log('o', o)} actions={(f, i) => <GlassSoftButton size="lg" variant="bare" aria-label={`act ${i} ${f.name}`}>act</GlassSoftButton>} {...p}><Row /></GlassQuickLook></main>
}
export const LookOpen = () => { const p = useP(); return <main className="p-6"><GlassQuickLook files={FILES} defaultOpen defaultIndex={3} actions={<GlassSoftButton size="lg" variant="bare">node</GlassSoftButton>} labels={{ close: 'Zu', previous: 'Vor', next: 'Nach', count: (a, b) => `${a} von ${b}`, unknown: 'Unbekannt', error: 'Fehler', download: 'Laden', cut: 'Teil', loading: 'Lädt' }} locale="de" {...p} /></main> }
export const LookCtl = () => { const [open, setOpen] = useState(false); return <main className="p-6 grid gap-4 justify-items-start"><GlassButton onClick={() => ctl.open()}>by controller</GlassButton><GlassQuickLook controller={ctl} files={FILES} dim={0.8} tint={0.3} blur={2} className="w-96 h-80" /><GlassButton onClick={() => setOpen(true)}>by open</GlassButton><GlassQuickLook files={FILES} open={open} onOpenChange={setOpen} index={1} /><GlassQuickLook files={[new File(['hello file'], 'mine.txt')]}><GlassQuickLookItem index={0} className="w-40">children</GlassQuickLookItem><GlassQuickLookItem index={0} asChild><GlassButton>as child</GlassButton></GlassQuickLookItem></GlassQuickLook></main> }

const load = async (q: string, signal: AbortSignal, country: string | null) => {
  log('load', q, country)
  await new Promise((r) => setTimeout(r, 60)); if (q.startsWith('err')) throw new Error('no'); if (q.startsWith('zzz')) return []
  return [{ value: '1', label: '1 Main Street', description: 'Springfield', address: { line1: '1 Main Street', city: 'Springfield', region: 'California', postalCode: '90210' } }, { value: '2', label: '2 Lazy Road', address: async () => { await new Promise((r) => setTimeout(r, 300)); if (q.includes('bad')) throw new Error('x'); return { line1: '2 Lazy Road', city: 'Lazytown', region: 'NY', postalCode: '10001' } } }, { value: '3', label: '3 Bare Lane' }]
}
export const Addr = () => { const p = useP(); const [a, set] = useState<Partial<GlassAddress>>({ country: 'US' }); w.a = a; return <main className="p-6"><form id="f" onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }}><GlassAddressInput legend="Shipping address" id="ad" name="ship" value={a} onValueChange={(n, d) => { log('c', n, d.option?.value); set(n) }} loadOptions={load} regions={{ US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] }} {...p} /><button>go</button></form></main> }
export const AddrAll = () => <main className="grid gap-10 p-6"><GlassAddressInput legend="Adresse" size="sm" required defaultValue={{ country: 'DE' }} optionalLabel="freiwillig" labels={{ country: 'Land', street: 'Straße und Hausnummer', apartment: 'Zusatz', city: 'Ort', town: 'Ort', postalCode: 'Postleitzahl', postcode: 'Postleitzahl', zip: 'ZIP Code', state: 'Bundesstaat' }} /><GlassAddressInput aria-label="off" size="lg" disabled defaultValue={{ country: 'JP', city: 'Kyoto' }} /></main>
export const Flow = () => { const p = useP(); return <main className="p-6"><GlassFlowDiagram aria-label="An order" id="fl" onActiveChange={(a) => log(a)} data={[{ from: 'Order', to: 'In stock?' }, { from: 'In stock?', to: 'Pack', label: 'Yes' }, { from: 'In stock?', to: 'Reorder', label: 'No' }, { from: 'Reorder', to: 'In stock?' }]} {...p} /></main> }
const N = [{ id: 'Order', icon: <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8" /></svg>, tone: 'blue' as const, description: 'Somebody orders' }, { id: 'In stock?', tone: 'orange' as const, label: 'Is it in stock?' }, { id: 'Pack', kind: 'end' as const, tone: 'green' as const }, { id: 'Reorder', kind: 'choice' as const, tone: 'red' as const }, { id: 'Alone', tone: 'neutral' as const }]
export const FlowAll = () => <main className="grid gap-8 p-6"><GlassFlowDiagram aria-label="a" nodes={N} defaultActive="In stock?" data={[{ from: 'Order', to: 'In stock?' }, { from: 'In stock?', to: 'Pack', label: 'Yes' }, { from: 'In stock?', to: 'Reorder', label: 'No' }, { from: 'Reorder', to: 'In stock?', label: 'Back' }]} /><GlassFlowDiagram aria-label="b" orientation="horizontal" nodes={N} defaultActive="Order" data={[{ from: 'Order', to: 'In stock?' }, { from: 'In stock?', to: 'Pack', label: 'Yes' }, { from: 'In stock?', to: 'Pack', label: 'Maybe' }, { from: 'In stock?', to: 'Reorder', label: 'No' }]} /><GlassFlowDiagram data={[]} empty={<b>none</b>} /></main>
const D = [{ label: 'Photos', value: 41.2e9 }, { label: 'Apps', value: 22.8e9 }, { label: 'Music', value: 6.1e9 }]
export const Store = () => { const p = useP(); return <main className="p-6"><GlassStorageMeter id="st" label="iPhone" max={128e9} data={D} {...p} /></main> }
export const StoreAll = () => <main className="grid gap-6 p-6"><GlassStorageMeter label="iPhone" max={128e9} data={D} size="lg" /><GlassStorageMeter label="sm" size="sm" max={128e9} data={D} tube={false} freeLabel={null} /><GlassStorageMeter label="over" max={50e9} data={D} /><GlassStorageMeter label="many" max={100} format={(n) => `${n} seats`} valueLabel={(a, b) => `${a} / ${b}`} restLabel="Andere" data={[...Array(9)].map((_, i) => ({ label: `T${i}`, value: i + 1, ...(i === 8 ? { color: '#a0f' } : i === 7 ? { tone: 'green' as const } : {}) }))} /><GlassStorageMeter aria-label="none" max={0} data={D} emptyLabel="Nichts" /><GlassStorageMeter aria-label="quiet" max={128e9} data={D} showValue={false} legend={false} className="w-60" /></main>
