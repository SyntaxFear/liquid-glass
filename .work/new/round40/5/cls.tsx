import { useState, Component, type ReactNode } from 'react'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassTiltCard } from '@/components/liquid-glass/glass-tilt-card'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
const plans = [{ value: 'solo', title: 'Solo', price: { month: 10, year: 8 }, features: ['1 seat', '5 projects'] }, { value: 'team', title: 'Team', price: { month: 20, year: 16 }, highlighted: true, badge: 'Most taken', features: ['10 seats'] }]
const periods = [{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a month, paid yearly' }]
const people = [{ value: 'ada', label: 'Ada Moreno', description: 'Founder', children: [{ value: 'ben', label: 'Ben Okoye', description: 'Design', children: [{ value: 'cat', label: 'Cat Lindqvist' }] }, { value: 'dan', label: 'Dan Ito', description: 'Code' }] }]
const words = ['harbour', 'light', 'glass', 'water', 'slow', 'boat', 'morning'].map((label, i) => ({ label, value: 40 - i * 5 }))
const all: Record<string, (c: string) => ReactNode> = {
  ref: (c) => <div className={`h-10 ${c}`}>div</div>,
  pricing: (c) => <GlassPricingTable className={c} plans={plans} periods={periods} onChoose={() => {}} />,
  seat: (c) => <GlassSeatPicker className={c} aria-label="Seats" rows={[{ label: 'A', seats: ['A1', 'A2', null, 'A3', 'A4', 'A5', 'A6', 'A7'] }, { label: 'B', seats: ['B1', 'B2', null, 'B3', 'B4', 'B5', 'B6', 'B7'] }]} taken={['A3']} />,
  lang: (c) => <GlassLanguageSwitcher className={c} languages={['en', 'de', 'pt-BR']} />,
  langplain: (c) => <GlassLanguageSwitcher variant="plain" className={c} languages={['en', 'de', 'pt-BR']} />,
  langicon: (c) => <GlassLanguageSwitcher display="icon" className={c} languages={['en', 'de', 'pt-BR']} />,
  org: (c) => <GlassOrgChart className={c} aria-label="People" items={people} />,
  tilt: (c) => <GlassTiltCard className={c}><div className="p-5">Boarding</div></GlassTiltCard>,
  tiltbare: (c) => <GlassTiltCard variant="bare" className={c}><div className="h-20 bg-[#0a84ff] p-5">Boarding</div></GlassTiltCard>,
  cloud: (c) => <GlassWordCloud className={c} aria-label="Words" data={words} height={200} />,
  theme: (c) => <GlassThemeSwitcher className={c} />,
  themelabel: (c) => <GlassThemeSwitcher className={c} showLabel />,
  themecompact: (c) => <GlassThemeSwitcher compact className={c} />,
  board: (c) => <GlassVirtualKeyboard className={c} />,
  feed: (c) => <GlassActivityFeed className={c} items={[{ id: 'a', people: [{ name: 'Mara Lind' }], action: 'liked Harbour plan', time: '2026-10-12T09:00' }, { id: 'b', people: [{ name: 'Bo' }], action: 'left' , time: '2026-10-11T09:00'}]} onLoadMore={() => {}} />,
  ticket: (c) => <GlassTicket className={c} title="Harbour to Hill" description="Night boat" details={[{ label: 'Day', value: '14 Feb' }, { label: 'Gate', value: 'B4' }, { label: 'Seat', value: '12A' }]} code="abc" number="4711" />,
  ticketglass: (c) => <GlassTicket variant="glass" className={c} title="Harbour to Hill" details={[{ label: 'Day', value: '14 Feb' }]} number="4711" />,
  gantt: (c) => <GlassGanttChart className={c} aria-label="Plan" now="2026-10-08" defaultTasks={[{ value: 'a', label: 'Walls and floors', start: '2026-10-01', end: '2026-10-06' }, { value: 'b', label: 'Paint', start: '2026-10-07', end: '2026-10-10', after: 'a' }]} />,
  masonry: (c) => <GlassMasonryGrid className={c}>{[40, 80, 60, 30].map((h, i) => <GlassPanel key={i} className="p-4"><div style={{ height: h }}>{i}</div></GlassPanel>)}</GlassMasonryGrid>,
  follow: (c) => <GlassFollowButton className={c} />,
  followsoft: (c) => <GlassFollowButton variant="soft" className={c} />,
  followicon: (c) => <GlassFollowButton iconOnly className={c} />,
  treemap: (c) => <GlassTreemap className={c} aria-label="Parts" height={160} data={[{ label: 'Rent', value: 40 }, { label: 'Food', value: 20 }, { label: 'Boats', value: 10 }]} />,
  flip: (c) => <GlassFlipCard className={c} front={<p className="p-5 pe-14">Front of it</p>} back={<p className="p-5 pe-14">Back of it, a little longer</p>} />,
  flipbare: (c) => <GlassFlipCard variant="bare" className={c} front={<p className="rounded-[28px] bg-[#0a84ff] p-5 pe-14">Front</p>} back={<p className="rounded-[28px] bg-[#ff9f0a] p-5 pe-14">Back</p>} />,
}
class Held extends Component<any, any> { state = { bad: '' }; static getDerivedStateFromError(e: any) { return { bad: String(e.message) } } render() { return this.state.bad ? <p data-bad="">{this.state.bad}</p> : this.props.children } }
const how: Record<string, string> = { block: '', flexcol: 'flex flex-col', flexrow: 'flex', grid: 'grid grid-cols-2' }
export const All = () => {
  const [c, set] = useState(''); const [m, setM] = useState('block'); (window as any).cls = set; (window as any).mode = setM
  return <div>{Object.entries(all).map(([k, f]) => <Held key={k}><div data-k={k} className={`relative ${how[m]}`} style={{ marginBottom: 12, minHeight: 40 }}>{f(c)}{m === 'flexrow' || m === 'grid' ? <span>beside</span> : null}</div></Held>)}</div>
}
