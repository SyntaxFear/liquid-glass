'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHeatmap, type GlassHeatmapCell } from '@/components/liquid-glass/glass-heatmap'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const BANDS = ['80 m', '40 m', '20 m', '15 m', '10 m']
const HOURS = Array.from({ length: 12 }, (_, i) => `${String(i * 2).padStart(2, '0')}:00`)
type Contact = { id: string; call: string; band: number; hour: number; grid: string; date: string }
const L2 = 'ABCDEFGHJKLMNPRSTUVWXYZ'
const made = (n: number, seed: number): Contact[] => Array.from({ length: n }, (_, i) => ({ id: `${seed}-${i}`, call: `${L2[(i * 7 + seed) % 23]}${L2[(i * 3) % 23]}${i % 10}${L2[(i * 5) % 23]}${L2[(i * 11 + seed) % 23]}${L2[(i * 13) % 23]}`, band: (i * i + seed) % 5, hour: (i * 5 + seed) % 12, grid: `JN${i % 10}${(i * 3) % 10}`, date: `${String((i % 28) + 1).padStart(2, '0')}.10.2026` }))
const DATA: Record<string, Contact[]> = { home: made(900, 1), field: made(14, 4) }
const FILES: GlassBrowserTab[] = [{ value: 'home', label: 'Home station' }, { value: 'field', label: 'Field day on the hill' }]
let sends = 0
const Book = ({ id, all, onOpen, onRemove }: { id: string; all: Contact[] | undefined; onOpen: (c: Contact) => void; onRemove: (c: Contact) => void }) => {
  const [q, setQ] = useState('')
  const [cell, setCell] = useState<GlassHeatmapCell | null>(null)
  const [list] = useState(createVirtualListController)
  const shown = useMemo(() => (all ?? []).filter((c) => c.call.includes(q.toUpperCase()) && (!cell || (c.band === cell.row && c.hour === cell.column))), [all, q, cell])
  useEffect(() => list.scrollTo(0, { align: 'start' }), [q, cell, list])
  const grid = BANDS.map((_, b) => HOURS.map((_, h) => (all ? all.filter((c) => c.band === b && c.hour === h).length || null : null)))
  return <div className="grid grid-cols-1 gap-5 pt-5 lg:grid-cols-2">
    <div className="min-w-0 space-y-3">
      <GlassInput aria-label="Find a call sign" placeholder="Find a call sign" value={q} onChange={(e: any) => setQ(e.target.value)} className="w-full" />
      <p role="status" className="text-sm">{all ? `${shown.length} contacts` : 'Fetching'}</p>
      <GlassVirtualList aria-label="Contacts" items={shown} itemKey={(c) => c.id} controller={list} estimatedSize={56} empty={all ? 'No contact here yet' : 'Fetching the book'} className="h-80 w-full">
        {(c) => <GlassItem title={c.call} description={`${BANDS[c.band]} at ${HOURS[c.hour]}, ${c.grid}`} meta={c.date} onClick={() => onOpen(c)} actions={<GlassSoftButton variant="bare" size="sm" onClick={() => onRemove(c)} aria-label={`Delete ${c.call}`}>×</GlassSoftButton>} />}
      </GlassVirtualList>
    </div>
    <GlassPanel className="min-w-0 space-y-3 p-5"><h2 className="text-[17px] leading-6 font-semibold">When each band is open</h2>
      <GlassHeatmap aria-label={`Contacts by band and hour, ${id}`} rows={BANDS} columns={HOURS} data={grid} emptyLabel="Nobody heard" onActiveChange={(c) => { log('cell ' + JSON.stringify(c)); if (c) setCell(c) }} />
      {cell && <GlassSoftButton onClick={() => setCell(null)}>{`Only ${BANDS[cell.row]} at ${HOURS[cell.column]}: show all`}</GlassSoftButton>}
    </GlassPanel>
  </div>
}
export const App = () => {
  const [tabs, setTabs] = useState(FILES)
  const [tab, setTab] = useState<string | null>('home')
  const [books, setBooks] = useState<Record<string, Contact[]>>({})
  const [ask] = useState(() => createConfirm())
  const [closing, setClosing] = useState('')
  const [form, setForm] = useState<Contact | 'new' | null>(null)
  const [settings, setSettings] = useState(false)
  const [keys, setKeys] = useState<Record<string, string>>({ 'New contact': 'mod+k', 'Turn to north': 'alt+n', 'Next log': '' })
  const [angle, setAngle] = useState(40)
  const [turning, setTurning] = useState(false)
  useEffect(() => { const t = setTimeout(() => setBooks((b) => ({ ...DATA, ...b })), 800); return () => clearTimeout(t) }, [])
  useShortcut(keys['New contact'], () => { log('key new'); setForm('new') })
  useShortcut(keys['Turn to north'], () => { log('key north'); setAngle(0) })
  useShortcut(keys['Next log'], () => { log('key next'); setTab((t) => tabs[(tabs.findIndex((x) => x.value === t) + 1) % tabs.length]?.value ?? null) })
  const touch = (v: string, unsaved: boolean) => setTabs((all) => all.map((t) => (t.value === v ? { ...t, unsaved } : t)))
  const was = form && form !== 'new' ? form : null
  return <div className="min-h-dvh pb-24" id="top">
    <GlassNavbar><GlassNavbarBrand href="#top">Shack log</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction onClick={() => setSettings(true)}>Keys</GlassNavbarAction><GlassNavbarAction variant="solid" onClick={() => setForm('new')}>New contact</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto max-w-5xl space-y-6 p-4">
      <div className="flex items-center gap-2 text-sm">New contact: {keys['New contact'] ? <GlassKbd keys={keys['New contact']} /> : 'no keys'}</div>
      <GlassBrowserTabs aria-label="Open logs" items={tabs} onItemsChange={(t) => { log('items ' + t.map((x) => x.value)); setTabs(t) }} value={tab} onValueChange={(v) => { log('tab ' + v); setTab(v) }} onClose={async (t) => { if (!t.unsaved) return true; setClosing(t.label); return ask() }}
        onAdd={() => { const value = 'log' + Math.random(); setTabs((a) => [...a, { value, label: 'Untitled log' }]); setBooks((b) => ({ ...b, [value]: [] })); setTab(value) }}>
        {tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value}><Book id={t.label} all={books[t.value]} onOpen={setForm} onRemove={(c) => { const old = books[t.value]; setBooks((b) => ({ ...b, [t.value]: b[t.value].filter((x) => x.id !== c.id) })); touch(t.value, true); toast(`${c.call} deleted`, { action: { label: 'Undo', onAction: () => setBooks((b) => ({ ...b, [t.value]: old })) } }) }} />
          {t.unsaved && <GlassButton className="mt-4" onClick={async () => { await wait(300); touch(t.value, false); toast.success('Saved') }}>Save the log</GlassButton>}</GlassBrowserTabsPanel>)}
      </GlassBrowserTabs>
      {!tabs.length && <p>No log is open. <GlassSoftButton onClick={() => { setTabs(FILES); setTab('home') }}>Open both</GlassSoftButton></p>}
      <GlassPanel className="flex flex-wrap items-center gap-8 p-6">
        <GlassJoystick aria-label="Turn the antenna" axis="x" onValueChange={(v) => { log('stick ' + v.x.toFixed(2)); setTurning(v.x !== 0) }} onHold={({ x }, s) => setAngle((a) => (a + x * 90 * s + 360) % 360)} />
        <div><p className="text-3xl font-semibold tabular-nums" data-angle="">{Math.round(angle)}°</p><p className="text-sm opacity-70">{turning ? 'Turning' : 'Stands still'}</p></div>
        <div className="flex gap-2"><GlassSoftButton onClick={() => setAngle(0)}>North</GlassSoftButton><GlassSoftButton onClick={() => setAngle(180)}>South</GlassSoftButton></div>
      </GlassPanel>
      <section className="space-y-4">{Array.from({ length: 14 }, (_, i) => <p key={i} className="leading-7">Note {i + 1}. The mast was turned into the wind and the feed line checked. Swing it back before the next storm comes over the ridge, and write down what was heard on the lower bands.</p>)}</section>
    </main>
    <GlassBackToTop showProgress />
    <GlassSheet side="right" open={!!form} onOpenChange={(o) => !o && setForm(null)}><GlassSheetContent><GlassForm key={was?.id ?? 'new'} className="contents" onSubmit={async (v: any) => {
      log('form ' + JSON.stringify(v)); await wait(400); if (sends++ === 0) return { call: 'The server knows no such call sign. Look at it again.' }
      const at = tab && books[tab] ? tab : null; if (!at) { toast.error('Open a log first'); return }
      const c: Contact = { id: was?.id ?? 'n' + sends, call: v.call, band: BANDS.indexOf(v.band), hour: Math.floor(+v.time.slice(0, 2) / 2), grid: v.grid, date: v.date }
      setBooks((b) => ({ ...b, [at]: was ? b[at].map((x) => (x.id === was.id ? c : x)) : [c, ...b[at]] })); touch(at, true); setForm(null); toast.success(`${c.call} is in the log`) }}>
      <GlassSheetTitle>{was ? was.call : 'New contact'}</GlassSheetTitle><GlassSheetBody className="space-y-5">
        <GlassField name="call"><GlassFieldLabel>Call sign</GlassFieldLabel><GlassMaskedInput className="w-full" uppercase required mask={['@#@', '@#@@', '@@#@', '@@#@@', '@@#@@@']} placeholder="DL1ABC" defaultValue={was?.call} /><GlassFieldError /></GlassField>
        <GlassField name="band"><GlassFieldLabel>Band</GlassFieldLabel><GlassSelect aria-label="Band" defaultValue={BANDS[was?.band ?? 2]} options={BANDS.map((b) => ({ value: b, label: b }))} className="w-full" /></GlassField>
        <div className="grid grid-cols-2 gap-3"><GlassField name="date"><GlassFieldLabel>Date</GlassFieldLabel><GlassMaskedInput className="w-full" literals required mask="##.##.####" placeholder="DD.MM.YYYY" defaultValue={was?.date} /><GlassFieldError /></GlassField>
          <GlassField name="time"><GlassFieldLabel>Time, UTC</GlassFieldLabel><GlassMaskedInput className="w-full" literals required mask="##:##" defaultValue={was ? HOURS[was.hour] : undefined} /><GlassFieldError /></GlassField></div>
        <GlassField name="grid"><GlassFieldLabel>Locator</GlassFieldLabel><GlassMaskedInput className="w-full" uppercase mask={['@@##', '@@##@@']} defaultValue={was?.grid} /><GlassFieldHint>Four or six places.</GlassFieldHint><GlassFieldError /></GlassField>
      </GlassSheetBody><GlassSheetFooter><GlassFormMessage /><GlassSheetClose>Cancel</GlassSheetClose><GlassFormSubmit>Write it in</GlassFormSubmit></GlassSheetFooter></GlassForm></GlassSheetContent></GlassSheet>
    <GlassDialog open={settings} onOpenChange={setSettings}><GlassDialogContent><GlassDialogTitle>Keys</GlassDialogTitle><GlassDialogDescription>Press one and hold the keys you want.</GlassDialogDescription>
      <ul className="grid gap-3 py-2 text-left">{Object.keys(keys).map((a) => <li key={a} className="flex items-center justify-between gap-3"><span className="min-w-0 text-[15px]">{a}</span><GlassShortcutRecorder aria-label={a} className="w-40 shrink-0" placeholder="None" value={keys[a]} onValueChange={(k) => { log(`${a}=${k}`); setKeys((w) => ({ ...w, [a]: k })) }} refuse={(k) => { const o = Object.keys(keys).find((x) => x !== a && keys[x] === k); return o && `Used by ${o}` }} /></li>)}</ul>
      <GlassDialogFooter><GlassDialogClose variant="solid">Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Close {closing}?</GlassDialogTitle><GlassDialogDescription>It is not saved.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
