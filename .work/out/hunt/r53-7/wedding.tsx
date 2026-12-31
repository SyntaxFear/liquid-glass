'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarAction } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
type Post = { id: string; name: string; cost: number; who: string; children?: Post[] }
const BUDGET: Post[] = [
  { id: 'place', name: 'Place', cost: 0, who: '', children: [{ id: 'barn', name: 'The barn', cost: 2400, who: 'Bride' }, { id: 'tent', name: 'Tent for the rain', cost: 600, who: 'Groom' }] },
  { id: 'table', name: 'At the table', cost: 0, who: '', children: [{ id: 'dinner', name: 'Dinner for eighty', cost: 3900, who: 'Parents' }, { id: 'cake', name: 'Cake', cost: 340, who: 'Aunt Ketevan' }, { id: 'wine', name: 'Wine', cost: 700, who: 'Parents' }] },
  { id: 'music', name: 'Music', cost: 0, who: '', children: [{ id: 'band', name: 'Band', cost: 1200, who: 'Groom' }] },
  { id: 'flowers', name: 'Flowers', cost: 450, who: 'Bride' },
]
const total = (p: Post): number => (p.children ? p.children.reduce((s, c) => s + total(c), 0) : p.cost)
const leaves = (all: Post[]): Post[] => all.flatMap((p) => (p.children ? leaves(p.children) : p))
const euro = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } as const
const money = (n: number) => n.toLocaleString('en-US', euro)
const columns: GlassTreeTableColumn<Post>[] = [
  { accessor: 'name', header: 'What' },
  { accessor: 'who', header: 'Paid by', width: 110 },
  { accessor: 'cost', header: 'Cost', align: 'end', width: 90, cell: (p) => money(total(p)) },
]
const PLAN: GlassGanttTask[] = [
  { value: 'invite', label: 'Invitations', start: '2027-03-01', end: '2027-03-12', progress: 100 },
  { value: 'menu', label: 'Taste the menu', start: '2027-03-15', end: '2027-03-19', progress: 40, after: 'invite' },
  { value: 'dress', label: 'Dress', start: '2027-03-08', end: '2027-04-16', progress: 50, tone: 'pink' },
  { value: 'seats', label: 'Seating', start: '2027-03-29', end: '2027-04-09', progress: 0, after: 'menu' },
  { value: 'day', label: 'The day', start: '2027-04-24', milestone: true, after: ['seats', 'dress'], tone: 'red', locked: true },
]
/** A silent song. */
const quiet = (seconds: number) => { const n = 8000 * seconds, w = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, 8000, 8000, 0x80001, 0x64617461, n].forEach((x, i) => w.setUint32(i * 4, x, x < 0x50000000)); for (let i = 0; i < n; i++) w.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([w], { type: 'audio/wav' })) }
const SONGS = [{ id: 'first', title: 'The First Dance', artist: 'Nana', long: 4 }, { id: 'aunt', title: "Aunt Ketevan's Favourite", artist: 'Trio', long: 5 }, { id: 'late', title: 'Late Bus Home', artist: 'Loma & Co', long: 6 }]
const WISHES = [
  { id: 'w1', from: 'Grandmother', text: 'Never go to bed angry. Stay up and argue.' }, { id: 'w2', from: 'Levan', text: 'I will bring the grill.' },
  { id: 'w3', from: 'The choir', text: 'We have practised something for you since January and will not say what it is, only that it has eight voices, and that the tall one in the back has to be placed near a door.' }, { id: 'w4', from: 'Mia, 6', text: 'Can the dog come?' },
]
let moves = 0
export const App = () => {
  const [tab, setTab] = useState('plan')
  const [plan, setPlan] = useState(PLAN)
  const [budget, setBudget] = useState<Post[] | null>(null)
  const [open, setOpen] = useState<string[]>(['table'])
  const [picked, setPicked] = useState<string[]>([])
  const [edit, setEdit] = useState<Post | null>(null)
  const [read, setRead] = useState<number | null>(null)
  const [files, setFiles] = useState<string[]>([])
  const [ids, setIds] = useState(SONGS.map((s) => s.id))
  const [song, setSong] = useState<string | null>(null)
  const [wishes, setWishes] = useState(WISHES)
  const [lang, setLang] = useState('English')
  const [folded, setFolded] = useState<string | null>(null)
  useEffect(() => { const t = setTimeout(() => setBudget(BUDGET), 1300); return () => clearTimeout(t) }, [])
  useEffect(() => { const all = SONGS.map((s) => quiet(s.long)); setFiles(all); return () => all.forEach((u) => URL.revokeObjectURL(u)) }, [])
  const move = async (next: GlassGanttTask[]) => {
    const was = plan; setPlan(next); log('plan ' + next.map((t) => `${t.value}:${t.start.slice(5)}`).join(' '))
    if (++moves === 2) { await wait(500); setPlan(was); toast.error('The caterer cannot come that week') }
    else toast('Plan changed', { action: { label: 'Undo', onAction: () => setPlan(was) } })
  }
  const drop = (gone: string[]) => {
    const was = budget!; const cut = (all: Post[]): Post[] => all.filter((p) => !gone.includes(p.id)).map((p) => (p.children ? { ...p, children: cut(p.children) } : p)).filter((p) => !p.children || p.children.length)
    setBudget(cut(was)); setPicked([]); log('gone ' + gone)
    toast(`${gone.length} taken off`, { action: { label: 'Undo', onAction: () => { setBudget(was); setPicked(gone) } } })
  }
  const flows = useMemo(() => {
    const all = leaves(budget ?? []), by: Record<string, number> = {}
    const groupOf = (id: string) => (budget ?? []).find((g) => g.id === id || g.children?.some((c) => c.id === id))!.name
    for (const p of all) by[`${p.who}|${groupOf(p.id)}`] = (by[`${p.who}|${groupOf(p.id)}`] ?? 0) + p.cost
    return Object.entries(by).map(([k, value]) => ({ from: k.split('|')[0], to: k.split('|')[1], value }))
  }, [budget])
  const map = useMemo(() => (budget ?? []).map((g) => ({ label: g.name, ...(g.children ? { children: g.children.map((c) => ({ label: c.name, value: c.cost })) } : { value: g.cost }) })), [budget])
  return <div className="flex min-h-dvh flex-col">
    <GlassNavbar><GlassNavbarBrand href="#top">Nino &amp; Tom</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction onClick={() => { document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark' }}>Dark</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 pt-6 pb-16">
      <GlassTabs aria-label="Wedding" value={tab} onValueChange={setTab} options={[{ value: 'plan', label: 'Plan' }, { value: 'money', label: 'Money' }, { value: 'party', label: 'Party' }, { value: 'wishes', label: 'Wishes' }]} />
      {tab === 'plan' && <section className="flex flex-col gap-4"><h1 className="text-2xl font-semibold">Until the day</h1><GlassGanttChart aria-label="The plan" tasks={plan} onTasksChange={move} now="2027-03-17" /></section>}
      {tab === 'money' && (budget ? <section className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">{money(leaves(budget).reduce((s, p) => s + p.cost, 0))}</h1>
          {picked.length > 0 && <><GlassButton onClick={() => setEdit(leaves(budget).find((p) => p.id === picked[0])!)} disabled={picked.length > 1}>Change</GlassButton><GlassPopconfirm title="Take them off?" confirmLabel="Take off" tone="red" onConfirm={async () => { await wait(300); drop(picked) }}>Take off</GlassPopconfirm></>}</div>
        <GlassTreeTable aria-label="Budget" columns={columns} data={budget} expanded={open} onExpandedChange={setOpen} selectable selected={picked} onSelectedChange={(s) => { log('ticked ' + s); setPicked(s) }} />
        <GlassTreemap aria-label="Where it goes" data={map} valueLabel="Cost" format={euro} active={read} onActiveChange={(i) => { setRead(i); log('tile ' + i) }} />
        <GlassSankeyChart aria-label="Who pays what" data={flows} format={euro} />
      </section> : <p>Loading</p>)}
      {tab === 'party' && <GlassPlaylist className="w-full max-w-md" title="For the dance" tracks={ids.map((id) => { const s = SONGS.find((x) => x.id === id)!; return { id, title: s.title, artist: s.artist, src: files[SONGS.indexOf(s)] ?? '', duration: s.long } })} value={song} onValueChange={(v) => { log('song ' + v); setSong(v) }}
        trackActions={(t) => [{ label: 'Remove', icon: <Glyph name="trash" />, tone: 'red', onSelect: () => { const was = ids; setIds(ids.filter((x) => x !== t.id)); toast(`${t.title} is off`, { action: { label: 'Undo', onAction: () => setIds(was) } }) } }, { label: 'First', icon: <Glyph name="arrow-up" />, onSelect: () => setIds([t.id, ...ids.filter((x) => x !== t.id)]) }]} />}
      {tab === 'wishes' && <section className="flex flex-col gap-5">
        <GlassForm onSubmit={async (v: any) => { await wait(600); if (/dog/.test(v.text)) return { text: 'Not another word about the dog.' }; setWishes((w) => [{ id: 'n' + w.length + Date.now(), from: v.from, text: v.text }, ...w]) }} className="flex max-w-md flex-col gap-4">
          <GlassField name="from"><GlassFieldLabel>Your name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Who are you?</GlassFieldError></GlassField>
          <GlassField name="text"><GlassFieldLabel>Your wish</GlassFieldLabel><GlassTextarea required rows={2} className="w-full" /><GlassFieldError match="valueMissing">Say something nice.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
          <div className="flex items-center gap-3"><GlassFormSubmit>Send</GlassFormSubmit><GlassFormMessage sent="Thank you." /></div></GlassForm>
        <GlassMasonryGrid role="list" aria-label="Wishes">{wishes.map((w) => <Wish key={w.id} w={w} drop={() => { const was = wishes; setWishes(wishes.filter((x) => x.id !== w.id)); toast('Hidden', { action: { label: 'Undo', onAction: () => setWishes(was) } }) }} />)}</GlassMasonryGrid></section>}
    </main>
    <GlassFooter className="mt-auto"><GlassFooterBrand href="#top" description="24 April 2027, the barn at Mtskheta">Nino &amp; Tom</GlassFooterBrand>
      <GlassFooterLinks>{[['plan', 'The day', ['Plan', 'How to get there', 'Where to sleep']], ['gifts', 'For guests', ['Wishes', 'Gifts', 'What to wear']]].map(([k, t, l]: any) => <GlassFooterGroup key={k} title={t} open={folded === k} onOpenChange={(o) => { log(`foot ${k} ${o}`); setFolded(o ? k : null) }}>{l.map((x: string) => <GlassFooterLink key={x} asChild current={(x === 'Plan' && tab === 'plan') || (x === 'Wishes' && tab === 'wishes')}><button type="button" onClick={() => { if (x === 'Plan' || x === 'Wishes') { setTab(x.toLowerCase()); window.scrollTo(0, 0) } }}>{x}</button></GlassFooterLink>)}</GlassFooterGroup>)}</GlassFooterLinks>
      <GlassFooterEnd>© 2027 us<GlassFooterLink href="#privacy">Privacy</GlassFooterLink><GlassFooterActions><GlassNativeSelect variant="soft" size="sm" aria-label="Language" className="w-32" value={lang} onValueChange={setLang} options={['English', 'ქართული'].map((v) => ({ value: v, label: v }))} /></GlassFooterActions></GlassFooterEnd></GlassFooter>
    <GlassDialog open={!!edit} onOpenChange={(o) => !o && setEdit(null)}><GlassDialogContent><GlassDialogTitle>Change the cost</GlassDialogTitle>{edit && <Edit post={edit} done={(p) => { const put = (all: Post[]): Post[] => all.map((x) => (x.id === p.id ? p : x.children ? { ...x, children: put(x.children) } : x)); setBudget(put(budget!)); setEdit(null); toast.success(`${p.name}: ${money(p.cost)}`) }} />}</GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
const Wish = ({ w, drop }: { w: (typeof WISHES)[number]; drop: () => void }) => {
  const [more, setMore] = useState(false)
  return <GlassPanel role="listitem" className="p-5"><p className={more ? 'text-[15px]' : 'line-clamp-2 text-[15px]'}>{w.text}</p><p className="mt-2 text-sm opacity-70">{w.from}</p><div className="mt-3 flex gap-2">{w.text.length > 90 && <GlassSoftButton size="sm" onClick={() => setMore(!more)}>{more ? 'Less' : 'More'}</GlassSoftButton>}<GlassSoftButton size="sm" aria-label={`Hide ${w.from}`} onClick={drop}>Hide</GlassSoftButton></div></GlassPanel>
}
const Edit = ({ post, done }: { post: Post; done: (p: Post) => void }) => {
  const n = useRef(0)
  return <GlassForm className="flex flex-col gap-4" onSubmit={async (v: any) => { log('edit ' + JSON.stringify(v)); await wait(500); if (n.current++ === 0) throw new Error('offline'); done({ ...post, cost: +v.cost, who: v.who }) }}>
    <GlassField name="cost"><GlassFieldLabel>{post.name}</GlassFieldLabel><GlassNumberInput min={0} step={50} defaultValue={post.cost} format={euro} /></GlassField>
    <GlassField name="who"><GlassFieldLabel>Paid by</GlassFieldLabel><GlassSelect defaultValue={post.who} options={['Bride', 'Groom', 'Parents', 'Aunt Ketevan', 'Uncle Zaza'].map((v) => ({ value: v, label: v }))} /></GlassField>
    <div className="flex items-center justify-end gap-3"><GlassFormMessage /><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Save</GlassFormSubmit></div></GlassForm>
}
