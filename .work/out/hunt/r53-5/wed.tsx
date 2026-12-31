import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Home01Icon, UserIcon, Tag01Icon, Image01Icon, StarIcon, FavouriteIcon, Sun01Icon, Moon02Icon, Camera01Icon, MusicNote01Icon, Car01Icon } from '@hugeicons/core-free-icons'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const I = (icon: any) => <HugeiconsIcon icon={icon} size={20} />
const ICONS = [{ name: 'heart', icon: I(FavouriteIcon), group: 'Love' }, { name: 'star', icon: I(StarIcon), group: 'Love' }, { name: 'sun', icon: I(Sun01Icon), group: 'Day', keywords: ['bright'] }, { name: 'moon', icon: I(Moon02Icon), group: 'Day' }, { name: 'camera', icon: I(Camera01Icon), group: 'Things' }, { name: 'music', icon: I(MusicNote01Icon), group: 'Things' }, { name: 'car', icon: I(Car01Icon), group: 'Things' }]
const OFFERS = [{ id: 'flo', what: 'Flowers', who: 'Peony and Sons', price: 1200, text: 'Peonies on nine tables, and the arch.' }, { id: 'pho', what: 'Photographs', who: 'Lika Lomidze', price: 2400, text: 'From the hair to the last dance. Four hundred pictures in three weeks.' }, { id: 'mus', what: 'Music', who: 'The Quiet Five', price: 1800, text: 'Two sets, and a DJ between them.' }, { id: 'cak', what: 'Cake', who: 'Marzipan', price: 640, text: 'Three tiers, one without nuts.' }]
const ROWS = (n: number) => [1, 2, 3].slice(0, n).map((t) => ({ label: `${t}`, seats: [1, 2, 3, null, 4, 5, 6].map((s) => (s === null ? null : { id: `t${t}-${s}`, label: `${s}`, tier: t === 1 ? 'family' : 'friends' })), gap: t === 2 }))
const GUESTS = [{ value: 'ana', label: 'Ana Beridze' }, { value: 'tom', label: 'Tom Hale' }, { value: 'yuki', label: 'Yuki Ono' }]
/** A wedding planner: how it stands, offers to answer, who sits where, the card that goes out. */
export function App() {
  const [tab, setTab] = useState('home'); const [replied, setReplied] = useState<number | null>(null); const [step, setStep] = useState<number | null>(null)
  const [cities, setCities] = useState([{ timeZone: 'Asia/Tokyo', name: 'Yuki' }, { timeZone: 'Europe/London', name: 'Tom' }, { timeZone: 'America/New_York', name: 'Aunt Rose' }])
  const [feed, setFeed] = useState<GlassActivityEntry[]>([]); const n = useRef(0)
  const [offers, setOffers] = useState<typeof OFFERS>([]); const [top, setTop] = useState(0); const [hired, setHired] = useState<string[]>([]); const [refused, setRefused] = useState<string[]>([]); const busy = useRef(false)
  const [guest, setGuest] = useState<string | null>('ana'); const [seats, setSeats] = useState<Record<string, string[]>>({}); const [hall, setHall] = useState(3)
  const [cover, setCover] = useState('linear-gradient(90deg, #ff2d55, #6155f5)'); const [sign, setSign] = useState<string | null>('heart'); const [names, setNames] = useState('Nia and Luka'); const [off, setOff] = useState(false); const [ask, setAsk] = useState(false); const [sent, setSent] = useState(false); const tries = useRef(0)
  const tell = (action: string, who = 'You', group?: string) => setFeed((f) => [{ id: `e${n.current++}`, people: [{ name: who }], action, time: Date.now(), unread: who !== 'You', group }, ...f])
  useEffect(() => { const t = [setTimeout(() => setReplied(64), 700), setTimeout(() => setOffers(OFFERS), 600), setTimeout(() => setFeed([{ id: 'b', people: [{ name: 'Tom Hale' }], action: 'is coming', group: 'come', time: Date.now() - 6e5 }, { id: 'a', people: [{ name: 'Yuki Ono' }], action: 'is coming', group: 'come', time: Date.now() - 7e5 }]), 500), setTimeout(() => { setReplied(65); tell('is coming', 'Aunt Rose', 'come') }, 2500)]; return () => t.forEach(clearTimeout) }, [])
  const seated = Object.values(seats).flat().length
  const steps = useMemo(() => [{ label: 'Invited', value: 90 }, { label: 'Answered', value: replied }, { label: 'Coming', value: replied && replied - 12 }, { label: 'Have a chair', value: seated, tone: 'orange' as const }], [replied, seated])
  const answer = async (id: string, yes: boolean) => { if (busy.current) return; if (yes && id === 'mus' && !refused.includes('tried')) { busy.current = true; await wait(400); busy.current = false; setRefused((r) => [...r, 'tried']); toast.error('The Quiet Five did not answer. Ask again.'); return } const o = OFFERS.find((x) => x.id === id)!; setOffers((x) => x.filter((y) => y.id !== id)); if (yes) { setHired((h) => [...h, id]); tell(`hired ${o.who}`) } toast(yes ? `${o.who} is yours` : `${o.who} was turned down`, { action: { label: 'Undo', onAction: () => { setOffers((x) => [o, ...x.filter((y) => y.id !== id)]); setHired((h) => h.filter((y) => y !== id)) } } } as any) }
  const total = OFFERS.filter((o) => hired.includes(o.id)).reduce((s, o) => s + o.price, 0) + (sent ? (off ? 160 : 200) : 0)
  const others = Object.entries(seats).filter(([g]) => g !== guest).flatMap(([, s]) => s)
  return <div className="min-h-dvh pb-40"><GlassToaster side="top" />
    <header className="mx-auto flex max-w-4xl items-center gap-3 p-4"><h1 className="flex-1 text-xl font-semibold">Nia and Luka</h1><span data-total="">${total}</span><GlassButton size="sm" onClick={() => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? 'light' : 'dark' }}>Night</GlassButton></header>
    <GlassTabBar className="fixed inset-x-0 bottom-4 z-10 mx-auto w-fit" aria-label="Rooms" value={tab} onValueChange={(v) => setTab(v as string)} items={[{ value: 'home', label: 'Overview', icon: I(Home01Icon) }, { value: 'offers', label: 'Offers', icon: I(Tag01Icon), badge: offers.length || undefined } as any, { value: 'tables', label: 'Tables', icon: I(UserIcon) }, { value: 'card', label: 'Card', icon: I(Image01Icon) }]} />
    <main className="mx-auto flex max-w-4xl flex-col gap-6 px-4">
      {tab === 'home' && <GlassBentoGrid columns={3}>
        <GlassBentoTile across={2} down={2} title={<h2>How it stands</h2>} description="14 August, in the old station"><GlassFunnelChart aria-label="From an invitation to a chair" data={steps} valueLabel="Guests" active={step} onActiveChange={(s) => { log('step', s); setStep(s) }} /></GlassBentoTile>
        <GlassBentoTile down={2} title={<h2>Where they are</h2>}><GlassWorldClock aria-label="Guests abroad" variant="bare" size="sm" at="2027-08-14T14:00Z" cities={cities} onRemove={(c) => { log('gone', c.timeZone); setCities((x) => x.filter((y) => y.timeZone !== c.timeZone)) }} /></GlassBentoTile>
        <GlassBentoTile across={2} title={<h2>What happened</h2>}><GlassActivityFeed aria-label="What happened" hold={!feed[0] || feed[0].people[0].name !== 'You'} items={feed} size="sm" /></GlassBentoTile>
        <GlassBentoTile title={<h2><a className="after:absolute after:inset-0" href="#t" onClick={(e) => { e.preventDefault(); setTab('tables') }}>Give them chairs</a></h2>} description={`${seated} have one`} />
      </GlassBentoGrid>}
      {tab === 'offers' && <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2"><GlassCardStack aria-label="Offers" className="min-h-64" value={top} onValueChange={(v) => { log('top', v); setTop(v) }} empty="All are answered">
        {offers.map((o) => <article key={o.id} data-offer={o.id} className="flex flex-col gap-2"><h2 className="font-semibold">{o.what}</h2><p>{o.who}, ${o.price}</p><p>{o.text}</p><div className="flex gap-2"><GlassButton size="sm" onClick={() => answer(o.id, true)}>Hire</GlassButton><GlassButton size="sm" onClick={() => answer(o.id, false)}>No, thank you</GlassButton></div></article>)}
      </GlassCardStack>
        <div className="flex flex-col gap-4"><GlassCoupon offer="20% off" title="Printed cards" description="From fifty on" code="NIALUKA" expires="2027-01-31" applied={off} onAppliedChange={(a) => { log('applied', a); setOff(a) }} onApply={async (c) => { log('apply', c); await wait(500); if (tries.current++ === 0) throw new Error('no'); tell('took 20% off the cards') }} /><GlassCoupon offer="Free tasting" title="Marzipan" expires="2026-12-30" code="CAKE" onApply={() => true} /><ul data-hired="">{hired.map((h) => <li key={h}>{OFFERS.find((o) => o.id === h)!.who}</li>)}</ul></div></div>}
      {tab === 'tables' && <><div className="flex flex-wrap items-end gap-4"><GlassField><GlassFieldLabel>Guest</GlassFieldLabel><GlassSelect className="w-56" value={guest} onValueChange={setGuest} options={GUESTS} /></GlassField><GlassButton onClick={() => setHall((h) => (h === 3 ? 2 : 3))}>{hall === 3 ? 'Two tables' : 'Three tables'}</GlassButton></div>
        <GlassPanel className="p-5"><GlassSeatPicker aria-label={`Chairs of ${guest}`} stage="The band" rows={ROWS(hall)} tiers={[{ id: 'family', label: 'Family', tone: 'orange' }, { id: 'friends', label: 'Friends', tone: 'blue' }]} max={2} taken={others} takenLabel="Somebody sits here" value={seats[guest ?? ''] ?? []} onValueChange={(s) => { log('seats', guest, s); setSeats((x) => ({ ...x, [guest!]: s })) }} /></GlassPanel><p data-seats="">{seated} chairs given</p></>}
      {tab === 'card' && <div className="grid grid-cols-1 gap-6 md:grid-cols-2"><div data-cover="" className="flex h-56 flex-col items-center justify-center gap-2 rounded-3xl text-2xl font-semibold text-white" style={{ background: cover }}>{ICONS.find((i) => i.name === sign)?.icon}{names}</div>
        <GlassForm className="flex flex-col gap-5" onReset={() => { setCover('linear-gradient(90deg, #ff2d55, #6155f5)'); setSign('heart'); setNames('Nia and Luka') }} onSubmit={async (v: any) => { log('send', v); await wait(500); if (/nia and luka/i.test(v.names)) return { names: 'Say your last name too.' }; setAsk(true) }}>
          <GlassField name="names"><GlassFieldLabel>Names</GlassFieldLabel><GlassInput required className="w-full" value={names} onChange={(e) => setNames(e.target.value)} /><GlassFieldError match="valueMissing">Who is it?</GlassFieldError></GlassField>
          <GlassField name="cover"><GlassFieldLabel>Colours</GlassFieldLabel><GlassGradientPicker value={cover} onValueChange={setCover} onValueCommit={(c) => log('cover', c)} presets={[{ value: 'linear-gradient(135deg, #0f9d58, #c6f6d5)', label: 'Garden' }, { value: 'linear-gradient(135deg, #ff9500, #ffd60a)', label: 'Noon' }]} /></GlassField>
          <GlassField name="sign"><GlassFieldLabel>Sign</GlassFieldLabel><GlassIconPicker required icons={ICONS} value={sign} onValueChange={(s) => { log('sign', s); setSign(s) }} /></GlassField>
          <GlassFormMessage sent="Ready to be sent." /><div className="flex gap-2"><GlassFormSubmit>Print 90 cards</GlassFormSubmit><GlassFormReset>Start again</GlassFormReset></div></GlassForm></div>}
      <p data-s="" className="text-xs break-all">{JSON.stringify({ tab, replied, step, cities: cities.length, offers: offers.map((o) => o.id).join(), top, hired, seats, cover, sign, names, off, sent })}</p>
    </main>
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Print ninety cards</GlassDialogTitle><GlassDialogDescription>For ${off ? 160 : 200}.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setSent(true); tell('sent ninety cards') }}>Print</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div>
}
