import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassResultPage } from '@/components/liquid-glass/glass-result-page'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'
const P: Record<string, (c: string) => any> = {
  radar: (c) => <GlassRadarChart className={c} aria-label="r" data={[{ a: 'x', v: 1 }, { a: 'y', v: 2 }, { a: 'z', v: 3 }]} x="a" series={[{ key: 'v' }]} />,
  funnel: (c) => <GlassFunnelChart className={c} aria-label="f" data={[{ label: 'a', value: 3 }, { label: 'b', value: 2 }]} />,
  scatter: (c) => <GlassScatterPlot className={c} aria-label="s" data={[{ a: 1, b: 2 }, { a: 4, b: 5 }]} x="a" y="b" />,
  meter: (c) => <GlassStorageMeter className={c} label="m" max={9} data={[{ label: 'a', value: 3 }]} />,
  thread: (c) => <GlassCommentThread className={c} comments={[{ id: '1', author: 'Ana', body: 'Hello' }]} onSend={() => {}} />,
  result: (c) => <GlassResultPage className={c} title="Paid" />,
  scanner: (c) => <GlassBarcodeScanner className={c} />,
  list: (c) => <GlassVirtualList className={c} items={[1, 2, 3]}>{(n) => <p>{n}</p>}</GlassVirtualList>,
  spot: (c) => <GlassSpotlightCard className={c}>Hi</GlassSpotlightCard>,
  slots: (c) => <GlassBookingSlots className={c} aria-label="b" slots={['2026-10-16T09:00']} />,
  wheel: (c) => <GlassWheelPicker className={c} aria-label="w" options={['Small', 'Medium']} intro={false} />,
  radial: (c) => <GlassRadialMenu className={c} label="Add" items={[{ label: 'a', icon: 'a', onSelect() {} }]} />,
}
const C = ['', 'mx-4', 'md:mx-4', '-mx-4 md:mx-0', 'mx-4 max-w-md', 'md:ml-40', 'mx-auto max-w-md', 'md:mx-auto', 'w-full', 'md:w-1/2']
const IN = { block: 'px-5', row: 'flex gap-2 px-5', column: 'flex flex-col px-5', grid: 'grid sm:grid-cols-2 px-5' }
export function All() {
  return <>{Object.entries(P).map(([n, f]) => Object.entries(IN).map(([p, pc]) => C.map((c) => <div key={n + p + c} className="overflow-clip"><div className={pc} data-k={`${n}|${p}|${c}`}>{f(c)}{p === 'row' ? <i className="w-10 shrink-0" /> : null}</div><div className={pc} data-d="">{<div className={(p === 'row' && !/w-/.test(c.replace(/max-w-\S+/, '')) ? 'w-full min-w-0 ' : '') + c}>div</div>}{p === 'row' ? <i className="w-10 shrink-0" /> : null}</div></div>)))}</>
}
