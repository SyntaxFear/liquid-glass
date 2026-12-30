import { useState, type ReactNode } from 'react'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
const Row = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap items-start gap-5 p-2 text-neutral-900 dark:text-white">{children}</div>
const rows = Array.from({ length: 40 }, (_, i) => ({ id: i, name: `Oar ${i + 1}` }))
export function One() {
  return <Row>
    <GlassCard className="w-72 p-1.5"><GlassVirtualList variant="bare" edges="line" aria-label="Oars" items={rows} className="h-64 rounded-[22px]">{(r) => <GlassItem title={r.name} meta="In" />}</GlassVirtualList></GlassCard>
    <GlassVirtualList edges="blur" aria-label="Oars two" items={rows} className="h-64 w-56" rowProps={(r) => ({ 'data-oar': r.id })}>{(r) => <GlassItem title={r.name} size="sm" />}</GlassVirtualList>
    <GlassVirtualList aria-label="None" items={[]} className="h-40 w-56" empty="No oars">{() => null}</GlassVirtualList>
    <GlassNumberKeypad size="lg" type="phone" letters /><GlassNumberKeypad size="sm" type="decimal" places={0} defaultValue="12" /><GlassNumberKeypad size="sm" disabled />
  </Row>
}
export function Two() {
  return <Row>
    <GlassResultPage kind="warning" level={2} title="Paid, but the boat is late" className="w-96 py-6" actions={<GlassResultPageAction>See why</GlassResultPageAction>}>It comes at nine.</GlassResultPage>
    <GlassPanel className="w-80 p-2"><GlassResultPage size="md" kind="error" title="Refused" details={<GlassAlert title="Nothing was paid" />} actions={<><GlassResultPageAction>Again</GlassResultPageAction><GlassResultPageAction variant="quiet">Close</GlassResultPageAction></>} /></GlassPanel>
    <GlassStopwatch size="lg" defaultValue={3725430} defaultLaps={[1800000, 1200000]} aria-label="Long" /><GlassStopwatch size="sm" precision={0} disabled defaultValue={61000} aria-label="Off" />
    <GlassPanel className="p-4"><GlassReceipt variant="bare" title="Café" items={[{ id: '1', title: 'Tea', price: 2.1 }]} payments={[{ label: 'Card', amount: 2.1 }]} currency="GBP" /></GlassPanel>
    <div className="flex flex-col gap-3"><GlassThemeSwitcher size="lg" storageKey={null} target="#x" /><GlassThemeSwitcher showLabel storageKey={null} target="#x" /><GlassThemeSwitcher options={['light', 'dark']} showLabel storageKey={null} target="#x" /><GlassThemeSwitcher compact size="lg" storageKey={null} target="#x" /><GlassThemeSwitcher disabled showLabel storageKey={null} target="#x" /></div>
  </Row>
}
const c = Array.from({ length: 9 }, (_, i) => ({ n: `P${i}`, a: i - 3, b: 1000 * (i % 4) - 900, s: 5 + i * 9, g: 'abc'[i % 3] }))
export function Three() {
  return <Row>
    <div className="w-[420px]"><GlassScatterPlot aria-label="Below nought" data={c} x="a" xLabel="Change" y="b" yLabel="Money" format={{ style: 'currency', currency: 'GBP', notation: 'compact' }} size="s" sizeLabel="Boats" label="n" defaultActive={4} height={220} /></div>
    <div className="w-[340px]"><GlassRadarChart aria-label="Marks" data={c.slice(0, 5)} x="n" series={[{ key: 's', label: 'Boats' }]} defaultActive={2} height={220} /></div>
    <div className="w-[300px]"><GlassWordCloud aria-label="W" height={180} defaultActive={0} data={[{ label: 'river', value: 9, tone: 'blue' as any }, { label: 'oar', value: 4 }, { label: 'cox', value: 3, tone: 'red' as any }]} /></div>
    <GlassGauge size="lg" value={62} label="Tide" showValue><span className="text-sm">High</span></GlassGauge><GlassGauge value={62} aria-label="Bare" showValue={false} color="#af52de" />
    <GlassWheelPicker aria-label="Time" className="w-80"><GlassWheel aria-label="H" unit="hours" options={[1, 2, 3, 4]} defaultValue={2} /><GlassWheel aria-label="M" unit="min" loop options={[0, 15, 30, 45]} defaultValue={30} /></GlassWheelPicker>
    <GlassPanel className="p-4"><GlassWheelPicker aria-label="Boat" options={[{ value: 1, label: 'Single' }, { value: 2, label: 'Double', disabled: true }, { value: 4, label: 'Four' }, { value: 8, label: 'Eight' }]} defaultValue={4} readOnly /></GlassPanel>
    <GlassCountryPicker size="sm" aria-label="S" defaultValue="JP" /><GlassCountryPicker size="lg" aria-label="L" defaultValue="CD" disabled /><GlassCountryPicker aria-label="R" defaultValue="TR" readOnly surface="frosted" />
  </Row>
}
const svg = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 300 200"><path fill="#17384f" d="M0 0h300v200H0z"/><circle cx="210" cy="90" r="40" fill="#ffc53d"/><text x="20" y="110" font-size="24" fill="#fff">Regatta 1911</text></svg>')}`
export function Four() {
  const [open, setOpen] = useState(false)
  return <div className="p-2 text-neutral-900 dark:text-white"><div className="flex gap-4"><GlassMagnifier rest={{ x: 30, y: 55 }} size="sm" zoom={3} className="aspect-[3/2] w-96"><img src={svg} alt="Regatta" /></GlassMagnifier><GlassMagnifier rest={{ x: 70, y: 40 }} size="lg" className="aspect-[3/2] w-96"><img src={svg} alt="Regatta" /></GlassMagnifier><GlassMagnifier rest={{ x: 50, y: 40 }} className="w-64"><table className="w-full bg-white text-xs text-black"><tbody>{['Eights', 'Fours', 'Pairs'].map((x) => <tr key={x}><td className="p-3">{x}</td><td>06:12</td></tr>)}</tbody></table></GlassMagnifier></div>
    <div className="relative isolate mt-6 p-3"><span className="absolute top-0 left-10 -z-1 size-64 rounded-full bg-[#0a84ff]" /><GlassFooter variant="glass"><GlassFooterBrand asChild description="By the water"><a href="#a">Harbour</a></GlassFooterBrand><GlassFooterLinks aria-label="More"><GlassFooterGroup title="Club" open={open} onOpenChange={setOpen}><GlassFooterLink current href="#a">Boats</GlassFooterLink><GlassFooterLink asChild><a href="#b">Oars</a></GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026<GlassFooterLink href="#c">Terms</GlassFooterLink><GlassFooterActions><GlassThemeSwitcher size="sm" variant="plain" /></GlassFooterActions></GlassFooterEnd></GlassFooter></div>
    <GlassFooter className="mt-4"><GlassFooterEnd>© 2026 Harbour Rowing</GlassFooterEnd></GlassFooter></div>
}
