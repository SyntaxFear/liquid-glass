import { useState } from 'react'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const w = () => window as any
const log = (...a: unknown[]) => (w().log ??= []).push(a.map((x) => JSON.stringify(x)).join(' '))
const A = [{ m: 'Taste', a: 9, b: 7 }, { m: 'Cleaning', a: 6, b: 8 }, { m: 'Price', a: 7, b: 9 }, { m: 'Noise', a: 4, b: 6 }, { m: 'Speed', a: 8, b: 5 }]
export const Radar = () => {
  const [d, set] = useState(A), [there, put] = useState(true), [act, setAct] = useState<number | null>(null)
  if (typeof window !== 'undefined') Object.assign(w(), { set, put, A })
  const c = (label: string) => <GlassRadarChart aria-label={label} data={d} x="m" series={[{ key: 'a', label: 'Old' }, { key: 'b', label: 'New' }]} max={10} onActiveChange={(i) => log(label, i)} className="w-80" />
  return <div className="flex gap-4">{there && c('one')}{c('two')}<GlassRadarChart aria-label="held" data={d} x="m" series={[{ key: 'a' }]} active={act} onActiveChange={(i) => { log('held', i); setAct(i) }} className="w-60" /></div>
}
export const Show = () => {
  const [s, set] = useState<any>({ v: 64, max: 100, charging: false, zones: [{ from: 0, label: 'Low' }, { from: 50, label: 'High', tone: 'red' }], at: '2026-10-16T09:10Z', zone: 'UTC', label: 'Tbilisi', loc: undefined })
  if (typeof window !== 'undefined') Object.assign(w(), { set: (x: any) => set((o: any) => ({ ...o, ...x })) })
  return <div key={s.key} className="flex flex-wrap gap-6">
    <GlassBattery value={s.v} max={s.max} charging={s.charging} label={s.label} locale={s.loc} data-b="" />
    <GlassBattery value={s.v} max={s.max} charging={s.charging} label={s.label} size="lg" locale={s.loc} data-bl="" />
    <GlassGauge value={s.v} max={s.max} zones={s.zones} target={80} label={s.label} locale={s.loc} showRange format={s.format} data-g="" />
    <GlassGauge value={s.v} max={s.max} zones={s.zones} target={80} label={s.label} locale={s.loc} format={s.format} data-g2="" size="lg" />
    <GlassAnalogClock at={s.at} timeZone={s.zone} label={s.label} locale={s.loc} data-c="" seconds />
  </div>
}
const people = ['Ana', 'Mateo', 'Hana', 'Yuki', 'Lena', 'Omar', 'Zoe', 'Igor', 'Nino', 'Paul']
export const Follow = () => {
  const [list, set] = useState(people), [on, setOn] = useState<Record<string, boolean>>({ Hana: true }), [there, put] = useState(true)
  if (typeof window !== 'undefined') Object.assign(w(), { list: set, put, people, on: setOn })
  const row = (p: string, where: string) => <li key={p} className="flex items-center gap-3 p-1"><span className="w-20">{p}</span><GlassFollowButton variant="soft" size="sm" aria-label={`Follow ${p} ${where}`} pressed={!!on[p]} onPressedChange={(x) => { log(where, p, x); setOn((o) => ({ ...o, [p]: x })) }} /></li>
  return <div className="flex gap-6"><ul>{list.map((p) => row(p, 'list'))}</ul>
    <div className="flex flex-col items-start gap-4">{there && <GlassFollowButton aria-label="own" defaultPressed onPressedChange={(x) => log('own', x)} />}
      <GlassFollowButton aria-label="slow" onPressedChange={(x) => { log('slow', x); return new Promise((r) => setTimeout(r, 400)) }} />
      <GlassFollowButton aria-label="fails" onPressedChange={(x) => { log('fails', x); return new Promise((_, r) => setTimeout(() => r(new Error('no')), 400)) }} onPressError={() => log('error')} />
      <div className="cursor-pointer" onClick={() => log('card')}><GlassFollowButton aria-label="incard" onClick={(e) => e.stopPropagation()} onPressedChange={(x) => log('incard', x)} /></div>
      <GlassSheet><GlassSheetTrigger>More</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Hana</GlassSheetTitle><ul>{row('Hana', 'sheet')}</ul></GlassSheetContent></GlassSheet></div></div>
}
const long = 'We were open again by noon, and the ovens had not even gone cold. Nobody who came in for bread that morning knew that there had been a flood in the night before, and we would not have told them either.'
export const Said = () => {
  const [l, set] = useState<any[]>([{ id: 1, n: 'Ana Beridze', t: long, r: 5 }, { id: 2, n: 'Mateo Silva', t: 'Short.', r: null }, { id: 3, n: 'Hana Mori', t: long, r: 4 }]), [there, put] = useState(true)
  if (typeof window !== 'undefined') Object.assign(w(), { set, put, long })
  return there ? <div className="grid grid-cols-3 gap-4">{l.map((x) => <GlassTestimonial key={x.id} name={x.n} rating={x.r} lines={2} trailing={x.d}>{x.t}</GlassTestimonial>)}</div> : <GlassButton>x</GlassButton>
}
