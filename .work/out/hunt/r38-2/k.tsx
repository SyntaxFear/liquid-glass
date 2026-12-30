import { useState } from 'react'
import { live } from './live'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
const mic = { kind: 'microphone', pressed: false }, cam = { kind: 'camera', pressed: false }
const cc = { status: 'Calling…', list: [mic, cam], act: ['leave'] }
export const Call = live({ a: cc, muted: { ...cc, list: [{ ...mic, pressed: true, level: 0.5 }, { ...cam, pressed: true }] }, names: { ...cc, showLabels: true, list: [mic, cam, { kind: 'speaker', pressed: true }] }, xl: { ...cc, size: 'xl', status: 'On hold', act: ['decline', 'answer'] }, md: { ...cc, size: 'md', status: null, list: [] }, off: { ...cc, list: [{ ...mic, disabled: true }, { ...cam, disabled: true, pressed: true }] } }, ({ list, act, ...p }) => <GlassCallControls {...p}>{list.map((c: any) => <GlassCallControl key={c.kind} onPressedChange={() => {}} {...c} />)}{act.map((k: any) => <GlassCallAction key={k} kind={k} />)}</GlassCallControls>)
const Cards = ({ n = 3, variant, reach, words = 'Card', cls = 'grid grid-cols-3 gap-3' }: any) => <GlassSpotlightGroup reach={reach} className={cls}>{Array.from({ length: n }, (_, i) => <GlassSpotlightCard key={i} variant={variant} className="h-28 p-4">{words} {i}</GlassSpotlightCard>)}</GlassSpotlightGroup>
export const Spot = live({ a: {}, glass: { variant: 'glass' }, more: { n: 7, reach: 80 }, none: { n: 0 }, col: { variant: 'glass', cls: 'flex flex-col gap-3', words: 'Row', n: 2 } }, (p) => <Cards {...p} />)
const opts = [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal', children: [{ value: 'lis', label: 'Lisbon' }, { value: 'opo', label: 'Porto' }] }, { value: 'no', label: 'Norway', children: [{ value: 'osl', label: 'Oslo' }] }] }, { value: 'as', label: 'Asia', children: [{ value: 'ge', label: 'Georgia' }] }]
const cs = { options: opts, value: ['eu', 'pt', 'lis'], open: true, className: 'w-72' }
export const Casc = live({ a: cs, other: { ...cs, value: ['as', 'ge'] }, none: { ...cs, options: [], value: null }, find: { ...cs, search: 'Find', size: 'lg', anyLevel: true }, order: { ...cs, options: [...opts].reverse(), value: ['eu', 'no', 'osl'] }, shut: { ...cs, open: false, clearable: false }, off: { ...cs, open: false, disabled: true, size: 'sm' } }, (p) => <GlassCascader aria-label="Place" onOpenChange={() => {}} {...p} />)
const C = ['#0f766e', '#0a5fd6', '#b45309', '#be123c', '#7e22ce', '#15803d']
const w = window as any
export const Head = () => {
  const [p, set] = useState<any>({ title: 'Svaneti', n: 14, c: 0, d: true }); w.head = (o: any) => set((x: any) => ({ ...x, ...o })); w.p = p
  return <main className="px-4 pb-10"><GlassPageHeader title={p.title} description={p.d ? 'Six days on foot, from Mestia to Ushguli.' : undefined} surface={p.surface} back={p.back === false ? undefined : <GlassPageHeaderBack href="#a">Trips</GlassPageHeaderBack>} actions={p.acts === false ? undefined : <GlassSoftButton size="lg">Book</GlassSoftButton>}>{p.chips && <p>Chips</p>}</GlassPageHeader>
    <ol className="grid gap-3">{Array.from({ length: p.n }, (_, i) => <li key={i} className="h-24 rounded-2xl p-4 text-white" style={{ background: C[(i + p.c) % 6] }}>Day {i + p.c}</li>)}</ol></main>
}
