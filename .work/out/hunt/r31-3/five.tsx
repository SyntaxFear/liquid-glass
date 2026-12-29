import { useEffect, useState } from 'react'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogClose, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassWeatherCard, type GlassWeather } from '@/components/liquid-glass/glass-weather-card'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const say = (...a: unknown[]) => void w.log.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
type P = { id: string; name: string; does: string; boss: string | null }
const staff: P[] = [['ada', 'Ada Kern', 'Head', null], ['ben', 'Ben Ito', 'Sales', 'ada'], ['cem', 'Cem Kaya', 'Build', 'ada'], ['dee', 'Dee Ruiz', 'North', 'ben'], ['eva', 'Eva Lund', 'South', 'ben'], ['fin', 'Fin Mora', 'Front', 'cem'], ['gus', 'Gus Vale', 'Back', 'cem'], ['hal', 'Hal Roy', 'Tests', 'gus']].map(([id, name, does, boss]) => ({ id: id!, name: name!, does: does!, boss }))
const tree = (all: P[], boss: string | null): GlassOrgItem[] => all.filter((p) => p.boss === boss).map((p) => ({ value: p.id, label: p.name, description: p.does, children: tree(all, p.id) }))
/** The staff page: found by name, seen in the chart, moved to another, let go, hired. */
export const Staff = () => {
  const [all, setAll] = useState(staff)
  const [who, setWho] = useState<string | null>(null)
  const [open, setOpen] = useState<string[]>(['ada'])
  const up = (id: string | null): string[] => { const p = all.find((x) => x.id === id); return p?.boss ? [p.boss, ...up(p.boss)] : [] }
  const show = (id: string | null) => { say('who', id); setWho(id); if (id) setOpen((o) => [...new Set([...o, ...up(id)])]) }
  const one = all.find((p) => p.id === who)
  return <main className="p-4"><div className="mb-3 flex flex-wrap items-center gap-2"><label>Find <select value={who ?? ''} onChange={(e) => show(e.target.value || null)}><option value="">Nobody</option>{all.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
    {one && <><b data-one="">{`${one.name}, ${one.does}`}</b><GlassButton onClick={() => { setAll((a) => a.map((p) => p.id === who ? { ...p, boss: 'ben' } : p)); setOpen((o) => [...new Set([...o, 'ben'])]) }}>To Ben</GlassButton><GlassButton onClick={() => { setAll((a) => a.filter((p) => p.id !== who)); setWho(null) }}>Remove</GlassButton><GlassButton onClick={() => { const id = `n${all.length}`; setAll((a) => [...a, { id, name: `New ${all.length}`, does: 'Starts in May', boss: who }]); setOpen((o) => [...new Set([...o, who!])]); setWho(id) }}>Hire under</GlassButton></>}</div>
    <GlassOrgChart aria-label="Staff" items={tree(all, null)} value={who} onValueChange={show} expanded={open} onExpandedChange={(e) => { say('open', e); setOpen(e) }} /></main>
}
const sky: GlassWeather[] = ['clear', 'cloudy', 'rain', 'snow']
const cities: Record<string, number> = { Oslo: -3, Cairo: 31, Lima: 19 }
const fc = (c: number, f: boolean) => Math.round(f ? c * 1.8 + 32 : c)
/** The weather of the places one has saved; fetched, in the degrees one likes, and looked up again. */
export const Weather = () => {
  const [city, setCity] = useState('Oslo')
  const [f, setF] = useState(false)
  const [got, setGot] = useState<string | null>(null)
  useEffect(() => { setGot(null); const t = setTimeout(() => setGot(city), 500); return () => clearTimeout(t) }, [city])
  const base = cities[city], there = got === city
  return <main className="p-4"><div className="mb-3 flex gap-2">{Object.keys(cities).map((c) => <GlassChip key={c} pressed={c === city} onPressedChange={() => setCity(c)}>{c}</GlassChip>)}<GlassChip pressed={f} onPressedChange={setF}>°F</GlassChip></div>
    <GlassWeatherCard place={city} temperature={there ? fc(base, f) : null} condition={there ? sky[Math.abs(base) % 4] : 'cloudy'} high={there ? fc(base + 3, f) : null} low={there ? fc(base - 5, f) : null} unit={f ? 'fahrenheit' : 'celsius'} hours={there ? Array.from({ length: 12 }, (_, i) => ({ time: `2026-12-29T${String(8 + i).padStart(2, '0')}:00`, temperature: fc(base + (i % 4), f), condition: sky[i % 4], rain: i % 4 === 2 ? 0.4 : undefined })) : []} days={there ? [0, 1, 2].map((i) => ({ date: `2026-12-${29 + i}`, condition: sky[i], low: fc(base - 5 - i, f), high: fc(base + 3 + i, f) })) : []} note={there ? 'Looked up at 8:02' : 'One moment'} />
    <ul className="mt-4 grid grid-cols-2 gap-3">{Object.entries(cities).map(([c, t]) => <li key={c}><GlassWeatherCard place={c} temperature={t} condition="clear" night /></li>)}</ul></main>
}
const G = (n: any) => <Glyph name={n} />
/** A desk in the browser: things opened from the dock; one has a menu, one a dialog; what was opened last is added to it. */
export const Desk = () => {
  const [apps, setApps] = useState<string[]>([])
  const [asks, setAsks] = useState(false)
  return <main className="min-h-[1200px] p-4"><p data-apps="">{apps.join()}</p>
    <div className="fixed inset-x-0 bottom-4 flex justify-center px-4"><GlassDock aria-label="Desk">
      <GlassDockItem label="Home" asChild icon={G('file')}><a href="#home" /></GlassDockItem>
      <GlassDockItem label="Mail" icon={G('check')} badge={2} onSelect={() => { say('mail'); setApps((a) => a.includes('Mail') ? a : [...a, 'Mail']) }} />
      <GlassDockItem label="Settings" icon={G('plus')} onSelect={() => setAsks(true)} />
      <GlassMenu><GlassMenuTrigger asChild><GlassDockItem label="More" icon={G('chevron-down')} /></GlassMenuTrigger><GlassMenuContent side="top"><GlassMenuItem onSelect={() => setApps((a) => [...a, 'Notes'])}>Notes</GlassMenuItem><GlassMenuItem onSelect={() => setApps((a) => [...a, 'Maps'])}>Maps</GlassMenuItem></GlassMenuContent></GlassMenu>
      {apps.length > 0 && <GlassDockSeparator />}{apps.map((a) => <GlassDockItem key={a} label={`${a} window`} icon={G('file')} running onSelect={() => setApps((all) => all.filter((x) => x !== a))} />)}
    </GlassDock></div>
    <GlassDialog open={asks} onOpenChange={setAsks}><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></main>
}
