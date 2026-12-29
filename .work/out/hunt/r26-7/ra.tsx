import { useState } from 'react'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassField, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import P1 from '@/docs/demos/glass-poll-basic'
import P2 from '@/docs/demos/glass-poll-multiple'
import R1 from '@/docs/demos/glass-radar-chart-basic'
import R2 from '@/docs/demos/glass-radar-chart-compare'
const get = (k: string) => JSON.parse(localStorage.getItem(k) ?? 'null'), put = (k: string, v: unknown) => localStorage.setItem(k, JSON.stringify(v))
export const Club = () => {
  const [mine, set] = useState<string | null>(() => get('vote')); const [sent, setSent] = useState(''); const [over, setOver] = useState(false)
  const [days, setDays] = useState<string[]>(() => get('days') ?? [])
  return <div className="mx-auto flex max-w-2xl flex-col gap-6"><h1 className="text-2xl font-bold">Book club</h1>
    <GlassCard className="flex items-center gap-4 p-5"><GlassAvatar name="Nino K" /><div className="flex-1"><p className="font-semibold">Nino Kapanadze</p><p className="text-sm">Reads in the evening</p></div><GlassFollowButton id="fol" aria-label="Follow Nino" defaultPressed={get('f') ?? false} onPressedChange={async (on) => { await new Promise((r) => setTimeout(r, 200)); put('f', on) }} /></GlassCard>
    <GlassPoll id="one" question="What do we read in January?" options={[{ value: 'dune', label: 'Dune', votes: 4 }, { value: 'ali', label: 'Ali and Nino, by Kurban Said, in the new translation', votes: 7 }, { value: 'emma', label: 'Emma', votes: 0 }]} value={mine} onValueChange={(v) => { set(v); put('vote', v) }} ended={over} note={over ? 'It is over' : '2 days left'} />
    <GlassButton size="sm" onClick={() => { set(null); localStorage.removeItem('vote') }}>Take my vote back</GlassButton><GlassButton size="sm" onClick={() => setOver(!over)}>End</GlassButton>
    <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify([...new FormData(e.currentTarget).entries()])) }}>
      <GlassPoll id="many" name="days" multiple voters={9} question="Which evenings suit you?" options={['Mon', 'Tue', 'Wed'].map((d, i) => ({ value: d, label: d + 'day evening', votes: 3 + i }))} value={days} onValueChange={(v) => { setDays(v); put('days', v) }} />
      <GlassField><GlassPoll id="req" name="place" required question="Where?" options={[{ value: 'cafe', label: 'Café', votes: 2 }, { value: 'home', label: 'At home', votes: 2 }]} /><GlassFieldError /></GlassField>
      <div className="flex gap-3"><GlassButton type="submit">Send</GlassButton><GlassButton type="reset">Reset</GlassButton></div><p id="sent">{sent}</p></form>
    <div className="grid grid-cols-2 gap-3"><GlassPoll question="Tea?" options={[{ value: 'y', label: 'Yes', votes: 3 }, { value: 'n', label: 'No', votes: 1 }]} results="always" /><GlassPoll question="Cake?" options={[{ value: 'y', label: 'Yes please', votes: 1200 }, { value: 'n', label: 'Not for me', votes: 12 }]} defaultValue="n" /></div><footer>Foot</footer></div>
}
const skills = [{ what: 'Speed', nino: 82, luka: 64, ana: 90 }, { what: 'Endurance on the climb', nino: 71, luka: 88, ana: 40 }, { what: 'Strength', nino: 45, luka: 77, ana: 62 }, { what: 'Balance', nino: 90, luka: 52, ana: null }, { what: 'Navigation', nino: 60, luka: 70, ana: 81 }]
const people = { nino: { key: 'nino', label: 'Nino' }, luka: { key: 'luka', label: 'Luka', tone: 'orange' }, ana: { key: 'ana', label: 'Ana', tone: 'teal' } } as const
export const Team = () => {
  const [on, set] = useState<string[]>(['nino', 'luka']); const [at, setAt] = useState<number | null>(null)
  return <div className="mx-auto flex max-w-2xl flex-col gap-6"><h1 className="text-2xl font-bold">The team</h1><GlassToggleGroup aria-label="Who" multiple value={on} onValueChange={(v: any) => set(v)} >{Object.values(people).map((p) => <GlassToggleGroupItem key={p.key} value={p.key}>{p.label}</GlassToggleGroupItem>)}</GlassToggleGroup>
    <GlassCard className="p-5"><GlassRadarChart aria-label="Skills" data={skills} x="what" series={on.map((k) => (people as any)[k])} max={100} onActiveChange={setAt} /></GlassCard><p id="at">{String(at)}</p>
    <GlassRadarChart aria-label="Three" className="max-w-60" height={200} data={[{ a: 'Taste', v: 4 }, { a: 'Price', v: 2 }, { a: 'Place', v: 5 }]} x="a" series={[{ key: 'v', color: '#c2185b' }]} /><footer>Foot</footer></div>
}
export const Usage = () => <div className="flex flex-col gap-6"><P1 /><P2 /><R1 /><R2 /></div>
