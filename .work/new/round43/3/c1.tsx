import { useState } from 'react'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import A from '@/docs/demos/glass-card-stack-basic'
import B from '@/docs/demos/glass-card-stack-photos'
import C from '@/docs/demos/glass-card-stack-review'
const W = () => window as any
const tips = Array.from({ length: 5 }, (_, i) => ({ id: 't' + i, title: 'Tip ' + (i + 1), text: 'A text of the tip. '.repeat(1 + (i % 3) * 3) }))
const card = (t: any) => <article key={t.id}><h3>{t.title}</h3><p>{t.text}</p></article>
export const Demos = () => <div className="grid gap-8 md:grid-cols-3"><A /><B /><C /></div>
export function All() {
  const [o, set] = useState<any>({}); const [n, setN] = useState(tips); W().set = (x: any) => set((a: any) => ({ ...a, ...x })); W().cards = (f: any) => setN(f(tips)); W().log ??= []
  return <><GlassCardStack id="s" data-k="1" ref={(e) => { W().el = e }} aria-label="Tips" className="max-w-72" previousLabel="Zurück" nextLabel="Weiter" countLabel={(c, n) => `${c} von ${n}`} empty={<b>Leer</b>} onValueChange={(v) => W().log.push(v)} {...o}>{n.map(card)}</GlassCardStack><button>after</button></>
}
export const Var = () => <div className="grid gap-8 md:grid-cols-3">
  <GlassCardStack className="max-w-72" cardClassName="p-0! rounded-xl!" defaultValue={3}>{tips.map((t) => <div key={t.id} className="h-40 bg-[#0f766e] p-3 text-white">{t.title}</div>)}</GlassCardStack>
  <GlassCardStack className="max-w-72" loop controls={false}>{tips.slice(0, 2).map(card)}</GlassCardStack>
  <GlassCardStack className="max-w-72">{card(tips[0])}</GlassCardStack>
  <GlassCardStack className="h-64 w-60" loop variant="bare" defaultValue={-1}>{tips.map((t, i) => <div key={t.id} className="size-full rounded-3xl p-4 text-white" style={{ background: ['#be123c', '#7e22ce', '#0a5fd6', '#15803d', '#b45309'][i] }}>{t.title}</div>)}</GlassCardStack>
  <GlassCardStack className="max-w-72" />
</div>
