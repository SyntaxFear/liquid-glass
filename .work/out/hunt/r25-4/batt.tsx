import { useEffect, useState } from 'react'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Spots, InDialog, InSheet, Corner } from './kit'
const L = () => document.documentElement.lang
const B = ({ cls }: { cls: string }) => { const t = L() === 'de' ? 'Schnurlostelefonakku' : L() === 'ka' ? 'დაკავშირებული ყურსასმენები' : 'سماعات الرأس'; return <div className={`flex flex-col gap-3 ${cls}`}><GlassBattery value={84} charging label={t} /><GlassBattery size="md" value={12} label={t} className="w-full" /><GlassBattery size="lg" value={56} label={t} /><GlassBattery size="lg" value={null} label={t} format={(v) => `${v} Kilowattstunden`} /></div> }
const mk = (cls: string, id: string) => <B key={id} cls={cls} />
export const Sp = () => <Spots make={mk} />
export const Dl = () => <InDialog make={mk} />
export const Sh = () => <InSheet make={mk} />
export const Co = () => <Corner make={mk} />
// A fleet of scooters, asked every 250 ms: one stops answering, one is plugged in, the fleet full: paper.
export const Prog = () => {
  const [t, setT] = useState(0)
  const [on, setOn] = useState(true)
  useEffect(() => { if (!on) return; const id = setInterval(() => setT((n) => n + 1), 250); return () => clearInterval(id) }, [on])
  const v = [Math.min(1, 0.7 + t * 0.03), t % 8 > 5 ? null : Math.max(0, 0.3 - t * 0.02), Math.min(1, 0.1 + t * 0.1)]
  const full = v[0] === 1 && v[2] === 1
  return <main className="p-6"><GlassConfetti active={full} onEnd={() => { (window as any).ended = ((window as any).ended ?? 0) + 1 }}><div className="flex w-80 flex-col gap-3">{v.map((x, i) => <GlassBattery key={i} max={1} value={x} charging={i !== 1} label={`Scooter ${i + 1}`} size="md" />)}</div></GlassConfetti><GlassButton onClick={() => { setT(0); setOn(true) }}>Again</GlassButton><output>{t}</output></main>
}
