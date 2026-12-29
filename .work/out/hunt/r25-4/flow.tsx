import { useState } from 'react'
import { GlassFlowDiagram, type GlassFlowNode, type GlassFlowWay } from '@/components/liquid-glass/glass-flow-diagram'
import { Spots, InDialog, InSheet, Corner } from './kit'
const T: any = { de: ['Bestellung eingegangen', 'Lagerbestand ausreichend?', 'Versandvorbereitung', 'Nachbestellung beim Großhändler', 'Rechnungsstellung', 'Ja', 'Nein, derzeit vergriffen', 'Wiedervorlage'], ka: ['შეკვეთა მიღებულია', 'მარაგი საკმარისია?', 'გაგზავნის მომზადება', 'მომწოდებელთან ხელახალი შეკვეთა', 'ანგარიშფაქტურის გამოწერა', 'დიახ', 'არა, ამჟამად არ არის', 'ხელახლა შემოწმება'], ar: ['وصل الطلب', 'هل المخزون كاف؟', 'تجهيز الشحن', 'إعادة الطلب من المورد', 'إصدار الفاتورة', 'نعم', 'لا، غير متوفر', 'تحقق مرة أخرى'] }
const F = ({ cls, h }: { cls: string; h?: boolean }) => { const w = T[document.documentElement.lang] ?? T.de; return <GlassFlowDiagram aria-label="f" orientation={h ? 'horizontal' : 'vertical'} className={cls} nodes={w.slice(0, 5).map((id: string) => ({ id, description: `${id}. ${w[7]}` }))} data={[{ from: w[0], to: w[1] }, { from: w[1], to: w[2], label: w[5] }, { from: w[1], to: w[3], label: w[6] }, { from: w[3], to: w[1], label: w[7] }, { from: w[2], to: w[4] }]} /> }
const mk = (cls: string, id: string) => <F key={id} cls={cls} />
export const Sp = () => <Spots make={mk} />
export const Dl = () => <InDialog make={mk} />
export const Sh = () => <InSheet make={mk} />
export const Hz = () => <Spots make={(c, id) => <F key={id} cls={c} h />} />
// An editor of a small workflow: a step put in, a way drawn, a step named anew, taken out; the read step is kept outside.
export const Prog = () => {
  const [nodes, setN] = useState<GlassFlowNode[]>([{ id: '1', label: 'Start' }, { id: '2', label: 'Check' }, { id: '3', label: 'Done' }])
  const [ways, setW] = useState<GlassFlowWay[]>([{ from: '1', to: '2' }, { from: '2', to: '3', label: 'OK' }])
  const [a, setA] = useState<string | null>(null)
  const add = () => { const id = String(Date.now()); setN((n) => [...n, { id, label: 'New step' }]); if (a) setW((w) => [...w, { from: a, to: id }]); setA(id) }
  const del = () => { setN((n) => n.filter((x) => x.id !== a)); setW((w) => w.filter((x) => x.from !== a && x.to !== a)); setA(null) }
  return <main className="max-w-md p-4"><button onClick={add}>Add</button> <button onClick={del} disabled={!a}>Delete</button> <input aria-label="Name" disabled={!a} value={nodes.find((n) => n.id === a)?.label ?? ''} onChange={(e) => setN((n) => n.map((x) => (x.id === a ? { ...x, label: e.target.value } : x)))} /><GlassFlowDiagram aria-label="Flow" nodes={nodes} data={ways} active={a} onActiveChange={(x) => x !== null && setA(x)} /><output>{a}</output></main>
}
