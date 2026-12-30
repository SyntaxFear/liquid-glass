import { useState } from 'react'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { createToggleController, GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v?: any) => void (w['L_' + name] = [...(w['L_' + name] ?? []), v])
const days = Array.from({ length: 25 }, (_, i) => ({ day: `2026-10-${String(i + 1).padStart(2, '0')}`, open: 200 + i, high: 212 + i, low: 190 + i, close: 200 + i + (i % 3 ? 6 : -6) })) as any[]
days[4] = { day: '2026-10-05', open: null, high: 1, low: 1, close: 3 }; days[6].close = days[6].open
export const Candles = () => {
  const [a, set] = useState<number | null>(3)
  return (
    <div className="flex flex-col gap-6">
      <GlassCandlestickChart id="k1" data-x="1" aria-label="Coffee" data={days} x="day" xLabel="Day" format={{ style: 'currency', currency: 'USD' }} active={a} onActiveChange={(i) => { log('a')(i); set(i) }} openLabel="Auf" highLabel="Hoch" lowLabel="Tief" closeLabel="Zu" changeLabel="Weg" upTone="blue" downTone="orange">{({ left, right, y }) => <path id="mine" d={`M${left} ${y(210)}H${right}`} stroke="currentColor" />}</GlassCandlestickChart>
      <GlassCandlestickChart id="k2" aria-label="B" data={days.slice(0, 5)} x={(r) => new Date(r.day + 'T00:00Z')} xFormat={(x) => 'D' + new Date(x as any).getUTCDate()} format={(v) => v + ' x'} min={100} max={400} height={160} defaultActive={1} />
      <GlassCandlestickChart id="k3" data={[]} x="day" empty="Leer" height={80} />
    </div>
  )
}
const pts = Array.from({ length: 24 }, (_, i) => ({ km: 1 + (i % 8), price: 40 + ((i * 37) % 100), name: 'P' + i, g: 'G' + (i % 8), n: i * 10 })) as any[]
pts[1] = { ...pts[0], name: 'Twin' }; pts[2] = { ...pts[2], price: null }
export const Points = () => (
  <div className="flex flex-col gap-4">
    <GlassScatterPlot id="s1" data-x="1" aria-label="Houses" data={pts} x="km" xLabel="Distance" y="price" yLabel="Night" label="name" group="g" groupLabel="Sort" size="n" sizeLabel="Rooms" xFormat={(v) => v + ' km'} format={{ style: 'currency', currency: 'EUR' }} sizeFormat={(v) => v + ' r'} onActiveChange={log('p')} height={260} />
    <GlassScatterPlot id="s2" aria-label="Far" data={[{ a: 1000, b: 5 }, { a: 1010, b: 6 }]} x="a" y="b" legend={false} defaultActive={1} xMin={990} max={9} height={140} />
  </div>
)
const ctl = createToggleController(); w.like = ctl
export const Likes = () => {
  const [p, set] = useState(false)
  return (
    <div className="flex flex-wrap items-center gap-4">
      <GlassLikeButton id="l1" data-x="1" count={1282} onPressedChange={log('l')} />
      <GlassLikeButton count={9} label="Fails" countLabel={(n) => `${n} mal`} errorLabel="Nein" onPressedChange={() => new Promise((_, no) => setTimeout(() => no(new Error('off')), 400))} onPressError={(e: any) => log('e')(e.message)} variant="soft" size="lg" />
      <GlassLikeButton label="Cancel" count={5} onPressedChange={(_, d) => d.cancel()} /><GlassLikeButton label="Alone" size="lg" /><GlassLikeButton label="Yours" count={p ? 8 : 7} pressed={p} onPressedChange={set} controller={ctl} />
      <GlassLikeButton label="One" count={0} /><GlassLikeButton label="Off" count={3} defaultPressed disabled /><GlassLikeButton label="Star" tone="yellow" showLabel defaultPressed count={12438} locale="de" format={{ notation: 'standard' }} size="sm" />
    </div>
  )
}
const vc = createVirtualListController(); w.list = vc
export const Rows = () => {
  const [items, set] = useState(() => Array.from({ length: 5000 }, (_, i) => ({ id: i, name: `Order ${i + 1}` }))); w.setItems = set
  return <GlassVirtualList id="v" data-x="1" aria-label="Orders" items={items} itemKey={(o) => o.id} controller={vc} rowProps={(o) => ({ 'data-o': o.id })} className="h-96 w-80">{(o) => <GlassItem title={o.name} onClick={() => log('r')(o.id)} description={o.id % 5 ? undefined : 'x '.repeat(80)} />}</GlassVirtualList>
}
export const Load = () => {
  const [n, set] = useState(0); w.calls = w.calls ?? 0
  return <div className="flex gap-4"><GlassVirtualList aria-label="More" items={Array.from({ length: n }, (_, i) => i)} loadingLabel="Lädt" empty="Leer" onReachEnd={n < 60 ? () => { w.calls++; const c = w.calls; return new Promise<void>((done, no) => setTimeout(() => { if (c === 2) return no(new Error('net')); set((x) => x + 20); done() }, 400)) } : undefined} className="h-60 w-60" edges="line">{(i) => <p className="px-3 py-2">Row {i}</p>}</GlassVirtualList><GlassVirtualList aria-label="Few" items={[1, 2]} className="w-60">{(i) => <GlassItem title={'r' + i} />}</GlassVirtualList><GlassVirtualList items={[]} empty={<b>Eigen</b>} className="w-40" variant="bare">{() => null}</GlassVirtualList></div>
}
