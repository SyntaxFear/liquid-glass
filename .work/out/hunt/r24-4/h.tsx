import { useEffect, useState } from 'react'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const log = (x: any) => ((window as any).lg ??= []).push(x)
// A build's pipeline that changes state; the step that is read is shown beside it
const P = ['Checkout', 'Build', 'Test', 'Lint', 'Deploy']
export function Pipe() {
  const [at, setAt] = useState(0), [step, setStep] = useState<string | null>(null), [extra, setExtra] = useState(false)
  return <div className="grid gap-4 sm:grid-cols-2"><GlassCard className="p-4"><GlassFlowDiagram aria-label="Pipeline" active={step} onActiveChange={(s) => { log(s); setStep(s) }}
    nodes={P.map((id, i) => ({ id, tone: i < at ? 'green' : i === at ? 'blue' : 'neutral', description: i < at ? 'Done in 12 s' : 'Waiting' }))}
    data={[{ from: 'Checkout', to: 'Build' }, { from: 'Build', to: 'Test' }, { from: 'Build', to: 'Lint' }, { from: 'Test', to: 'Deploy', label: 'Green' }, { from: 'Lint', to: 'Deploy' }, ...(extra ? [{ from: 'Deploy', to: 'Notify' }, { from: 'Test', to: 'Build', label: 'Retry' }] : [])]} /></GlassCard>
    <GlassCard className="p-4"><output id="o">{step ?? 'none'}</output><GlassButton onClick={() => setAt((n) => n + 1)}>Next</GlassButton><GlassButton onClick={() => setExtra((x) => !x)}>More</GlassButton></GlassCard></div>
}
const O = ['Name', 'City', 'Total', 'Date', 'Status', 'Owner', 'Notes', 'Phone'].map((label) => ({ value: label.toLowerCase(), label, disabled: label === 'Name' }))
export function Cols() {
  const [open, setOpen] = useState(false), [cols, setCols] = useState(['name', 'city']), [draft, setDraft] = useState(cols), [busy, setBusy] = useState(false)
  return <div><p id="o">{cols.join()}</p><GlassDialog open={open} onOpenChange={(o) => { setOpen(o); if (o) setDraft(cols) }}><GlassDialogTrigger asChild><GlassButton>Columns</GlassButton></GlassDialogTrigger><GlassDialogContent className="max-w-2xl"><GlassDialogTitle>Columns</GlassDialogTitle>
    <GlassTransferList aria-label="Columns" options={O} value={draft} onValueChange={(v) => { log(v.join()); setDraft(v) }} filterable disabled={busy} className="h-80" />
    <GlassButton onClick={async () => { setBusy(true); await wait(200); setCols(draft); setBusy(false); setOpen(false) }}>Save</GlassButton></GlassDialogContent></GlassDialog></div>
}
// Everything saved at once on the server
export function Live() {
  const [have, setHave] = useState<string[]>([]), [opts, setOpts] = useState<typeof O>([])
  useEffect(() => { void wait(200).then(() => { setOpts(O); setHave(['total']) }) }, [])
  return <div><GlassTransferList aria-label="Members" options={opts} value={have} onValueChange={async (v) => { log(v.join()); await wait(200); setHave(v) }} /><p id="o">{have.join()}</p></div>
}
const T: GlassOrgItem[] = [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'yuki', label: 'Yuki Tanaka', description: 'Cook' }, { value: 'omar', label: 'Omar Said', description: 'Cook' }] }, { value: 'lena', label: 'Lena Vogt', description: 'Garden', children: [{ value: 'pia', label: 'Pia Roth' }] }, { value: 'tom', label: 'Tom Hill', description: 'Books' }] }]
export function Org() {
  const [items, setItems] = useState(T), [who, setWho] = useState<string | null>(null)
  const find = (l: readonly GlassOrgItem[], v: string | null): GlassOrgItem | undefined => { for (const i of l) { if (i.value === v) return i; const f = find(i.children ?? [], v); if (f) return f } }
  const edit = (l: readonly GlassOrgItem[], f: (i: GlassOrgItem) => GlassOrgItem | null): GlassOrgItem[] => l.flatMap((i) => { const n = f(i); return n ? [{ ...n, children: n.children && edit(n.children, f) }] : [] })
  const one = find(items, who)
  return <div><GlassOrgChart aria-label="House" items={items} value={who} onValueChange={(v) => { log(v); setWho(v) }} />
    <GlassSheet open={!!one} onOpenChange={(o) => !o && setWho(null)}><GlassSheetContent><GlassSheetTitle>{one?.label ?? ''}</GlassSheetTitle><GlassInput aria-label="Name" value={one?.label ?? ''} onValueChange={(label) => setItems((l) => edit(l, (i) => (i.value === who ? { ...i, label } : i)))} />
      <GlassButton onClick={() => { setItems((l) => edit(l, (i) => (i.value === who ? { ...i, children: [...(i.children ?? []), { value: 'new' + Date.now(), label: 'New person' }] } : i))); setWho(null) }}>Add under</GlassButton>
      <GlassButton onClick={() => { setItems((l) => edit(l, (i) => (i.value === who ? null : i))); setWho(null) }}>Remove</GlassButton></GlassSheetContent></GlassSheet></div>
}
