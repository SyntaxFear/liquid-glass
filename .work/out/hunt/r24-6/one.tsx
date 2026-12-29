import { useState, useRef } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const w = window as any
const say = (...a: any[]) => void (w.said = [...(w.said ?? []), a])
const wait = (ms = 200) => new Promise<void>((r) => setTimeout(r, ms))
// gradient-ok
/** The cover of an album, in a dialog, kept when saved. */
export function GradDialog() {
  const [saved, setSaved] = useState('linear-gradient(90deg, #ff2d55, #6155f5)')
  const [draft, setDraft] = useState(saved)
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  return <><GlassToaster /><GlassCard className="w-72 p-4"><div data-cover={saved} className="h-24 rounded-2xl" style={{ background: saved }} />
    <GlassDialog open={open} onOpenChange={(o) => { setOpen(o); if (o) setDraft(saved) }}><GlassDialogTrigger>Edit cover</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Cover</GlassDialogTitle>
      <form onSubmit={async (e) => { e.preventDefault(); say('sent', new FormData(e.currentTarget).get('cover')); setBusy(true); await wait(); setSaved(draft); setBusy(false); setOpen(false); toast({ title: 'Saved' }) }}>
        <GlassField name="cover"><GlassFieldLabel>Colours</GlassFieldLabel><GlassGradientPicker value={draft} onValueChange={setDraft} onValueCommit={(v) => say('commit', v)} className="w-full" presets={['linear-gradient(135deg, #00c3d0, #0088ff)', 'radial-gradient(circle, #fff, #000)']} /></GlassField>
        <GlassButton type="submit" loading={busy}>Save</GlassButton></form></GlassDialogContent></GlassDialog></GlassCard></>
}
/** Saved at every commit; the server's answer is what holds. */
export function GradServer() {
  const [v, set] = useState('linear-gradient(to right, red, blue)')
  return <div className="grid gap-4 sm:grid-cols-2"><GlassGradientPanel aria-label="Back" value={v} onValueChange={set} onValueCommit={async (x) => { say('commit', x); await wait(); say('kept') ; set(x) }} /><div data-v={v} className="h-40" style={{ background: v }} /></div>
}
/** A row for each theme, one can be taken away. */
export function GradRows() {
  const [rows, set] = useState([{ id: 1, g: 'linear-gradient(90deg, #ff2d55, #6155f5)' }, { id: 2, g: 'conic-gradient(red, yellow, red)' }, { id: 3, g: 'radial-gradient(#fff, #000)' }])
  return <GlassPanel className="p-4">{rows.map((r) => <div key={r.id} data-row={r.g} className="flex items-center gap-2 py-1"><GlassGradientPicker aria-label={`Theme ${r.id}`} value={r.g} onValueChange={(g) => set((all) => all.map((x) => (x.id === r.id ? { ...x, g } : x)))} typeNames={{ linear: 'Doğrusal', radial: 'Dairesel', conic: 'Konik' }} /><GlassButton size="sm" onClick={() => set((all) => all.filter((x) => x.id !== r.id))}>Remove {r.id}</GlassButton></div>)}</GlassPanel>
}
// ── masonry
const TEXT = 'We came for two nights and stayed for six. Nobody asked why. '
export function MasNotes() {
  const [notes, set] = useState(() => Array.from({ length: 14 }, (_, i) => ({ id: i, text: TEXT.repeat((i * 7) % 4 + 1), pin: false, tag: i % 3 })))
  const [tag, setTag] = useState(-1)
  const [open, setOpen] = useState<number[]>([])
  const next = useRef(100)
  const shown = notes.filter((n) => tag < 0 || n.tag === tag).sort((a, b) => +b.pin - +a.pin)
  return <div className="flex flex-col gap-4"><div className="flex gap-2"><GlassButton size="sm" onClick={() => set((a) => [{ id: next.current++, text: 'New one', pin: false, tag: 0 }, ...a])}>Add</GlassButton>{[-1, 0, 1, 2].map((t) => <GlassButton size="sm" key={t} onClick={() => setTag(t)}>Tag {t}</GlassButton>)}</div>
    <GlassMasonryGrid role="list">{shown.map((n) => <GlassPanel key={n.id} data-id={n.id} role="listitem" className="p-4"><p className={open.includes(n.id) ? '' : 'line-clamp-3'}>{n.id} {n.text}</p><button onClick={() => setOpen((o) => (o.includes(n.id) ? o.filter((x) => x !== n.id) : [...o, n.id]))}>More</button> <button onClick={() => set((a) => a.map((x) => (x.id === n.id ? { ...x, pin: !x.pin } : x)))}>Pin</button> <button onClick={() => set((a) => a.filter((x) => x.id !== n.id))}>Delete</button></GlassPanel>)}</GlassMasonryGrid></div>
}
export function MasDialog() {
  return <GlassDialog><GlassDialogTrigger>Photos</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Pick</GlassDialogTitle><div className="max-h-80 overflow-auto"><GlassMasonryGrid columnWidth={100} className="gap-2">{Array.from({ length: 12 }, (_, i) => <button key={i} className="rounded-xl bg-[#8ec5e8]" style={{ height: 60 + ((i * 37) % 90) }}>{i}</button>)}</GlassMasonryGrid></div></GlassDialogContent></GlassDialog>
}
// ── cascader
const cats = [
  { value: 'home', label: 'Home', children: [{ value: 'kitchen', label: 'Kitchen', children: [{ value: 'pans', label: 'Pans' }, { value: 'knives', label: 'Knives' }] }, { value: 'garden', label: 'Garden', children: [] }] },
  { value: 'tech', label: 'Tech', children: [{ value: 'phones', label: 'Phones' }, { value: 'laptops', label: 'Laptops', disabled: true }] },
  { value: 'other', label: 'Other' },
]
export function CasForm() {
  const [cat, set] = useState<string[] | null>(null)
  const [err, setErr] = useState('')
  return <><GlassToaster /><GlassSheet><GlassSheetTrigger>New product</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Product</GlassSheetTitle>
    <form className="flex flex-col gap-3" onSubmit={async (e) => { e.preventDefault(); const d = new FormData(e.currentTarget); say('sent', d.getAll('cat'), d.get('name')); await wait(); toast({ title: 'Saved' }) }}>
      <GlassField name="cat"><GlassFieldLabel>Category</GlassFieldLabel><GlassCascader required options={cats} value={cat} onValueChange={(v, o) => { set(v); say('cat', v, o.map((x) => x.label)) }} className="w-full" /></GlassField>
      <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /></GlassField>
      <GlassButton type="submit">Save</GlassButton><GlassButton type="reset">Reset</GlassButton></form></GlassSheetContent></GlassSheet></>
}
/** The filter of a list, always asked anew. */
const all: Record<string, string[]> = { Clients: ['Alder', 'Museum'], Museum: ['Photos', 'Contracts'], Internal: ['Brand'] }
const f = (n: string): any => ({ value: n, label: n, children: all[n] && [] })
export function CasFetch() {
  const [v, set] = useState<string[] | null>(['Clients', 'Museum', 'Photos'])
  const [n, setN] = useState(0)
  return <GlassCard className="p-4"><GlassCascader aria-label="Folder" options={['Clients', 'Internal', 'Empty'].map(f)} loadChildren={async (o, { signal }) => { say('load', o.value); await wait(); if (signal.aborted) say('aborted', o.value); return all[o.value].map(f) }} anyLevel search="Search" value={v} onValueChange={(x, o) => { set(x); say('v', x, o.map((q) => q.label)); setN(n + 1) }} /><p data-v>{JSON.stringify(v)}</p></GlassCard>
}
