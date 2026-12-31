'use client'
// A wedding planner: the day, the guests and their tables, the money, the letters.
import { useEffect, useRef, useState } from 'react'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSortableGroup, GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const names = ['Day', 'Guests', 'Money', 'Letters']
const towns = ['Batumi', 'Kutaisi', 'Mestia', 'Mtskheta', 'Sighnaghi', 'Tbilisi'].map((l) => ({ value: l.toLowerCase(), label: l }))
let tries = 0
type Row = { value: string; label: string }
export function App() {
  const [step, setStep] = useState('Day'); const [day, setDay] = useState<string | null>('2027-06-12'); const [town, setTown] = useState<string | null>(null); const [out, setOut] = useState(true)
  const [tables, setTables] = useState<Record<string, Row[]>>({ waiting: [], one: [], two: [] }); const [view, setView] = useState<string | null>('tables')
  const [money, setMoney] = useState(8000); const [food, setFood] = useState(40); const [meal, setMeal] = useState('buffet'); const [sent, setSent] = useState(false); const [remind, setRemind] = useState<string | null>(null)
  const [tour, setTour] = useState(false); const [link, setLink] = useState('ana-and-luca'); const [free, setFree] = useState<boolean | null>(null); const [over, setOver] = useState<string | null>(null); const [rsvp, setRsvp] = useState<string | null>('2027-05')
  const all = Object.values(tables).flat()
  const guests = (tags: string[]) => setTables((t) => { const known = Object.values(t).flat().map((r) => r.value); const kept = Object.fromEntries(Object.entries(t).map(([k, rows]) => [k, rows.filter((r) => tags.includes(r.value))])); return { ...kept, waiting: [...kept.waiting!, ...tags.filter((g) => !known.includes(g)).map((g) => ({ value: g, label: g }))] } })
  const timer = useRef(0); useEffect(() => { setFree(null); clearTimeout(timer.current); timer.current = window.setTimeout(() => setFree(link !== 'ana'), 500) }, [link])
  return <><GlassNavbar><GlassNavbarBrand href="#">Two rings</GlassNavbarBrand><GlassNavbarLinks>{names.map((n) => <GlassNavbarLink key={n} href={'#' + n} current={n === step} onClick={(e) => { e.preventDefault(); setStep(n) }}>{n}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction onClick={() => setTour(true)}>Show me</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-6 p-4 pb-24"><h1 className="text-2xl font-semibold">{day ?? 'No day'} {town && 'in ' + towns.find((t) => t.value === town)?.label} <GlassBadge>{String(all.length)}</GlassBadge></h1>
      <GlassStepper aria-label="Plan" steps={names.map((n) => ({ value: n, label: n, error: n === 'Guests' && step !== 'Guests' && step !== 'Day' && !!tables.waiting!.length, done: (sent || undefined) }))} value={step} onValueChange={setStep}>
        <GlassStepperPanel value="Day"><div className="grid grid-cols-[minmax(0,1fr)] gap-5"><div id="t-day"><GlassDateReel mode="date" aria-label="The day" value={day} onValueChange={setDay} min="2027-01-01" max="2028-12-31" unavailable={{ weekday: [1] }} /></div><GlassField><GlassFieldLabel>Where</GlassFieldLabel><GlassCombobox options={towns} value={town} onValueChange={setTown} placeholder="A town" className="w-full" /></GlassField><Switch label="Outside" description="Under the trees if it is dry" checked={out} onChange={setOut} /><div className="flex items-center gap-3">Answers by <GlassMonthPicker aria-label="Answers by" className="w-fit" value={rsvp} onValueChange={setRsvp} placeholder="Month of the last answer" min="2027-01" /></div></div></GlassStepperPanel>
        <GlassStepperPanel value="Guests"><div className="grid grid-cols-[minmax(0,1fr)] gap-5"><GlassField><GlassFieldLabel>Guests</GlassFieldLabel><GlassTagsInput value={all.map((r) => r.value)} onValueChange={guests} max={12} validate={(t) => (t.length < 2 ? 'Too short' : null)} suggestions={['Kofi', 'Sara', 'Yuki', 'Mateo']} placeholder="A name" className="w-full" /><GlassFieldHint>Write a name and a comma</GlassFieldHint></GlassField>
          <GlassToggleGroup id="t-view" aria-label="View" value={view} onValueChange={setView} deselectable={false}><GlassToggleGroupItem value="tables">Tables</GlassToggleGroupItem><GlassToggleGroupItem value="list">List</GlassToggleGroupItem></GlassToggleGroup>
          {view === 'tables' ? <div className="grid gap-4 sm:grid-cols-3"><GlassSortableGroup lists={tables} onListsChange={setTables} onOverChange={(o) => setOver(o?.to.list ?? null)}>{(['waiting', 'one', 'two'] as const).map((n) => <section key={n}><h3 id={'h-' + n}>{n === 'waiting' ? 'No table yet' : 'Table ' + n}{over === n ? ' …' : ''}</h3><GlassSortableList name={n} aria-labelledby={'h-' + n} empty="Nobody" /></section>)}</GlassSortableGroup></div> : <ul>{Object.entries(tables).flatMap(([k, r]) => r.map((x) => <li key={x.value}>{x.label}: {k}</li>))}</ul>}</div></GlassStepperPanel>
        <GlassStepperPanel value="Money"><div className="grid gap-5"><RangeSlider label="All in all" value={money} onChange={setMoney} min={1000} max={20000} step={500} /><RangeSlider label="A plate" value={food} onChange={setFood} min={10} max={150} /><Progress label="Spent on food" value={Math.min(money, food * all.length)} max={money} /><RadioGroup label="Meal" value={meal} onChange={setMeal} options={[{ value: 'buffet', label: 'Buffet' }, { value: 'served', label: 'Served', disabled: food < 30, description: 'From 30 a plate' }]} />{food * all.length > money && <p role="alert">Too much</p>}</div></GlassStepperPanel>
        <GlassStepperPanel value="Letters"><GlassForm className="grid grid-cols-[minmax(0,1fr)] gap-5" onReset={() => setSent(false)} onSubmit={async (v: any) => { await wait(500); if (!tries++) throw new Error('post'); if (v.link === 'ana') return { link: 'Taken' }; setSent(true); toast.success('Letters are out', { action: { label: 'Call back', onAction: () => setSent(false) } }) }}>
          <GlassField name="link"><GlassFieldLabel>Page</GlassFieldLabel><GlassInputGroup className="w-full"><GlassInputGroupText>rings.example/</GlassInputGroupText><GlassInputGroupInput required value={link} onValueChange={setLink} /><GlassInputGroupText>{free === null ? '…' : free ? 'free' : 'taken'}</GlassInputGroupText><GlassInputGroupButton onClick={() => setLink('')}>Clear</GlassInputGroupButton></GlassInputGroup><GlassFieldError /></GlassField>
          <GlassFieldRow><GlassField name="from"><GlassFieldLabel>From</GlassFieldLabel><GlassInput defaultValue="Ana" className="w-full" /></GlassField><GlassField name="mail"><GlassFieldLabel>Mail</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError /></GlassField></GlassFieldRow>
          <GlassField name="words"><GlassFieldLabel optional="Optional">Words</GlassFieldLabel><GlassTextarea className="w-full" maxLength={120} /></GlassField><Checkbox name="ok" label="All names are right" checked={undefined as any} required />
          <GlassFormMessage failed="The post is shut. Try again." sent="They are out." /><div className="flex flex-wrap gap-2"><GlassFormSubmit pendingLabel="Posting" successLabel="Posted">Post the letters</GlassFormSubmit><GlassFormReset>Start again</GlassFormReset>
          <GlassPopover><GlassPopoverTrigger id="t-remind">{remind ?? 'Remind them'}</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Remind them</GlassPopoverTitle><GlassPopoverDescription>One more letter.</GlassPopoverDescription>{['In a week', 'In a month'].map((r) => <GlassPopoverClose key={r} onClick={() => setRemind(r)}>{r}</GlassPopoverClose>)}</GlassPopoverContent></GlassPopover></div></GlassForm></GlassStepperPanel>
        <div className="mt-8 flex gap-3"><GlassStepperPrevious /><GlassStepperNext onClick={step === 'Day' ? async () => { await wait(300); if (!town) { toast.error('Where?'); return false } } : undefined} /></div>
      </GlassStepper></main>
    <GlassTour open={tour} onOpenChange={setTour} steps={[{ title: 'Hello', content: 'Three things' }, { target: '#t-day', title: 'The day', content: 'Turn it', interactive: true }, { target: '#t-view', title: 'Tables or a list' }, { target: '#t-remind', title: 'Remind' }]} />
    <output data-state="" className="hidden">{JSON.stringify({ step, day, town, out, t: Object.entries(tables).map(([k, r]) => k + ':' + r.map((x) => x.value)).join(' '), view, money, food, meal, sent, remind, tour, link, rsvp })}</output><GlassToaster /></>
}
