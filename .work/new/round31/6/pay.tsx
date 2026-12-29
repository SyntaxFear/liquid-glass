// Radial Menu: (computer) Lea, who marks up a photograph and puts a label on it; (phone) Omar, a waiter who opens what a table needs with his thumb;
//   (developer) a file list that scrolls, one menu in each row, a dialog behind one action, a delete behind another.
// Card Input: (computer) Ines pays, thinks again and takes her other card; (phone) Kofi renews a bus pass in a sheet; (developer) a payment that is refused by the server, then sent.
// Scroll Progress: (computer) a clerk who reads house rules in an app whose main scrolls; (phone) a rider reads a repair guide between stops; (developer) chapters fetched one by one under a Navbar.
// Word Cloud: (computer) a teacher shows what the class answered, by question; (phone) a pupil taps words; (developer) answers that come in live, in a card.
// Playlist: (computer) someone learns Portuguese with twelve lessons and searches among them; (phone) a runner; (developer) a "Play all" button and chapter buttons of the page's own.
import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }

// ── Radial Menu ──
export function Marks() {
  const [marks, setMarks] = useState<{ x: number; y: number; kind: string; text?: string }[]>([])
  const [at, setAt] = useState<{ x: number; y: number } | null>(null)
  const [asks, setAsks] = useState(false)
  const [text, setText] = useState('')
  const put = (kind: string, text?: string) => at && setMarks((all) => [...all, { ...at, kind, text }])
  return (
    <div className="mx-auto max-w-2xl">
      <div data-canvas="" className="relative h-[420px] overflow-hidden rounded-[28px] bg-[#9db8a0]" onDoubleClick={(event) => { const box = event.currentTarget.getBoundingClientRect(); setAt({ x: event.clientX - box.left, y: event.clientY - box.top }) }}>
        {marks.map((mark, i) => <span key={i} data-mark={mark.kind} className="absolute text-sm font-semibold" style={{ left: mark.x, top: mark.y }}>{mark.text ?? mark.kind}</span>)}
        {at && <GlassRadialMenu key={`${at.x} ${at.y}`} label="Mark" defaultOpen className="absolute -translate-1/2" style={{ left: at.x, top: at.y }} onOpenChange={(open) => say(`open ${open}`)}
          items={[{ label: 'Arrow', icon: <Glyph name="arrow-up" />, onSelect: () => put('arrow') }, { label: 'Label', icon: <Glyph name="plus" />, onSelect: () => setAsks(true) }, { label: 'Warning', icon: <Glyph name="warning" />, onSelect: () => put('warning') }, { label: 'Date', icon: <Glyph name="calendar" />, onSelect: () => put('date') }]} />}
      </div>
      <GlassDialog open={asks} onOpenChange={setAsks}>
        <GlassDialogContent>
          <GlassDialogTitle>Label</GlassDialogTitle>
          <GlassInput aria-label="Words" value={text} onValueChange={setText} />
          <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => put('label', text)}>Put it there</GlassDialogClose></GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
export function Files() {
  const [files, setFiles] = useState(Array.from({ length: 14 }, (_, i) => ({ id: i, name: `Report ${i + 1}.pdf`, star: false })))
  const [asks, setAsks] = useState<number | null>(null)
  return (
    <GlassPanel className="mx-auto h-[420px] max-w-lg">
      <ul data-list="" className="h-full overflow-y-auto rounded-[inherit] p-2">
        {files.map((file) => (
          <li key={file.id} className="flex h-14 items-center gap-3 px-3">
            <span className="flex-1">{file.star ? '★ ' : ''}{file.name}</span>
            <GlassRadialMenu size="sm" label={`Actions for ${file.name}`} spread="start" items={[
              { label: file.star ? 'Unstar' : 'Star', icon: <Glyph name="check" />, onSelect: () => setFiles((all) => all.map((one) => (one.id === file.id ? { ...one, star: !one.star } : one))) },
              { label: 'Move up', icon: <Glyph name="arrow-up" />, onSelect: () => setFiles((all) => [file, ...all.filter((one) => one.id !== file.id)]) },
              { label: 'Delete', icon: <Glyph name="trash" />, onSelect: () => setAsks(file.id) },
            ]} />
          </li>
        ))}
      </ul>
      <GlassDialog alert open={asks !== null} onOpenChange={(open) => !open && setAsks(null)}>
        <GlassDialogContent>
          <GlassDialogTitle>Delete the file?</GlassDialogTitle><GlassDialogDescription>It cannot be brought back.</GlassDialogDescription>
          <GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose variant="destructive" onClick={() => setFiles((all) => all.filter((one) => one.id !== asks))}>Delete</GlassDialogClose></GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </GlassPanel>
  )
}
export function Waiter() {
  const [said, set] = useState('')
  return (
    <div>
      <p role="status" className="p-4">{said || 'Table 7'}</p>
      {Array.from({ length: 30 }, (_, i) => <p key={i} className="px-4 py-3">Order {i + 1}</p>)}
      <GlassRadialMenu label="Table 7" className="fixed! right-4 bottom-6" items={['Bill', 'Water', 'Bread', 'Clear', 'Call'].map((label) => ({ label, icon: <b>{label[0]}</b>, onSelect: () => set(label), disabled: label === 'Clear' }))} />
    </div>
  )
}

// ── Card Input ──
export function Pay() {
  const [way, setWay] = useState('card')
  const [card, setCard] = useState<GlassCardValue | null>(null)
  const [whole, setWhole] = useState(false)
  w().card = card
  return (
    <GlassForm className="mx-auto max-w-md" onSubmit={async () => { say(`send ${way} ${JSON.stringify(card)}`); await new Promise((done) => setTimeout(done, 300)); if (way === 'card' && card?.number.endsWith('4242')) return { card: 'Your bank refused this card.' }; if (way === 'card') setCard(null) }}>
      <RadioGroup aria-label="Pay with" value={way} onChange={setWay} options={[{ value: 'card', label: 'Card' }, { value: 'bill', label: 'By invoice' }]} />
      {way === 'card' && (
        <GlassField name="card">
          <GlassFieldLabel>Card</GlassFieldLabel>
          <GlassCardInput required className="w-full" value={card} onValueChange={(next, { complete }) => { setCard(next); setWhole(complete) }} />
          <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError>
          <GlassFieldError match="customError" />
          <GlassFieldError />
        </GlassField>
      )}
      <GlassFormMessage sent="Paid." />
      <span data-whole="">{String(whole)}</span>
      <GlassFormSubmit>Pay</GlassFormSubmit>
    </GlassForm>
  )
}
export function Pass() {
  const [ready, setReady] = useState(false)
  return (
    <div>
      <GlassSheet>
        <GlassSheetTrigger>Renew</GlassSheetTrigger>
        <GlassSheetContent>
          <GlassSheetTitle>Bus pass</GlassSheetTitle>
          <GlassSheetBody><GlassCardInput aria-label="Card" className="w-full" size="lg" onValueChange={(_, { complete, brand }) => { say(`${brand} ${complete}`); setReady(complete) }} /></GlassSheetBody>
          <GlassButton disabled={!ready} onClick={() => say('paid')}>Pay € 40</GlassButton>
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}

// ── Scroll Progress ──
const para = 'It is a quiet house, and the stairs are old. Whoever comes late takes off their shoes at the door and leaves the light on for the next one. '
export function Rules() {
  const [tab, setTab] = useState('house')
  return (
    <div className="flex h-[700px] flex-col">
      <header className="flex h-14 shrink-0 items-center"><GlassTabs aria-label="Rules" value={tab} onValueChange={setTab} options={[{ value: 'house', label: 'House' }, { value: 'pool', label: 'Pool' }]} /></header>
      <div className="relative min-h-0 flex-1"><GlassScrollProgress className="absolute" />
        <main data-main="" className="h-full overflow-y-auto">{Array.from({ length: tab === 'house' ? 30 : 60 }, (_, i) => <p key={`${tab}${i}`} className="p-4">{i} {para}</p>)}</main></div>
    </div>
  )
}
export function Chapters() {
  const [n, set] = useState(0)
  useEffect(() => { const t = setTimeout(set, 400, 1); return () => clearTimeout(t) }, [])
  return (
    <div>
      <GlassNavbar className="top-2"><GlassNavbarBrand>Repairs</GlassNavbarBrand></GlassNavbar>
      <GlassScrollProgress from="article" className="top-16" />
      <div id="main">{n === 0 ? <p>Loading</p> : <article>{Array.from({ length: n * 12 }, (_, i) => <p key={i} className="py-4">{i} {para}</p>)}</article>}</div>
      <GlassButton onClick={() => set(n + 1)}>Next chapter</GlassButton>
      <footer className="h-[900px]">Footer</footer>
    </div>
  )
}

// ── Word Cloud ──
const ANSWERS: Record<string, [string, number][]> = {
  favourite: [['maths', 12], ['art', 9], ['break', 21], ['music', 7], ['history', 3], ['the garden', 2], ['swimming', 5]],
  hard: [['maths', 19], ['spelling', 11], ['getting up', 14], ['history', 6], ['the long corridor', 1], ['being quiet', 8]],
}
export function Class() {
  const [which, set] = useState('favourite')
  return <GlassCard className="mx-auto w-full max-w-xl p-5"><GlassTabs aria-label="Question" value={which} onValueChange={set} options={[{ value: 'favourite', label: 'Best' }, { value: 'hard', label: 'Hard' }]} /><GlassWordCloud aria-label="Answers" data={ANSWERS[which].map(([label, value]) => ({ label, value }))} valueLabel="Pupils" onActiveChange={(i) => say(i)} /></GlassCard>
}
export function Live() {
  const [all, set] = useState<Record<string, number>>({})
  useEffect(() => { const from = ['yes', 'no', 'maybe', 'later', 'yes', 'yes', 'never', 'of course', 'no', 'later']; let i = 0; const t = setInterval(() => { const word = from[i++ % from.length]; set((was) => ({ ...was, [word]: (was[word] ?? 0) + 1 })) }, 300); return () => clearInterval(t) }, [])
  return <GlassWordCloud className="w-full" aria-label="Live" data={Object.entries(all).map(([label, value]) => ({ label, value }))} empty="Waiting for answers" />
}

// ── Playlist ──
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const lessons = ['Olá', 'Bom dia', 'Obrigado', 'O café', 'A praia', 'O comboio', 'A chuva', 'Os amigos'].map((title, i) => ({ id: `l${i}`, title, artist: `Lesson ${i + 1}`, src: quiet(12, i), duration: 12, peaks: [0.2, 0.7, 0.4, 1] }))
export function Lessons() {
  const [query, setQuery] = useState('')
  const [now, setNow] = useState<string | null>(null)
  const audio = useRef<HTMLAudioElement>(null)
  w().audio = audio
  return (
    <div className="flex flex-col gap-3">
      <GlassInput type="search" aria-label="Find a lesson" value={query} onValueChange={setQuery} />
      <GlassButton onClick={() => { setNow(lessons[0].id); void audio.current?.play() }}>Play all</GlassButton>
      <GlassButton onClick={() => { setNow('l4'); void audio.current?.play() }}>Play the beach</GlassButton>
      <GlassButton onClick={() => setNow('l6')}>Lesson 7</GlassButton>
      <p data-now="">{now}</p>
      <GlassPlaylist ref={audio} title="Portuguese" speeds={[1, 0.75, 1.5]} tracks={lessons.filter((one) => one.title.toLowerCase().includes(query.toLowerCase()))} value={now} onValueChange={(id) => { say(id); setNow(id) }} />
    </div>
  )
}
