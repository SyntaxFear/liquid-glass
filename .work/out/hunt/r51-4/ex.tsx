import { useEffect, useState } from 'react'
import { GlassThemeSwitcher, type GlassTheme } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const G = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
const NAMES = ['heart', 'star', 'leaf', 'sun', 'moon', 'fish', 'boat', 'tent', 'cup', 'key', 'book', 'bike', 'car', 'gift', 'home', 'plane', 'tree', 'rain']
const ICONS = NAMES.map((name, i) => ({ name, group: ['A', 'B', 'C'][i % 3], icon: G(`M4 4h${4 + (i % 9)}v${16 - i / 2}h-${4 + (i % 9)}z`) }))
export function Theme() {
  const [theme, set] = useState<GlassTheme | undefined>(undefined)
  useEffect(() => void setTimeout(() => set('light'), 600), [])
  const [tab, setTab] = useState('a')
  return <div className="grid gap-4 p-6"><div className="flex gap-3"><GlassThemeSwitcher compact /><GlassThemeSwitcher aria-label="n" /></div>
    <GlassSheet side="right"><GlassSheetTrigger>Settings</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Settings</GlassSheetTitle><GlassSheetBody><GlassThemeSwitcher variant="plain" showLabel label="In sheet" /></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassTabs aria-label="t" value={tab} onValueChange={setTab} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />
    {tab === 'b' && <GlassThemeSwitcher label="Of a library" value={theme} onValueChange={(t) => void wait(150).then(() => set(t))} />}</div>
}
export function Calc() {
  const [v, setV] = useState<number | null>(100), [tape, setTape] = useState<string[]>([])
  return <GlassForm className="p-6" onSubmit={() => void ((window as any).sent = ((window as any).sent ?? 0) + 1)}><GlassNumberInput aria-label="Price" value={v} onValueChange={setV} /><GlassCalculator value={v} onValueChange={setV} onResult={(n, sum) => setTape((t) => [`${sum} = ${n}`, ...t])} /><ol>{tape.map((t, i) => <li key={i}>{t}</li>)}</ol><GlassFormSubmit>Go</GlassFormSubmit></GlassForm>
}
export function Icons() {
  const [recent, setRecent] = useState<string[]>(['sun', 'moon']), [rows, setRows] = useState([{ id: 1, icon: 'sun' as string | null }, { id: 2, icon: 'old' as string | null }])
  const take = (id: number) => (icon: string | null) => { setRows((r) => r.map((x) => (x.id === id ? { ...x, icon } : x))); if (icon) setRecent((r) => [icon, ...r.filter((x) => x !== icon)].slice(0, 5)) }
  return <GlassPanel className="m-6 grid gap-3 p-4">{rows.map((r) => <div key={r.id} className="flex gap-3" data-row={r.id}><GlassIconPicker aria-label={`Icon ${r.id}`} icons={ICONS} suggested={recent} value={r.icon} onValueChange={take(r.id)} closeOnSelect={r.id === 1} /><span>Folder {r.id}: {String(r.icon)}</span></div>)}
    <GlassIconPanel icons={ICONS} suggested={recent} value={rows[0].icon} onValueChange={take(1)} aria-label="Panel" /></GlassPanel>
}
export function Bill() {
  const [ship, setShip] = useState<Partial<GlassAddress>>({ country: 'US' }), [bill, setBill] = useState<Partial<GlassAddress>>({ country: 'GB' }), [same, setSame] = useState(true)
  return <GlassForm className="max-w-xl p-6" onSubmit={(v: any) => void ((window as any).sent = v)}><GlassAddressInput legend="Shipping" name="ship" required value={ship} onValueChange={setShip} /><Checkbox label="Bill to the same" checked={same} onChange={setSame} />
    <GlassAddressInput legend="Billing" name="bill" required disabled={same} value={same ? ship : bill} onValueChange={setBill} /><GlassFormSubmit>Save</GlassFormSubmit></GlassForm>
}
export function Talk() {
  const t = Date.now()
  const [list, setList] = useState<any[]>([{ id: 'a', author: 'Ana', time: t - 9e6, body: 'First' }, { id: 'b', author: 'Bo', time: t - 5e6, body: 'Second' }])
  ;(window as any).set = setList
  return <div className="p-6"><GlassCommentThread aria-label="Comments" comments={toCommentTree(list)} onLoadMore={list.length > 4 ? undefined : async () => { await wait(300); setList((l) => [...l, { id: 'c', author: 'Cy', time: t - 1e8, body: 'Old' }, { id: 'd', author: 'Di', time: t - 1e8, body: 'Older' }, { id: 'e', author: 'Ed', time: t - 1e8, body: 'Oldest' }]) }}
    onSend={async (body, to) => { await wait(400); setList((l) => [...l, { id: 'x' + l.length, parentId: to?.id, author: 'Me', time: Date.now(), body, mine: true }]) }} /></div>
}
export function Isl() {
  const [n, setN] = useState(0)
  const all = [{ id: 'up', label: 'Upload', leading: G('M4 12h16'), trailing: `${n * 10}%`, content: <div><p>Upload {n}</p><GlassInput aria-label="Note" /></div> }, { id: 'call', label: 'Call', leading: G('M12 4v16'), content: <p>Call</p> }, { id: 'ride', label: 'Ride', leading: G('M4 4h9v9z'), trailing: '4 min', content: <p>Ride</p> }]
  const acts = n % 4 === 0 ? [all[0]] : n % 4 === 1 ? [all[1], all[0]] : n % 4 === 2 ? [all[2], all[1], all[0]] : [all[1]]
  return <div className="p-6"><GlassDynamicIsland activities={acts} /><GlassButton className="mt-40" onClick={() => setN(n + 1)}>Next</GlassButton><GlassButton onClick={() => setTimeout(() => setN((m) => m + 1), 1500)}>Later</GlassButton></div>
}
