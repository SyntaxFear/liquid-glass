import { useEffect, useRef, useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const G = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
const WX: any = {
  tbilisi: { place: 'Tbilisi', zone: 'Asia/Tbilisi', temperature: 21, condition: 'clear', high: 24, low: 12, hours: [16, 17, 18, 19, 20, 21, 22].map((h, i) => ({ time: `2026-10-16T${h}:00`, temperature: 21 - i, condition: i > 3 ? 'cloudy' : 'clear' })), days: [17, 18, 19].map((d) => ({ date: `2026-10-${d}`, condition: 'clear', high: 22, low: 11 })) },
  bergen: { place: 'Bergen', zone: 'Europe/Oslo', temperature: -3, condition: 'rain', high: 1, low: -6, hours: [16, 17, 18].map((h) => ({ time: `2026-10-16T${h}:00`, temperature: -3, condition: 'rain', rain: 0.8 })), days: [] },
}
type Run = { id: string; ms: number; laps: number[] }
const PEOPLE = [{ id: 'nino', name: 'Nino Kapanadze' }, { id: 'tom', name: 'Tomás Rivera' }, { id: 'emre', name: 'Emre Demir' }]
const HOUR = 36e5
export function App() {
  const [at, setAt] = useState('Today')
  const [place, setPlace] = useState<string | null>('tbilisi'), [wx, setWx] = useState<any>(null)
  useEffect(() => { let off = false; setWx(null); void wait(900).then(() => off || setWx(place && WX[place])); return () => { off = true } }, [place])
  const [follows, setFollows] = useState<string[]>(['tom'])
  const follow = async (id: string, on: boolean) => { setFollows((a) => (on ? [...a, id] : a.filter((x) => x !== id))); await wait(500); if (id === 'emre') { setFollows((a) => a.filter((x) => x !== id)); throw new Error('Offline') } }
  const [asks, setAsks] = useState(PEOPLE.map((p) => ({ ...p, text: p.id === 'tom' ? 'Sunday, 14 km, slowly, along the old railway and back through the vineyards.' : 'Short one?' })))
  const [who, setWho] = useState<string | null>(null)
  const [run, setRun] = useState<null | { from: number }>(null), [laps, setLaps] = useState<number[]>([]), [sheet, setSheet] = useState(false), [runs, setRuns] = useState<Run[]>([])
  const [, tick] = useState(0)
  const spent = useRef(0)
  useEffect(() => { if (!run) return; const t = setInterval(() => tick((n) => n + 1), 1000); return () => clearInterval(t) }, [run])
  const [list, setList] = useState<any[]>([{ id: 'a', author: 'Nino Kapanadze', time: Date.now() - 5 * HOUR, body: 'The bridge is closed.', likes: 2 }, { id: 'b', parentId: 'a', author: 'Mina Sato', time: Date.now() - HOUR, body: 'Then the long way.', mine: true }])
  const change = (id: string, part: object) => setList((all) => all.map((o) => (o.id === id ? { ...o, ...part } : o)))
  const [ask] = useState(() => createConfirm())
  const secs = run ? Math.floor((spent.current + Date.now() - run.from) / 1000) : 0
  const stop = () => { spent.current += Date.now() - run!.from; setRun(null) }
  const activities: GlassActivity[] = [
    ...(run ? [{ id: 'run', label: 'Run', leading: G('M4 12h16'), trailing: `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`, content: <div className="flex items-center gap-2"><p className="flex-1">Running, {laps.length} laps</p><GlassSoftButton onClick={() => setSheet(true)}>Open</GlassSoftButton><GlassSoftButton onClick={stop}>Stop</GlassSoftButton></div> }] : []),
    ...(place === 'bergen' && wx ? [{ id: 'storm', label: 'Rain in Bergen', leading: G('M12 4v16'), trailing: '80%', content: <p>Rain until eight.</p> }] : []),
  ]
  const person = PEOPLE.find((p) => p.id === who)
  const f = (id: string, name: string) => <GlassFollowButton variant="soft" aria-label={`Follow ${name}`} pressed={follows.includes(id)} onPressedChange={(on) => follow(id, on)} onPressError={() => toast.error('Not saved')} />
  return (
    <div className="min-h-dvh text-neutral-900 dark:text-white"><GlassToaster side="bottom" />
      <GlassNavbar><GlassNavbarBrand href="#">Trail</GlassNavbarBrand>
        <GlassNavbarLinks aria-label="Trail">{['Today', 'People', 'Talk'].map((n) => <GlassNavbarLink key={n} href="#" current={n === at} onClick={(e) => (e.preventDefault(), setAt(n))}>{n}</GlassNavbarLink>)}</GlassNavbarLinks>
        <GlassNavbarActions><GlassThemeSwitcher compact variant="plain" /></GlassNavbarActions></GlassNavbar>
      <GlassDynamicIsland className="fixed inset-x-0 top-20 z-40" activities={activities} />
      <main className="mx-auto grid max-w-3xl grid-cols-1 gap-6 p-4 pt-24">
        {at === 'Today' && <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="grid grid-cols-1 content-start gap-4"><GlassSelect label="Where" value={place} onValueChange={setPlace} options={[{ value: 'tbilisi', label: 'Tbilisi' }, { value: 'bergen', label: 'Bergen' }]} />
            <GlassWeatherCard place={place ? WX[place].place : '–'} temperature={wx?.temperature ?? null} condition={wx?.condition} high={wx?.high} low={wx?.low} hours={wx?.hours} days={wx?.days} note={wx ? 'Just now' : 'Asking'} /></div>
          <GlassPanel className="grid grid-cols-1 content-start justify-items-center gap-4 p-5"><GlassAnalogClock seconds label={wx?.place ?? '…'} variant="bare" timeZone={place ? WX[place].zone : undefined} aria-label="There" />
            <GlassButton onClick={() => setSheet(true)}>Time a run</GlassButton><ul data-runs>{runs.map((r) => <li key={r.id}>{(r.ms / 1000).toFixed(1)} s, {r.laps.length} laps</li>)}</ul></GlassPanel>
        </div>}
        {at === 'People' && <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <GlassCardStack aria-label="Requests" className="max-w-80" empty="All answered">{asks.map((a) => <article key={a.id} className="flex h-full flex-col gap-2"><h3 className="font-semibold">{a.name}</h3><p className="text-sm">{a.text}</p><div className="mt-auto flex gap-2">
            <GlassSoftButton variant="solid" onClick={() => { setAsks((l) => l.filter((x) => x.id !== a.id)); toast(`Running with ${a.name}`, { action: { label: 'Undo', onAction: () => setAsks((l) => [a, ...l]) } }) }}>Join</GlassSoftButton>{f(a.id, a.name)}</div></article>)}</GlassCardStack>
          <GlassPanel className="p-3"><ul>{PEOPLE.map((p) => <li key={p.id} className="flex items-center gap-3 p-2"><GlassAvatar name={p.name} size="sm" /><GlassSoftButton variant="bare" className="flex-1" onClick={() => setWho(p.id)}>{p.name}</GlassSoftButton>{f(p.id, p.name)}</li>)}</ul></GlassPanel></div>}
        {at === 'Talk' && <GlassCommentThread aria-label="Comments" avatar={<GlassAvatar name="Mina Sato" aria-hidden />} comments={toCommentTree(list)} lines={3}
          onSend={async (body, to) => { await wait(600); if (body === 'fail') throw new Error('x'); setList((all) => [...all, { id: 'n' + all.length, parentId: to?.id, author: 'Mina Sato', time: Date.now(), body, mine: true }]) }}
          onLike={({ id, likes = 0 }, liked) => change(id, { liked, likes: likes + (liked ? 1 : -1) })} onEdit={async ({ id }, body) => { await wait(400); change(id, { body, edited: true }) }}
          onRemove={async (c) => { if (await ask()) setList((all) => all.filter((o) => o.id !== c.id)) }} />}
      </main>
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Delete it?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Delete it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>Run</GlassSheetTitle><GlassSheetBody className="min-h-[27rem]">
        <GlassStopwatch variant="plain" className="w-full" aria-label="Run" running={!!run} defaultValue={secs * 1000 || spent.current} laps={laps} onLapsChange={setLaps}
          onRunningChange={(on, ms) => { spent.current = ms; setRun(on ? { from: Date.now() } : null) }} onReset={() => { spent.current = 0; setRun(null) }} />
        <GlassButton disabled={!!run || !spent.current} onClick={() => { setRuns((a) => [...a, { id: 'r' + a.length, ms: spent.current, laps }]); spent.current = 0; setLaps([]); setSheet(false) }}>Keep it</GlassButton></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={!!person} onOpenChange={(o) => o || setWho(null)}><GlassDialogContent><GlassDialogTitle>{person?.name}</GlassDialogTitle>{person && f(person.id, person.name)}<GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>
    </div>
  )
}
