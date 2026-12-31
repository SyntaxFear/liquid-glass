'use client'
import { useEffect, useMemo, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
/** A cheese hall: the screen where the makers bring in their cheese, and the office behind. */
const MAKERS = ['Ana Beridze', 'Élodie Roux', 'Jonas Weber', 'Zoë Müller'].map((n) => ({ value: n, label: n }))
const days = (n: number, seed: number) => Array.from({ length: n }, (_, i) => { const at = (k: number) => 18 + 3 * Math.sin((k + seed) / 4) + Math.sin(k * 2.1); const [open, close] = [at(i), at(i + 1)].map((v) => Math.round(v * 100) / 100); return { day: new Date(Date.UTC(2026, 9, 1 + i)).toISOString().slice(0, 10), open, close, high: Math.max(open, close) + 0.4, low: Math.min(open, close) - 0.3 } })
type Row = { id: string; name: string; kilos: number; children?: Row[] }
const STORE: Row[] = [{ id: 'cellar', name: 'Cellar', kilos: 0, children: [] }, { id: 'loft', name: 'Loft', kilos: 0, children: [{ id: 'l1', name: 'Shelf 1', kilos: 40 }, { id: 'l2', name: 'Shelf 2', kilos: 65 }] }]
const columns: GlassTreeTableColumn<Row>[] = [{ accessor: 'name', header: 'Where' }, { accessor: 'kilos', header: 'Kilos', align: 'end', width: 80, cell: (r) => (r.children?.length ? r.children.reduce((s, c) => s + c.kilos, 0) : r.kilos || '') }]
let tries = 0, loads = 0
export const App = () => {
  const [tab, setTab] = useState('desk')
  const [step, setStep] = useState(0)
  const [maker, setMaker] = useState<string | null>(null)
  const [layout, setLayout] = useState<'qwerty' | 'azerty' | 'qwertz'>('qwerty')
  const [ask, setAsk] = useState(false)
  const [brought, setBrought] = useState<{ maker: string; what: string; kilos: number }[]>([{ maker: 'Ana Beridze', what: 'Sulguni', kilos: 120 }, { maker: 'Jonas Weber', what: 'Bergkäse', kilos: 80 }])
  const [range, setRange] = useState('20')
  const [day, setDay] = useState<number | null>(null)
  const [ticks, setTicks] = useState<string[]>([])
  const [store, setStore] = useState(STORE)
  const [tick, setTick] = useState(0)
  useEffect(() => { if (tab !== 'market') return; const t = setInterval(() => setTick((n) => n + 1), 700); return () => clearInterval(t) }, [tab])
  const rows = useMemo(() => { const all = days(+range, +range); const last = all[all.length - 1]; const close = Math.round((last.close + 0.1 * (tick % 5)) * 100) / 100; return [...all.slice(0, -1), { ...last, close, high: Math.max(last.high, close) }] }, [range, tick])
  return <main id="main" className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6">
    <GlassTabs aria-label="Hall" value={tab} onValueChange={setTab} options={[{ value: 'desk', label: 'Desk' }, { value: 'market', label: 'Market' }, { value: 'store', label: 'Store' }]} />
    {tab === 'desk' && <><h1 className="text-2xl font-semibold">{maker ? `Welcome, ${maker}` : 'Who are you?'}</h1>
      {!maker || step === 0 ? <div className="flex flex-wrap items-end gap-3"><GlassCombobox aria-label="Maker" inputMode="none" options={MAKERS} allowCustom value={maker} onValueChange={(v) => { log('maker ' + v); setMaker(v) }} placeholder="Your name" /><GlassButton disabled={!maker} onClick={() => setStep(1)}>Go on</GlassButton></div>
        : <GlassForm className="flex flex-col gap-4" onSubmit={async (v: any) => { log('form ' + JSON.stringify(v)); await wait(500); if (tries++ === 0) return { what: 'The office has another cheese by that name.' }; setBrought((b) => [...b, { maker, what: v.what, kilos: +v.kilos }]); toast.success('Written down', { action: { label: 'Undo', onAction: () => setBrought((b) => b.slice(0, -1)) } }); setAsk(true) }}>
          <GlassField name="what"><GlassFieldLabel>What do you bring?</GlassFieldLabel><GlassInput required inputMode="none" autoFocus className="w-full" /><GlassFieldError match="valueMissing">Write its name.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
          <GlassField name="kilos"><GlassFieldLabel>Kilos</GlassFieldLabel><GlassNumberInput required min={1} max={500} inputMode="none" /><GlassFieldError match="valueMissing">How much is it?</GlassFieldError></GlassField>
          <GlassField name="note"><GlassFieldLabel>For the cellar</GlassFieldLabel><GlassTextarea rows={2} inputMode="none" className="w-full" /></GlassField>
          <div className="flex items-center gap-3"><GlassButton onClick={() => setStep(0)}>Back</GlassButton><GlassFormSubmit>Bring it in</GlassFormSubmit><GlassFormMessage /></div></GlassForm>}
      <GlassTabs size="sm" aria-label="Keys" value={layout} onValueChange={(v) => setLayout(v as typeof layout)} options={['qwerty', 'azerty', 'qwertz'].map((v) => ({ value: v, label: v }))} />
      <GlassVirtualKeyboard layout={layout} extra={['kg', '@']} className="w-full" /></>}
    {tab === 'market' && <><div className="flex items-center justify-between"><h1 className="text-2xl font-semibold">{day === null ? 'Sulguni, a kilo' : `${rows[day]?.day}`}</h1><GlassTabs size="sm" aria-label="Range" value={range} onValueChange={setRange} options={['10', '20', '40'].map((v) => ({ value: v, label: `${v} days` }))} /></div>
      <GlassCandlestickChart aria-label="Price of a kilo" data={rows} x="day" format={{ style: 'currency', currency: 'EUR' }} active={day} onActiveChange={(d) => { log('day ' + d); setDay(d) }} />
      <GlassSankeyChart aria-label="Who brings what" valueLabel="Kilos" data={brought.map((b) => ({ from: b.maker, to: b.what, value: b.kilos }))} />
      <GlassTreemap aria-label="By maker" height={220} data={brought.map((b) => ({ label: b.what, value: b.kilos }))} />
      <GlassButton onClick={() => setBrought([])}>Empty the hall</GlassButton></>}
    {tab === 'store' && <><GlassTreeTable aria-label="Store" columns={columns} data={store} selectable selected={ticks} onSelectedChange={(s) => { log('ticks ' + s); setTicks(s) }} loadChildren={async (r) => { await wait(600); if (loads++ === 0) throw new Error('no'); return r.id === 'cellar' ? [{ id: 'c1', name: 'By the door', kilos: 12 }, { id: 'c2', name: 'At the back', kilos: 210 }] : [] }} />
      <GlassButton disabled={!ticks.length} onClick={() => { setStore((s) => s.map((r) => ({ ...r, children: r.children?.map((c) => (ticks.includes(c.id) ? { ...c, kilos: 0, name: c.name + ' (sold)' } : c)) }))); setTicks([]) }}>Sell {ticks.length}</GlassButton></>}
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>A name for the wheel?</GlassDialogTitle><GlassInput aria-label="Name of the wheel" inputMode="none" className="w-full" /><GlassVirtualKeyboard size="sm" layout={layout} className="w-full" /><GlassDialogFooter><GlassDialogClose>No name</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setStep(0); setMaker(null) }}>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster /></main>
}
