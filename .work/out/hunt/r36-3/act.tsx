import { useState } from 'react'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const w = () => window as any
const log = (...a: unknown[]) => (w().log ??= []).push(a.map((x) => JSON.stringify(x)).join(' '))
const hang = (o: object) => typeof window !== 'undefined' && Object.assign(w(), o)
const opts = [{ value: 'tea', label: 'Tea' }, { value: 'coffee', label: 'Coffee' }, { value: 'mic', label: 'Microphone' }, { value: 'board', label: 'Whiteboard' }]
export const Transfer = () => {
  const [o, setO] = useState(opts), [v, setV] = useState(['tea']), [there, put] = useState(true); hang({ setO, setV, put, opts })
  return <form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)].map((x) => x.join('=')).join('&')) }} className="flex flex-col gap-6">
    {there && <GlassTransferList aria-label="held" name="a" options={o} value={v} onValueChange={(x) => { log('held', x); setV(x) }} filterable />}
    {there && <GlassTransferList aria-label="own" name="b" options={o} defaultValue={['coffee']} onValueChange={(x) => log('own', x)} />}
    <button type="submit">Send</button><button type="reset">Reset</button></form>
}
export const Eq = () => {
  const [v, setV] = useState([0, 0, 0, 0, 0, 0]), [there, put] = useState(true), [b, bands] = useState<string[] | undefined>(); hang({ setV, put, bands })
  const own = <GlassEqualizer aria-label="own" bands={b} defaultValue={[3, 5, -2, 0, 4, -6]} onValueChange={(x) => log('own', x)} onValueCommit={(x) => log('ownC', x)} />
  return <div className="flex flex-col gap-4">{there && <GlassEqualizer aria-label="held" bands={b} value={v} onValueChange={(x) => { log('held', x); setV(x) }} onValueCommit={(x) => log('heldC', x)} />}{there && own}
    <GlassSheet><GlassSheetTrigger>More</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Same</GlassSheetTitle><GlassEqualizer aria-label="sheet" value={v} onValueChange={(x) => { log('sheet', x); setV(x) }} className="w-full" /></GlassSheetContent></GlassSheet></div>
}
export const Stack = () => {
  const [c, set] = useState(['a', 'b', 'c', 'd']), [i, setI] = useState(0), [there, put] = useState(true); hang({ set, setI, put })
  const cards = c.map((x) => <div key={x}>Card {x} <input aria-label={`in ${x}`} className="w-20" /></div>)
  return <div className="flex gap-10 p-20">{there && <GlassCardStack aria-label="own" className="h-48 w-56" onValueChange={(x) => log('own', x)}>{cards}</GlassCardStack>}
    {there && <GlassCardStack aria-label="held" loop className="h-48 w-56" value={i} onValueChange={(x) => { log('held', x); setI(x) }}>{cards}</GlassCardStack>}</div>
}
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg>
export const Radial = () => {
  const [there, put] = useState(true), [names, setN] = useState(['Photo', 'Note', 'Place']), [open, setO] = useState(false); hang({ put, setN, setO })
  const items = (k: string) => names.map((n) => ({ label: n, icon: <I />, onSelect: () => { log(k, n); if (n === 'Leave') put(false) } }))
  return <div className="flex gap-52 p-32">{there && <GlassRadialMenu label="one" items={items('one')} onOpenChange={(x) => log('one', x)} />}
    <GlassRadialMenu label="held" items={items('held')} open={open} onOpenChange={(x) => { log('held', x); setO(x) }} />
    <div className="cursor-pointer" onClick={() => log('card')}><GlassRadialMenu label="card" items={items('card')} /></div></div>
}
