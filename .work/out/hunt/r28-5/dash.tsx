import { useMemo, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const log = (x: unknown) => ((window as any).log ??= []).push(x)
const FLOWS: Record<string, any[]> = {
  Spring: [['Search', 'Visits', 420], ['Friends', 'Visits', 260], ['Visits', 'Booked', 380], ['Visits', 'Left', 300]].map(([from, to, value]) => ({ from, to, value })),
  Summer: [['Search', 'Visits', 960], ['Friends', 'Visits', 310], ['Adverts', 'Visits', 200], ['Visits', 'Booked', 900], ['Visits', 'Left', 570]].map(([from, to, value]) => ({ from, to, value })),
}
const ORDERS = [1, 2, 3, 4].map((i) => ({ id: 'o' + i, guest: ['Ana', 'Kwame', 'Mei', 'Mateo'][i - 1], from: i % 2 ? 'Search' : 'Friends', total: 120 * i, at: '2026-12-1' + i, items: [{ sku: 'A/' + i, n: i }], address: { city: 'Tbilisi', zip: null } }))
export const Insights = () => {
  const [season, setSeason] = useState('Spring'), [read, setRead] = useState<string | number | null>(null), [orders, setOrders] = useState(ORDERS), [open, setOpen] = useState<any>(null), [last, setLast] = useState<any>(ORDERS[0])
  const source = typeof read === 'string' && ['Search', 'Friends'].includes(read) ? read : null
  const rows = useMemo(() => orders.filter((o) => !source || o.from === source), [orders, source])
  return <main className="mx-auto grid max-w-4xl gap-6 px-4 pb-16"><GlassToaster />
    <GlassPageHeader title="Guests" description="Where they come from" actions={<GlassSoftButton size="lg" onClick={() => toast('Exported')}>Export</GlassSoftButton>} />
    <GlassPanel className="grid gap-5 p-5"><GlassTabs aria-label="Season" size="sm" value={season} onValueChange={setSeason} options={['Spring', 'Summer'].map((v) => ({ value: v, label: v }))} />
      <GlassSankeyChart aria-label="Flows" data={FLOWS[season]} active={read} onActiveChange={(a) => { setRead(a); log(a) }} /></GlassPanel>
    <p data-count>{rows.length} orders{source ? ` from ${source}` : ''}</p>
    <GlassTable aria-label="Orders"><GlassTableHeader><GlassTableRow><GlassTableHead>Guest</GlassTableHead><GlassTableHead numeric>Total</GlassTableHead><GlassTableHead> </GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{rows.map((o) => <GlassTableRow key={o.id}><GlassTableCell>{o.guest}</GlassTableCell><GlassTableCell numeric>{o.total}</GlassTableCell><GlassTableCell><GlassSoftButton size="sm" onClick={() => { setOpen(o); setLast(o) }}>Look at {o.guest}</GlassSoftButton></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>
    <GlassSheet open={!!open} onOpenChange={(on) => !on && setOpen(null)}><GlassSheetContent><GlassSheetTitle>Order of {last.guest}</GlassSheetTitle><GlassJsonViewer variant="bare" aria-label="Order" data={last} search="Search the order" className="h-72 w-full" />
      <GlassHoldButton variant="soft" successLabel="Erased" onConfirm={async () => { await wait(300); setOrders((all) => all.filter((x) => x.id !== last.id)); setOpen(null); toast(`Order of ${last.guest} erased`) }}>Hold to erase</GlassHoldButton></GlassSheetContent></GlassSheet></main>
}
const START = { x: 62, y: 30 }
export const Studio = () => {
  const [v, setV] = useState(START), [saved, setSaved] = useState<any[]>([]), [sleep, setSleep] = useState<number | null>(30 * 60000), [name, setName] = useState('Dusk')
  const preset = useMemo(() => ({ name, filter: v, sleep }), [name, v, sleep])
  return <main className="mx-auto grid max-w-4xl gap-6 px-4 pb-16"><GlassToaster /><GlassPageHeader title="Studio" actions={<GlassSoftButton size="lg" onClick={() => setV(START)}>Reset sound</GlassSoftButton>} />
    <GlassForm onSubmit={async (values: any) => { log(values); await wait(400); setSaved((s) => [...s, preset]) }}><div className="grid gap-6 md:grid-cols-2">
      <GlassPanel className="grid content-start gap-5 p-5"><GlassField name="filter"><GlassFieldLabel>Filter</GlassFieldLabel><GlassXYPad className="w-full" value={v} defaultValue={START} onValueChange={setV} onValueCommit={(x) => log(['commit', x])} x={{ label: 'Cutoff', name: 'cutoff' }} y={{ label: 'Resonance', name: 'resonance' }} /></GlassField>
        <GlassField name="sleep"><GlassFieldLabel>Sleep timer</GlassFieldLabel><GlassDurationPicker className="w-full" step={5} max={3 * 36e5} value={sleep} onValueChange={setSleep} /></GlassField></GlassPanel>
      <GlassPanel className="grid content-start gap-5 p-5"><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput className="w-full" value={name} onValueChange={setName} /></GlassField>
        <GlassField name="folder"><GlassFieldLabel>Folder</GlassFieldLabel><GlassCascader anyLevel search="Find a folder" className="w-full" defaultValue={['mine']} options={[{ value: 'mine', label: 'Mine', children: [{ value: 'night', label: 'Night' }, { value: 'day', label: 'Day' }] }, { value: 'shared', label: 'Shared' }]} /></GlassField>
        <GlassJsonViewer title="preset.json" data={preset} defaultExpanded={2} className="w-full" />
        <div className="flex flex-wrap gap-3"><GlassFormSubmit>Save</GlassFormSubmit><GlassFormReset>Undo all</GlassFormReset></div><GlassFormMessage sent="Kept." /></GlassPanel></div></GlassForm>
    <div className="flex items-center gap-4"><span data-saved>{saved.length} saved</span><GlassHoldButton resetAfter={800} duration={800} successLabel="Gone" onConfirm={() => setSaved([])}>Hold to clear</GlassHoldButton><GlassButton onClick={() => toast('Plays')}>Play</GlassButton></div></main>
}
