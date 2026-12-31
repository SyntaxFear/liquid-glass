import { useEffect, useState } from 'react'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
const log = (s: any) => ((window as any).said ??= []).push(typeof s === 'string' ? s : JSON.stringify(s))
export function Code() {
  const [text, setText] = useState('{ "radius": 12 }')
  let problems: { line: number; message: string }[] = []
  try { JSON.parse(text) } catch (e: any) { problems = [{ line: 1, message: e.message }] }
  return <><GlassCodeEditor title="theme.json" lang="json" value={text} onValueChange={(t) => { log(t); setText(t) }} problems={problems} /><button>after</button></>
}
export function CodeOwn() {
  return <form onSubmit={(e) => { e.preventDefault(); log([...new FormData(e.currentTarget)]) }}><GlassField name="q"><GlassFieldLabel>Query</GlassFieldLabel><GlassCodeEditor lang="ts" rows={6} required maxRows={8} /><GlassFieldHint>hint</GlassFieldHint><GlassFieldError match="valueMissing">Write one</GlassFieldError></GlassField><GlassButton type="submit">Send</GlassButton><GlassButton type="reset">Reset</GlassButton>
    <GlassCodeEditor readOnly aria-label="ro" defaultValue={'a\nb'} copy={false} lineNumbers={false} wrap indent="tab" size="sm" className="h-24 w-80 rounded-none" /><button type="button">after</button></form>
}
export function Seats() {
  const [seats, setSeats] = useState<string[]>([])
  return <><GlassSeatPicker
    aria-label="Seats"
    rows={[
      { label: 'A', seats: ['A1', 'A2', null, 'A3', 'A4'] },
      { label: 'B', seats: ['B1', 'B2', null, 'B3', 'B4'] },
    ]}
    taken={['A3']}
    max={4}
    onValueChange={setSeats}
  /><output>{seats.join()}</output></>
}
export function Hall() {
  const [taken, set] = useState(['1C'])
  const [out, s] = useState('')
  return <form onSubmit={(e) => { e.preventDefault(); s(JSON.stringify([...new FormData(e.currentTarget)])) }}><GlassField name="seat"><GlassFieldLabel>Your seat</GlassFieldLabel><GlassSeatPicker size="lg" max={1} stage="Cockpit" defaultValue={['2B']} taken={taken} onValueChange={(v) => log('v' + v)}
    tiers={[{ id: 'x', label: 'Extra room', price: '$32', tone: 'green' }, { id: 's', label: 'Standard', price: '$0' }]}
    rows={Array.from({ length: 8 }, (_, r) => ({ label: String(r + 1), gap: r === 4, seats: ['A', 'B', 'C', null, 'D', 'E', 'F'].map((c) => c && { id: r + 1 + c, tier: r < 2 ? 'x' : 's', detail: r === 7 ? 'Near the door' : undefined }) }))} /></GlassField>
    <GlassButton onClick={() => set([...taken, '2B'])}>Lose</GlassButton><GlassButton type="submit">Book</GlassButton><GlassButton type="reset">Reset</GlassButton><output>{out}</output>
    <GlassSeatPicker aria-label="ticket" readOnly legend={false} stage={false} value={['7']} rows={[{ seats: ['7', '8'] }]} /></form>
}
const orders = Array.from({ length: 5000 }, (_, i) => ({ id: i, name: `Order ${i + 1}`, number: `#${i + 1}` }))
export function List() {
  const [list] = useState(createVirtualListController)
  const [q, set] = useState('')
  useEffect(() => list.scrollTo(0, { align: 'start' }), [q])
  const items = orders.filter((o) => o.name.includes(q))
  return <><GlassInput aria-label="q" value={q} onValueChange={set} /><GlassVirtualList aria-label="Orders" controller={list} items={items} itemKey={(o) => o.id} className="h-96">{(order) => <GlassItem title={order.name} meta={order.number}><GlassButton onClick={() => log(order.name)}>Open</GlassButton></GlassItem>}</GlassVirtualList>
    <GlassSoftButton onClick={() => list.scrollTo(4999, { align: 'center' })}>To number 5000</GlassSoftButton></>
}
export function More() {
  const [n, set] = useState(0); const [t, fail] = useState(0)
  return <GlassVirtualList aria-label="Log" variant="bare" className="h-72" empty="No log" items={orders.slice(0, n)} onReachEnd={n < 60 ? () => { log('ask' + n); return new Promise<void>((r, j) => setTimeout(() => { if (n === 20 && !t) { fail(1); return j(new Error('net')) } set(n + 20); r() }, 400)) } : undefined}>{(o) => <GlassItem title={o.name} description={o.id % 3 ? undefined : 'Two lines of it, '.repeat(9)} />}</GlassVirtualList>
}
export function Theme() {
  return <><GlassThemeSwitcher /><GlassThemeSwitcher compact turn={(change, control) => {
    const played = sweepPage({ ...sweepFrom(control, 'center'), work: Promise.resolve(), change })
    if (!played) change()
  }} /><GlassThemeSwitcher showLabel size="lg" onValueChange={(v) => log('v' + v)} />
  <div id="part" className="bg-white p-4 dark:bg-black"><p>Part</p><GlassThemeSwitcher target="#part" label="Part" /></div>
  <GlassThemeSwitcher value={undefined} label="Lib" onValueChange={(v) => log('lib' + v)} /></>
}
