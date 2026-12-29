import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const w = window as any
const say = (...a: any[]) => void (w.said = [...(w.said ?? []), a])
const wait = (ms = 200) => new Promise<void>((r) => setTimeout(r, ms))
/** Things on a board, each with its own menu; "Rename" opens a dialog, "Delete" takes it away. */
export function Board() {
  const [all, set] = useState([{ id: 1, x: 40, y: 40, n: 'One' }, { id: 2, x: 200, y: 200, n: 'Two' }, { id: 3, x: 310, y: 60, n: 'Three' }])
  const [edit, setEdit] = useState<number | null>(null); const [name, setName] = useState('')
  return <><GlassToaster /><div data-board className="relative h-[480px] w-full overflow-hidden rounded-3xl bg-[#dfe7f5] dark:bg-[#1b2436]">{all.map((t) => <GlassRadialMenu key={t.id} label={`Menu ${t.n}`} size="md" style={{ left: t.x, top: t.y }} className="absolute" items={[{ label: 'Rename', icon: 'R', onSelect: () => { say('rename', t.id); setName(t.n); setEdit(t.id) } }, { label: 'Copy', icon: 'C', onSelect: async () => { await wait(); set((a) => [...a, { ...t, id: Date.now(), x: t.x + 90, n: t.n + '2' }]); toast({ title: 'Copied' }) } }, { label: 'Delete', icon: 'D', onSelect: () => { say('delete', t.id); set((a) => a.filter((x) => x.id !== t.id)) } }, { label: 'Lock', icon: 'L', disabled: true }]} />)}</div>
    <GlassDialog open={edit !== null} onOpenChange={(o) => !o && setEdit(null)}><GlassDialogContent><GlassDialogTitle>Rename</GlassDialogTitle><form onSubmit={(e) => { e.preventDefault(); say('save', name); set((a) => a.map((x) => (x.id === edit ? { ...x, n: name } : x))); setEdit(null) }}><GlassInput aria-label="Name" value={name} onValueChange={(v: string) => setName(v)} /><GlassButton type="submit">Save</GlassButton></form></GlassDialogContent></GlassDialog></>
}
/** The one button of a page on a phone, tinted. */
export const Compose = () => <div className="h-[1600px]"><p>Feed</p><GlassRadialMenu label="New" className="fixed right-4 bottom-4" material="tinted" buttonClassName="bg-[#0088ff] text-white" onOpenChange={(o) => say('open', o)} items={['Photo', 'Note', 'Place', 'Date', 'Song'].map((label) => ({ label, icon: label[0], onSelect: () => say(label) }))} /></div>
/** A profile in a sheet. */
export function Profile() {
  const [c, setC] = useState<string | null>('de'); const [z, setZ] = useState<string | null>('Asia/Calcutta')
  return <><GlassToaster /><GlassSheet><GlassSheetTrigger>Profile</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Profile</GlassSheetTitle><GlassForm onSubmit={async (d: any) => { say('sent', d); await wait(); return undefined }}>
    <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required suggested={['GE', 'TR']} value={c} onValueChange={(v) => { say('c', v); setC(v); if (v === 'JP') setZ('Asia/Tokyo') }} className="w-full" /></GlassField>
    <GlassField name="zone"><GlassFieldLabel>Zone</GlassFieldLabel><GlassTimeZonePicker value={z} onValueChange={(v) => { say('z', v); setZ(v) }} className="w-full" /><GlassFieldHint>{z}</GlassFieldHint></GlassField>
    <GlassFormMessage sent="Saved" /><GlassFormSubmit>Save</GlassFormSubmit></GlassForm></GlassSheetContent></GlassSheet></>
}
/** New: nothing chosen, the visitor's own zone; reset. */
export const Fresh = () => <form className="grid max-w-80 gap-3" onSubmit={(e) => { e.preventDefault(); say('sent', Object.fromEntries(new FormData(e.currentTarget))) }}><GlassField name="country"><GlassFieldLabel>Land</GlassFieldLabel><GlassCountryPicker defaultValue="FR" locale="tr" className="w-full" /></GlassField><GlassField name="zone"><GlassFieldLabel>Zone</GlassFieldLabel><GlassTimeZonePicker defaultValue="local" onValueChange={(v) => say('z', v)} className="w-full" /></GlassField><button>Send</button><button type="reset">Reset</button></form>
/** The filter over a table: a country, cleared, chosen. */
export function Filter() {
  const [c, set] = useState<string | null>(null)
  const rows = [['Ana', 'GE'], ['Bo', 'SE'], ['Cy', 'GB']]
  return <GlassPanel className="p-4"><GlassCountryPicker aria-label="Country" countries={['GE', 'SE', 'GB', 'DE']} value={c} onValueChange={set} size="sm" /><ul>{rows.filter((r) => !c || r[1] === c).map((r) => <li key={r[0]}>{r[0]}</li>)}</ul></GlassPanel>
}
/** The whole page, themed: in a bar, and in a dialog of settings. */
export const Themed = () => <><header className="flex justify-between p-2"><GlassThemeSwitcher compact storageKey="t1" onValueChange={(v) => say('t', v)} /><GlassDialog><GlassDialogTrigger>Settings</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><GlassThemeSwitcher variant="plain" showLabel storageKey="t1" labels={{ system: 'Automatisch', light: 'Hell', dark: 'Dunkel' }} /></GlassDialogContent></GlassDialog></header><GlassCard className="w-60 p-4">Words on glass</GlassCard><GlassPanel className="mt-3 p-4">Words on a panel <GlassButton>Go</GlassButton></GlassPanel></>
/** Kept by a server: written on the page once it has answered. */
export function Server() {
  const [t, set] = useState<string | undefined>(undefined)
  return <><GlassThemeSwitcher value={t} onValueChange={async (v) => { say('ask', v); set(v); await wait(); document.documentElement.dataset.theme = v }} /><button onClick={() => set('dark')}>loaded {t}</button></>
}
