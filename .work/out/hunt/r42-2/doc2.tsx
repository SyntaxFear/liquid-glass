import { useState } from 'react'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'

export function Stack() {
  const [v, setV] = useState(0); const [l, setL] = useState(['a', 'b', 'c', 'd'])
  return <div className="flex flex-col items-center gap-6 p-6"><GlassCardStack aria-label="One" value={v} onValueChange={setV} className="h-40 w-72">{l.map((x) => <div key={x}>Card {x} <input aria-label={'in ' + x} /></div>)}</GlassCardStack>
    <button onClick={() => setV(3)}>last</button><button onClick={() => setL((q) => ['z', ...q])}>before</button><output data-out>{v}</output>
    <GlassCardStack aria-label="Two" loop className="h-40 w-72">{['x', 'y'].map((x) => <div key={x}>Round {x}</div>)}</GlassCardStack></div>
}
const file = new File(['hello from a File'], 'note.txt', { type: 'text/plain' })
export function Look() {
  const [src, setSrc] = useState<Blob>()
  return <div className="flex gap-3 p-6"><button onClick={() => setTimeout(() => setSrc(new Blob(['came late'])), 1500)}>fetch</button><GlassQuickLook files={[file, { name: 'late.txt', src }, { name: 'none.xyz', src: '' }, { name: 'own.txt', content: <p>My view</p> }, { name: 'data.csv', src: new Blob(['a,b\n1,"x, y"\n']) }, { name: 'page.html', src: new Blob(['<h1 onclick=1>raw</h1>']) }]}>
    {[0, 1, 2, 3, 4, 5].map((i) => <GlassQuickLookItem key={i} index={i} />)}</GlassQuickLook>
    <GlassQuickLook files={[{ name: 'other.txt', src: new Blob(['second one']) }]}><GlassQuickLookItem index={0} /></GlassQuickLook></div>
}
const people = [{ value: 'ana', label: 'Ana', children: [{ value: 'ben', label: 'Ben', children: [{ value: 'cat', label: 'Cat' }, { value: 'dan', label: 'Dan' }] }, { value: 'eve', label: 'Eve', disabled: true }] }]
export function Org() {
  const [e, setE] = useState(['ana']); const [v, setV] = useState<string | null>(null)
  return <div className="p-6"><GlassOrgChart aria-label="People" items={people} expanded={e} onExpandedChange={setE} value={v} onValueChange={setV} /><output data-out>{JSON.stringify([e, v])}</output><GlassOrgChart aria-label="Off" items={people} disabled /><GlassOrgChart aria-label="Nob" items={[]} /></div>
}
export function Bento() {
  const [n, setN] = useState(0)
  return <div className="p-4"><output data-out>{n}</output><GlassBentoGrid columns={4}><GlassBentoTile across={2} down={2} title={<h3><a href="#one" className="after:absolute after:inset-0">One</a></h3>} description="Words"><button className="relative z-2" onClick={() => setN(n + 1)}>Inside</button></GlassBentoTile><GlassBentoTile title="Two" /><GlassBentoTile title="Three" media={<img alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='900'/%3E" />} /><GlassBentoTile across={2} title="Four" /><GlassBentoTile across={3} title="Five" /></GlassBentoGrid></div>
}
export function Calc() {
  const [v, setV] = useState<number | null>(12); const [log, setLog] = useState<string[]>([])
  return <div className="flex flex-wrap gap-4 p-4"><GlassCalculator aria-label="A" value={v} onValueChange={setV} onResult={(n, s) => setLog((l) => [...l, `${s}=${n}`])} /><button onClick={() => setV(1000)}>give</button><GlassCalculator aria-label="B" locale="de" defaultValue={1234.5} /><output data-out>{String(v)} {log.join(' | ')}</output></div>
}
const opts = ['one', 'two', 'three', 'four'].map((x) => ({ value: x, label: x, disabled: x === 'four' }))
export function Form() {
  const [s, setS] = useState('')
  return <form className="flex flex-col gap-4 p-4" onSubmit={(e) => { e.preventDefault(); setS(JSON.stringify([...new FormData(e.currentTarget)])) }}>
    <GlassTransferList aria-label="List" name="list" options={opts} defaultValue={['two', 'four']} filterable /><GlassShortcutRecorder aria-label="Keys" name="keys" defaultValue="mod+k" /><GlassShortcutRecorder aria-label="Bare" name="bare" bare />
    <GlassSeatPicker aria-label="Seat" name="seat" max={1} defaultValue={['A2']} rows={[{ label: 'A', seats: ['A1', 'A2', null, 'A3'] }]} /><button>send</button><button type="reset">reset</button><output data-out>{s}</output></form>
}
export const Bars = () => <div className="p-4"><GlassScrollProgress className="top-14" from="#text" /><div className="relative h-60 overflow-auto" data-box><GlassScrollProgress className="sticky top-0" color="red" /><div className="h-[900px]">long</div></div><div className="h-[700px]" /><article id="text" className="h-[1500px] bg-black/10">text</article><div className="h-[900px]" /></div>
export function Flow() {
  const [a, setA] = useState<string | number | null>('B')
  return <div className="p-4"><GlassSankeyChart aria-label="Flows" active={a} onActiveChange={setA} data={[{ from: 'A', to: 'B', value: 5 }, { from: 'B', to: 'C', value: 5 }, { from: 'C', to: 'A', value: 2 }, { from: 'B', to: 'D', value: null }, { from: 'A', to: 'B', value: 1 }]} /><output data-out>{String(a)}</output></div>
}
