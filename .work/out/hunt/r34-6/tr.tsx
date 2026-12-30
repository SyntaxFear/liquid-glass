import { useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassTransferList, type GlassTransferListProps } from '@/components/liquid-glass/glass-transfer-list'
export { default as Basic } from '@/docs/demos/glass-transfer-list-basic'
export { default as Team } from '@/docs/demos/glass-transfer-list-team'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => void (w().said ??= []).push(x.join(' '))
export const Usage = () => { const [columns, setColumns] = useState<string[]>(['city']); return <GlassTransferList
  aria-label="Columns of the report"
  options={[
    { value: 'name', label: 'Name' },
    { value: 'city', label: 'City' },
    { value: 'total', label: 'Total' },
  ]}
  value={columns}
  onValueChange={setColumns}
/> }
const O = [{ value: 'a', label: 'Ana Silva', group: 'One', description: 'Porto office' }, { value: 'b', label: 'Ben', group: 'Two', trailing: 3 }, { value: 'c', label: 'Cleo Porto', group: 'One', icon: <i data-ic="">i</i> }, { value: 'd', label: 'Dan', disabled: true }, { value: 'e', label: 'Eve' }, { value: 'f', label: 'Finn' }]
export const Any = () => { const [p, set] = useState<Partial<GlassTransferListProps>>({}); w().setP = set; return <form onSubmit={(e) => { e.preventDefault(); say(JSON.stringify([...new FormData(e.currentTarget)])) }}><GlassTransferList key={JSON.stringify(p)} aria-label="T" id="t" data-x="1" name="n" ref={(e) => { w().ref = e?.id }} options={O} onValueChange={(v) => say(v.join(','))} {...p} {...((p as any).words ? { countLabel: (t: number, a: number) => `${t}/${a}!`, movedLabel: (n: number, l: string) => `${n}->${l}`, noMatchLabel: (f: string) => `no ${f}` } : {})} /><button>Send</button><button type="reset">Reset</button></form> }
export const Dia = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Columns</GlassDialogTitle><GlassTransferList aria-label="T" filterable options={O} className="h-96" /></GlassDialogContent></GlassDialog>
// h-96 w-[600px]
