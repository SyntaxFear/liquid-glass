import { useEffect, useRef, useState } from 'react'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'

/** A till that puts itself away after a while, whatever is open, and remembers it over a reload. */
export function Till() {
  const [locked, setLocked] = useState(() => localStorage.getItem('locked') === '1')
  const [size, setSize] = useState('')
  useEffect(() => localStorage.setItem('locked', locked ? '1' : '0'), [locked])
  useEffect(() => { (window as any).lock = () => setLocked(true) }, [])
  return <main className="p-4"><h1>Till</h1><GlassDialog><GlassDialogTrigger>Order</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Order</GlassDialogTitle><GlassInput aria-label="Name" /></GlassDialogContent></GlassDialog>
    <GlassInput aria-label="Table" /><select aria-label="n"><option>1</option></select>
    <div style={{ height: 1500 }} /><p id="end">End {size}</p>
    <GlassLockScreen locked={locked} onLockedChange={setLocked} check={(c) => new Promise((r) => setTimeout(() => r(c === '2468'), 200))}><GlassItemGroup><GlassItem title="Kitchen" description="Table 4 is ready" meta="now" /></GlassItemGroup></GlassLockScreen></main>
}

const o = (value: string, label: string, children?: GlassCascaderOption[]): GlassCascaderOption => ({ value, label, children })
const places = [o('eu', 'Europe', [o('ge', 'Georgia', [o('tb', 'Tbilisi'), o('bt', 'Batumi')]), o('pt', 'Portugal', [o('li', 'Lisbon')])]), o('as', 'Asia', [o('jp', 'Japan', [o('ky', 'Kyoto')])])]
/** The options come from a server after the saved value. */
export function Late() {
  const [opts, setOpts] = useState<GlassCascaderOption[]>([]); const [v, setV] = useState<string[] | null>(() => JSON.parse(localStorage.getItem('c') ?? '["eu","ge","bt"]'))
  useEffect(() => { const t = setTimeout(() => setOpts(places), 1500); return () => clearTimeout(t) }, [])
  return <main className="p-4"><h1>Profile</h1><form onSubmit={(e) => { e.preventDefault(); document.querySelector('#fd')!.textContent = JSON.stringify([...new FormData(e.currentTarget)]) }}><GlassField name="place"><GlassFieldLabel>Place</GlassFieldLabel><GlassCascader options={opts} value={v} onValueChange={(n) => { setV(n); localStorage.setItem('c', JSON.stringify(n)) }} /></GlassField><GlassSoftButton type="submit">Save</GlassSoftButton></form><p id="v">{JSON.stringify(v)}</p><p id="fd" /></main>
}
const inside: Record<string, string[]> = { Clients: ['Alder', 'Museum'], Museum: ['Contracts', 'Photos'], Photos: ['Opening', 'Rooms'] }
const folder = (n: string): GlassCascaderOption => ({ value: n, label: n + ' folder', children: inside[n] && [] })
/** A place that was saved last week, whose lists are fetched as they open. */
export function Saved() {
  const [v, setV] = useState<string[] | null>(['Clients', 'Museum', 'Photos', 'Rooms'])
  return <main className="p-4"><GlassField><GlassFieldLabel>Folder</GlassFieldLabel><GlassCascader anyLevel options={['Clients', 'Other'].map(folder)} loadChildren={({ value }) => new Promise((r) => setTimeout(() => r(inside[value].map(folder)), 300))} value={v} onValueChange={(n) => setV(n)} search="Find" /></GlassField><p id="v">{JSON.stringify(v)}</p></main>
}

export function Batteries() {
  const [v, setV] = useState<number | null>(null); useEffect(() => { const t = setTimeout(() => setV(0.62), 500); return () => clearTimeout(t) }, [])
  return <main className="p-4"><GlassNavbar><GlassNavbarBrand href="#">Home</GlassNavbarBrand><GlassBattery value={v} max={1} charging aria-label="Laptop" /></GlassNavbar>
    <GlassItemGroup className="mt-4 max-w-sm">{[['Phone', 100], ['Watch with a rather long name', 7], ['Ring', 0], ['Pen', 20.4]].map(([n, x]) => <GlassItem key={n} title={n as string} description="Here" actions={<GlassBattery value={x as number} aria-label={`${n}`} className="flex-row-reverse" />} />)}</GlassItemGroup>
    <div className="mt-4 flex flex-wrap gap-6"><GlassBattery size="lg" value={64} label="Phone" color="#0088ff" /><GlassBattery size="lg" value={12} label="Car" /><GlassBattery size="md" value={45} label="Pods" /><GlassBattery size="lg" value={320} max={500} label="Bike" format={(v) => `${v} km`} /><GlassBattery size="lg" value={null} label="Lamp" /></div></main>
}
export function Article() {
  return <main className="p-4"><h1>Long article</h1><a id="first" href="#s3">To part 3</a>{Array.from({ length: 12 }, (_, i) => <section key={i} id={`s${i}`}><h2>Part {i}</h2><p>{'It rained all week and we did not mind at all. '.repeat(30)}</p></section>)}<footer className="py-6">Footer <a href="#x">Imprint</a></footer><GlassBackToTop showProgress /></main>
}
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><path fill="#f9cba0" d="M0 0h1200v800H0z"/></svg>')}`
export function Shop() {
  const [cart, setCart] = useState<string[]>([])
  return <main className="p-4"><h1>The room</h1><div className="grid gap-4 md:grid-cols-2">{[0, 1].map((r) => <GlassHotspots key={r} aria-label={`Room ${r}`}><img src={pic} width={1200} height={800} alt="Room" className="h-auto w-full rounded-3xl" />
    {[['Lamp', 4, 6], ['Chair', 50, 50], ['Rug', 96, 95]].map(([n, x, y]) => <GlassHotspot key={n} x={x as number} y={y as number} label={n as string} ><GlassPopoverTitle>{n}</GlassPopoverTitle><GlassPopoverDescription>Oak, made to last. 84 dollars.</GlassPopoverDescription><GlassSoftButton onClick={() => setCart((c) => [...c, `${n}${r}`])}>Add</GlassSoftButton></GlassHotspot>)}</GlassHotspots>)}</div><p id="cart">{cart.join(' ')}</p><div style={{ height: 900 }} /></main>
}
