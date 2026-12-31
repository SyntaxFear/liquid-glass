// A festival's page: people's stories, the weather of each day, the programme one makes, a wall of notes, passes.
import { useEffect, useRef, useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassWeatherCard, type GlassWeather } from '@/components/liquid-glass/glass-weather-card'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const pic = (a: string, b: string, c: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${a}" d="M0 0h90v160H0z"/><circle cx="60" cy="50" r="18" fill="${b}"/><path fill="${c}" d="M0 110 40 80l50 34v46H0z"/></svg>`)
const ACTS = [
  { id: 'nadia', name: 'Nadia Oke', day: 'fri', at: '20:00', stage: 'Pier', stories: [{ id: 'n1', src: pic('#1c2447', '#f2b93b', '#27493c'), alt: 'A stage by the sea', caption: 'We are building it', when: '2h' }, { id: 'n2', src: pic('#f6b38b', '#ffe08a', '#7b4b3a'), alt: 'The band', caption: 'Eight tonight', when: '1h' }] },
  { id: 'ropes', name: 'The Ropes', day: 'fri', at: '22:00', stage: 'Barn', stories: [{ id: 'r1', src: pic('#fff', '#ddd', '#eee'), alt: 'A white wall', when: '5h' }] },
  { id: 'ilse', name: 'Ilse and Jon', day: 'sat', at: '18:30', stage: 'Pier', stories: [{ id: 'i1', src: pic('#0f766e', '#be123c', '#22405f'), alt: 'Two people', caption: 'Saturday, early', when: '4h' }] },
]
const DAYS = [{ value: 'fri', label: 'Fri' }, { value: 'sat', label: 'Sat' }, { value: 'sun', label: 'Sun' }]
const sky: Record<string, { t: number; c: GlassWeather; hi: number; lo: number }> = { fri: { t: 17, c: 'clear', hi: 21, lo: 12 }, sat: { t: -2, c: 'storm', hi: 14, lo: -9 }, sun: { t: 9, c: 'fog', hi: 11, lo: 7 } }
type Note = { id: number; who: string; text: string; mine?: boolean; h?: string }
const NOTES: Note[] = Array.from({ length: 26 }, (_, i) => ({ id: i, who: ['Ola', 'Per', 'Mia', 'Tom'][i % 4], text: i % 5 === 2 ? '' : ['Lost: one red glove near the barn.', 'Lift to town after midnight, two seats. Ask at the blue van by the gate, and bring something warm: the heating is off since the spring.', 'Who has a spare tent peg?', 'The soup at the north gate is the best thing here. We went three times. The fourth time it was gone, so be there by seven, and take a bowl of your own if you have one.'][i % 4], h: ['h-32', 'h-52', 'h-40'][i % 3] }))

export function App() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null), [dark, setDark] = useState(false)
  const [tab, setTab] = useState('today'), [day, setDay] = useState('fri'), [weather, setWeather] = useState<{ day: string } | 'error' | null>(null), tries = useRef(0), [again, setAgain] = useState(0)
  const [seen, setSeen] = useState<string[]>(['r1']), [plan, setPlan] = useState<string[]>([]), [open, setOpen] = useState(false), [person, setPerson] = useState('nadia')
  const [notes, setNotes] = useState(NOTES), [more, setMore] = useState<number[]>([]), [writing, setWriting] = useState(false), id = useRef(100)
  const [buy, setBuy] = useState<string | null>(null), [pass, setPass] = useState<string | null>(null), pays = useRef(0)
  useEffect(() => { const t = setTimeout(() => setUser({ name: 'Sanna Lindqvist-Oduya', email: 'sanna.lindqvist-oduya@lowtide.example' }), 1200); return () => clearTimeout(t) }, [])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { setWeather(null); const t = setTimeout(() => (day === 'sun' && tries.current++ < 1 ? setWeather('error') : setWeather({ day })), 700); return () => clearTimeout(t) }, [day, again])
  const s = weather && weather !== 'error' ? sky[weather.day] : null
  return <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#101113] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#top">Low Tide</GlassNavbarBrand><GlassNavbarActions>
      <GlassUserMenu variant="plain" user={user}>
        <GlassMenuItem onSelect={() => setTab('pass')}>{pass ? `Your ${pass} pass` : 'Get a pass'}</GlassMenuItem>
        <GlassMenuItem onSelect={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</GlassMenuItem>
        <GlassMenuSeparator />
        {user ? <GlassMenuItem onSelect={() => { setUser(null); setPass(null); toast('Signed out') }}>Sign out</GlassMenuItem> : <GlassMenuItem onSelect={() => setUser({ name: 'Bo', email: 'bo@lowtide.example' })}>Sign in</GlassMenuItem>}
      </GlassUserMenu></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto flex max-w-4xl flex-col gap-6 px-4 pt-4 pb-28">
      <h1 className="text-3xl font-semibold">Low Tide, 12 to 14 June</h1>
      <GlassStoryViewer people={ACTS.map((a) => ({ ...a, stories: a.stories.map((x) => ({ ...x, seen: seen.includes(x.id) })) }))} open={open} onOpenChange={(o, d) => { say('open', o, (d as any)?.reason); setOpen(o) }} person={person} onPersonChange={(p) => { say('person', p); setPerson(p) }} onSeen={(x) => { say('seen', x.id); setSeen((a) => [...a, x.id]) }}
        actions={(p) => { const on = plan.includes(p.id); return <div className="flex w-full justify-center gap-2"><GlassButton size="lg" onClick={() => setPlan((a) => (on ? a.filter((x) => x !== p.id) : [...a, p.id]))}>{on ? 'In your plan' : 'Add to plan'}</GlassButton><GlassButton size="lg" onClick={() => { setDay(ACTS.find((a) => a.id === p.id)!.day); setTab('today'); setOpen(false) }}>When</GlassButton></div> }} />
      <GlassTabs aria-label="Parts" value={tab} onValueChange={setTab} options={[{ value: 'today', label: 'Programme' }, { value: 'wall', label: 'Wall' }, { value: 'pass', label: 'Passes' }]} />
      {tab === 'today' && <section className="grid gap-6 md:grid-cols-[20rem_1fr]">
        <div className="flex flex-col gap-4"><GlassTabs aria-label="Day" size="sm" value={day} onValueChange={setDay} options={DAYS} />
          {weather === 'error' ? <GlassPanel className="p-4"><GlassEmptyState size="sm" title="No weather" description="The station does not answer."><GlassSoftButton onClick={() => setAgain((n) => n + 1)}>Try again</GlassSoftButton></GlassEmptyState></GlassPanel> :
            <GlassWeatherCard place={`Skar, ${DAYS.find((d) => d.value === day)!.label}`} temperature={s?.t ?? null} condition={s?.c} high={s?.hi ?? null} low={s?.lo ?? null} night={day === 'sat'} hours={s ? Array.from({ length: 12 }, (_, i) => ({ time: `2026-06-12T${String(10 + i).padStart(2, '0')}:00`, temperature: s.t + (i % 4), condition: i % 3 ? s.c : 'rain', rain: i % 3 ? undefined : 0.35 })) : undefined} days={s ? DAYS.map((d, i) => ({ date: `2026-06-${12 + i}`, condition: sky[d.value].c, high: sky[d.value].hi, low: sky[d.value].lo })) : undefined} note={s ? 'From the harbour, 9:40' : 'Asking the harbour'} />}
        </div>
        <GlassItemGroup>{ACTS.filter((a) => a.day === day).map((a) => <GlassItem key={a.id} title={a.name} description={`${a.stage}, ${a.at}`} actions={<GlassSoftButton size="sm" aria-pressed={plan.includes(a.id)} onClick={() => setPlan((p) => (p.includes(a.id) ? p.filter((x) => x !== a.id) : [...p, a.id]))}>{plan.includes(a.id) ? 'In your plan' : 'Add'}</GlassSoftButton>} />)}{day === 'sun' && <GlassItem title="Nothing yet" description="Sunday is told on Friday" />}</GlassItemGroup>
      </section>}
      {tab === 'wall' && <><GlassMasonryGrid role="list" className="gap-4" columnWidth={160}>{notes.map((n) => <div role="listitem" key={n.id} data-n={n.id}>{n.text ? <GlassPanel className="flex flex-col gap-2 p-4 text-sm"><b>{n.who}</b><p>{n.text.length > 90 && !more.includes(n.id) ? n.text.slice(0, 80) + '…' : n.text}</p>
          <div className="flex gap-1">{n.text.length > 90 && <GlassSoftButton size="sm" onClick={() => setMore((m) => (m.includes(n.id) ? m.filter((x) => x !== n.id) : [...m, n.id]))}>{more.includes(n.id) ? 'Less' : 'More'}</GlassSoftButton>}{n.mine && <GlassSoftButton size="sm" onClick={() => { const was = notes; setNotes(notes.filter((x) => x.id !== n.id)); toast('Taken down', { action: { label: 'Undo', onAction: () => setNotes(was) } }) }}>Take down</GlassSoftButton>}</div></GlassPanel> : <img src={pic('#8ec5e8', '#fff', '#2f5d46')} alt={`A picture by ${n.who}`} className={`w-full rounded-[20px] object-cover ${n.h}`} />}</div>)}</GlassMasonryGrid>
        <GlassFloatingActionButton label="Write" extended icon={<Glyph name="plus" />} onClick={() => setWriting(true)} /><GlassBackToTop showProgress className="bottom-24" /></>}
      {tab === 'pass' && <><GlassSpotlightGroup className="grid gap-3 sm:grid-cols-3">{[['Day', 40], ['Weekend', 90], ['Crew', 0]].map(([n, p]) => <GlassSpotlightCard key={n} className="flex flex-col gap-2 p-5"><h2 className="text-[17px] font-semibold">{n}</h2><p>{p ? `${p} euro` : 'Four hours of work'}</p>{pass === n ? <GlassHoldButton variant="soft" pendingLabel="Giving back" onConfirm={async () => { await wait(600); setPass(null); toast(`${n} pass given back`) }}>Hold to give back</GlassHoldButton> : <GlassButton disabled={!!pass} onClick={() => setBuy(String(n))}>Take</GlassButton>}</GlassSpotlightCard>)}</GlassSpotlightGroup>
        <div className="grid gap-3 sm:grid-cols-2"><GlassTestimonial name="Ola Berg" description="Came by boat" rating={5} lines={2}>We meant to stay for one evening and went home on the Tuesday, with three new friends, no shoes, a borrowed coat, half a tent, a dog that is not ours and a song that still will not leave my head in the morning.</GlassTestimonial><GlassTestimonial name="Mia" rating={4.5}>Rain, and nobody minded.</GlassTestimonial></div></>}
    </main>
    <GlassDialog open={writing} onOpenChange={setWriting}><GlassDialogContent><GlassDialogTitle>A note for the wall</GlassDialogTitle><GlassForm onSubmit={async ({ text }: { text: string }) => { await wait(500); if (/^no$/i.test(text)) return { text: 'Say a little more.' }; setNotes((a) => [{ id: id.current++, who: user?.name ?? 'Somebody', text, mine: true }, ...a]); setWriting(false); toast('It hangs') }}><GlassField name="text"><GlassFieldLabel>Your note</GlassFieldLabel><GlassTextarea required className="w-full" /><GlassFieldError match="valueMissing">Write something.</GlassFieldError></GlassField><GlassDialogFooter><GlassDialogClose>Leave it</GlassDialogClose><GlassFormSubmit>Hang it up</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
    <GlassSheet open={!!buy} onOpenChange={(o) => !o && setBuy(null)}><GlassSheetContent><GlassSheetTitle>{buy} pass</GlassSheetTitle><GlassSheetBody><GlassForm onSubmit={async () => { await wait(700); if (pays.current++ < 1) throw new Error('till'); setPass(buy); setBuy(null); toast('It is yours') }}><GlassField name="name"><GlassFieldLabel>Name on it</GlassFieldLabel><GlassInput required defaultValue={user?.name} className="w-full" /><GlassFieldError match="valueMissing">Whose is it?</GlassFieldError></GlassField><GlassFormMessage /><GlassSheetFooter><GlassSheetClose>Not now</GlassSheetClose><GlassFormSubmit>Pay</GlassFormSubmit></GlassSheetFooter></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassToaster />
  </div>
}
