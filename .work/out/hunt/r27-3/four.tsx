import { useEffect, useState } from 'react'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassChart } from '@/components/liquid-glass/glass-chart'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle, GlassPopoverDescription, GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const PIC = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="#7ac"/><circle cx="400" cy="300" r="120" fill="#e33"/><g font-size="40">' + Array.from({ length: 12 }, (_, i) => `<text x="${60 + (i % 4) * 280}" y="${120 + Math.floor(i / 4) * 260}">Word ${i}</text>`).join('') + '</g></svg>')
export const Price = () => {
  const [log, setLog] = useState<string[]>([]), [cur, setCur] = useState<string>('free')
  return <><GlassPricingTable currentPlan={cur} periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' }]} plans={[
    { value: 'free', title: 'Free', price: 0, unit: 'for good', description: 'To try it.', features: ['1 seat', { label: 'Export', included: false }] },
    { value: 'solo', title: 'Solo', price: { month: 10, year: 8 }, originalPrice: { year: 10 }, features: ['1 seat', '5 projects'] },
    { value: 'team', title: 'Team', price: { month: 20.5, year: 16 }, highlighted: true, badge: 'Most taken', featuresTitle: 'Everything in Solo, and', features: ['10 seats'] },
    { value: 'studio', title: 'Studio', price: null, priceLabel: "Let's talk", href: '#contact', actionLabel: 'Write us' }]}
    compare={[{ label: 'Seats', values: { free: 1, solo: 1, team: 10, studio: 'No limit' } }, { label: 'Help' }, { label: 'Phone', values: { team: true, studio: true } }]}
    onChoose={(plan, period) => { setLog((l) => [...l, plan + ':' + period]); return new Promise<void>((r) => setTimeout(() => { setCur(plan); r() }, 700)) }} /><output>{log.join()}</output></>
}
export const Lens = () => <div className="flex max-w-lg flex-col gap-4"><GlassMagnifier className="aspect-[3/2]"><img src={PIC} alt="Map" /></GlassMagnifier>
  <GlassDialog><GlassDialogTrigger>Look</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Closer</GlassDialogTitle><GlassMagnifier className="aspect-[3/2]" rest={{ x: 30, y: 40 }}><img src={PIC} alt="Map" /></GlassMagnifier></GlassDialogContent></GlassDialog><div className="h-[900px]" /></div>
export const Pad = () => {
  const [v, setV] = useState({ x: 20, y: 0 }), [c, setC] = useState<string[]>([]), [r, setR] = useState(20)
  return <form className="flex max-w-xs flex-col gap-4"><GlassXYPad aria-label="Filter" value={v} onValueChange={setV} onValueCommit={(n) => setC((l) => [...l, `${n.x},${n.y}`])} x={{ label: 'Pan', min: -90, max: 90, name: 'pan' }} y={{ label: 'Tilt', min: -45, max: 45, step: 0.5, name: 'tilt', format: { style: 'unit', unit: 'degree' } as any }} /><RangeSlider label="Old" value={r} onChange={setR} /><GlassXYPad id="u" aria-label="own" className="w-full" /><button type="button" id="set" onClick={() => setV({ x: 0, y: 45 })}>set</button><output>{`${v.x},${v.y} | ${c.join(' ')}`}</output></form>
}
export const Wall = () => {
  const [n, setN] = useState(9), [q, setQ] = useState(''), [liked, setLiked] = useState<number[]>([])
  const all = Array.from({ length: n }, (_, i) => i).filter((i) => !q || String(i).includes(q)).sort((a, b) => +liked.includes(b) - +liked.includes(a))
  return <div className="flex flex-col gap-3"><GlassInput aria-label="Find" value={q} onChange={(e: any) => setQ(e.target.value)} /><GlassMasonryGrid>{all.map((i) => <GlassPanel key={i} data-n={i} className="p-3"><p style={{ height: 40 + ((i * 53) % 130) }}>Card {i}</p><GlassSoftButton size="sm" onClick={() => setLiked((l) => l.includes(i) ? l.filter((x) => x !== i) : [...l, i])}>Pin</GlassSoftButton></GlassPanel>)}</GlassMasonryGrid><GlassButton id="more" onClick={() => setN(n + 6)}>More</GlassButton></div>
}
export const Boat = () => {
  const [open, setOpen] = useState<string | null>(null)
  return <div className="flex max-w-lg flex-col gap-4"><GlassHotspots aria-label="The boat"><img src={PIC} width={1200} height={800} alt="Boat" className="w-full" />
    {([['Sail', 33, 37], ['Mast', 60, 20], ['Edge', 100, 100]] as const).map(([l, x, y]) => <GlassHotspot key={l} x={x} y={y} label={l} open={open === l} onOpenChange={(o) => setOpen(o ? l : null)}><GlassPopoverTitle>{l}</GlassPopoverTitle><GlassPopoverDescription>Cotton, sewn by hand in Batumi. <a href="#x">More</a></GlassPopoverDescription><GlassPopoverClose>Close</GlassPopoverClose></GlassHotspot>)}
  </GlassHotspots><div className="flex gap-2">{['Sail', 'Mast'].map((l) => <GlassSoftButton key={l} onClick={() => setOpen(l)}>Show {l}</GlassSoftButton>)}<GlassPopover><GlassPopoverTrigger>Old</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Old</GlassPopoverTitle></GlassPopoverContent></GlassPopover></div></div>
}
export const Themes = () => {
  const [v, setV] = useState('')
  return <GlassPanel className="flex max-w-md flex-col items-start gap-4 p-4"><GlassTabs aria-label="old" options={[{ value: 'a', label: 'Day' }, { value: 'b', label: 'Week' }]} /><GlassThemeSwitcher onValueChange={setV} /><GlassThemeSwitcher showLabel labels={{ system: 'Automatisch', light: 'Hell', dark: 'Dunkel' }} /><div className="flex items-center gap-2"><GlassButton>Share</GlassButton><GlassThemeSwitcher compact /><GlassThemeSwitcher compact variant="plain" /></div><output>{v}</output></GlassPanel>
}
const RD = [{ of: 'Quiet', lisbon: 8.4, porto: 6.9 }, { of: 'Kitchen', lisbon: 7.1, porto: 8.8 }, { of: 'Beds', lisbon: 9, porto: 7 }, { of: 'Getting there', lisbon: 6, porto: 9.1 }, { of: 'View', lisbon: 5, porto: null }]
export const Radar = () => {
  const [d, setD] = useState<any[]>([]), [s, setS] = useState(2)
  useEffect(() => { const t = setTimeout(() => setD(RD), 300); return () => clearTimeout(t) }, [])
  const series = [{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }].slice(0, s)
  return <div className="grid max-w-4xl gap-4 sm:grid-cols-2"><GlassPanel className="p-4"><GlassRadarChart aria-label="Rated" data={d} x="of" series={series} max={10} /></GlassPanel><GlassPanel className="p-4"><GlassChart aria-label="Same" data={d} x="of" series={series} mark="bar" max={10} height={280} /></GlassPanel><button id="one" onClick={() => setS(3 - s)}>series</button><button id="new" onClick={() => setD(RD.map((r) => ({ ...r, lisbon: 10 - r.lisbon, porto: 4 })))}>data</button></div>
}
