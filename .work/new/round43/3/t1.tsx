import { useState } from 'react'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import TA from '@/docs/demos/glass-transfer-list-basic'
import TB from '@/docs/demos/glass-transfer-list-team'
const W = () => window as any
export const Demos = () => <div className="flex flex-col items-center gap-8"><TA /><TB /></div>
const cols = [
  { value: 'name', label: 'Name', description: 'Of the client', group: 'Who' }, { value: 'city', label: 'City', group: 'Who', trailing: 'A' }, { value: 'total', label: 'Total', group: 'How much', icon: <b>€</b> }, { value: 'tax', label: 'Tax', group: 'How much', disabled: true }, { value: 'long', label: 'A very long name of a column that nobody ever shortened', group: 'How much' },
]
/** Every prop. */
export function All() {
  const [o, set] = useState<any>({}); W().set = (n: any) => set((a: any) => ({ ...a, ...n })); W().log ??= []
  return <><form id="f" onSubmit={(e) => { e.preventDefault(); W().sent = new FormData(e.currentTarget).getAll('cols') }}><button>Send</button><button type="reset">Reset</button></form>
    <GlassTransferList aria-label="Columns" options={cols} defaultValue={['tax', 'total', 'gone']} onValueChange={(v) => W().log.push(v)} fromLabel="Verfügbar" toLabel="Gewählt" filterable name="cols" form="f" required addLabel="Hinzufügen" removeLabel="Entfernen" filterLabel="Filtern" clearFilterLabel="Leeren" selectAllLabel="Alle wählen" countLabel={(t, a) => `${t}/${a}`} movedLabel={(n, l) => `${n} nach ${l}`} noMatchLabel={(f) => `Nichts für ${f}`} empty={<i>Leer</i>} id="t" data-k="1" ref={(e) => { W().el = e }} {...o} /></>
}
export function Var() {
  return <div className="grid gap-8"><GlassTransferList aria-label="a" options={cols} size="lg" defaultValue={cols.map((c) => c.value)} className="max-w-2xl" /><GlassTransferList aria-label="b" options={cols} size="sm" disabled filterable defaultValue={['city']} className="h-64 max-w-xl" /><GlassTransferList aria-label="c" options={cols} readOnly defaultValue={['city']} empty={<span>none</span>} className="max-w-xl" /></div>
}
export const None = () => <GlassTransferList aria-label="n" options={[]} />
export const Dlg = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Columns</GlassDialogTitle><GlassTransferList aria-label="d" options={cols} filterable className="h-96" /></GlassDialogContent></GlassDialog>
