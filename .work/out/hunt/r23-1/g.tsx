import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
export { Sheet as Share } from './size'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string) => (v: unknown) => void (w[n] = [...(w[n] ?? []), v])
const words = <p className="p-4 text-lg">A town by a river: two bridges, three boats and a park.</p>
export const Country = () => <GlassCountryPicker aria-label="Country" suggested={['GE']} onValueChange={log('said')} />
export const Month = () => <GlassMonthPicker aria-label="Month" defaultValue="2026-05" today="2026-10-10" onValueChange={log('said')} />
export const Charts = () => <div className="flex w-full flex-col gap-4"><GlassRadarChart aria-label="r" data={[{ k: 'Speed', a: 4, b: 8 }, { k: 'Power', a: 7, b: 3 }, { k: 'Range', a: 5, b: 6 }, { k: 'Grip', a: 9, b: 2 }]} x="k" series={[{ key: 'a' }, { key: 'b' }]} defaultActive={1} /><GlassOrgChart aria-label="o" defaultValue="b" items={[{ value: 'a', label: 'Ana', children: [{ value: 'b', label: 'Bo' }, { value: 'c', label: 'Cy' }] }]} /></div>
export const Cards = () => <div className="flex w-full flex-col gap-4"><GlassJsonViewer title="a.json" data={{ a: 1, b: [1, 2] }} defaultExpanded={2} /><GlassMagnifier className="h-40 w-72 bg-[#ffd23f]" rest={{ x: 40, y: 40 }}>{words}</GlassMagnifier><GlassFlipCard aria-label="f" className="h-32 w-60 p-5" front="Porto" back="Back" /><GlassCoupon variant="glass" offer="20%" title="First" code="HI" onApply={() => {}} /></div>
export const Keys = () => <div className="flex w-full flex-col gap-4"><GlassScrollProgress /><input id="i" /><GlassVirtualKeyboard /><GlassXYPad /><GlassControlCenter aria-label="c"><GlassControlSlider label="V" defaultValue={50} onValueCommit={log('v')} /><GlassControlToggle label="W" columns={2} defaultPressed /></GlassControlCenter><div style={{ height: 1500 }} /></div>
export const Touch = () => <div className="flex w-full flex-col gap-4"><div style={{ height: 300 }} /><Charts /><Cards /><Keys /></div>
