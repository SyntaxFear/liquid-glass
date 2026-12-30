import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Camera01Icon, Location01Icon, MusicNote01Icon, Note01Icon, Home01Icon, UserIcon, PencilEdit02Icon, FavouriteIcon } from '@hugeicons/core-free-icons'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton, type GlassDownload } from '@/components/liquid-glass/glass-download-button'
import { GlassDrawingCanvas, drawingToSvg, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassPopover, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const MIN = 60_000
type Work = { id: string; title: string; by: string; kind: 'drawing' | 'dance'; high: string; sky: string; near: string; note?: string }
type Store = {
  user: string | null; done: string[]; checklist: boolean; vote: string | null; evenings: string[]; seen: string[]; plan: string; period: string
  address: Partial<GlassAddress>; homework: GlassDrawing | null; font: string | null; poster: string; lesson: number | null; fee: number | null; requests: string[]; works: Work[]; kept: string[]
}
const first: Store = {
  user: null, done: ['account'], checklist: true, vote: null, evenings: ['wed'], seen: ['s1'], plan: 'taster', period: 'month', address: { country: 'US' }, homework: null, font: 'Georgia', poster: 'Summer show',
  lesson: 45 * MIN, fee: 24, requests: ['r1', 'r2', 'r3'], kept: [],
  works: [
    { id: 'w1', title: 'Boats at Afurada', by: 'Beatriz, 14', kind: 'drawing', high: 'h-48', sky: 'bg-[#8ec5e8]', near: 'bg-[#22405f]' },
    { id: 'w2', title: 'First pointe', by: 'Inês, 12', kind: 'dance', high: 'h-36', sky: 'bg-[#f2b5a7]', near: 'bg-[#5d3344]' },
    { id: 'w3', title: 'My grandmother’s kitchen, from memory', by: 'Rui, 61', kind: 'drawing', high: 'h-60', sky: 'bg-[#f6d6a8]', near: 'bg-[#8a4f2d]', note: 'Charcoal, two evenings.' },
    { id: 'w4', title: 'Duet in the hall', by: 'Mara and Tiago', kind: 'dance', high: 'h-44', sky: 'bg-[#cfd8ea]', near: 'bg-[#3d4a6b]' },
    { id: 'w5', title: 'Lemon', by: 'Luca, 7', kind: 'drawing', high: 'h-36', sky: 'bg-[#cfe6c8]', near: 'bg-[#2c5a3f]' },
    { id: 'w6', title: 'Jump', by: 'Group 3', kind: 'dance', high: 'h-52', sky: 'bg-[#f3dfb6]', near: 'bg-[#6e4630]' },
  ],
}
const w = window as any
w.sent ??= []
/** The server: 200 to 900 ms; fails when told to. */
const server = async (what: string, data?: unknown) => {
  await new Promise((r) => setTimeout(r, w.slow ?? 300))
  if (w.fail) { w.fail--; w.sent.push(['failed', what]); throw new Error('The server did not answer') }
  w.sent.push([what, data]); return data
}
const load = (): Store => { try { return { ...first, ...JSON.parse(sessionStorage.getItem('school') ?? '{}') } } catch { return first } }
const Ctx = createContext<{ s: Store; put: (p: Partial<Store> | ((s: Store) => Partial<Store>)) => void; go: (to: string) => void }>(null as any)
const use = () => useContext(Ctx)
/** What is seen at once and saved after; put back where the server says no. */
const save = async (what: string, data: unknown, back: () => void) => { try { await server(what, data) } catch { back(); toast.error('Not saved', { description: 'Try again in a moment.' }) } }

const picture = (shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160">${shapes}</svg>`)}`
const flat = (a: string, b: string, c: string) => picture(`<path fill="${a}" d="M0 0h90v160H0z"/><circle cx="50" cy="60" r="22" fill="${b}"/><path fill="${c}" d="M0 104h90v56H0z"/>`)
const people = [
  { id: 'vera', name: 'Vera', stories: [{ id: 's1', src: flat('#f6b38b', '#fff1c9', '#2f6f8f'), alt: 'The hall at sunset', caption: 'New floor in the hall', when: '5h' }, { id: 's2', src: flat('#24304f', '#ffd98a', '#111a30'), alt: 'Lights over the stage', caption: 'Lights for the summer show', when: '1h' }] },
  { id: 'tomas', name: 'Tomás', stories: [{ id: 's3', src: flat('#bfe0ea', '#fff', '#5f8f5a'), alt: 'Easels in the garden', caption: 'Drawing outside on Friday', when: '3h' }] },
  { id: 'ballet', name: 'Ballet 2', stories: [{ id: 's4', src: flat('#c96f4a', '#f3e6d0', '#5b3420'), alt: 'Shoes in a row', when: '8h' }] },
]
const H = ({ children, ...p }: { children: ReactNode; id?: string }) => <h2 {...p} className="text-[17px] leading-6 font-semibold">{children}</h2>

function Today() {
  const { s, put, go } = use()
  return (
    <div className="flex flex-col gap-8">
      <GlassStoryViewer
        people={people.map((p) => ({ ...p, stories: p.stories.map((st) => ({ ...st, seen: s.seen.includes(st.id) })) }))}
        onSeen={(st) => put((x) => ({ seen: x.seen.includes(st.id) ? x.seen : [...x.seen, st.id] }))}
        actions={(person) => (
          <form className="w-full" onSubmit={(e) => { e.preventDefault(); const f = e.currentTarget; void server('reply', [person.id, new FormData(f).get('text')]); f.reset() }}>
            <GlassInput name="text" size="lg" required aria-label={`Answer ${person.name}`} placeholder={`Answer ${person.name}`} enterKeyHint="send" className="w-full" />
          </form>
        )}
      />
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
        {s.checklist ? (
          <GlassOnboardingChecklist
            className="w-full" title="Before your first lesson" doneTitle="You are ready to begin" value={s.done}
            onValueChange={(done) => { const was = s.done; put({ done }); void save('steps', done, () => put({ done: was })) }}
            onDismiss={() => put({ checklist: false })}
            steps={[
              { value: 'account', label: 'Make an account', description: 'Your lessons are kept there.' },
              { value: 'plan', label: 'Take a plan', description: 'The first week is free with each.', action: <GlassSoftButton onClick={() => go('join')}>See the plans</GlassSoftButton> },
              { value: 'draw', label: 'Draw something', description: 'So that Vera knows where you stand.', action: <GlassSoftButton onClick={() => go('studio')}>Open the sheet</GlassSoftButton> },
              { value: 'shoes', label: 'Bring soft shoes', description: 'Or dance in socks.' },
            ]}
          />
        ) : <GlassSoftButton onClick={() => put({ checklist: true })}>Show the first steps</GlassSoftButton>}
        <div className="flex flex-col gap-6">
          <GlassPoll
            question="What shall we dance at the summer show?" note="Ends on Friday" value={s.vote}
            onValueChange={(vote) => { const was = s.vote; put({ vote }); void save('vote', vote, () => put({ vote: was })) }}
            options={[{ value: 'fado', label: 'Fado, with live guitar', votes: 23 }, { value: 'swing', label: 'Swing', votes: 17 }, { value: 'silence', label: 'Nothing: in silence', votes: 4 }]}
          />
          <GlassPoll
            multiple question="Which evenings suit you?" note="Choose as many as you like" voters={18} value={s.evenings}
            onValueChange={(evenings) => { put({ evenings }); void server('evenings', evenings) }}
            options={[{ value: 'tue', label: 'Tuesday', votes: 9 }, { value: 'wed', label: 'Wednesday', votes: 14 }, { value: 'thu', label: 'Thursday', votes: 6 }]}
          />
        </div>
      </div>
      <section className="flex flex-col gap-4">
        <H>Tips from the teachers</H>
        <GlassCardStack aria-label="Tips" className="max-w-80" loop>
          {[['Draw the space between', 'Look at the shape of the air under the chair, not at the chair.'], ['Warm feet first', 'Ten minutes on the floor before you jump. Your ankles will thank you at sixty.'], ['Leave the rubber at home', 'A wrong line shows you where the right one is.'], ['Count aloud', 'It feels silly for a week.']].map(([t, x]) => (
            <article key={t} className="flex h-32 flex-col gap-2"><h3 className="text-[17px] leading-6 font-semibold">{t}</h3><p className="text-sm leading-6 opacity-70">{x}</p></article>
          ))}
        </GlassCardStack>
      </section>
    </div>
  )
}

const KNOWN = [['US', '548 Market Street', '94104', 'San Francisco', 'CA'], ['US', '77 Harbour Lane', '98101', 'Seattle', 'WA'], ['PT', 'Rua das Flores 12', '4050-262', 'Porto', ''], ['PT', 'Rua do Almada 254', '4050-032', 'Porto', '']]
const find = async (q: string, signal: AbortSignal, country: string | null): Promise<GlassAddressOption[]> => {
  await new Promise((r) => setTimeout(r, 250)); signal.throwIfAborted()
  if (w.failFind) { w.failFind--; throw new Error('no') }
  return KNOWN.filter(([c, l]) => (!country || c === country) && l.toLowerCase().includes(q.toLowerCase())).map(([c, line1, postalCode, city, region]) => ({ value: line1, label: line1, description: `${city} ${postalCode}`, address: { country: c, line1, city, region, postalCode } }))
}
const periods = [{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' }]
const plans = [
  { value: 'taster', title: 'Taster', description: 'One lesson, any class.', price: 0, unit: 'once', features: ['1 lesson', 'Paper and pencils', { label: 'A place in the show', included: false }] },
  { value: 'one', title: 'One class', description: 'Drawing or dance, once a week.', price: { month: 48, year: 38.5 }, originalPrice: { year: 48 }, highlighted: true, badge: 'Most taken', features: ['4 lessons a month', 'Paper and pencils', 'A place in the show'] },
  { value: 'both', title: 'Both', description: 'Draw on Tuesday, dance on Thursday.', price: { month: 82, year: 65.6 }, originalPrice: { year: 82 }, features: ['8 lessons a month', 'Everything in One class', 'The hall on Sundays'] },
]
const compare = [
  { label: 'Lessons a month', values: { taster: 1, one: 4, both: 8 } }, { label: 'At the school' }, { label: 'A locker', values: { taster: false, one: true, both: true } }, { label: 'The hall on Sundays', values: { taster: false, one: false, both: '10:00 to 14:00' } },
]
function Join() {
  const { s, put, go } = use()
  const [ask, setAsk] = useState<{ plan: string; period?: string } | null>(null)
  const answer = useRef<{ yes: () => void; no: () => void } | null>(null)
  return (
    <div className="flex flex-col gap-10">
      <GlassPricingTable
        plans={plans} periods={periods} compare={compare} currency="EUR" period={s.period} onPeriodChange={(period) => put({ period })} currentPlan={s.plan} currentPeriod={undefined}
        onChoose={async (plan, period) => {
          await new Promise<void>((yes, no) => { answer.current = { yes, no: () => no(new DOMException('', 'AbortError')) }; setAsk({ plan, period }) })
          await server('plan', [plan, period]); put((x) => ({ plan, done: x.done.includes('plan') ? x.done : [...x.done, 'plan'] }))
        }}
      />
      <GlassDialog open={!!ask} onOpenChange={(open) => { if (!open) { setAsk(null); answer.current?.no() } }}>
        <GlassDialogContent>
          <GlassDialogTitle>Take this plan?</GlassDialogTitle>
          <GlassDialogDescription>The first week is free. You can stop on any day before.</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Not now</GlassDialogClose>
            <GlassDialogClose variant="solid" onClick={() => answer.current?.yes()}>Take it</GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
      <GlassForm
        className="w-full max-w-120"
        onSubmit={async (sent: Record<string, string>) => {
          try { await server('address', sent) } catch { return { form: 'The server did not answer. Try again.' } }
          if (sent['home.city'] === 'Atlantis') return { 'home.city': 'No letter gets there any more.' }
          toast.success('Welcome to the school', { description: `Your papers go to ${sent['home.city']}.` })
        }}
      >
        <GlassAddressInput legend="Where do we send your papers?" name="home" required autoComplete="off" value={s.address} onValueChange={(address) => put({ address })} loadOptions={find} suggested={['PT', 'US']} />
        <div className="flex items-center gap-4"><GlassFormMessage sent="Saved." className="ps-4" /><GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="ms-auto">Save</GlassFormSubmit></div>
      </GlassForm>
      <GlassSoftButton className="self-start" onClick={() => go('today')}>Back to today</GlassSoftButton>
    </div>
  )
}

const Plan = () => (
  <svg role="img" aria-label="The school from above: the hall, the drawing room and the kitchen" viewBox="0 0 480 260" className="block h-auto w-full rounded-3xl bg-[#e4ebf2] text-[#3d5066]">
    <path d="M40 30h400v200H40zM200 30v70M200 150v80M290 230v-90M290 90V30M200 100h20M270 90h20" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
  </svg>
)
const worksheet = async ({ signal, progress }: GlassDownload) => {
  for (let i = 0; i <= 10; i++) { signal.throwIfAborted(); progress(i / 10); await new Promise((r) => setTimeout(r, 90)) }
  if (w.fail) { w.fail--; throw new Error('Connection lost') }
  w.sent.push(['download']); return new Blob(['Ten hands to draw'], { type: 'text/plain' })
}
function Studio() {
  const { s, put } = use()
  const [saving, setSaving] = useState(false)
  return (
    <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
      <section className="flex min-w-0 flex-col gap-4 md:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3"><H>Homework: draw your own hand</H><GlassDownloadButton size="sm" label="Worksheet" filename="Hands.txt" onDownload={worksheet} /></div>
        <GlassDrawingCanvas aria-label="Homework" value={s.homework} onValueChange={(homework) => put({ homework })} />
        <div className="flex justify-end">
          <GlassButton material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]" disabled={!s.homework || saving} onClick={async () => {
            setSaving(true)
            try { await server('homework', drawingToSvg(s.homework).length); put((x) => ({ done: [...new Set([...x.done, 'draw'])] })); toast.success('Handed in') } catch { toast.error('Not handed in', { description: 'Your drawing is still here.' }) }
            setSaving(false)
          }}>Hand in</GlassButton>
        </div>
      </section>
      <section className="flex min-w-0 flex-col gap-4">
        <H>A poster for the show</H>
        <GlassPanel className="flex flex-col gap-4 p-5">
          <p className="truncate text-center text-4xl leading-16" style={{ fontFamily: s.font ?? undefined }}>{s.poster || 'Your title'}</p>
          <GlassField><GlassFieldLabel>Title</GlassFieldLabel><GlassInput value={s.poster} onChange={(e) => put({ poster: e.target.value })} className="w-full" /></GlassField>
          <GlassField><GlassFieldLabel>Font</GlassFieldLabel><GlassFontPicker value={s.font} onValueChange={(font) => put({ font })} suggested={['Georgia', 'Futura']} suggestedLabel="The school’s own" className="w-full" /></GlassField>
        </GlassPanel>
      </section>
      <section className="flex min-w-0 flex-col gap-4">
        <H>Find your room</H>
        <GlassHotspots aria-label="Rooms">
          <Plan />
          <GlassHotspot x={25} y={50} label="Hall"><GlassPopoverTitle>Hall</GlassPopoverTitle><GlassPopoverDescription>Dance, from 16:00. Shoes off at the door.</GlassPopoverDescription></GlassHotspot>
          <GlassHotspot x={50} y={70} label="Kitchen"><GlassPopoverTitle>Kitchen</GlassPopoverTitle><GlassPopoverDescription>Tea is free, cake is two euros.</GlassPopoverDescription></GlassHotspot>
          <GlassHotspot x={78} y={50} label="Drawing room" mark={3}><GlassPopoverTitle>Drawing room</GlassPopoverTitle><GlassPopoverDescription>Easels for twelve.</GlassPopoverDescription><GlassDownloadButton variant="soft" label="List of paints" filename="Paints.txt" onDownload={worksheet} /></GlassHotspot>
        </GlassHotspots>
      </section>
    </div>
  )
}

function Gallery() {
  const { s, put } = use()
  const [kind, setKind] = useState<'all' | 'drawing' | 'dance'>('all')
  const [q, setQ] = useState('')
  const shown = s.works.filter((x) => (kind === 'all' || x.kind === kind) && (x.title + x.by).toLowerCase().includes(q.toLowerCase()))
  const add = (title: string, kind: Work['kind']) => { const id = `n${Date.now()}`; put((x) => ({ works: [{ id, title, by: 'You', kind, high: 'h-40', sky: 'bg-[#b9d7ec]', near: 'bg-[#35556f]' }, ...x.works] })); void save('work', title, () => put((x) => ({ works: x.works.filter((y) => y.id !== id) }))) }
  return (
    <div className="flex flex-col gap-5 pb-24">
      <div className="flex flex-wrap items-center gap-3">
        <GlassTabs aria-label="Kind" value={kind} onValueChange={setKind} options={[{ value: 'all', label: 'All' }, { value: 'drawing', label: 'Drawing' }, { value: 'dance', label: 'Dance' }]} />
        <GlassInput aria-label="Search" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} className="w-48" />
      </div>
      <GlassMasonryGrid columnWidth={160} aria-label="Works" role="list">
        {shown.map((x) => (
          <GlassPanel key={x.id} role="listitem" className="overflow-clip p-2" data-work={x.id}>
            <div className={`relative overflow-hidden rounded-xl ${x.high} ${x.sky}`}><span className={`absolute top-[45%] left-[20%] size-full rotate-45 rounded-[20px] ${x.near}`} /></div>
            <div className="flex items-center gap-2 px-2 pt-3 pb-1">
              <div className="min-w-0 flex-1"><h3 className="text-[15px] leading-5 font-semibold">{x.title}</h3><p className="text-[13px] opacity-70">{x.by}</p></div>
              <GlassDownloadButton variant="soft" size="sm" iconOnly label={`Download ${x.title}`} filename={`${x.title}.txt`} onDownload={worksheet} />
            </div>
            {x.note && <details className="px-2 pb-1 text-[13px]"><summary>About it</summary><p className="pt-1 leading-5">{x.note} Rui drew it from memory, after his grandmother had moved to Lisbon, and gave it to her.</p></details>}
          </GlassPanel>
        ))}
      </GlassMasonryGrid>
      {!shown.length && <p>Nothing by that name</p>}
      <GlassRadialMenu
        label="Add to the wall" material="tinted" buttonClassName="bg-[#0088ff] text-white" className="fixed right-6 bottom-24 z-10 md:bottom-6"
        items={[{ label: 'Photo', icon: <HugeiconsIcon icon={Camera01Icon} />, onSelect: () => add('A photo of today', 'drawing') }, { label: 'Note', icon: <HugeiconsIcon icon={Note01Icon} />, onSelect: () => add('A note', 'drawing') }, { label: 'Place', icon: <HugeiconsIcon icon={Location01Icon} />, disabled: true }, { label: 'Date', icon: <HugeiconsIcon icon={Calendar03Icon} />, onSelect: () => add('Rehearsal', 'dance') }, { label: 'Song', icon: <HugeiconsIcon icon={MusicNote01Icon} />, onSelect: () => add('A song', 'dance') }]}
      />
    </div>
  )
}

const requests = [{ id: 'r1', name: 'Nino', ask: 'Ballet 2, from 12 October', note: 'I danced for three years in Tbilisi. Is that enough?' }, { id: 'r2', name: 'Tom', ask: 'Drawing, Tuesdays', note: 'I arrive ten minutes late, always. Is that all right?' }, { id: 'r3', name: 'Aylin', ask: 'Both, from November', note: 'My daughter comes too, she is nine and draws horses.' }]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], HOURS = Array.from({ length: 10 }, (_, i) => `${i + 10}:00`)
const use_ = DAYS.map((_, d) => HOURS.map((_, h) => (d === 6 && h > 3 ? null : Math.max(0, Math.round(14 * Math.exp(-((h - 6) ** 2) / 6) + 4 * Math.sin(d * 2 + h))))))
const practice = Array.from({ length: 200 }, (_, i) => ({ date: new Date(Date.UTC(2026, 5, 1 + i)).toISOString().slice(0, 10), value: (i * 7) % 5 === 0 ? 0 : (i * 13) % 60 }))
function Teach() {
  const { s, put } = use()
  const [cell, setCell] = useState<{ row: number; column: number } | null>(null)
  const last = useRef(cell); if (cell) last.current = cell
  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
        <GlassForm className="w-full" onSubmit={async (sent: Record<string, string>) => { try { await server('lesson', sent) } catch { return { form: 'The server did not answer. Try again.' } } }}>
          <GlassPanel className="flex flex-col gap-4 p-5">
            <GlassField name="length"><GlassFieldLabel>Length of a lesson</GlassFieldLabel>
              <GlassDurationPicker min={30 * MIN} max={180 * MIN} step={15} required value={s.lesson} onValueChange={(lesson) => put({ lesson })} className="w-full" />
              <GlassFieldHint>Half an hour to three hours.</GlassFieldHint><GlassFieldError match="valueMissing">Say how long it takes.</GlassFieldError>
            </GlassField>
            <GlassField name="fee"><GlassFieldLabel>Fee for a lesson, €</GlassFieldLabel>
              <div className="flex items-center gap-2">
                <GlassNumberInput value={s.fee} onValueChange={(fee) => put({ fee })} min={0} className="min-w-0 flex-1" />
                <GlassPopover><GlassPopoverTrigger>Work out</GlassPopoverTrigger><GlassPopoverContent aria-label="Work out the fee"><GlassCalculator size="sm" className="w-full" defaultValue={s.fee ?? 0} onResult={(r) => put({ fee: Math.max(0, r) })} /></GlassPopoverContent></GlassPopover>
              </div>
            </GlassField>
            <div className="flex items-center gap-3"><GlassFormMessage sent="Saved." /><GlassFormSubmit className="ms-auto" pendingLabel="Saving" successLabel="Saved">Save</GlassFormSubmit></div>
          </GlassPanel>
        </GlassForm>
        <section className="flex min-w-0 flex-col items-center gap-4">
          <H>People who want to come</H>
          <GlassCardStack aria-label="Requests" className="min-h-60 max-w-80" empty="All answered">
            {requests.filter((r) => s.requests.includes(r.id)).map((r) => (
              <article key={r.id} className="flex h-full flex-col gap-1"><h3 className="text-[17px] leading-6 font-semibold">{r.name}</h3><p className="text-[13px] leading-5 opacity-70">{r.ask}</p><p className="mt-2 text-sm leading-6">{r.note}</p>
                <div className="mt-auto flex gap-2 pt-4">{(['Accept', 'Decline'] as const).map((a, i) => <GlassSoftButton key={a} size="lg" variant={i ? undefined : 'solid'} className="flex-1" onClick={() => { put((x) => ({ requests: x.requests.filter((y) => y !== r.id) })); void save(a, r.id, () => put((x) => ({ requests: requests.map((y) => y.id).filter((y) => y === r.id || x.requests.includes(y)) }))) }}>{a}</GlassSoftButton>)}</div>
              </article>
            ))}
          </GlassCardStack>
          {!s.requests.length && <GlassSoftButton onClick={() => put({ requests: ['r1', 'r2', 'r3'] })}>Look for new ones</GlassSoftButton>}
        </section>
      </div>
      <GlassPanel className="flex flex-col gap-4 p-5"><H>People in the house</H>
        <GlassHeatmap aria-label="People in the house" rows={DAYS} columns={HOURS} data={use_} emptyLabel="Closed" active={cell} onActiveChange={setCell} />
        <GlassSoftButton className="self-start" onClick={() => void server('book', last.current)}>Book this hour</GlassSoftButton>
      </GlassPanel>
      <GlassPanel className="flex flex-col gap-4 p-5"><H>Minutes of practice</H><GlassHeatmapDays aria-label="Minutes of practice" tone="green" data={practice} from="2026-01-01" to="2026-12-31" missing={0} format={{ style: 'unit', unit: 'minute' }} /></GlassPanel>
      <GlassPanel className="p-5"><H>The same calculator, on the desk</H><div className="flex justify-center pt-4"><GlassCalculator defaultValue={s.fee ?? 0} /></div></GlassPanel>
    </div>
  )
}

const TABS = [['today', 'Today'], ['join', 'Join'], ['studio', 'Studio'], ['gallery', 'Gallery'], ['teach', 'Teach']] as const
export function App() {
  const [s, set] = useState(load)
  const at = () => location.hash.slice(1) || 'today'
  const [tab, setTab] = useState(at)
  useEffect(() => { sessionStorage.setItem('school', JSON.stringify(s)); w.store = s }, [s])
  useEffect(() => { const on = () => { setTab(at()); window.scrollTo(0, 0) }; addEventListener('hashchange', on); return () => removeEventListener('hashchange', on) }, [])
  const put = (p: any) => set((x) => ({ ...x, ...(typeof p === 'function' ? p(x) : p) }))
  const go = (to: string) => { location.hash = to }
  const Screen = { today: Today, join: Join, studio: Studio, gallery: Gallery, teach: Teach }[tab] ?? Today
  return (
    <Ctx.Provider value={{ s, put, go }}>
      <div className="mx-auto flex max-w-4xl flex-col gap-6 text-neutral-900 dark:text-white">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[22px] leading-8 font-semibold">Atelier Vera</h1>
          <GlassButton size="sm" onClick={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Light or dark</GlassButton>
          <nav className="max-w-full"><GlassTabs aria-label="Pages" size="sm" value={tab as any} onValueChange={go as any} options={TABS.map(([value, label]) => ({ value, label })) as any} /></nav>
        </header>
        <Screen />
      </div>
      <GlassToaster />
    </Ctx.Provider>
  )
}
