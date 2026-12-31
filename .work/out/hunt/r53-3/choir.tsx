// A choir's own pages: first steps, the songs with their words and their sheets, people, the concert's ticket, the fee.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = <T,>(ms: number, v?: T) => new Promise<T>((r) => setTimeout(r, ms, v as T))
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  if (src === '/broken.pdf') { await later(400); throw new Error('no such sheet') }
  return pdf.getDocument({ url: src, password }).promise
}
/** No sound at all: thirty seconds of nothing. */
function silence(s: number) {
  const rate = 8000, n = s * rate, v = new DataView(new ArrayBuffer(44 + n))
  ;[0x52494646, 0, 0x57415645, 0x666d7420, 0, 0, 0, 0, 0, 0x64617461, 0].forEach((x, i) => v.setUint32(i * 4, x))
  v.setUint32(4, 36 + n, true); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); v.setUint32(40, n, true)
  new Uint8Array(v.buffer, 44).fill(128)
  return URL.createObjectURL(new Blob([v], { type: 'audio/wav' }))
}
const SONGS = [
  { id: 'river', name: 'Down by the River', sheet: '/guide.pdf', text: '[00:00.50]Down by the river where the willows lean\n[00:03.00]There is a boat that nobody has seen\n[00:06.00]\n[00:08.00]Row it over, row it slow\n[00:11.00]Nobody asks you where you go\n[00:14.00]Down by the river when the day is done\n[00:17.00]We sing the same song, every one\n[00:20.00]Row it over, row it slow\n[00:23.00]Nobody asks you where you go' },
  { id: 'snow', name: 'First Snow', sheet: '/broken.pdf', text: '[00:01.00]White on the roof and white on the hill\n[00:04.00]All of the town is standing still\n[00:07.00]Hush, hush' },
]
const PEOPLE = [['ana', 'Ana Beridze', 'Alto'], ['kofi', 'Kofi Mensah', 'Tenor'], ['liv', 'Liv Dahl', 'Soprano'], ['sam', 'Sam Okoro', 'Bass']] as const
export function Choir() {
  const [page, setPage] = useState<'home' | 'songs' | 'concert'>('home')
  const [done, setDone] = useState<string[]>([])
  const [open, setOpen] = useState(true)
  const [song, setSong] = useState<string | null>('river')
  const [words, setWords] = useState<Record<string, string>>({})
  const [view, setView] = useState('words')
  const [sheet, setSheet] = useState(1)
  const [follows, setFollows] = useState<string[]>([])
  const [ticket, setTicket] = useState<null | { name: string; status: 'valid' | 'used' | 'cancelled' }>(null)
  const [paid, setPaid] = useState(false)
  const [bill, setBill] = useState(false)
  const [src, setSrc] = useState('')
  const [part, setPart] = useState<string | null>('all')
  const audio = useRef<HTMLAudioElement>(null)
  useEffect(() => { const u = silence(30); setSrc(u); return () => URL.revokeObjectURL(u) }, [])
  useEffect(() => { w().door = () => setTicket((t) => t && { ...t, status: 'used' }) }, [])
  const it = SONGS.find((s) => s.id === song)
  useEffect(() => { if (it && !words[it.id]) { const t = setTimeout(() => setWords((x) => ({ ...x, [it.id]: it.text })), 500); return () => clearTimeout(t) } }, [it, words])
  const lines = useMemo(() => (it && words[it.id] ? parseLyrics(words[it.id]) : []), [it, words])
  const finish = (s: string) => setDone((d) => (d.includes(s) ? d : [...d, s]))
  const nav = (to: typeof page) => (e: React.MouseEvent) => { e.preventDefault(); setPage(to); window.scrollTo(0, 0) }
  const people = PEOPLE.filter((p) => part === 'all' || p[2] === part)
  return (
    <div className="min-h-screen">
      <GlassToaster />
      <GlassNavbar>
        <GlassNavbarBrand href="#home" onClick={nav('home')}>Harbour Choir</GlassNavbarBrand>
        <GlassNavbarLinks>
          <GlassNavbarLink href="#home" current={page === 'home'} onClick={nav('home')}>Home</GlassNavbarLink>
          <GlassNavbarLink href="#songs" current={page === 'songs'} onClick={nav('songs')}>Songs</GlassNavbarLink>
          <GlassNavbarLink href="#concert" current={page === 'concert'} onClick={nav('concert')}>Concert</GlassNavbarLink>
        </GlassNavbarLinks>
        <GlassNavbarActions><GlassNavbarAction onClick={() => { document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark' }}>Light</GlassNavbarAction></GlassNavbarActions>
      </GlassNavbar>
      <main className="mx-auto flex max-w-4xl flex-col gap-6 p-4 pt-8 pb-24">
        {page === 'home' && <>
          <div className="flex flex-wrap items-center justify-between gap-6"><h1 className="text-2xl font-semibold">Good evening</h1><GlassFlipClock size="sm" label="Rehearsal at" at="2026-10-16T17:30Z" timeZone="Europe/London" /></div>
          <GlassOnboardingChecklist title="Your first week" doneTitle="You are one of us" value={done} onValueChange={(v) => { log('steps', v); setDone(v) }} open={open} onOpenChange={setOpen} steps={[
            { value: 'song', label: 'Learn one song', description: 'Words, sound and sheets are together.', action: <GlassSoftButton onClick={() => { setPage('songs'); window.scrollTo(0, 0) }}>To the songs</GlassSoftButton> },
            { value: 'follow', label: 'Follow two people', description: 'You hear when they change a rehearsal.', action: <GlassSoftButton onClick={() => document.getElementById('people')?.scrollIntoView()}>Who is there</GlassSoftButton> },
            { value: 'fee', label: 'Pay the fee', description: '$40 for the year.', action: <GlassSoftButton onClick={() => { setPaid(true); setBill(true); finish('fee') }}>Pay $40</GlassSoftButton> },
            { value: 'seat', label: 'Get your ticket', description: 'One for somebody you love.', disabled: !paid, action: <GlassSoftButton onClick={() => { setPage('concert'); window.scrollTo(0, 0) }}>To the concert</GlassSoftButton> },
          ]} />
          {paid && <GlassSoftButton className="self-start" onClick={() => setBill(true)}>Your receipt</GlassSoftButton>}
          <GlassPanel id="people" className="flex flex-col gap-3 p-4">
            <div className="flex items-center justify-between"><h2 className="text-[17px] font-semibold">People, <span data-testid="n">{follows.length}</span></h2><GlassSelect label="Voice" value={part} onValueChange={setPart} options={[{ value: 'all', label: 'All' }, ...PEOPLE.map((p) => ({ value: p[2], label: p[2] }))]} /></div>
            {people.map(([id, name, voice]) => <div key={id} className="flex items-center justify-between gap-3"><span className="min-w-0"><b className="block font-medium">{name}</b><span className="text-sm opacity-70">{voice}</span></span>
              <GlassFollowButton variant="soft" aria-label={`Follow ${name}`} pressed={follows.includes(id)} onPressedChange={async (on) => { log('follow', id, on); setFollows((f) => { const n = on ? [...f, id] : f.filter((x) => x !== id); if (n.length > 1) finish('follow'); return n }); await later(400); if (id === 'liv') { setFollows((f) => f.filter((x) => x !== id)); throw new Error('no') } }} onPressError={() => toast.error('Liv lets nobody follow')} /></div>)}
          </GlassPanel>
          <section className="flex flex-col gap-4">{Array.from({ length: 14 }, (_, i) => <article key={i}><h3 className="font-semibold">News {i + 1}</h3><p className="opacity-70">We sang in the old hall by the water, and people stayed until the lamps were put out one by one. The kettle broke again. Bring cups.</p></article>)}</section>
          <GlassBackToTop showProgress />
        </>}
        {page === 'songs' && <>
          <div className="flex flex-wrap items-center gap-4"><GlassSelect label="Song" value={song} onValueChange={(v) => { setSong(v); setSheet(1) }} options={SONGS.map((s) => ({ value: s.id, label: s.name }))} /><GlassTabs aria-label="What" value={view} onValueChange={setView} options={[{ value: 'words', label: 'Words' }, { value: 'sheet', label: 'Sheets' }]} /><span data-testid="sheet">{sheet}</span></div>
          {view === 'words' ? <GlassLyrics media={audio} lines={lines} className="h-72" /> : <GlassPdfViewer src={it!.sheet} load={openPdf} page={sheet} onPageChange={(p) => { log('page', p); setSheet(p) }} onError={(e) => log('pdf', String(e))} aria-label={`Sheets of ${it!.name}`} className="h-[30rem]" />}
          <GlassAudioPlayer ref={audio} src={src} label={it!.name} className="w-full" />
          <GlassButton className="self-start" onClick={() => { finish('song'); setPage('home'); toast('One song learnt') }}>I know it</GlassButton>
        </>}
        {page === 'concert' && <>
          <h1 className="text-2xl font-semibold">The winter concert</h1>
          {ticket ? <GlassTicket title="Songs for the Dark Months" description="The old hall" status={ticket.status} details={[{ label: 'Day', value: '12 Dec' }, { label: 'Doors', value: '19:00' }, { label: 'For', value: ticket.name }]} code="https://harbour.example/t/7" number="HC-0007" className="max-w-lg">
            {ticket.status === 'valid' && <GlassSoftButton onClick={() => { const was = ticket; setTicket({ ...ticket, status: 'cancelled' }); toast('The ticket is given back', { action: { label: 'Undo', onAction: () => setTicket(was) } }) }}>Give it back</GlassSoftButton>}
          </GlassTicket> : <GlassPanel className="max-w-lg p-5"><GlassForm onSubmit={async (v: any) => { log('ticket', v); await later(500); if (v.name === 'Bob') return { name: 'Bob has one already.' }; setTicket({ name: v.name, status: 'valid' }); finish('seat') }}>
            <GlassField name="name"><GlassFieldLabel>For whom</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Say a name.</GlassFieldError></GlassField>
            <GlassFormMessage /><GlassFormSubmit>Get a ticket</GlassFormSubmit>
          </GlassForm></GlassPanel>}
        </>}
      </main>
      <GlassDialog open={bill} onOpenChange={setBill}><GlassDialogContent><GlassDialogTitle>Paid</GlassDialogTitle><GlassDialogDescription>Keep it for the year.</GlassDialogDescription>
        <GlassReceipt variant="bare" title="Harbour Choir" details={[{ label: 'Number', value: 'HC-2026-14', copy: true }]} items={[{ id: 'fee', title: 'Membership', description: 'One year', price: 40 }]} payments={[{ label: 'Card', amount: 40 }]} />
        <GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </div>
  )
}
