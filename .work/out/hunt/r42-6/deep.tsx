import { useEffect, useRef, useState } from 'react'
import { createDrawerController } from '@/components/liquid-glass/glass-sheet'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget } from '@/components/liquid-glass/glass-share-sheet'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassCountryPicker, useCountryOptions } from '@/components/liquid-glass/glass-country-picker'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassLikeButton, createToggleController } from '@/components/liquid-glass/glass-like-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDropdownMenu } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const shot = (hue: number, i: number, n: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="hsl(${hue} 60% ${20 + (i / n) * 60}%)"/><text x="200" y="340" font-size="90">${i}</text></svg>`)}`
const set = (hue: number, n: number) => Array.from({ length: n }, (_, i) => shot(hue, i, n))
/** A gallery of files: each has a menu whose Share opens the one sheet, whose people come late. */
const FILES = ['Plan.pdf', 'Harbour.jpg', 'Budget.xlsx']
export const Files = () => {
  const [of, setOf] = useState<string | null>(null), [people, setPeople] = useState<string[]>([]), [sheet] = useState(createDrawerController), [last, setLast] = useState('')
  const open = (f: string) => { setOf(f); setPeople([]); void sheet.open(); wait(900).then(() => setPeople(['Ana Beridze', 'Kwame Mensah', 'Mei Tanaka', 'Mateo Silva', 'Ingrid Dahl', 'Omar Haddad', 'Priya Nair', 'Luca Ferri'])) }
  return <main className="p-4"><ul className="flex flex-col gap-2">{FILES.map((f) => <li key={f} className="flex items-center gap-3"><span className="w-32">{f}</span><GlassButton onClick={() => open(f)}>Share {f}</GlassButton><GlassLikeButton variant="soft" size="sm" label={`Star ${f}`} tone="yellow" /></li>)}</ul>
    <GlassShareSheet controller={sheet} onOpenChange={(o) => say(['open', o])}><GlassShareSheetContent title={of ?? ''} url={`/files/${of}`} preview={<b data-preview>{of?.slice(0, 1)}</b>}>
      <GlassShareSheetRow label="People">{people.map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" badge={<i>m</i>} onSelect={() => { setLast(`${of} to ${n}`) }} />)}</GlassShareSheetRow>
      <GlassShareSheetRow label="Apps"><GlassShareSheetTarget label="Mail" color="#1e6ef4" icon={<i>@</i>} href="mailto:a@b.ge" onSelect={(e) => { e.preventDefault(); say('mail') }} /><GlassShareSheetMore /></GlassShareSheetRow>
      <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => say(['copied', t])} /><GlassShareSheetAction label="Rename" description="Only you see it" onSelect={async () => { await wait(500); throw new Error('no') }} errorLabel="Name taken" /><GlassShareSheetAction label="Off" disabled /></GlassShareSheetActions>
    </GlassShareSheetContent></GlassShareSheet><p data-last>{last}</p></main>
}
/** Two chairs side by side, and one large in a dialog over them. */
export const Two = () => {
  const [a, setA] = useState(0), [n, setN] = useState(36), [there, setThere] = useState(true), [off, setOff] = useState(false)
  Object.assign(w(), { setN, setThere, setOff, setA })
  return <main className="p-4"><div className="grid grid-cols-2 gap-4"><GlassViewer360 id="a" alt="A" images={set(20, n)} value={a} onValueChange={setA} onValueCommit={(v) => say(['a', v])} disabled={off} />{there && <GlassViewer360 id="b" alt="B" images={set(200, 24)} reverse defaultValue={90} ring={false} onValueCommit={(v) => say(['b', v])} />}</div><p data-a>{a}</p>
    <GlassDialog><GlassDialogTrigger>Larger</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Larger</GlassDialogTitle><GlassViewer360 id="c" alt="C" images={set(20, n)} value={a} onValueChange={setA} autoPlay /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></main>
}
/** An address book: a dialog that edits a row, whose countries come from a server; a filter by several. */
export const Book = () => {
  const [rows, setRows] = useState([{ id: 1, name: 'Ana', c: 'ge' as string | null }, { id: 2, name: 'Bo', c: 'SE' }, { id: 3, name: 'Cy', c: null }]), [edit, setEdit] = useState<number | null>(null), [serve, setServe] = useState<string[] | undefined>(['DE'])
  const [draft, setDraft] = useState<string | null>(null), [f, setF] = useState<string[]>([])
  const many = useCountryOptions({ chosen: f, suggested: ['GE'] })
  useEffect(() => { if (edit !== null) wait(700).then(() => setServe(['GE', 'SE', 'GB', 'NL', 'CI', 'US', 'UM', 'TR'])) }, [edit])
  const shown = rows.filter((r) => !f.length || f.includes((r.c ?? '').toUpperCase()))
  return <main className="p-4"><GlassField className="w-72"><GlassFieldLabel>Only</GlassFieldLabel><GlassMultiSelect {...many} value={f} onValueChange={setF} className="w-full" /></GlassField>
    <ul>{shown.map((r) => <li key={r.id} data-row className="flex gap-3">{r.name} <span data-c>{String(r.c)}</span><GlassButton size="sm" onClick={() => { setDraft(r.c); setEdit(r.id) }}>Edit {r.name}</GlassButton></li>)}</ul>
    <GlassDialog open={edit !== null} onOpenChange={(o) => !o && setEdit(null)}><GlassDialogContent><GlassDialogTitle>Address</GlassDialogTitle><GlassForm onSubmit={async (d: any) => { say(['save', d?.country ?? 'x']); await wait(300); setRows((all) => all.map((r) => (r.id === edit ? { ...r, c: draft } : r))); setEdit(null) }}><GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required countries={serve} value={draft} onValueChange={(v) => { say(['v', v]); setDraft(v) }} className="w-full" /></GlassField><GlassFormSubmit>Save</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog></main>
}
/** A till: a receipt that changes currency, and one with a refund. */
export const Till = () => { const [n, setN] = useState(1), [cur, setCur] = useState('USD'); Object.assign(w(), { setN, setCur })
  return <main className="flex flex-wrap items-start gap-6 p-4"><GlassReceipt id="r1" title="A" items={Array.from({ length: n }, (_, i) => ({ id: String(i), title: 'Thing ' + i, price: 0.1, quantity: 3 }))} adjustments={[{ label: 'VAT', amount: null }, { label: 'Off', amount: -0.3 }]} currency={cur} payments={[{ label: 'Card', amount: 0.3 * n - 0.3 }]} code={'https://a.b/' + n} /><GlassReceipt id="r2" title="B" total={12} items={[{ id: 'x', title: 'Returned lamp', price: -89.5, quantity: 1 }]} currency="JPY" labels={{ total: 'Summe' }} locale="de" format={{ currencyDisplay: 'code' }} /></main> }
const pics = Array.from({ length: 9 }, (_, i) => ({ id: i, h: 120 + ((i * 67) % 200) }))
/** A board of pictures that come late, in a tab, with a menu that takes one off and one pinned to the top. */
export const Board = () => { const [all, setAll] = useState(pics), [src, setSrc] = useState(false), [tab, setTab] = useState('a'); Object.assign(w(), { setAll, come: () => setSrc(true) })
  return <main className="p-4"><GlassTabs aria-label="V" value={tab} onValueChange={setTab} options={[{ value: 'a', label: 'All' }, { value: 'b', label: 'None' }]} /><div hidden={tab === 'b'}><GlassMasonryGrid columns={3} columnWidth={140} className="mt-4">{all.map((x) => <GlassPanel key={x.id} data-review={x.id} className="overflow-hidden p-2">{src && <img alt="" className="w-full" src={`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="${x.h}"/>`)}`} />}<p>Nr {x.id}</p><button onClick={() => setAll((a) => a.filter((y) => y !== x))}>Remove {x.id}</button> <button onClick={() => setAll((a) => [x, ...a.filter((y) => y !== x)])}>Pin {x.id}</button></GlassPanel>)}</GlassMasonryGrid></div></main> }
/** A feed that is fetched anew every half second, its hearts kept by the button or by the page; one more in the bar, that presses the same. */
export const Feed = () => { const db = useRef({ n: 10, mine: false }), [post, setPost] = useState({ n: 10, mine: false }), [c] = useState(createToggleController), [k, setK] = useState(0)
  useEffect(() => { const t = setInterval(() => { db.current.n++; setPost({ ...db.current }) }, 500); return () => clearInterval(t) }, [])
  const save = async (on: boolean) => { await wait(350); if (w().fail) throw new Error('x'); db.current.mine = on; db.current.n += on ? 1 : -1; say(db.current.n) }
  return <main className="p-4"><GlassLikeButton key={k} id="own" count={post.n} defaultPressed={post.mine} controller={c} onPressedChange={save} onPressError={() => say('err')} /><GlassLikeButton id="page" label="Page" count={post.n} pressed={post.mine} onPressedChange={async (on) => { await save(on); setPost({ ...db.current }) }} /><GlassButton onClick={() => c.toggle?.()}>Press it</GlassButton><button onClick={() => setK((x) => x + 1)}>Again</button><p data-n>{post.n} {String(post.mine)}</p></main> }
