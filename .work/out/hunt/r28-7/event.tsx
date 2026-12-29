// The page of a festival: who plays (follow, like), a vote, marks of last year, and one's ticket in a sheet.
import { useState } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const w = globalThis as any; w.log = []; w.fail = false
const wait = (ms: number) => new Promise<void>((y, n) => setTimeout(() => (w.fail ? n(new Error('Offline')) : y()), ms))
const ACTS = [{ id: 'nino', name: 'Nino Kapanadze', line: 'Songs for a small boat', likes: 999, fans: 1240 }, { id: 'tomas', name: 'Tomás Rivera', line: 'Drums and rain', likes: 24, fans: 88 }, { id: 'aiko', name: 'Aiko Mori and the very long Orchestra of the North', line: 'Strings', likes: 0, fans: 0 }]
const MARKS = { all: [{ of: 'Music', a: 9.1, b: 8 }, { of: 'Food', a: 6.4, b: 8.9 }, { of: 'Getting there', a: 5.2, b: 7 }, { of: 'Sound', a: 8.7, b: null }, { of: 'Price', a: 7.3, b: 6.1 }, { of: 'Toilets', a: 3.9, b: 4.4 }], young: [{ of: 'Music', a: 9.8, b: 9 }, { of: 'Food', a: 7, b: 7 }, { of: 'Getting there', a: 7.7, b: 7 }, { of: 'Sound', a: 8, b: 9 }, { of: 'Price', a: 4.1, b: 6.1 }, { of: 'Toilets', a: 5.5, b: 4.4 }] }
export const Event = () => {
  const [toast] = useState(() => createToaster()), [acts, setActs] = useState(() => ACTS.map((a) => ({ ...a, liked: a.id === 'tomas', followed: false }))), [vote, setVote] = useState<string | null>(null), [status, setStatus] = useState<'valid' | 'used'>('valid'), [who, setWho] = useState<'all' | 'young'>('all'), [year, setYear] = useState<number | null>(null)
  const change = (id: string, c: object) => setActs((all) => all.map((a) => (a.id === id ? { ...a, ...c } : a)))
  const following = acts.filter((a) => a.followed).length
  const ticket = <GlassTicket title="Night of the Tides" description="Harbour Hall, main floor" details={[{ label: 'Day', value: 'Saturday 14 February' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }, { label: 'Guest', value: 'Maria Magdalena Papadopoulou' }]} code="https://harbourhall.example/t/48213" number="NT-48213" status={status}><GlassSoftButton onClick={() => { w.log.push('way'); setStatus('used') }}>Show the way</GlassSoftButton></GlassTicket>
  return (
    <div className="mx-auto max-w-4xl px-4 pb-24">
      <GlassNavbar><GlassNavbarBrand href="#top">Tides</GlassNavbarBrand><GlassNavbarLinks aria-label="Main">{['Line-up', 'Map', 'News'].map((n, i) => <GlassNavbarLink key={n} href={'#' + n} current={!i}>{n}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction>{following} <span>followed</span></GlassNavbarAction></GlassNavbarActions></GlassNavbar>
      <main id="main">
        <GlassPageHeader className="top-20 mt-4" title="Night of the Tides" description="Saturday 14 February, Harbour Hall" back={<GlassPageHeaderBack href="#all">All nights</GlassPageHeaderBack>}
          actions={<><GlassLikeButton variant="soft" size="lg" label="Save the night" count={1283} onPressedChange={() => wait(400)} /><GlassSheet><GlassSheetTrigger asChild><GlassSoftButton size="lg" variant="solid">My ticket</GlassSoftButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>My ticket</GlassSheetTitle><GlassSheetBody>{ticket}</GlassSheetBody></GlassSheetContent></GlassSheet></>}>
          <div className="flex gap-2"><GlassChip>Music</GlassChip><GlassChip>Indoors</GlassChip></div></GlassPageHeader>
        <h2 className="mb-3 text-[17px] font-semibold">Line-up</h2>
        <GlassPanel className="p-2"><ul>{acts.map((a) => <li key={a.id} className="flex items-center gap-3 p-3"><GlassAvatar name={a.name} size="sm" /><div className="min-w-0 flex-1 text-sm"><p className="truncate font-semibold">{a.name}</p><p className="truncate opacity-70">{a.line}, {(a.fans + (a.followed ? 1 : 0)).toLocaleString('en')} followers</p></div>
          <GlassLikeButton variant="soft" label={`Like ${a.name}`} count={a.likes + (a.liked && a.id !== 'tomas' ? 1 : !a.liked && a.id === 'tomas' ? -1 : 0)} pressed={a.liked} onPressedChange={async (liked) => { change(a.id, { liked }); try { await wait(300) } catch (e) { change(a.id, { liked: !liked }); toast.error('Not saved'); throw e } }} />
          <GlassFollowButton variant="soft" className="max-sm:hidden" aria-label={`Follow ${a.name}`} pressed={a.followed} onPressedChange={async (f) => { await wait(200); change(a.id, { followed: f }) }} /><GlassFollowButton variant="soft" iconOnly className="sm:hidden" aria-label={`Follow ${a.name}`} pressed={a.followed} onPressedChange={async (f) => { await wait(200); change(a.id, { followed: f }) }} /></li>)}</ul></GlassPanel>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <GlassForm onSubmit={async (v: any) => { w.log.push(JSON.stringify(v)); await wait(600) }}><GlassPoll name="encore" required question="What shall they play last?" value={vote} onValueChange={(v: any) => { w.log.push('vote ' + v); setTimeout(() => setVote(v), 120) }} options={[{ value: 'sea', label: 'The one about the sea', votes: 41 }, { value: 'rain', label: 'Rain on the roof of the old station', votes: 28 }, { value: 'home', label: 'Home', votes: 0 }]} note="2 days left" /><div className="flex items-center gap-4"><GlassFormMessage sent="Thank you." /><GlassFormSubmit className="ms-auto">Send</GlassFormSubmit></div></GlassForm>
          <GlassPoll multiple question="Which nights could you also come?" voters={18} defaultValue={['fri']} options={[{ value: 'thu', label: 'Thursday', votes: 6 }, { value: 'fri', label: 'Friday', votes: 14 }, { value: 'sun', label: 'Sunday', votes: 9 }]} onValueChange={(v: any) => w.log.push('nights ' + v)} />
        </div>
        <div className="mt-8 mb-3 flex flex-wrap items-center justify-between gap-3"><h2 className="text-[17px] font-semibold">How it was last year</h2><GlassTabs size="sm" aria-label="Whose" value={who} onValueChange={setWho} options={[{ value: 'all', label: 'All guests' }, { value: 'young', label: 'Under 30' }]} /></div>
        <GlassPanel className="p-4"><GlassRadarChart aria-label="Marks out of ten" data={MARKS[who]} x="of" xLabel="Mark for" max={10} series={[{ key: 'a', label: 'This hall' }, { key: 'b', label: 'Open air' }]} onActiveChange={setYear} /></GlassPanel><p id="read" className="mt-2 text-sm">{year === null ? 'Point at a corner.' : MARKS[who][year].of}</p>
        <div className="mt-8">{ticket}</div><div className="mt-6 flex items-center gap-3"><GlassButton onClick={() => setStatus(status === 'used' ? 'valid' : 'used')}>Read at the gate</GlassButton><span>You follow <GlassCounter value={following} /></span></div><div className="h-96" />
      </main><GlassToaster toaster={toast} side="bottom" align="end" />
    </div>
  )
}
