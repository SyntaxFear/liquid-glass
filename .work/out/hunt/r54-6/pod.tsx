// A podcast's back office: seasons and episodes, how long they are and how far one listens, the sound of each, spots sold, a statement a month, an upload that runs on every page.
import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, Folder01Icon, Mic01Icon, MusicNote01Icon, StarIcon, Wallet01Icon } from '@hugeicons/core-free-icons'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { useCountryOptions } from '@/components/liquid-glass/glass-country-picker'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassSidebar, GlassSidebarContent, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
type Row = { id: string; name: string; minutes?: number; plays?: number; heard?: number; children?: Row[] }
const ep = (s: number, i: number, name: string): Row => ({ id: `s${s}e${i}`, name, minutes: 18 + ((i * 13 + s * 7) % 60), plays: 900 + ((i * 731 + s * 377) % 5200), heard: 40 + ((i * 23 + s * 11) % 55) })
const NAMES = ['The last lighthouse keeper', 'Bread at five', 'A bridge nobody built', 'Salt', 'Two sisters and a lorry', 'What the river took']
const START: Row[] = [{ id: 's3', name: 'Season 3', children: NAMES.map((n, i) => ep(3, i + 1, n)) }, { id: 's2', name: 'Season 2', children: [] }, { id: 's1', name: 'Season 1', children: [] }, { id: 'extra', name: 'Trailer', minutes: 2, plays: 12400, heard: 97 }]
const sum = (r: Row, k: 'minutes' | 'plays'): number => r.children?.length ? r.children.reduce((a, c) => a + sum(c, k), 0) : r[k] ?? 0
const nf = new Intl.NumberFormat('en')
const columns: GlassTreeTableColumn<Row>[] = [{ accessor: 'name', header: 'Episode' }, { id: 'min', accessor: 'minutes', header: 'Minutes', align: 'end', width: 90, cell: (r) => sum(r, 'minutes') || '—' }, { id: 'plays', accessor: 'plays', header: 'Plays', align: 'end', width: 90, cell: (r) => sum(r, 'plays') ? nf.format(sum(r, 'plays')) : '—' }]
const all = (rows: Row[]): Row[] => rows.flatMap((r) => [r, ...all(r.children ?? [])])
let fetches = 0, spots = 0
export function App() {
  const [page, setPage] = useState('episodes'), [rows, setRows] = useState(START), [ticked, setTicked] = useState<string[]>([]), [shown, setShown] = useState<string[]>(['s3']), [one, setOne] = useState<string | null>(null), [sure, setSure] = useState(false)
  const [sound, setSound] = useState<Record<string, number[]>>({}), [up, setUp] = useState<number | null>(null), [open, setOpen] = useState<string | null>(null)
  const [m, setM] = useState<string | null>('2026-11'), [paid, setPaid] = useState<{ id: string; name: string; score: number }[] | null>([]), [off, setOff] = useState<string[]>([]), [half, setHalf] = useState(false), [letters, setLetters] = useState(['Jan asks whether you come to Ghent', 'Li found a mistake in Salt', 'Eka would like to be a guest'])
  const [active, setActive] = useState<number | null>(null)
  const { options, filter } = useCountryOptions({ chosen: off, suggested: ['GE', 'BE'] })
  useEffect(() => { if (up === null) return; const t = setTimeout(() => { if (up >= 100) { setUp(null); setRows((r) => r.map((x) => x.id === 's3' ? { ...x, children: [...x.children!, ep(3, x.children!.length + 1, 'Uploaded just now')] } : x)); toast.success('The episode is there') } else setUp(up + 20) }, 900); return () => clearTimeout(t) }, [up])
  useEffect(() => { let gone = false; setPaid(null); wait(600).then(() => { if (!gone) setPaid(m ? ['Georgia', 'Belgium', 'Japan', 'Turkey'].map((n, i) => ({ id: n, name: n, score: Math.round(((i + 2) * 977 * +m.slice(5)) % 900) + .5 })) : []) }); return () => { gone = true } }, [m])
  const eps = useMemo(() => all(rows).filter((r) => !r.children && r.heard), [rows]), it = eps.find((e) => e.id === one), before = useRef<Row[]>([])
  const remove = () => { before.current = rows; const cut = (r: Row[]): Row[] => r.filter((x) => !ticked.includes(x.id)).map((x) => x.children ? { ...x, children: cut(x.children) } : x); setRows(cut); const was = ticked; setTicked([]); setSure(false); toast(`${was.length} taken away`, { action: { label: 'Undo', onAction: () => { setRows(before.current); setTicked(was) } } }) }
  const acts: GlassActivity[] = up === null ? [] : [{ id: 'up', label: 'Uploading an episode', leading: <HugeiconsIcon icon={Mic01Icon} />, trailing: `${up}%`, content: <div className="flex items-center justify-between"><p>{up}% of 84 MB</p><GlassSoftButton onClick={() => { setUp(null); toast('Stopped') }}>Stop</GlassSoftButton></div> }]
  const go = (p: string) => { setPage(p); setOne(null) }
  const Nav = ({ id, icon, children, n }: any) => <GlassSidebarMenuItem><GlassSidebarMenuButton current={page === id} onClick={() => go(id)}><HugeiconsIcon icon={icon} /> {children}</GlassSidebarMenuButton>{n ? <GlassSidebarMenuBadge>{n}</GlassSidebarMenuBadge> : null}</GlassSidebarMenuItem>
  return (
    <GlassSidebarProvider><GlassSidebar><GlassSidebarContent><GlassSidebarGroup><GlassSidebarGroupContent><GlassSidebarMenu>{Nav({ id: 'episodes', icon: Folder01Icon, children: 'Episodes' })}{Nav({ id: 'ears', icon: StarIcon, children: 'Listening' })}{Nav({ id: 'money', icon: Wallet01Icon, children: 'Statement' })}{Nav({ id: 'letters', icon: Clock01Icon, children: 'Letters', n: letters.length })}</GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent></GlassSidebar>
      <GlassSidebarInset className="min-h-screen p-4 text-neutral-900 dark:text-white"><GlassSidebarTrigger />
        <GlassDynamicIsland className="fixed inset-x-0 top-3 z-50" activities={acts} expanded={open} onExpandedChange={(o) => { say('island ' + o); setOpen(o) }} />
        {it ? <>
          <GlassPageHeader title={it.name} description={`${it.minutes} minutes, ${nf.format(it.plays!)} plays`} back={<GlassPageHeaderBack asChild><button type="button" onClick={() => setOne(null)}>{page === 'ears' ? 'Listening' : 'Episodes'}</button></GlassPageHeaderBack>} actions={<GlassSoftButton size="lg" onClick={() => { const k = eps.findIndex((e) => e.id === one); setOne(eps[(k + 1) % eps.length].id) }}>Next one</GlassSoftButton>} />
          <div className="mt-6 grid gap-6 lg:grid-cols-2"><GlassPanel className="p-5"><h2 className="mb-3 font-semibold">Voice</h2><GlassEqualizer aria-label="Voice" className="w-full" bands={['Low', 'Warm', 'Voice', 'Air']} value={sound[it.id] ?? [0, 0, 0, 0]} onValueChange={(v) => setSound((s) => ({ ...s, [it.id]: v }))} onValueCommit={(v) => say(`${it.id} ${v}`)} /><div className="mt-3 flex gap-2"><GlassSoftButton onClick={() => setSound((s) => ({ ...s, [it.id]: [-6, 2, 5, 3] }))}>Clear voice</GlassSoftButton><GlassSoftButton onClick={() => setSound((s) => ({ ...s, [it.id]: [0, 0, 0, 0] }))}>Flat</GlassSoftButton></div></GlassPanel>
            <GlassTiltCard className="h-52 p-5"><GlassTiltLayer depth={40}><p className="text-xl font-semibold">{it.name}</p></GlassTiltLayer><p>{it.heard}% heard to the end</p><GlassTiltLayer depth={20}><GlassInput aria-label="Line on the cover" className="mt-4 w-full" placeholder="A line on the cover" /></GlassTiltLayer></GlassTiltCard></div><div className="h-[50rem]" /></>
          : page === 'episodes' ? <>
            <GlassPageHeader title="Episodes" description={`${eps.length} of them here`} actions={<><GlassSoftButton size="lg" disabled={up !== null} onClick={() => setUp(0)}>Upload</GlassSoftButton><GlassSoftButton size="lg" variant="destructive" disabled={!ticked.length} onClick={() => setSure(true)}>Delete {ticked.length || ''}</GlassSoftButton></>} />
            <GlassTreeTable aria-label="Episodes" className="mt-6 max-h-[28rem]" stickyHeader columns={columns} data={rows} selectable selected={ticked} onSelectedChange={(t) => { say('ticked ' + t.join()); setTicked(t) }} expanded={shown} onExpandedChange={(e) => { say('open ' + e.join()); setShown(e) }} icon={(r, o) => <HugeiconsIcon icon={r.children ? Folder01Icon : MusicNote01Icon} />}
              loadChildren={async (r) => { await wait(700); if (r.id === 's2' && ++fetches === 1) throw new Error('no'); const c = r.id === 's1' ? [] : NAMES.slice(0, 4).map((n, i) => ep(2, i + 1, n + ', again')); setRows((was) => was.map((x) => x.id === r.id ? { ...x, children: c } : x)); return c }} />
            <div className="mt-4 max-w-72"><GlassSelect label="Open an episode" value={null} placeholder="Which one" onValueChange={(v) => setOne(v as string)} options={eps.map((e) => ({ value: e.id, label: e.name }))} /></div></>
          : page === 'ears' ? <>
            <GlassPageHeader title="Listening" description="Do people hear the long ones to the end?" /><GlassPanel className="mt-6 p-5"><GlassScatterPlot aria-label="Episodes by length and how far one listens" data={eps} x="minutes" xLabel="Minutes" y="heard" yLabel="Heard to the end" format={(v) => `${v}%`} max={100} size="plays" sizeLabel="Plays" label="name" active={active} onActiveChange={setActive} /><GlassSoftButton className="mt-3" disabled={active === null} onClick={() => setOne(eps[active!].id)}>{active === null ? 'Point at one' : `Open ${eps[active]?.name}`}</GlassSoftButton></GlassPanel></>
          : page === 'money' ? <>
            <GlassPageHeader title="Statement" actions={<GlassMonthPicker size="lg" aria-label="Month" max="2026-12" value={m} onValueChange={setM} />} /><div className="mt-6 grid items-start gap-6 lg:grid-cols-2"><GlassLeaderboard aria-label="By country" items={paid ?? []} labels={{ empty: paid ? 'Nothing for this month.' : 'One moment.' }} format={{ style: 'currency', currency: 'EUR' }} />
            <div className="grid gap-5"><GlassCoupon offer="50% off" title="The studio in January" code="STUDIO50" expires="2026-12-31" applied={half} onAppliedChange={setHalf} onApply={() => wait(400)} /><GlassProductCard className="max-w-72" variant="glass" ratio="2 / 1" title="A spot in an episode" description="30 seconds, read by you" media={<div className="bg-linear-to-br from-amber-400 to-rose-600" />} price={half ? 60 : 120} originalPrice={120} currency="EUR" addLabel="Offer it" successLabel="Offered" errorLabel="Not sent" onAdd={async () => { await wait(500); if (++spots === 1) throw new Error('mail') }} />
            <GlassField><GlassFieldLabel>Not heard in</GlassFieldLabel><GlassMultiSelect className="w-full" placeholder="Everywhere" options={options} filter={filter} value={off} onValueChange={(v: any) => { say('off ' + v); setOff(v) }} /></GlassField></div></div></>
          : <><GlassPageHeader title="Letters" /><GlassCardStack aria-label="Letters" className="mt-6 min-h-56 max-w-80" empty="Every letter is answered">{letters.map((l) => <article key={l} className="flex h-full flex-col gap-3"><p>{l}</p><GlassInput aria-label="Answer" className="w-full" /><GlassSoftButton className="mt-auto" variant="solid" onClick={() => setLetters((x) => x.filter((y) => y !== l))}>Answer</GlassSoftButton></article>)}</GlassCardStack></>}
      </GlassSidebarInset>
      <GlassDialog alert open={sure} onOpenChange={setSure}><GlassDialogContent><GlassDialogTitle>Delete {ticked.length} episodes?</GlassDialogTitle><GlassDialogDescription>Who has them keeps them.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep them</GlassDialogClose><GlassDialogClose variant="destructive" onClick={remove}>Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </GlassSidebarProvider>
  )
}
