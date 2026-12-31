import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Camera01Icon, Tag01Icon, StarIcon, Delete02Icon, Sun01Icon, UserIcon, Calendar03Icon } from '@hugeicons/core-free-icons'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const I = (icon: any) => <HugeiconsIcon icon={icon} size={20} />
const ICONS = [{ name: 'camera', icon: I(Camera01Icon) }, { name: 'tag', icon: I(Tag01Icon) }, { name: 'star', icon: I(StarIcon) }, { name: 'sun', icon: I(Sun01Icon) }]
type Man = { id: string; name: string; zone: string; text: string; marks: (number | null)[] }
const OF = ['Writing', 'Numbers', 'People', 'Order', 'Calm']
const MEN: Record<string, Man[]> = { cook: [{ id: 'ana', name: 'Ana Beridze', zone: 'Asia/Tbilisi', text: 'Eleven years in hot kitchens, three of them her own.', marks: [6, 7, 9, 8, 5] }, { id: 'tom', name: 'Tom Hale', zone: 'Europe/London', text: 'Pastry. Comes with his own knives.', marks: [4, 5, 6, 9, 9] }, { id: 'yuki', name: 'Yuki Ono', zone: 'Asia/Tokyo', text: 'Fish, and nothing but fish.', marks: [7, 6, null, 9, 8] }], clerk: [{ id: 'ida', name: 'Ida Holm', zone: 'Europe/Oslo', text: 'Has kept the books of a ferry line.', marks: [8, 9, 5, 9, 7] }] }
/** A job portal, on the side of who hires: the pile of those who applied, open files beside each other, how they compare, a chair for the talk, the advert. */
export function App() {
  const [page, setPage] = useState<'pile' | 'talk' | 'advert'>('pile'); const [job, setJob] = useState('cook'); const [pile, setPile] = useState<Man[] | null>(null); const [open, setOpen] = useState<Man[]>([]); const [file, setFile] = useState<string | null>(null)
  const [notes, setNotes] = useState<Record<string, string>>({}); const [no, setNo] = useState<string[]>([]); const [at, setAt] = useState<number | null>(null); const [step, setStep] = useState<number | null>(null)
  const [feed, setFeed] = useState<GlassActivityEntry[]>([]); const n = useRef(0); const [chairs, setChairs] = useState<string[]>([]); const [taken, setTaken] = useState<string[]>([]); const [pay, setPay] = useState(''); const [paying, setPaying] = useState(false); const [away, setAway] = useState(false); const [sold, setSold] = useState(false)
  const [cover, setCover] = useState('linear-gradient(135deg, #0f9d58, #0b7fab)'); const [sign, setSign] = useState<string | null>(null)
  useEffect(() => { let on = true; setPile(null); void wait(600).then(() => on && setPile(MEN[job])); return () => { on = false } }, [job])
  const tell = (action: string) => setFeed((f) => [{ id: `e${n.current++}`, people: [{ name: 'You' }], action, time: Date.now(), group: action }, ...f])
  const left = (pile ?? []).filter((m) => !no.includes(m.id) && !open.some((o) => o.id === m.id))
  const steps = useMemo(() => [{ label: 'Saw it', value: job === 'cook' ? 1240 : 310 }, { label: 'Wrote', value: pile ? pile.length * 9 : null }, { label: 'On the pile', value: pile ? pile.length : null }, { label: 'Open', value: open.length }, { label: 'Invited', value: chairs.length, tone: 'green' as const }], [job, pile, open, chairs])
  const radar = OF.map((of, i) => ({ of, ...Object.fromEntries(open.map((m) => [m.id, m.marks[i]])) }))
  return <div className="flow-root min-h-dvh pb-24"><GlassToaster />
    <GlassNavbar><GlassNavbarBrand href="#"><b>Hired</b></GlassNavbarBrand><GlassNavbarLinks>{(['pile', 'talk', 'advert'] as const).map((x) => <GlassNavbarLink key={x} asChild current={page === x}><a href={`#${x}`} onClick={(e) => { e.preventDefault(); setPage(x) }}>{{ pile: 'Who wrote', talk: 'The talk', advert: 'The advert' }[x]}</a></GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction onClick={() => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? 'light' : 'dark' }}>Night</GlassNavbarAction><GlassNavbarAction onClick={() => setAway(true)}>Away</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pt-6">
      {page === 'pile' && <><GlassTabs aria-label="Job" value={job} onValueChange={(v) => setJob(v as string)} options={[{ value: 'cook', label: 'A cook' }, { value: 'clerk', label: 'A clerk' }]} />
        <GlassBentoGrid columns={4}>
          <GlassBentoTile across={2} down={2} title={<h2>The pile</h2>}><GlassCardStack aria-label="Who wrote" empty={pile ? 'Nobody is left' : 'Fetching them'} className="min-h-48">{left.map((m) => <article key={m.id} data-man={m.id} className="flex flex-col gap-2"><h3 className="font-semibold">{m.name}</h3><p>{m.text}</p><div className="flex gap-2"><GlassButton size="sm" onClick={() => { setOpen((o) => [...o, m]); setFile(m.id); tell('opened a file') }}>Open</GlassButton><GlassButton size="sm" onClick={() => { setNo((x) => [...x, m.id]); tell('said no') }}>No</GlassButton></div></article>)}</GlassCardStack></GlassBentoTile>
          <GlassBentoTile across={2} down={2} title={<h2>From the advert to the talk</h2>}><GlassFunnelChart aria-label="From the advert to the talk" data={steps} active={step} onActiveChange={setStep} /></GlassBentoTile>
          <GlassBentoTile across={2} down={2} title={<h2>Side by side</h2>}><GlassRadarChart aria-label="Side by side" data={open.length ? radar : []} empty="Open a file" x="of" max={10} series={open.map((m) => ({ key: m.id, label: m.name }))} active={at} onActiveChange={(a) => { log('at', a); setAt(a) }} /></GlassBentoTile>
          <GlassBentoTile across={2} title={<h2>What you did</h2>}><GlassActivityFeed aria-label="What you did" items={feed} size="sm" /></GlassBentoTile>
          <GlassBentoTile across={2} title={<h2>What time it is for them</h2>}><GlassWorldClock aria-label="Their time" size="sm" cities={open.map((m) => ({ timeZone: m.zone, name: m.name }))} emptyLabel="Nobody yet" /></GlassBentoTile>
        </GlassBentoGrid>
        <GlassBrowserTabs aria-label="Open files" items={open.map((m) => ({ value: m.id, label: m.name, unsaved: !!notes[m.id] }))} onItemsChange={(t) => { log('files', t.map((x) => x.value).join()); setOpen((o) => t.map((x) => o.find((m) => m.id === x.value)!)) }} value={file} onValueChange={(v) => { log('file', v); setFile(v) }}>
          {open.map((m) => <GlassBrowserTabsPanel key={m.id} value={m.id} className="flex items-start gap-4 pt-4"><GlassTextarea aria-label={`About ${m.name}`} className="min-w-0 flex-1" value={notes[m.id] ?? ''} onChange={(e) => { const t = e.target.value; setNotes((x) => ({ ...x, [m.id]: t })) }} /><GlassRadialMenu label={`For ${m.name}`} spread="start" items={[{ label: 'Invite', icon: I(Calendar03Icon), onSelect: () => { log('invite', m.id); setPage('talk') } }, { label: 'Praise', icon: I(StarIcon), onSelect: () => setNotes((x) => ({ ...x, [m.id]: `${x[m.id] ?? ''}Very good. ` })) }, { label: 'Put back', icon: I(UserIcon), onSelect: () => { log('back', m.id); setOpen((o) => o.filter((y) => y.id !== m.id)); setFile(open.find((y) => y.id !== m.id)?.id ?? null) } }, { label: 'Say no', icon: I(Delete02Icon), onSelect: () => { setNo((x) => [...x, m.id]); setOpen((o) => o.filter((y) => y.id !== m.id)); setFile(null) } }]} /></GlassBrowserTabsPanel>)}</GlassBrowserTabs></>}
      {page === 'talk' && <GlassForm className="flex flex-col gap-5" onSubmit={async (v: any) => { log('talk', v); await wait(500); if ([v.chair].flat().includes('w2')) { setTaken(['w2', 'w3']); return { chair: 'Somebody took that chair just now.' } } toast.success('They are invited') }}><GlassField name="chair"><GlassFieldLabel>Where you sit</GlassFieldLabel><GlassSeatPicker stage="Window" rows={[{ label: 'W', seats: ['w1', 'w2', null, 'w3', 'w4'].map((s) => s && { id: s, label: s[1] }) }, { label: 'D', seats: ['d1', 'd2', null, 'd3', 'd4'].map((s) => s && { id: s, label: s[1] }) }]} max={open.length + 1} taken={taken} value={chairs} onValueChange={(c) => { log('chairs', c.join()); setChairs(c) }} /></GlassField><GlassFormMessage /><GlassFormSubmit>Invite {'them'}</GlassFormSubmit></GlassForm>}
      {page === 'advert' && <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2"><div className="flex flex-col gap-4"><div data-cover="" className="flex h-40 items-center justify-center gap-2 rounded-3xl text-2xl font-semibold text-white" style={{ background: cover }}>{ICONS.find((i) => i.name === sign)?.icon}We look for {job === 'cook' ? 'a cook' : 'a clerk'}</div><GlassCoupon offer="A week free" title="Your first advert" code="HIRE1" expires="2026-12-31" onApply={async () => { await wait(300); return true }} onAppliedChange={setSold} /><GlassButton onClick={() => setPaying(true)}>{sold ? 'Put it up for nothing' : `Pay ${pay || '40'} and put it up`}</GlassButton></div><div className="flex flex-col gap-4"><GlassIconPanel aria-label="Sign" icons={ICONS} value={sign} onValueChange={(s) => { log('sign', s); setSign(s) }} /><GlassGradientPanel aria-label="Colours" value={cover} onValueChange={setCover} onValueCommit={(c) => log('cover', c)} /></div></div>}
      <p data-s="" className="text-xs break-all">{JSON.stringify({ page, job, left: left.map((m) => m.id).join(), open: open.map((m) => m.id).join(), file, no, at, step, chairs, pay, sold, away, sign })}</p></main>
    <GlassSheet open={paying} onOpenChange={setPaying} side="right"><GlassSheetContent><GlassSheetTitle>What it is worth to you</GlassSheetTitle><GlassSheetBody><output className="block py-4 text-center text-4xl tabular-nums">${pay || 0}</output><GlassNumberKeypad className="w-full" type="decimal" value={pay} onValueChange={setPay} maxLength={4} /></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Not now</GlassSheetClose><GlassSheetClose variant="solid" onClick={() => { log('paid', pay); toast.success(`Paid ${pay}`) }}>Pay</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassLockScreen locked={away} onLockedChange={setAway} />
  </div>
}
