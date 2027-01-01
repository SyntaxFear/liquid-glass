'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassLineChart, GlassDonutChart } from '@/components/liquid-glass/glass-chart'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
const Out = ({ v }: any) => <output data-state="">{JSON.stringify(v)}</output>
export function Pads() { const [a, sa] = useState(''), [b, sb] = useState(''), [c, sc] = useState(''), [sent, ss] = useState(0), [sum, sS] = useState(0)
  return <main className="p-4"><form onSubmit={(e) => { e.preventDefault(); ss(sent + 1) }}><div className="w-64"><GlassNumberKeypad aria-label="One" value={a} onValueChange={sa} corner={<GlassDialog><GlassDialogTrigger>More</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Second</GlassDialogTitle>
    <GlassNumberKeypad aria-label="Two" value={b} onValueChange={sb} corner={<GlassDialog><GlassDialogTrigger>Deep</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Third</GlassDialogTitle><GlassNumberKeypad aria-label="Three" value={c} onValueChange={sc} corner={<GlassDialog><GlassDialogTrigger>Sum</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sum it</GlassDialogTitle><GlassCalculator onResult={sS} /></GlassDialogContent></GlassDialog>} /></GlassDialogContent></GlassDialog>} /></GlassDialogContent></GlassDialog>} /></div></form><Out v={{ a, b, c, sent, sum }} /></main> }
const rows = ['a', 'b', 'c', 'd', 'e'].map((m, i) => ({ m, n: 10 + i * 3, k: 30 - i * 2 }))
export function Shared() { const [at, set] = useState<number | null>(null), [step, setStep] = useState<any>('Pack'), log = useRef<any[]>([])
  const tell = (w: string, f: any) => (v: any) => { log.current.push([w, v]); (window as any).log = log.current; f(v) }
  return <main className="grid gap-4 p-4 pb-[120vh]"><div data-c="one"><GlassLineChart aria-label="One" data={rows} x="m" series={[{ key: 'n', label: 'N' }]} active={at} onActiveChange={tell('one', set)} /></div><div data-c="two"><GlassLineChart aria-label="Two" data={rows} x="m" series={[{ key: 'k', label: 'K' }]} active={at} onActiveChange={tell('two', set)} /></div>
    <button onClick={() => set(3)}>Fourth</button><button onClick={() => setStep('Order')}>First step</button><p data-c="text">Words beside it</p>
    <div data-c="flow"><GlassFlowDiagram aria-label="An order" data={[{ from: 'Order', to: 'Pack' }, { from: 'Pack', to: 'Send' }]} active={step} onActiveChange={tell('flow', setStep)} /></div><Out v={{ at, step }} /></main> }
const words = Array.from({ length: 40 }, (_, i) => 'Sentence number ' + i + ' of an answer that is still being written.')
export function Stream() { const [n, set] = useState(1), [on, go] = useState(false)
  useEffect(() => { if (!on || n >= 400) return; const t = setTimeout(() => set(n + 3), 30); return () => clearTimeout(t) }, [on, n])
  const text = words.join(' ').split(' ').slice(0, n).join(' ')
  return <main className="p-4"><GlassSheet side="right"><GlassSheetTrigger>Ask</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Answer</GlassSheetTitle><GlassSheetBody><p data-words="" className="text-2xl">{text}</p></GlassSheetBody><button onClick={() => go(true)}>Go</button></GlassSheetContent></GlassSheet></main> }
const T = Array.from({ length: 18 }, (_, i) => ({ value: 't' + i, label: 'Document ' + i }))
export function Tabs() { const [v, set] = useState<string | null>('t14'); const [items, si] = useState(T), [h, hid] = useState(true)
  return <main className="pb-[200vh]"><div className="h-[120vh]">Long way down <button onClick={() => set('t2')}>Two</button></div><div data-c="page"><GlassBrowserTabs aria-label="Page" items={items} onItemsChange={si} value={v} onValueChange={set} /></div>
    <button onClick={() => hid(!h)}>Bee</button><div hidden={h}><div data-c="hid"><GlassBrowserTabs aria-label="Hid" items={items} onItemsChange={si} value={v} onValueChange={set} /></div></div></main> }
export function Talk() { const [list, set] = useState<any[]>(Array.from({ length: 5 }, (_, i) => ({ id: 'c' + i, author: 'Ana ' + i, time: '2026-12-30T10:00:00Z', body: 'Words ' + i, mine: i % 2 === 0 })))
  return <main className="p-4"><GlassCommentThread aria-label="Comments" comments={list} onSend={async (t) => { await new Promise((r) => setTimeout(r, 200)); if (/no/.test(t)) throw new Error('x'); set((l) => [...l, { id: t, author: 'Me', time: '2026-12-30T10:00:00Z', body: t }]) }} onEdit={(c, t) => set((l) => l.map((x) => (x.id === c.id ? { ...x, body: t } : x)))} onLike={() => {}} /><div className="h-[150vh]">foot</div></main> }
const o = (...w: string[]): any => w.map((l) => ({ value: l, label: l }))
export function Casc() { return <main className="flex gap-4 p-4">{['w-96', 'w-40', ''].map((c, i) => <GlassCascader key={i} aria-label={'c' + i} placeholder="Choose" className={c} options={i === 1 ? [{ value: 'x', label: 'Europe and a long name', children: [{ value: 'y', label: 'Portugal', children: o('Lisbon', 'Porto') }] }, ...o('Asia')] : [{ value: 'x', label: 'Europe', children: [{ value: 'y', label: 'Portugal', children: o('Lisbon', 'Porto') }] }, ...o('Asia')]} />)}</main> }
