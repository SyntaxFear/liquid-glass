import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetClose, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const T = createToaster()

type P = { id: string; name: string; does: string; up: string | null }
const PEOPLE: P[] = [['ana', 'Ana Beridze', 'Head', null], ['kofi', 'Kofi Mensah', 'Kitchen', 'ana'], ['yuki', 'Yuki Tanaka', 'Rooms', 'ana'], ['leo', 'Leo Costa', 'Cook', 'kofi'], ['mia', 'Mia Wolf', 'Baker', 'kofi'], ['sam', 'Sam Reed', 'Desk', 'yuki'], ['ida', 'Ida Holm', 'Night desk', 'sam']].map(([id, name, does, up]) => ({ id, name, does, up }) as P)
const tree = (all: P[], up: string | null): GlassOrgItem[] => all.filter((p) => p.up === up).map((p) => ({ value: p.id, label: p.name, description: p.does, children: tree(all, p.id) }))
/** Who works for whom: found by a field, shown on a sheet, where he gets another boss or goes; the toast takes it back; a second view beside it. */
export function Team() {
  const [all, set] = useState(PEOPLE); const [who, setWho] = useState<string | null>(null); const [sheet, setSheet] = useState(false); const [view, setView] = useState('chart'); const [open, setOpen] = useState<string[] | undefined>(undefined)
  const items = useMemo(() => tree(all, null), [all]); const one = all.find((p) => p.id === who)
  const undo = (words: string) => { const was = all; T(words, { action: { label: 'Undo', onAction: () => { log('undo'); set(was) } } }) }
  const above = (id: string) => { const up: string[] = []; for (let p = all.find((x) => x.id === id)?.up; p; p = all.find((x) => x.id === p)?.up) up.push(p); return up }
  return <div className="flex w-full max-w-3xl flex-col items-start gap-4">
    <GlassCombobox aria-label="Find" options={all.map((p) => ({ value: p.id, label: p.name, description: p.does }))} value={who} onValueChange={(v) => { log('find', v); setWho(v); if (v && open) setOpen([...new Set([...open, ...above(v)])]) }} />
    <div className="flex gap-2"><GlassTabs aria-label="View" value={view} onValueChange={(v: any) => setView(v)} options={[{ value: 'chart', label: 'Chart' }, { value: 'list', label: 'List' }] as any} /><GlassButton onClick={() => setOpen(open?.length ? [] : ['ana', 'kofi', 'yuki', 'sam'])}>{open?.length ? 'Fold' : 'Unfold'}</GlassButton><GlassButton disabled={!one} onClick={() => setSheet(true)}>Details</GlassButton></div>
    <div className="w-full" hidden={view !== 'chart'}><GlassOrgChart aria-label="Team" items={items} value={who} onValueChange={(v) => { log('who', v); setWho(v) }} expanded={open} onExpandedChange={(e) => { log('open', e.join()); setOpen(e) }} /></div>
    {view === 'list' && <ul>{all.map((p) => <li key={p.id}>{p.name}</li>)}</ul>}
    <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>{one?.name ?? 'Nobody'}</GlassSheetTitle>
      {one && <GlassSelect label="Reports to" options={all.filter((p) => p.id !== one.id && !above(p.id).includes(one.id)).map((p) => ({ value: p.id, label: p.name }))} value={one.up} onValueChange={(up) => { undo('Moved'); set((l) => l.map((p) => (p.id === one.id ? { ...p, up } : p))) }} />}
      <GlassSheetClose onClick={() => { undo('Gone'); set((l) => l.filter((p) => p.id !== who).map((p) => (p.up === who ? { ...p, up: one!.up } : p))) }}>Take out</GlassSheetClose><GlassSheetClose>Close</GlassSheetClose></GlassSheetContent></GlassSheet><GlassToaster toaster={T} /></div>
}

const SHELF = [{ value: 'home', label: 'Home', children: [{ value: 'kitchen', label: 'Kitchen', children: [{ value: 'cups', label: 'Cups' }, { value: 'pans', label: 'Pans' }] }, { value: 'bath', label: 'Bath', children: [{ value: 'towels', label: 'Towels' }] }] }, { value: 'garden', label: 'Garden', children: [{ value: 'tools', label: 'Tools' }] }, { value: 'far', label: 'Warehouse', children: [] }]
/** A thing is put on sale: its category in a dialog's form, its sub-lists fetched (first time it fails), the last ones chosen by a button, a second field that goes by the first. */
export function Sell() {
  const [cat, setCat] = useState<string[] | null>(null); const [last, setLast] = useState<string[][]>([]); const n = useRef(0); const [other, setOther] = useState<string[] | null>(null)
  const load = async (o: any, { signal }: any) => { const k = ++n.current; log('ask', o.value, k); await wait(400); if (signal.aborted) { log('left', k); throw new Error('left') } if (k === 1) throw new Error('offline'); return [{ value: 'box', label: 'Boxes' }, { value: 'crate', label: 'Crates' }] }
  return <div className="flex flex-col items-start gap-4">
    <GlassDialog><GlassDialogTrigger>Sell</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sell a thing</GlassDialogTitle>
      <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)].map((x) => x.join('=')).join('&')); if (cat) setLast((l) => [cat, ...l.filter((x) => x.join() !== cat.join())].slice(0, 3)) }} onReset={() => { log('reset') }}>
        <GlassField name="what"><GlassFieldLabel>What</GlassFieldLabel><GlassInput defaultValue="Cup" /></GlassField>
        <GlassField name="cat"><GlassFieldLabel>Category</GlassFieldLabel><GlassCascader required options={SHELF} loadChildren={load} value={cat} onValueChange={(v, o) => { log('cat', v?.join('/') ?? null, o.map((x) => x.label).join('/')); setCat(v); setOther(null) }} className="w-full" /><GlassFieldError match="valueMissing">Choose one</GlassFieldError></GlassField>
        {last.length > 0 && <div className="flex gap-2">{last.map((l) => <GlassButton size="sm" key={l.join()} type="button" onClick={() => setCat(l)}>{'Again ' + l.at(-1)}</GlassButton>)}</div>}
        <GlassField name="also"><GlassFieldLabel>Also in</GlassFieldLabel><GlassCascader anyLevel search="Find" options={SHELF.filter((s) => s.value !== cat?.[0])} value={other} onValueChange={(v) => { log('also', v?.join('/') ?? null); setOther(v) }} className="w-full" /></GlassField>
        <div className="flex gap-2"><GlassButton type="reset">Reset</GlassButton><GlassButton type="submit">Send</GlassButton><GlassDialogClose>Shut</GlassDialogClose></div></form></GlassDialogContent></GlassDialog></div>
}

const candles = (n: number, seed: number) => { let c = 100 + seed; return Array.from({ length: n }, (_, i) => { const o = c; c = Math.round((o + Math.sin(i * 1.7 + seed) * 4) * 100) / 100; return { t: `${i + 1} ${['May', 'Jun', 'Jul'][seed % 3]}`, open: o, close: c, high: Math.max(o, c) + 1.5, low: Math.min(o, c) - 1.2 } }) }
/** A share: its time by tabs, a price that ticks, an order whose price is taken from the day that is read, by a menu on the chart or a popover beside it. */
export function Market() {
  const [range, setRange] = useState('1'); const [live, setLive] = useState(false); const [rows, setRows] = useState(() => candles(20, 1)); const [at, setAt] = useState<number | null>(null); const [price, setPrice] = useState<number | null>(100); const read = useRef<number | null>(null)
  useEffect(() => { setRows(candles(range === '1' ? 20 : range === '2' ? 45 : 3, +range)) }, [range])
  useEffect(() => { if (!live) return; const t = setInterval(() => setRows((r) => { const l = r[r.length - 1], c = Math.round((l.close + (Math.random() - 0.5) * 2) * 100) / 100; return [...r.slice(0, -1), { ...l, close: c, high: Math.max(l.high, c), low: Math.min(l.low, c) }] }), 150); return () => clearInterval(t) }, [live])
  if (at !== null) read.current = at
  return <div className="flex w-full max-w-xl flex-col items-start gap-4"><div className="flex gap-3"><GlassTabs aria-label="Time" value={range} onValueChange={(v: any) => setRange(v)} options={[{ value: '1', label: 'Month' }, { value: '2', label: 'Season' }, { value: '3', label: 'Days' }] as any} /><Switch label="Live" checked={live} onChange={setLive} /></div>
    <GlassContextMenu><GlassContextMenuTrigger className="w-full"><GlassCandlestickChart aria-label="Share" data={rows} x="t" active={at} onActiveChange={(i) => { log('at', i); setAt(i) }} /></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem value="p" onSelect={() => { log('limit', read.current); setPrice(rows[read.current ?? 0]?.close ?? null) }}>Limit here</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>
    <GlassPopover><GlassPopoverTrigger>Order</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Limit</GlassPopoverTitle><GlassNumberInput aria-label="Price" value={price} onValueChange={(v: any) => setPrice(v)} /><GlassPopoverClose>Place</GlassPopoverClose></GlassPopoverContent></GlassPopover><output data-price="">{price} {String(at)}</output></div>
}

const plans = [{ value: 'free', title: 'Free', price: 0, features: ['One board'] }, { value: 'team', title: 'Team', price: { month: 12, year: 120 }, features: ['Ten boards'], highlighted: true }, { value: 'firm', title: 'Firm', price: { month: 40, year: 400 }, features: ['All boards'] }]
/** The settings of a plan: chosen on the table, paid on a sheet that may be shut, the plan is then the new one; back again by the toast; the questions under it. */
export function Plan() {
  const [mine, setMine] = useState('free'); const [per, setPer] = useState('month'); const [mPer, setMPer] = useState<string | undefined>(); const [cur, setCur] = useState('usd'); const [pay, setPay] = useState<{ plan: string; per?: string; done: (ok: boolean) => void } | null>(null); const n = useRef(0)
  const choose = (plan: string, p?: string) => { log('choose', plan, p); return new Promise<boolean>((r) => setPay({ plan, per: p, done: r })) }
  return <div className="flex w-full max-w-4xl flex-col gap-5"><GlassChoiceCardGroup aria-label="Money" value={cur} onValueChange={(v: any) => setCur(v)}><GlassChoiceCard value="usd" title="Dollars" /><GlassChoiceCard value="eur" title="Euros" /></GlassChoiceCardGroup>
    <GlassPricingTable plans={plans as any} periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a year' }]} period={per} onPeriodChange={setPer} currency={cur === 'usd' ? 'USD' : 'EUR'} currentPlan={mine} currentPeriod={mPer} onChoose={choose} compare={[{ label: 'Boards', values: { free: 1, team: 10, firm: true } }]} />
    <GlassSheet open={!!pay} onOpenChange={(o) => { if (!o && pay) { log('shut'); pay.done(false); setPay(null) } }}><GlassSheetContent><GlassSheetTitle>Pay for {pay?.plan}</GlassSheetTitle><GlassCardInput aria-label="Card" /><GlassButton onClick={async () => { const p = pay!; if (++n.current === 1) { log('refused'); return } const was = [mine, mPer] as const; p.done(true); setPay(null); setMine(p.plan); setMPer(p.per); T('Paid', { action: { label: 'Undo', onAction: () => { setMine(was[0]); setMPer(was[1]) } } }) }}>Pay</GlassButton></GlassSheetContent></GlassSheet>
    <GlassAccordion><GlassAccordionList><GlassAccordionItem value="q"><GlassAccordionTrigger>Can I leave?</GlassAccordionTrigger><GlassAccordionContent>Any day.</GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion><output data-mine="">{mine} {mPer}</output><GlassToaster toaster={T} /></div>
}
