import { useState } from 'react'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const many = Array.from({ length: 30 }, (_, i) => ({ value: 'v' + i, label: 'Column ' + i }))
export const Many = () => { const [v, s] = useState<string[]>([]); return <div className="max-w-xl"><GlassTransferList aria-label="Cols" options={many} value={v} onValueChange={s} /><output data-out="">{v.join()}</output></div> }
export const Board = () => (
  <GlassBentoGrid columns={3}>
    <GlassBentoTile title={<h3>Visitors</h3>} across={2}><GlassLineChart {...({ 'aria-label': 'Visitors', data: [{ m: 'Jan', v: 3 }, { m: 'Feb', v: 9 }, { m: 'Mar', v: 5 }], x: 'm', series: [{ key: 'v', label: 'Visitors' }] } as any)} /></GlassBentoTile>
    <GlassBentoTile title={<h3>Range</h3>}><GlassSelect label="Range" value="a" options={['a', 'b', 'c', 'd', 'e', 'f'].map((v) => ({ value: v, label: 'Last ' + v }))} /></GlassBentoTile>
    <GlassBentoTile title={<h3>Van</h3>} description="Parked"><div className="flex h-full items-end justify-between"><GlassBattery size="lg" value={48} label="Van" /></div></GlassBentoTile>
    <GlassBentoTile across={2} title={<h3>Last sale</h3>}><GlassReceipt variant="bare" title="Tin" items={[{ id: 'a', title: 'Cup', price: 4 }]} /></GlassBentoTile>
  </GlassBentoGrid>
)
export const Night = () => {
  const [v, s] = useState<number | null>(0), [d, sd] = useState(false)
  return <div data-theme={d ? 'dark' : 'light'} className="flex gap-4 p-6" style={{ background: d ? '#111' : '#eee' }}><GlassBattery size="lg" value={v} label="Bike" /><GlassBattery size="lg" value={v} charging label="Bike" /><GlassButton onClick={() => s(null)}>none</GlassButton><GlassButton onClick={() => s(0.4)}>little</GlassButton><GlassButton onClick={() => s(100)}>full</GlassButton><GlassButton onClick={() => sd(!d)}>dark</GlassButton></div>
}
const cats = Array.from({ length: 7 }, (_, i) => ({ id: 'c' + i, label: 'Category ' + i, description: 'What it is for, in a sentence that is a little long for a phone.', required: !i }))
const Inner = () => <GlassButton onClick={() => toast('Added to basket')}>Buy</GlassButton>
export const Cookies = () => <><GlassToaster /><Inner /><p style={{ marginTop: 300 }}>Text</p><GlassCookieConsent categories={cats} /></>
export const Folded = () => { const [n, s] = useState(1); return <div className="max-w-sm"><GlassCollapsible><GlassCollapsibleTrigger>Show receipt</GlassCollapsibleTrigger><GlassCollapsibleContent><GlassReceipt title="Tin & Thread" items={Array.from({ length: n }, (_, i) => ({ id: i + '', title: 'Thing ' + i, price: 1.005, quantity: i }))} payments={[{ label: 'Card', amount: 3 }]} currency="JPY" /></GlassCollapsibleContent></GlassCollapsible><GlassButton onClick={() => s(n + 5)}>More</GlassButton></div> }
