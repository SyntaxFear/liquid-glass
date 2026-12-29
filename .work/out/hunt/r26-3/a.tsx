import { useEffect, useState } from 'react'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassCard } from '@/components/liquid-glass/glass-card'

const Head = ({ children }: any) => <header className="flex w-full items-center gap-3 py-3"><b className="text-lg">Pier 4</b><nav className="flex gap-3 text-sm"><a href="#a">Boats</a><a href="#b">Prices</a></nav><span className="flex-1" />{children}</header>
export const Usage = () => {
  const [tasks, setTasks] = useState([
    { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 },
    { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof' },
  ])
  return <div className="flex flex-col gap-6 text-neutral-900 dark:text-white">
    <div data-box="clock"><GlassFlipClock seconds aria-label="Local time" /> <GlassFlipClock label="Tokyo" timeZone="Asia/Tokyo" hour12={false} /></div>
    <div data-box="wide"><GlassFlipClock className="w-full" /></div>
    <div data-box="gantt"><GlassGanttChart aria-label="The house" tasks={tasks} onTasksChange={setTasks} /></div>
    <div data-box="testi"><GlassTestimonial name="Ana Beridze" description="Bakery owner, Tbilisi" src="/people/ana.jpg" rating={5}>The oven went at six in the morning. We were open again by noon.</GlassTestimonial></div>
  </div>
}
/** A page of a boat hire: a clock in the header, one as a countdown board, words of guests. */
export const Landing = () => {
  const [city, setCity] = useState('Europe/Lisbon')
  const [h24, set24] = useState(false)
  return <div className="flex flex-col gap-8 text-neutral-900 dark:text-white">
    <Head><GlassFlipClock size="sm" timeZone={city} label="At the pier" /><GlassButton size="sm">Book</GlassButton></Head>
    <GlassTabs aria-label="Place" value={city} onValueChange={setCity} options={[{ value: 'Europe/Lisbon', label: 'Lisbon' }, { value: 'Asia/Kolkata', label: 'Kolkata' }, { value: 'America/New_York', label: 'New York' }]} />
    <div className="flex gap-3"><GlassButton onClick={() => set24(!h24)}>24 hours</GlassButton></div>
    <GlassFlipClock size="lg" seconds timeZone={city} hour12={!h24} label={city} className="max-w-full" />
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <GlassTestimonial name="Ana Beridze" description="Bakery owner, Tbilisi" rating={4.5} lines={3} trailing="May 2026">The oven went at six in the morning. We were open again by noon, and I have told everyone in the street about it since, because nobody else came on a Sunday, and nobody else would have had the part with them in the car.</GlassTestimonial>
      <GlassTestimonial name="Mateo" rating={5} lines={3} src="/none.jpg">Short.</GlassTestimonial>
      <GlassTestimonial name="Dr. Konstantin von Hohenberg-Schwarzenau" description="Geschäftsführer, Donaudampfschifffahrt" rating={0} lines={3} href="https://example.com" trailing={<b>ACME</b>}>Sehr zufrieden.</GlassTestimonial>
    </div>
    <GlassMarquee>{['Ana', 'Ben', 'Cleo', 'Dan'].map((n) => <GlassTestimonial key={n} variant="plate" name={n} description="Guest" rating={5} className="w-64">We will come again next summer, and bring the children.</GlassTestimonial>)}</GlassMarquee>
    <footer className="py-6 text-sm">© Pier 4</footer>
  </div>
}
const boat: GlassGanttTask[] = [
  { value: 'hull', label: 'Hull', start: '2026-12-21', end: '2026-12-31', progress: 40 },
  { value: 'engine', label: 'Engine out and in again', start: '2027-01-04', end: '2027-01-08', progress: 0, after: 'hull' },
  { value: 'paint', label: 'Paint', start: '2027-01-11', end: '2027-01-13', progress: 0, after: 'engine', tone: 'orange' },
  { value: 'launch', label: 'Launch', start: '2027-01-15', milestone: true, after: 'paint', tone: 'green' },
]
/** The plan of a boat: kept in the browser, a task added with a form, put to other days, taken back. */
export const Plan = () => {
  const [tasks, setTasks] = useState<GlassGanttTask[]>(() => JSON.parse(localStorage.getItem('plan') ?? 'null') ?? boat)
  const [undo, setUndo] = useState<GlassGanttTask[][]>([])
  const [name, setName] = useState('')
  const [log, setLog] = useState<string[]>([])
  useEffect(() => localStorage.setItem('plan', JSON.stringify(tasks)), [tasks])
  return <div className="flex flex-col gap-4 text-neutral-900 dark:text-white">
    <Head><GlassButton size="sm" disabled={!undo.length} onClick={() => (setTasks(undo[0]), setUndo(undo.slice(1)))}>Undo</GlassButton></Head>
    <GlassGanttChart aria-label="The boat" tasks={tasks} onTasksChange={(next) => (setUndo([tasks, ...undo]), setTasks(next))} onTaskChange={(a, b) => setLog((l) => [...l, `${a.value} ${b.start}-${b.end} > ${a.start}-${a.end}`])} now="2026-12-29" />
    <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setTasks([...tasks, { value: name, label: name, start: '2027-01-18', end: '2027-01-20' }]); setName('') }}><GlassInput aria-label="Task" value={name} onValueChange={setName} /><GlassButton type="submit">Add</GlassButton></form>
    <pre id="log" className="text-xs whitespace-pre-wrap wrap-anywhere">{log.join('\n')}</pre><pre id="state" className="text-xs">{tasks.map((t) => `${t.value} ${t.start} ${t.end}`).join('\n')}</pre>
    <footer className="h-[600px]">foot</footer>
  </div>
}
