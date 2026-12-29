import { useState } from 'react'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (x: unknown) => { ((window as any).said ??= []).push(x) }
const later = (ms: number) => new Promise<void>((y) => setTimeout(y, ms))
const NOW = Date.now(), H = 36e5
const crew = [
  { id: 'ana', name: 'Ana Beridze', score: 980, change: 2, description: 'North' },
  { id: 'kwame', name: 'Kwame Mensah', score: 912, change: -1, description: 'South' },
  { id: 'yuki', name: 'Yuki Ono', score: 870, change: 0, description: 'North' },
  { id: 'priya', name: 'Priya Raman', score: 811, change: 1, description: 'East' },
  { id: 'jonas', name: 'Jonas Weber', score: 790, change: -2, description: 'South' },
  { id: 'amara', name: 'Amara Osei', score: 655, description: 'East' },
  { id: 'mina', name: 'Mina Sato', score: 402, me: true, description: 'North' },
  { id: 'tomas', name: 'Tomás Silva', score: null, description: 'East' },
]
const start: GlassActivityEntry[] = [
  { id: 'a5', people: [{ name: 'Yuki Ono', href: '#yuki' }], action: <>moved <a href="#boats" className="underline">Boat list</a> to Done</>, time: NOW - H, unread: true },
  { id: 'a4', people: [{ name: 'Ana Beridze' }], action: 'liked Harbour plan', group: 'like', time: NOW - 2 * H },
  { id: 'a3', people: [{ name: 'Kwame Mensah' }], action: 'liked Harbour plan', group: 'like', time: NOW - 3 * H },
  { id: 'a2', people: [{ name: 'Jonas Weber' }], action: 'liked Harbour plan', group: 'like', time: NOW - 4 * H },
  { id: 'a1', people: [{ name: 'Priya Raman' }], action: 'liked Harbour plan', group: 'like', time: NOW - 5 * H },
  { id: 'a0', people: [{ name: 'Amara Osei' }], action: 'wrote', body: 'The east pier is dry again.', time: NOW - 30 * H },
]
const sky = { Batumi: { temperature: 16, condition: 'cloudy', high: 19, low: 12 }, Porto: { temperature: 8, condition: 'rain', high: 11, low: -3 } } as const

/** A team's space: points are given in a dialog, and the board, the feed and the weather of the place stand together. */
export const Team = () => {
  const [items, setItems] = useState(crew), [feed, setFeed] = useState(start), [who, setWho] = useState<string | null>(null), [points, setPoints] = useState<number | null>(100)
  const [week, setWeek] = useState<'week' | 'year'>('week'), [place, setPlace] = useState<keyof typeof sky>('Batumi'), [older, setOlder] = useState(false)
  const person = items.find((one) => one.id === who)
  const give = async () => {
    await later(250)
    if (!person) return
    setItems((all) => all.map((one) => (one.id === person.id ? { ...one, score: (one.score ?? 0) + (points ?? 0), change: 1 } : one)))
    setFeed((all) => [{ id: `n${all.length}`, people: [{ name: 'Mina Sato' }], action: `gave ${person.name} ${points} points`, group: 'give', time: Date.now() }, ...all])
    toast({ title: `${points} points for ${person.name}`, variant: 'success' } as any)
    say(person.id); setWho(null)
  }
  return (
    <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassToaster />
      <GlassNavbar>
        <GlassNavbarBrand href="#">Harbour</GlassNavbarBrand>
        <GlassNavbarLinks><GlassNavbarLink href="#team" current>Team</GlassNavbarLink><GlassNavbarLink href="#plans">Plans</GlassNavbarLink><GlassNavbarLink href="#boats">Boats</GlassNavbarLink></GlassNavbarLinks>
        <GlassNavbarActions>
          <GlassThemeSwitcher compact variant="plain" size="sm" />
          <GlassAppSwitcher variant="plain" size="sm" align="end" defaultValue="crew" onValueChange={say} apps={[{ value: 'crew', label: 'Crew', color: '#1e6ef4' }, { value: 'boats', label: 'Boats', color: '#168529' }, { value: 'plan', label: 'Plan', color: '#7c3aed' }, { value: 'mail', label: 'Mail', color: '#b45309', href: '#mail' }]}><GlassSoftButton>All apps</GlassSoftButton></GlassAppSwitcher>
          <GlassNavbarAction onClick={() => setWho('priya')}>Give points</GlassNavbarAction>
        </GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto grid max-w-5xl gap-6 p-4 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="grid content-start gap-4">
          <GlassTabs aria-label="Time" value={week} onValueChange={setWeek} options={[{ value: 'week', label: 'This week' }, { value: 'year', label: 'This year' }]} />
          <GlassLeaderboard aria-label="Points" podium max={5} items={items.map((one) => ({ ...one, score: one.score === null ? null : week === 'year' ? one.score * 40 + one.name.length * 900 : one.score, onSelect: () => setWho(one.id) }))} />
        </section>
        <section className="grid content-start gap-4">
          <GlassTabs aria-label="Place" value={place} onValueChange={setPlace} options={[{ value: 'Batumi', label: 'Batumi' }, { value: 'Porto', label: 'Porto' }]} />
          <GlassWeatherCard place={place} {...sky[place]} className="max-w-none" hours={Array.from({ length: 12 }, (_, i) => ({ time: `2026-12-29T${String(9 + i).padStart(2, '0')}:00`, temperature: sky[place].temperature + (i % 4), condition: i % 3 ? 'cloudy' : 'rain', rain: i % 3 ? undefined : 0.4 }))} days={[{ date: '2026-12-30', condition: 'clear', high: 21, low: 13 }, { date: '2026-12-31', condition: 'storm', high: 14, low: 9 }]} />
          <GlassPanel className="p-5"><h2 className="mb-3 text-[17px] leading-6 font-semibold">Lately</h2>
            <GlassActivityFeed aria-label="Lately" hold size="sm" items={feed} onLoadMore={older ? undefined : async () => { await later(300); setFeed((all) => [...all, ...[1, 2, 3].map((i) => ({ id: `o${i}`, people: [{ name: 'Tomás Silva' }], action: `mended net ${i}`, time: NOW - (40 + i * 5) * H }))]); setOlder(true) }} />
          </GlassPanel>
        </section>
      </main>
      <GlassDialog open={!!who} onOpenChange={(open) => { if (!open) setWho(null) }}>
        <GlassDialogContent>
          <GlassDialogTitle>Points for {person?.name}</GlassDialogTitle>
          <GlassDialogDescription>They see who gave them.</GlassDialogDescription>
          <GlassField className="px-1 py-4"><GlassFieldLabel>How many</GlassFieldLabel><GlassNumberInput value={points} onValueChange={setPoints} min={0} step={50} /></GlassField>
          <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassButton size="lg" material="tinted" onClick={give}>Give</GlassButton></GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
