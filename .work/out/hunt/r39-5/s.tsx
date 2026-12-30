import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Building03Icon, FingerPrintIcon, Mail01Icon, CloudIcon, MusicNote01Icon } from '@hugeicons/core-free-icons'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassMap, type GlassMapPlace, type GlassMapTile } from '@/components/liquid-glass/glass-map'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'

/** State that can be read by the test and given to a freshly loaded page. */
export function useKept<T>(name: string, first: T): [T, (v: T | ((was: T) => T)) => void] {
  const all = JSON.parse(sessionStorage.getItem('init') ?? '{}')
  const [v, set] = useState<T>(name in all ? all[name] : first)
  useEffect(() => { ((window as any).state ??= {})[name] = v }, [v, name])
  return [v, set]
}
export function useLate<T>(v: T, ms = 600): T | null {
  const [now, set] = useState<T | null>(null)
  useEffect(() => { const t = setTimeout(() => set(v), ms); return () => clearTimeout(t) }, [])
  return now
}
let photo = ''
export function makePhoto() {
  if (photo) return photo
  const c = document.createElement('canvas'); c.width = 1280; c.height = 1600; const g = c.getContext('2d')!
  const s = g.createLinearGradient(0, 0, 600, 1600); s.addColorStop(0, '#f6b26b'); s.addColorStop(0.5, '#c2587a'); s.addColorStop(1, '#23406b'); g.fillStyle = s; g.fillRect(0, 0, 1280, 1600)
  for (let i = 0; i < 60; i++) { g.fillStyle = `hsl(${(i * 47) % 360} 60% 55% / .5)`; g.beginPath(); g.arc((i * 233) % 1280, (i * 397) % 1600, 30 + ((i * 31) % 90), 0, 7); g.fill() }
  return (photo = c.toDataURL('image/jpeg', 0.85))
}
export function Photo({ children, className = '' }: { children: ReactNode; className?: string }) {
  const src = useLate(makePhoto())
  return <div className={`relative isolate min-h-screen w-full ${className}`}>{src && <img src={src} alt="" className="absolute inset-0 -z-10 size-full object-cover" />}{children}</div>
}

const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = (icon: any) => <HugeiconsIcon icon={icon} />

/* 1: come in, then the company's details, over a photo that arrives */
export function Join() {
  const [step, setStep] = useKept<'in' | 'form' | 'done'>('step', 'in')
  const [last, setLast] = useKept<string | null>('last', null)
  const [country, setCountry] = useKept<string | null>('country', null)
  const [tax, setTax] = useKept('tax', '')
  const [phone, setPhone] = useKept('phone', '')
  const [saved, setSaved] = useKept('saved', 0)
  return (
    <Photo>
      <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 p-4">
        <GlassCard className="w-full p-6">
          {step === 'in' && (
            <>
              <h1 className="mb-5 text-center text-[22px] font-semibold">Welcome back</h1>
              <GlassSignInButtons variant="glass" last={last} errorLabel="There is no passkey yet. Try another way." onSignIn={async (way) => { await wait(900); if (way === 'passkey') throw new Error('no'); setLast(way); setStep('form') }}>
                <GlassSignInButton value="email" icon={I(Mail01Icon)}>Continue with email</GlassSignInButton>
                <GlassSignInButton value="passkey" icon={I(FingerPrintIcon)}>Continue with a passkey</GlassSignInButton>
                <GlassSignInButton value="work" icon={I(Building03Icon)}>Continue with work</GlassSignInButton>
              </GlassSignInButtons>
            </>
          )}
          {step === 'form' && (
            <GlassForm onSubmit={async () => { await wait(700); setSaved((n) => n + 1); setStep('done') }}>
              <h1 className="text-[22px] font-semibold">Your company</h1>
              <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel>
                <GlassCountryPicker required value={country} onValueChange={(c) => { setCountry(c); setTax('') }} suggested={['GE', 'PT']} className="w-full" />
                <GlassFieldHint>{country ? `Taxed in ${country}` : 'Where it is registered'}</GlassFieldHint>
                <GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField>
              <GlassField name="tax"><GlassFieldLabel>Tax number</GlassFieldLabel>
                <GlassMaskedInput required mask={country === 'PT' ? '### ### ###' : '##-#######'} value={tax} onValueChange={setTax} className="w-full" />
                <GlassFieldHint>{tax || 'Nothing yet'}</GlassFieldHint>
                <GlassFieldError match="valueMissing">Enter the tax number.</GlassFieldError>
                <GlassFieldError match="customError">A tax number has nine digits.</GlassFieldError></GlassField>
              <GlassField name="phone"><GlassFieldLabel>Extension</GlassFieldLabel><GlassMaskedInput mask="+## ###" value={phone} onValueChange={setPhone} className="w-full" /></GlassField>
              <div className="flex items-center gap-3"><GlassSoftButton onClick={() => setStep('in')}>Back</GlassSoftButton><GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="ms-auto">Save</GlassFormSubmit></div>
            </GlassForm>
          )}
          {step === 'done' && <div className="grid gap-4"><p id="sum">{`${saved}: ${country} ${tax} ${phone}`}</p><GlassSoftButton onClick={() => setStep('form')}>Change</GlassSoftButton><GlassSoftButton onClick={() => { setCountry(null); setTax(''); setPhone(''); setStep('in') }}>Start over</GlassSoftButton></div>}
        </GlassCard>
      </main>
    </Photo>
  )
}

/* 2: a project's settings, on a plain page with a dark part */
const people = ['Ana Beridze', 'Chidi Okafor', 'Farah Aziz', 'Ingrid Dahl', 'Kwame Mensah', 'Mei Chen', 'Yuki Tanaka'].map((name) => ({ value: name, label: name, icon: <GlassAvatar name={name} size="xs" aria-hidden /> }))
const ACTIONS = ['Search', 'New note', 'Share']
export function Settings() {
  const crew = useLate(people)
  const [extra, setExtra] = useKept('extra', 0)
  const [team, setTeam] = useKept<string[]>('team', ['Mei Chen'])
  const [font, setFont] = useKept<string | null>('font', null)
  const [bound, setBound] = useKept<Record<string, string>>('bound', { Search: 'mod+k', 'New note': 'alt+n', Share: '' })
  const [light, setLight] = useKept('light', { x: -6, y: 8 })
  const all = useMemo(() => (crew ? [...crew, ...Array.from({ length: extra }, (_, i) => ({ value: 'g' + i, label: 'Guest ' + (i + 1) }))] : []), [crew, extra])
  return (
    <main className="mx-auto grid max-w-5xl gap-5 bg-white p-5 text-black md:grid-cols-2 dark:bg-[#101114] dark:text-white">
      <GlassPanel className="p-5">
        <GlassField name="heading"><GlassFieldLabel>Headings</GlassFieldLabel><GlassFontPicker fonts={['Georgia', 'Arial', 'Courier New', 'Times New Roman', { family: 'Verdana', category: 'Sans' }]} clearable value={font} onValueChange={setFont} className="w-full" /></GlassField>
        <p id="head" className="py-5 text-4xl font-semibold" style={{ fontFamily: font ?? undefined, textShadow: `${-light.x}px ${light.y}px 8px rgb(50 145 255 / .7)` }}>Harbour</p>
        <GlassXYPad aria-label="Light" className="h-44 w-full" value={light} defaultValue={{ x: 0, y: 0 }} onValueChange={setLight} x={{ label: 'Across', min: -20, max: 20 }} y={{ label: 'Up', min: -20, max: 20 }} />
      </GlassPanel>
      <section data-theme="dark" className="dark rounded-[28px] bg-[#15161a] p-5 text-white">
        <ul className="grid gap-3">{ACTIONS.map((a) => <li key={a} className="flex items-center justify-between gap-4"><span>{a}</span>
          <GlassShortcutRecorder aria-label={a} className="w-44 shrink-0" placeholder="None" value={bound[a]} onValueChange={(k) => setBound((w) => ({ ...w, [a]: k }))} refuse={(k) => { const o = ACTIONS.find((x) => x !== a && bound[x] === k); return o && `Used by ${o}` }} /></li>)}</ul>
        <GlassButton className="mt-5" onClick={() => setBound({ Search: 'mod+k', 'New note': 'alt+n', Share: '' })}>Reset keys</GlassButton>
      </section>
      <GlassPanel className="p-5 md:col-span-2">
        <GlassTransferList aria-label="Team" options={all} value={team} onValueChange={setTeam} fromLabel="Everybody" toLabel="Team" filterable size="sm" empty="Nobody yet" />
        <div className="mt-4 flex gap-3"><GlassSoftButton onClick={() => setExtra((n) => n + 1)}>Invite guest</GlassSoftButton><GlassSoftButton disabled={!extra} onClick={() => { setTeam((t) => t.filter((x) => x !== 'g' + (extra - 1))); setExtra((n) => n - 1) }}>Remove guest</GlassSoftButton><span id="count" className="ms-auto">{team.length} in the team</span></div>
      </GlassPanel>
    </main>
  )
}

/* 3: places to stay */
const HARBOUR = { x: 1712674, y: 1614902 }
const LAND = 'M-560-90C-520-330-260-420-20-400S480-380 580-160 520 250 300 340-180 420-380 300-600 110-560-90z'
const PARKS = 'M-330-250h170l30 90-60 70h-160zM150 90l130-20 40 110-90 80-100-40z'
const WATER = 'M-60-410C-90-280 20-220-10-100S-120 60-60 170 40 280 20 400'
const STREETS = 'M-480-40H-20M-20-40H520M-420 80H430M-360 190H330M-300-130H450M-200-330V330M-90-360V350M90-370V350M210-350V300M330-300V260M-330-60V240'
const ROADS = 'M-540-90C-300-60-120-40 0 20S380 100 560 60M-150 380C-110 200 40 60 130-60S260-280 270-370'

function town({ z, x, y, dark }: GlassMapTile) {
  // (A tile is a window on one drawing: the same lines at every zoom, always sharp.)
  const side = 256 * 2 ** (14 - z)
  const [sea, land, park, street, road] = dark ? ['#16222e', '#26282c', '#22352a', '#34373d', '#4a4e57'] : ['#a9d3ec', '#f3f1ec', '#cfe6c3', '#ffffff', '#fbd98a']
  const line = (d: string, color: string, width: number) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="${x * side - HARBOUR.x} ${y * side - HARBOUR.y} ${side} ${side}"><path fill="${sea}" d="M-9e6-9e6H9e6V9e6H-9e6z"/><path fill="${land}" d="${LAND}"/><path fill="${park}" d="${PARKS}"/>${line(STREETS, street, 7)}${line(WATER, sea, 22)}${line(ROADS, road, 13)}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

type Stay = GlassMapPlace & { id: string; price: number; area: string }
const stays: Stay[] = Array.from({ length: 60 }, (_, i) => ({ id: 's' + i, label: `${['Lantern', 'Pier', 'Garden', 'Mill', 'Anchor'][i % 5]} House ${i + 1}`, lat: 38.19 + ((i * 7) % 31) / 1000, lng: -33.025 + ((i * 11) % 43) / 1000, price: 60 + ((i * 13) % 80), area: ['north', 'south', 'port'][i % 3] }))
const areas: GlassCascaderOption[] = [{ value: 'island', label: 'The island', children: [{ value: 'north', label: 'North' }, { value: 'south', label: 'South' }, { value: 'port', label: 'Port' }] }, { value: 'main', label: 'Mainland', children: [{ value: 'none', label: 'Nowhere yet' }] }]
export function Stays() {
  const data = useLate(stays)
  const [where, setWhere] = useKept<string[] | null>('where', null)
  const [sort, setSort] = useKept('sort', 'name')
  const [chosen, setChosen] = useKept<string | null>('chosen', null)
  const [hidden, setHidden] = useKept<string[]>('hidden', [])
  const shown = useMemo(() => (data ?? []).filter((s) => (!where || s.area === where[1]) && !hidden.includes(s.id)).sort((a, b) => (sort === 'price' ? a.price - b.price : 0)), [data, where, sort, hidden])
  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-200 to-rose-200 p-4 text-black dark:from-sky-950 dark:to-rose-950 dark:text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4">
        <div className="flex flex-wrap items-end gap-3">
          <GlassCascader aria-label="Area" options={areas} value={where} onValueChange={(v) => { setWhere(v); setChosen(null) }} clearable placeholder="Everywhere" className="w-64" />
          <GlassSelect label="Order" options={[{ value: 'name', label: 'By name' }, { value: 'price', label: 'By price' }]} value={sort} onValueChange={(v: any) => setSort(v)} />
          <GlassButton disabled={!chosen} onClick={() => { setHidden((h) => [...h, chosen!]); setChosen(null) }}>Hide</GlassButton>
          <GlassButton disabled={!hidden.length} onClick={() => setHidden([])}>Show all</GlassButton>
          <p id="n" role="status">{data ? `${shown.length} places` : 'Looking'}</p>
        </div>
        <div className="flex flex-col gap-4 md:flex-row">
          <GlassVirtualList aria-label="Places to stay" items={shown} itemKey={(s) => s.id} empty="No place here" className="h-96 w-full md:w-72" rowProps={(s) => ({ 'aria-current': s.id === chosen || undefined })}>
            {(s) => <GlassItem title={s.label} description={`€${s.price} a night`} selected={s.id === chosen} onClick={() => setChosen(s.id)} />}
          </GlassVirtualList>
          <GlassMap aria-label="Map of places" tiles={town} minZoom={11} maxZoom={18} places={shown.map((s) => ({ ...s, detail: `€${s.price} a night` }))} selected={chosen} onSelectedChange={setChosen} className="h-96 md:flex-1" />
        </div>
      </div>
    </main>
  )
}

/* 4: a landing page */
const words = ['My mother booked the whole trip herself. She is eighty-one.', 'We found the hut in the fog because the map did not let go of us, and we would do it again tomorrow with the same people and the same soup.', 'It just worked.']
export function Landing() {
  const [n, setN] = useKept('n', 3)
  const [vote, setVote] = useKept<string | null>('vote', null)
  const [multi, setMulti] = useKept<string[]>('multi', [])
  const [extra, setExtra] = useKept('extra', 0)
  const votes = useLate({ lake: 41, roof: 28, garden: 17 }) ?? { lake: 0, roof: 0, garden: 0 }
  return (
    <Photo>
      <main className="mx-auto flex max-w-4xl flex-col gap-8 p-4 pb-40 text-white">
        <h1 className="pt-10 text-4xl font-semibold">The islands</h1>
        <GlassBentoGrid variant="glass" columns={3} rowHeight={136}>
          <GlassBentoTile across={2} title="Lisbon" description="Clear until the evening"><p className="text-[40px] leading-none font-light">24°</p></GlassBentoTile>
          <GlassBentoTile down={2} title="Night at the opera" description="Tonight, 20:30">{I(MusicNote01Icon)}</GlassBentoTile>
          <GlassBentoTile title="Backed up" description="An hour ago">{I(CloudIcon)}</GlassBentoTile>
          {Array.from({ length: extra }, (_, i) => <GlassBentoTile key={i} title={`Tile ${i + 1}`} description="Added" />)}
        </GlassBentoGrid>
        <div className="flex flex-wrap gap-3"><GlassButton onClick={() => setExtra((x) => x + 1)}>Add tile</GlassButton><GlassButton onClick={() => setExtra((x) => Math.max(0, x - 1))}>Remove tile</GlassButton><GlassButton onClick={() => setN((x) => x + 1)}>More voices</GlassButton><GlassButton onClick={() => setN((x) => Math.max(1, x - 1))}>Fewer voices</GlassButton></div>
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: n }, (_, i) => <GlassTestimonial key={i} variant={i % 2 ? 'plain' : 'glass'} name={['Kwame Boateng', 'Mei Chen', 'Ana Beridze'][i % 3]} description="Guide" rating={5 - (i % 2)} lines={3}>{words[i % 3]}</GlassTestimonial>)}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <GlassPoll question="Where shall the party be?" options={[{ value: 'lake', label: 'At the lake', votes: votes.lake }, { value: 'roof', label: 'On the roof', votes: votes.roof }, { value: 'garden', label: 'In the garden', votes: votes.garden }]} value={vote} onValueChange={setVote} note="2 days left" />
          <GlassPoll multiple question="What do you bring?" options={[{ value: 'soup', label: 'Soup', votes: 4 }, { value: 'rope', label: 'A rope', votes: 9 }]} voters={10} value={multi} onValueChange={setMulti} />
        </div>
        <div className="h-[900px] text-lg">{Array.from({ length: 24 }, (_, i) => <p key={i}>By noon the wind had turned to the west. {i}</p>)}</div>
      </main>
      <GlassBackToTop showProgress extended after={300} />
    </Photo>
  )
}

/* 5: a dashboard */
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], hours = Array.from({ length: 12 }, (_, i) => `${i + 9}:00`)
const grid = (seed: number) => days.map((_, d) => hours.map((_, h) => (d === 0 ? null : Math.round(60 + 55 * Math.sin(d * 1.3 + h * 0.7 + seed)))))
export function Dashboard() {
  const [year, setYear] = useKept<'2025' | '2026'>('year', '2026')
  const [week, setWeek] = useKept('week', 0)
  const [cell, setCell] = useKept<any>('cell', null)
  const [day, setDay] = useKept<string | null>('day', null)
  const [tone, setTone] = useKept<'blue' | 'green'>('tone', 'blue')
  const data = useLate(true)
  const g = useMemo(() => (data ? grid(week) : days.map(() => hours.map(() => null))), [data, week])
  const walks = useMemo(() => Array.from({ length: 365 }, (_, i) => ({ date: new Date(Date.UTC(+year, 0, 1 + i)).toISOString().slice(0, 10), value: (i * (year === '2025' ? 7 : 11)) % 13 })), [year])
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-6 p-4">
      <div className="flex flex-wrap items-center gap-3"><GlassTabs aria-label="Year" size="sm" value={year} onValueChange={(y: any) => { setYear(y); setDay(null) }} options={[{ value: '2025', label: '2025' }, { value: '2026', label: '2026' }]} />
        <GlassButton onClick={() => setWeek((w) => w - 1)}>Week before</GlassButton><GlassButton onClick={() => setWeek((w) => w + 1)}>Week after</GlassButton><GlassButton onClick={() => setTone((t) => (t === 'blue' ? 'green' : 'blue'))}>Colour</GlassButton></div>
      <p id="read">{`week ${week}, ${cell ? `${days[cell.row]} ${hours[cell.column]} = ${g[cell.row][cell.column]}` : 'none'}, ${day ?? 'no day'}`}</p>
      <GlassPanel className="p-5"><GlassHeatmap aria-label="Guests by the hour" rows={days} columns={hours} data={g} tone={tone} active={cell} onActiveChange={setCell} emptyLabel="Closed" /></GlassPanel>
      <section className="dark rounded-[28px] bg-[#15161a] p-5 text-white" data-theme="dark"><GlassHeatmapDays aria-label={`Walks in ${year}`} tone={tone} data={walks} from={`${year}-01-01`} to={`${year}-12-31`} missing={0} active={day} onActiveChange={setDay} /></section>
    </main>
  )
}

/* 6: a log that lives: lines come at the top and the end, one opens, some are taken away, a notice above */
export function Log() {
  const [rows, setRows] = useKept('rows', Array.from({ length: 40 }, (_, i) => ({ id: i, t: 'Report ' + i })))
  const [open, setOpen] = useKept<number | null>('open', null)
  const [note, setNote] = useKept('note', false)
  const [min, setMin] = useKept('min', -1)
  const [view, setView] = useKept<any>('view', undefined)
  const more = async () => { await wait(500); setRows((r) => [...r, ...Array.from({ length: 20 }, (_, i) => ({ id: 1000 + r.length + i, t: 'Report ' + (1000 + r.length + i) }))]) }
  const pts = useMemo<GlassMapPlace[]>(() => rows.slice(0, 8).map((r, i) => ({ id: String(r.id), label: r.t, lat: 38.19 + i * 0.004, lng: -33.02 + (i % 3) * 0.02, detail: 'line ' + r.id })), [rows])
  return (
    <main className="min-h-screen bg-[#dfe8ee] p-4 text-black dark:bg-[#10181d] dark:text-white">
      <div className="mx-auto flex max-w-4xl flex-col gap-4">
        {note && <GlassPanel className="p-4">The bridge is closed until Friday.</GlassPanel>}
        <div className="flex flex-wrap gap-2"><GlassButton onClick={() => setRows((r) => [{ id: -r.length, t: 'New ' + r.length }, ...r])}>Add</GlassButton><GlassButton onClick={() => setRows((r) => r.slice(1))}>Drop first</GlassButton><GlassButton onClick={() => setNote((n) => !n)}>Notice</GlassButton><GlassButton onClick={() => setMin((m) => (m < 0 ? 5 : -1))}>Odd only</GlassButton></div>
        <p id="view">{JSON.stringify(view ?? null)}</p>
        <div className="flex flex-col gap-4 md:flex-row">
          <GlassVirtualList aria-label="Log" items={min < 0 ? rows : rows.filter((r) => r.id % 2)} itemKey={(r) => r.id} onReachEnd={rows.length < 100 ? more : undefined} className="h-96 w-full md:w-80">
            {(r) => <GlassItem title={r.t} description={open === r.id ? 'It snowed above two thousand metres. Take the lower way round the lake, the bridge at the falls is closed until Friday, and the hut is open.' : 'Short'} onClick={() => setOpen(open === r.id ? null : r.id)} />}
          </GlassVirtualList>
          <GlassMap aria-label="Where" tiles={town} minZoom={11} maxZoom={18} places={pts} value={view} onValueChange={setView} className="h-96 md:flex-1" />
        </div>
      </div>
    </main>
  )
}

/* 7: held cells while the week, the colour and the theme change */
const useTheme = (dark: boolean) => useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
export function Held() {
  const [week, setWeek] = useKept('week', 0)
  const [tone, setTone] = useKept<'blue' | 'green'>('tone', 'blue')
  const [dark, setDark] = useKept('dark', false)
  const [note, setNote] = useKept('note', false)
  useTheme(dark); Object.assign(window as any, { setWeek, setTone, setDark, setNote })
  const g = useMemo(() => grid(week), [week]), walks = useMemo(() => Array.from({ length: 120 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), value: (i * (7 + week)) % 13 })), [week])
  return <main className="grid max-w-3xl gap-5 p-5 text-black dark:text-white">{note && <GlassPanel className="p-4">Closed on Friday</GlassPanel>}
    <GlassCard className="p-5"><GlassHeatmap aria-label="Guests" rows={days} columns={hours} data={g} tone={tone} active={{ row: 3, column: 5 }} onActiveChange={() => {}} /></GlassCard>
    <GlassPanel className="p-5"><GlassHeatmapDays aria-label="Walks" tone={tone} data={walks} active="2026-02-18" onActiveChange={() => {}} /></GlassPanel></main>
}
/* 8: a home page whose section changes its gradient, its theme and gets a notice, with everything of the list that is glass */
const GROUNDS = ['bg-gradient-to-br from-orange-300 to-pink-400', 'bg-gradient-to-br from-emerald-700 to-sky-900', 'bg-[#f4f4f5]']
export function Living() {
  const [i, setI] = useKept('i', 0)
  const [dark, setDark] = useKept('dark', false)
  const [note, setNote] = useKept('note', false)
  const [late, setLate] = useState(false)
  useTheme(dark); useEffect(() => { const t = setTimeout(() => setLate(true), 600); return () => clearTimeout(t) }, []); Object.assign(window as any, { setI, setDark, setNote })
  return <main className={`grid min-h-screen gap-4 p-4 text-black md:grid-cols-2 dark:text-white ${GROUNDS[i]}`}>
    {note && <GlassPanel className="p-4 md:col-span-2">Closed on Friday</GlassPanel>}
    <GlassSignInButtons variant="glass" last={late ? 'email' : null}><GlassSignInButton value="email" icon={I(Mail01Icon)}>Continue with email</GlassSignInButton><GlassSignInButton value="work">Continue with work</GlassSignInButton></GlassSignInButtons>
    <GlassTestimonial variant="glass" name="Kwame Boateng" description="Guide" rating={late ? 5 : null}>My mother booked the whole trip herself.</GlassTestimonial>
    <GlassBentoGrid variant="glass" columns={2} rowHeight={96} className="w-full"><GlassBentoTile across={2} title="Lisbon" description={late ? 'Clear' : '…'} /><GlassBentoTile title="82%" /><GlassBentoTile title="Backed up" /></GlassBentoGrid>
    <GlassMap aria-label="Where" tiles={town} className="h-48" places={late ? [{ id: 'a', label: 'Pier House', lat: 38.2, lng: -33, detail: 'Open' }] : []} selected="a" />
    <div className="grid gap-3"><GlassCascader aria-label="Area" options={areas} defaultValue={['island', 'south']} clearable className="w-64" /><GlassCountryPicker aria-label="Country" defaultValue="PT" className="w-64" /><GlassFontPicker aria-label="Font" fonts={['Georgia']} defaultValue="Georgia" className="w-64" /><GlassMaskedInput aria-label="Tax" mask="##-####" defaultValue="1234" className="w-64" /><GlassShortcutRecorder aria-label="Key" defaultValue="mod+k" className="w-64" /></div>
    <GlassXYPad aria-label="Light" defaultValue={{ x: 60, y: 40 }} className="h-40 w-full" />
  </main>
}

/* 9: the ways in a row, with and without marks, one left alone; and the pickers in a dialog */
export function Rows() {
  const go = () => wait(4000), set = (v: any, icons: boolean, last?: string) => <GlassSignInButtons layout="row" variant={v} last={last} onSignIn={go}>{['Apple', 'Orange', 'Company account'].map((n, i) => <GlassSignInButton key={n} value={n} icon={icons ? I([Mail01Icon, FingerPrintIcon, Building03Icon][i]) : undefined}>{n}</GlassSignInButton>)}</GlassSignInButtons>
  return <main className="grid max-w-lg gap-6 bg-gradient-to-br from-amber-200 to-violet-300 p-5 dark:from-amber-900 dark:to-violet-950"><div data-r="0">{set('plain', false)}</div><div data-r="1">{set('glass', false, 'Orange')}</div><div data-r="2">{set('glass', true)}</div>
    <GlassDialog><GlassDialogTrigger>Edit</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle><div className="grid gap-3"><GlassCascader aria-label="Area" options={areas} clearable className="w-full" /><GlassCountryPicker aria-label="Country" className="w-full" /><GlassShortcutRecorder aria-label="Key" className="w-full" /></div><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></main>
}
