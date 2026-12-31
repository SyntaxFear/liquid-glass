import { useState } from 'react'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import A from '@/docs/demos/glass-world-clock-basic'
import B from '@/docs/demos/glass-world-clock-meeting'
const W = () => window as any
const C = [{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }, { timeZone: 'Nowhere/Land' }, { timeZone: 'America/Argentina/Buenos_Aires' }, { timeZone: 'Europe/London' }, { timeZone: 'Pacific/Kiritimati' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }]
export const Demos = () => <div className="grid gap-8 md:grid-cols-2"><A /><B /></div>
export function Clock() { const [o, set] = useState<any>({}); const [c, sc] = useState(C); W().set = (x: any) => set((a: any) => ({ ...a, ...x })); W().log ??= []
  return <GlassWorldClock id="w" data-k="1" aria-label="Our offices" cities={o.none ? [] : c} at="2026-10-16T09:00Z" home="Europe/London" className="w-96" {...o} onRemove={o.rm ? (x) => { W().log.push(x.timeZone); sc((all) => all.filter((y) => y !== x)) } : undefined} /> }
export const Var = () => <div className="flex flex-wrap items-start gap-6">
  <GlassWorldClock size="sm" seconds cities={C.slice(0, 3)} at="2026-10-16T09:00:07Z" hour12 className="w-80 max-w-full" onRemove={() => {}} />
  <GlassWorldClock size="lg" seconds cities={C.slice(3, 6)} at={1792141200000} hour12={false} className="w-96 max-w-full" />
  <div className="rounded-3xl bg-[#0a5fd6] p-5"><GlassCard className="w-80 max-w-full p-3"><GlassWorldClock variant="bare" cities={C.slice(0, 2)} home="Asia/Tokyo" locale="de" sameLabel="gleich" /></GlassCard></div>
  <GlassWorldClock cities={[]} emptyLabel="Noch keine Orte" className="w-72" />
  <GlassWorldClock cities={C.slice(0, 2)} at="2026-10-16T09:00Z" home="America/New_York" locale="ja" hour12 className="w-72" /></div>
