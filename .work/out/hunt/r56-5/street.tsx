import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Home01Icon, Mail01Icon, UserIcon, DropletIcon } from '@hugeicons/core-free-icons'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
type Thing = { id: string; name: string; who: string; price: number; was?: number; kind: string; n: number; colour: string; ratio: number; asked?: boolean; gone?: boolean; line?: string }
const THINGS: Thing[] = [
  { id: 'sledge', name: 'Sledge', who: 'Marta, number 4', price: 0, kind: 'Play', n: 12, colour: '#8ec5e8', ratio: 1 },
  { id: 'lamp', name: 'A lamp from my grandmother, with the cable made new', who: 'Jonas, number 11', price: 25, was: 40, kind: 'House', n: 999, colour: '#f6d6a8', ratio: 0.7 },
  { id: 'chair', name: 'Four chairs', who: 'Salome, number 2', price: 60, kind: 'House', n: 3, colour: '#cfe6c8', ratio: 1.6, line: 'One of them rocks, and not because it is a rocking chair.' },
  { id: 'kite', name: 'Kite', who: 'Ravi, number 19', price: 8.5, kind: 'Play', n: 0, colour: '#f2b5a7', ratio: 1 },
  { id: 'books', name: 'Books', who: 'Ulla, number 7', price: 0, kind: 'House', n: 41, colour: '#cfd8ea', ratio: 1.3, gone: true },
]
const WHO = ['Marta', 'Jonas', 'Salome', 'Ravi', 'Ulla']
const SAYS = ['Is it still there?', 'I can come at six, if the rain stops. If not, then tomorrow before work, or you leave it on the stairs and I put the money in the box.', 'Thank you!', 'Which floor?']
type Note = { id: number; who: string; text: string }
const NOTES: Note[] = Array.from({ length: 400 }, (_, i) => ({ id: 400 - i, who: WHO[i % 5], text: SAYS[i % 4] }))
const Pic = ({ c }: { c: string }) => <svg role="img" aria-label="" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><path fill={c} d="M0 0h100v100H0z" /><circle cx="50" cy="56" r="24" fill="#0006" /></svg>
const TABS = [{ value: 'street', label: 'Street', icon: <HugeiconsIcon icon={Home01Icon} /> }, { value: 'notes', label: 'Notes', icon: <HugeiconsIcon icon={Mail01Icon} /> }, { value: 'mine', label: 'Mine', icon: <HugeiconsIcon icon={UserIcon} /> }] as const
/** What a street gives away and sells: its things, its notes, and what one puts up oneself. */
export function App() {
  const [tab, setTab] = useState<string>('street'); const [things, setThings] = useState<Thing[] | null>(null); const [kind, setKind] = useState<string | null>(null); const [liked, setLiked] = useState<Record<string, boolean>>({}); const [one, setOne] = useState<string | null>(null)
  const [slot, setSlot] = useState<string | null>(null); const [notes, setNotes] = useState(NOTES); const [find, setFind] = useState(''); const [read, setRead] = useState<Record<number, boolean>>({}); const [puts, setPuts] = useState(false); const [put, setPut] = useState<'form' | 'done'>('form'); const [rings, setRings] = useState(false); const tries = useRef(0); const [list] = useState(createVirtualListController)
  useEffect(() => { const t = setTimeout(() => setThings(THINGS), 1000); return () => clearTimeout(t) }, [])
  useEffect(() => { if (tab !== 'notes') return; const t = setInterval(() => setNotes((n) => [{ id: n[0].id + 1, who: WHO[n.length % 5], text: SAYS[n.length % 4] }, ...n]), 2500); return () => clearInterval(t) }, [tab])
  const shown = (things ?? []).filter((t) => (!kind || t.kind === kind)); const thing = things?.find((t) => t.id === one); const asked = (things ?? []).filter((t) => t.asked)
  const hits = useMemo(() => notes.filter((n) => (n.who + n.text).toLowerCase().includes(find.toLowerCase())), [notes, find])
  useEffect(() => list.scrollTo(0, { align: 'start' }), [find, list])
  const change = (id: string, by: Partial<Thing>) => setThings((all) => all && all.map((t) => (t.id === id ? { ...t, ...by } : t)))
  const card = (t: Thing) => <GlassProductCard key={t.id} title={<h3><button type="button" className="text-start" onClick={() => setOne(t.id)}>{t.name}</button></h3>} description={t.who} media={<Pic c={t.colour} />} ratio={t.ratio} price={t.price} originalPrice={t.was} currency="EUR" badge={t.price === 0 ? 'Free' : undefined} soldOut={t.gone} soldOutLabel="Given away" addLabel={t.asked ? 'Asked' : 'Ask for it'} pendingLabel="Asking" successLabel="Asked" errorLabel="Nobody hears"
    onAdd={async () => { log('ask', t.id); await wait(700); if (t.id === 'kite' && tries.current++ === 0) throw new Error('offline'); change(t.id, { asked: true }) }}
    mediaAction={<GlassLikeButton variant="soft" size="sm" label={`Like ${t.id}`} count={t.n + (liked[t.id] ? 1 : 0)} pressed={!!liked[t.id]} onPressedChange={(on: boolean) => { log('like', t.id, on); setLiked((l) => ({ ...l, [t.id]: on })) }} />}>{t.line && <p className="text-[13px]">{t.line}</p>}</GlassProductCard>
  return <div className="min-h-dvh bg-[#eef1ec] text-neutral-900 dark:bg-[#15171a] dark:text-white"><GlassToaster />
    <GlassDynamicIsland className="fixed inset-x-0 top-3 z-40" activities={asked.length ? [{ id: 'asked', label: `${asked.length} asked for`, leading: <HugeiconsIcon icon={Mail01Icon} />, trailing: `${asked.length} asked`, content: <ul className="grid gap-2">{asked.map((t) => <li key={t.id} className="flex items-center justify-between gap-3"><span className="min-w-0 truncate">{t.name}</span><GlassSoftButton size="sm" aria-label={`Take back ${t.id}`} onClick={() => change(t.id, { asked: false })}>Take back</GlassSoftButton></li>)}</ul> }, ...(rings ? [{ id: 'ring', label: 'Somebody is at the door', leading: <HugeiconsIcon icon={DropletIcon} />, content: <p>Ravi, for the kite.</p> }] : [])] : []} />
    <GlassTabBar items={TABS} value={tab as any} onValueChange={(v) => { setTab(v); scrollTo(0, 0) }} aria-label="The street" className="fixed inset-x-0 bottom-4 z-30 mx-auto w-fit">
      <GlassTabBarPanel value="street" className="mx-auto max-w-5xl px-4 pt-16 pb-32"><GlassPageHeader title="Elm Street" description={things ? `${shown.length} things.` : 'Looking over the fences.'} actions={<><GlassSoftButton size="lg" onClick={() => setRings(!rings)}>Bell</GlassSoftButton><GlassSoftButton size="lg" variant="solid" onClick={() => { setPut('form'); setPuts(true) }}>Put up</GlassSoftButton></>}><GlassChipGroup aria-label="Kind">{['House', 'Play', 'Bikes'].map((k) => <GlassChip key={k} pressed={kind === k} onPressedChange={(on) => setKind(on ? k : null)}>{k}</GlassChip>)}</GlassChipGroup></GlassPageHeader>
        {things && !shown.length ? <GlassResultPage size="md" kind="warning" title={`No ${kind?.toLowerCase()} today`} actions={<GlassResultPageAction variant="quiet" onClick={() => setKind(null)}>All things</GlassResultPageAction>}>Come back tomorrow.</GlassResultPage> : <GlassMasonryGrid className="gap-4">{shown.map(card)}</GlassMasonryGrid>}</GlassTabBarPanel>
      <GlassTabBarPanel value="notes" className="mx-auto max-w-xl px-4 pt-16 pb-32"><GlassPageHeader title="Notes" sticky={false} description={`${hits.length} notes`} /><GlassInput aria-label="Find a note" placeholder="Find" value={find} onValueChange={setFind} className="mb-4 w-full" />
        <GlassVirtualList aria-label="Notes" items={hits} itemKey={(n) => n.id} controller={list} empty="Nobody wrote that" className="h-96">{(n) => <GlassItem media={<GlassAvatar name={n.who} size="sm" aria-hidden />} title={`${n.who} ${n.id}`} description={n.text} actions={<GlassLikeButton variant="soft" size="sm" label={`Thank ${n.who} ${n.id}`} pressed={!!read[n.id]} onPressedChange={(on: boolean) => { log('read', n.id, on); setRead((r) => ({ ...r, [n.id]: on })) }} />} />}</GlassVirtualList></GlassTabBarPanel>
      <GlassTabBarPanel value="mine" className="mx-auto max-w-xl px-4 pt-16 pb-32">{asked.length ? <><GlassPageHeader title="Mine" /><div className="grid gap-3 sm:grid-cols-2">{asked.map(card)}</div></> : <GlassResultPage kind="warning" title="Nothing yet" actions={<GlassResultPageAction onClick={() => setTab('street')}>To the street</GlassResultPageAction>}>What you ask for stands here.</GlassResultPage>}</GlassTabBarPanel>
    </GlassTabBar>
    <p data-s="" className="px-4 pb-28 text-xs break-all">{JSON.stringify({ tab, kind, one, slot, n: notes.length, find, asked: asked.map((t) => t.id).join(), liked: Object.keys(liked).filter((k) => liked[k]).join(), read: Object.keys(read).filter((k) => read[+k]).join(), puts, put, things: things?.length, rings })}</p>
    <GlassSheet open={!!thing} onOpenChange={(o) => { if (!o) setOne(null) }}><GlassSheetContent><GlassSheetTitle>{thing?.name ?? ''}</GlassSheetTitle><GlassSheetDescription>{thing?.who ?? ''}</GlassSheetDescription><GlassSheetBody className="flex flex-col gap-4"><GlassBookingSlots variant="plain" aria-label="When you come" today="2026-10-16" slots={['2026-10-16T18:00', '2026-10-16T19:00', '2026-10-17T10:00']} value={slot} onValueChange={(v) => { log('slot', v); setSlot(v) }} className="w-full" /></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Not now</GlassSheetClose><GlassSoftButton size="xl" variant="solid" disabled={!slot} onClick={(e) => { void throwConfetti(e.currentTarget).then(() => log('confetti end')); change(thing!.id, { gone: true, asked: false }); toast(`${thing!.name} is yours`); setTimeout(() => setOne(null), 600) }}>I come then</GlassSoftButton></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassSheet side="right" open={puts} onOpenChange={setPuts}><GlassSheetContent><GlassSheetTitle>{put === 'form' ? 'Put something up' : 'It stands there'}</GlassSheetTitle><GlassSheetBody>{put === 'done' ? <GlassResultPage size="md" autoFocus title="The street can see it" actions={<><GlassResultPageAction onClick={() => setPuts(false)}>See it</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setPut('form')}>One more</GlassResultPageAction></>}>We ring when somebody asks.</GlassResultPage> : <GlassForm onSubmit={async (v: any) => { log('put', JSON.stringify(v)); await wait(500); if (v.phone.startsWith('0')) return { phone: 'Without the nought.' }; setThings((all) => [{ id: `my-${v.name}`, name: v.name, who: `You, since ${v.since || 'always'}`, price: +v.price, kind: v.kind, n: 0, colour: '#d6c8ea', ratio: 1 }, ...(all ?? [])]); setPut('done') }}>
      <GlassField name="name"><GlassFieldLabel>What is it?</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Give it a name.</GlassFieldError></GlassField>
      <GlassField name="kind"><GlassFieldLabel>Kind</GlassFieldLabel><GlassSelect label="Kind" defaultValue="House" options={['House', 'Play', 'Bikes'].map((k) => ({ value: k, label: k }))} className="w-full" /></GlassField>
      <GlassField name="price"><GlassFieldLabel>Price</GlassFieldLabel><GlassNumberInput min={0} defaultValue={0} className="w-full" /></GlassField>
      <GlassField name="since"><GlassFieldLabel>Yours since</GlassFieldLabel><GlassMonthPicker today="2026-10-16" max="2026-10" className="w-full" /></GlassField>
      <GlassField name="phone"><GlassFieldLabel>Your phone</GlassFieldLabel><GlassMaskedInput required mask={['## ## ## ##', '### ### ###']} start="+47" inputMode="tel" className="w-full" /><GlassFieldError match="valueMissing">We only ring when somebody asks.</GlassFieldError><GlassFieldError match="customError">Eight or nine digits.</GlassFieldError></GlassField>
      <GlassFormSubmit pendingLabel="Putting" successLabel="There" className="w-full">Put it up</GlassFormSubmit></GlassForm>}</GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassCookieConsent categories={[{ id: 'necessary', label: 'Necessary', required: true }]} className="sm:bottom-24" />
  </div>
}
