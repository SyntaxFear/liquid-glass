// An escape room: the rooms with their pictures, what players say, a cart with a code, a party that is invited, and the game itself with a hint board behind a lock.
import { useEffect, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverDescription } from '@/components/liquid-glass/glass-popover'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const pic = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="500"><path fill="${a}" d="M0 0h900v500H0z"/><path fill="${b}" d="M0 360h900v140H0z"/><path fill="#d8b26a" d="M140 150h160v210H140z"/><circle cx="560" cy="190" r="80" fill="#eee4c8"/><path fill="#5b3a22" d="M690 250h150v110H690z"/></svg>`)}`
const ROOMS = [
  { id: 'clock', title: { en: 'The clockmaker', de: 'Die Uhrmacherin', ar: 'صانع الساعات' }, price: 96, img: pic('#37495c', '#6d5a45'), points: [{ x: 24, y: 50, l: 'Cabinet', t: 'Nobody has ever opened the third drawer.' }, { x: 62, y: 38, l: 'Dial', t: 'It runs backwards, and it is right.' }, { x: 85, y: 62, l: 'Chest', t: 'Leave it shut.' }], marks: [7, 4, 9, 6, 8] },
  { id: 'deep', title: { en: 'Below deck', de: 'Unter Deck', ar: 'تحت السطح' }, price: 84, img: pic('#1f4d4a', '#3b2f2a'), points: [{ x: 24, y: 50, l: 'Locker', t: 'It smells of salt.' }], marks: [5, 8, 6, 9, 7] },
  { id: 'attic', title: { en: 'Grandmother’s attic', de: 'Omas Dachboden', ar: 'علية الجدة' }, price: 60, img: pic('#6b4a3a', '#35261d'), points: [], marks: [3, 2, 7, 5, 9] },
]
const W = {
  en: { rooms: 'Rooms', play: 'Play', voices: 'Voices', cart: 'Cart', add: 'Put in the cart', invite: 'Invite', kinds: ['Hard', 'Dark', 'Clever', 'Loud', 'Funny'], against: 'Against', code: 'Code', hints: 'Hints', lab: {} },
  de: { rooms: 'Räume', play: 'Spielen', voices: 'Stimmen', cart: 'Warenkorb', add: 'In den Warenkorb', invite: 'Einladen', kinds: ['Schwierig', 'Dunkel', 'Scharfsinnig', 'Geräuschvoll', 'Lustig'], against: 'Verglichen mit', code: 'Gutscheincode', hints: 'Hinweise', lab: { subtotal: 'Zwischensumme', total: 'Gesamt', checkout: 'Zur Kasse', empty: 'Nichts im Warenkorb' } },
  ar: { rooms: 'الغرف', play: 'اللعب', voices: 'آراء', cart: 'السلة', add: 'أضف إلى السلة', invite: 'ادع', kinds: ['صعبة', 'مظلمة', 'ذكية', 'صاخبة', 'مضحكة'], against: 'مقارنة', code: 'رمز', hints: 'تلميحات', lab: { subtotal: 'المجموع الفرعي', total: 'المجموع', checkout: 'الدفع' } },
}
const VOICES = [
  { id: 1, lang: 'en', room: 'clock', name: 'Ines Duarte', d: 'With four colleagues', r: 5, t: 'We came out with two minutes left and have talked of nothing else since. The drawer that does not open is the best joke in the whole place, and my boss fell for it three times in a row. Whoever built the dial that runs backwards should be given a prize, or a holiday.' },
  { id: 2, lang: 'de', room: 'clock', name: 'Jonas Weber', d: 'Lehrer, Kassel', r: 4, t: 'Meine Klasse war noch nie so still.' },
  { id: 3, lang: 'en', room: 'deep', name: 'Mateo Silva', d: 'Sailor', r: 4.5, t: 'I have been on real ships that leaked less.' },
  { id: 4, lang: 'ar', room: 'attic', name: 'ليلى حداد', d: 'عمّان', r: 5, t: 'ضحك الأولاد طوال الساعة.' },
]
type L = keyof typeof W
export function App() {
  const [lang, setLang] = useState<L>('en'), w = W[lang]
  const [view, setView] = useState<'rooms' | 'play' | 'voices'>('rooms')
  const [room, setRoom] = useState('clock'), r = ROOMS.find((x) => x.id === room)!
  const [other, setOther] = useState<string | null>(null), [marks, setMarks] = useState<any[]>([]), [spoke, setSpoke] = useState<number | null>(null)
  const [cart, setCart] = useState<any[]>([]), [open, setOpen] = useState(false), [code, setCode] = useState(''), [off, setOff] = useState(0), [booked, setBooked] = useState<string[]>([])
  const [point, setPoint] = useState<string | null>(null)
  const [about, setAbout] = useState('all')
  const [run, setRun] = useState(false), [laps, setLaps] = useState<number[]>([]), [locked, setLocked] = useState(true), [hints, setHints] = useState(0)
  const tries = useRef(0), sends = useRef(0), pays = useRef(0)
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang])
  useEffect(() => { setMarks([]); const t = setTimeout(() => setMarks(w.kinds.map((of, i) => ({ of, one: r.marks[i], ...(other ? { two: ROOMS.find((x) => x.id === other)!.marks[i] } : {}) }))), 700); return () => clearTimeout(t) }, [room, other, lang])
  const add = (id: string) => { setCart((c) => c.some((x) => x.id === id) ? c.map((x) => (x.id === id ? { ...x, quantity: x.quantity + 1 } : x)) : [...c, { id, price: ROOMS.find((x) => x.id === id)!.price, quantity: 1, max: 4 }]); toast(w.cart + ': ' + ROOMS.find((x) => x.id === id)!.title[lang], { action: { label: w.cart, onAction: () => setOpen(true) } }) }
  const items = cart.map((c) => { const q = ROOMS.find((x) => x.id === c.id)!; return { ...c, title: q.title[lang], description: '60 min', media: <img src={q.img} alt="" className="size-full object-cover" /> } })
  const send = async (who: string) => { say('send ' + who); await wait(700); if (++sends.current === 1) throw new Error('offline'); toast.success(`${who} is asked`) }
  const count = cart.reduce((a, c) => a + c.quantity, 0)
  return (
    <div className="min-h-dvh pb-24 text-neutral-900 dark:text-white">
      <GlassNavbar><GlassNavbarBrand href="#main" onClick={(e: any) => { e.preventDefault(); setView('rooms') }}>Ninth Door</GlassNavbarBrand><GlassNavbarLinks>{(['rooms', 'play', 'voices'] as const).map((v) => <GlassNavbarLink key={v} href={'#' + v} current={view === v} onClick={(e) => { e.preventDefault(); setView(v) }}>{w[v]}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassLanguageSwitcher variant="plain" display="code" languages={['en', 'de', 'ar']} value={lang} onValueChange={(l) => { say('lang ' + l); setLang(l as L) }} /><GlassNavbarAction variant="solid" onClick={() => setOpen(true)}>{w.cart} {count || ''}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
      <main id="main" className="mx-auto max-w-5xl px-4 pt-6">
        {view === 'rooms' && <div className="grid gap-6 md:grid-cols-[3fr_2fr]">
          <div className="min-w-0"><div className="mb-3 flex items-center justify-between gap-3"><h1 className="text-2xl font-semibold">{r.title[lang]}</h1>
            <GlassShareSheet><GlassShareSheetTrigger>{w.invite}</GlassShareSheetTrigger><GlassShareSheetContent title={r.title[lang]} url={`/rooms/${room}`} image={r.img}><GlassShareSheetRow label="Party">{['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka', 'Bartholomew Featherstonehaugh', 'Lena Vogt', 'Omar Haddad'].map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" onSelect={() => send(n)} />)}</GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => say('copied ' + t)} /><GlassShareSheetAction label={w.add} description="$" onSelect={() => add(room)} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet></div>
            <GlassHotspots aria-label={r.title[lang]} className="overflow-hidden rounded-[20px]"><img src={r.img} width={900} height={500} alt={r.title[lang]} className="h-auto w-full" />
              {r.points.map((h, i) => <GlassHotspot key={room + h.l} x={h.x} y={h.y} label={h.l} mark={i + 1} open={point === h.l} onOpenChange={(o) => { say(h.l + ' ' + o); setPoint((p) => (o ? h.l : p === h.l ? null : p)) }}><p className="font-semibold">{h.l}</p><GlassPopoverDescription>{h.t}</GlassPopoverDescription>{i === 2 && <GlassSoftButton className="mt-2" onClick={() => { setPoint(null); add(room) }}>{w.add}</GlassSoftButton>}</GlassHotspot>)}
              <GlassHotspot x={50} y={88} label="Next room" mark="→" onClick={() => { const i = ROOMS.findIndex((x) => x.id === room); setRoom(ROOMS[(i + 1) % 3].id); setPoint(null); setOther(null) }} />
            </GlassHotspots>
            <div className="mt-3 flex flex-wrap gap-2">{r.points.map((h) => <GlassSoftButton key={h.l} onClick={() => setPoint(h.l)}>{h.l}</GlassSoftButton>)}<GlassButton onClick={() => add(room)}>{w.add}</GlassButton></div></div>
          <GlassPanel className="min-w-0 self-start p-4"><GlassSelect label={w.against} value={other} onValueChange={setOther} options={ROOMS.filter((x) => x.id !== room).map((x) => ({ value: x.id, label: x.title[lang] }))} placeholder="–" className="w-full" />
            <GlassRadarChart className="mt-4" aria-label="Marks" data={marks} x="of" max={10} height={260} series={[{ key: 'one', label: r.title[lang] }, ...(other ? [{ key: 'two', label: ROOMS.find((x) => x.id === other)!.title[lang] }] : [])]} active={spoke} onActiveChange={setSpoke} empty="…" /><p className="text-sm" data-testid="spoke">{spoke != null && marks[spoke] ? `${marks[spoke].of}: ${marks[spoke].one}` : '–'}</p></GlassPanel></div>}
        {view === 'voices' && <><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-semibold">{w.voices}</h1><GlassTabs size="sm" aria-label="About" value={about} onValueChange={setAbout} options={[{ value: 'all', label: '★' }, ...ROOMS.map((x) => ({ value: x.id, label: x.title[lang].split(' ').at(-1)! }))]} /></div>
          <div className="grid gap-4 md:grid-cols-2">{VOICES.filter((v) => about === 'all' || v.room === about).map((v) => <GlassTestimonial key={v.id} lang={v.lang} name={v.name} description={v.d} rating={v.r} lines={2} href={`#said-${v.id}`} trailing={<GlassSoftButton size="sm" onClick={() => { setRoom(v.room); setView('rooms') }}>{ROOMS.find((x) => x.id === v.room)!.title[lang]}</GlassSoftButton>}>{v.t}</GlassTestimonial>)}</div>
          <div className="relative mt-6 overflow-hidden rounded-[20px] p-6"><img src={ROOMS[1].img} alt="" className="absolute inset-0 size-full object-cover" /><GlassTestimonial variant="glass" size="lg" name="Ines Duarte" rating={5}>Nobody has ever been so glad to see a door.</GlassTestimonial></div></>}
        {view === 'play' && <div className="grid gap-6 md:grid-cols-2"><div className="flex min-w-0 flex-col items-start gap-5"><GlassFlipClock aria-label="House time" size="sm" seconds />
          <GlassStopwatch aria-label="The game" className="w-full max-w-80" running={run} onRunningChange={(on, ms) => { say(`run ${on} ${ms > 0}`); setRun(on) }} laps={laps} onLapsChange={(l) => { say('laps ' + l.length); setLaps(l); if (l.length === 3) { setRun(false); toast.success('Out!') } }} onReset={() => { say('reset'); setHints(0); setLocked(true) }} lapName={(n) => ['Drawer', 'Dial', 'Door'][n - 1] ?? 'More'} lapLabel="Solved" />
          <GlassDownloadButton label="Certificate" filename="certificate.txt" disabled={laps.length < 3} onDownload={async ({ signal, progress }) => { for (let i = 1; i <= 10; i++) { await wait(160); signal.throwIfAborted(); progress(i / 10) } return new Blob([laps.join(' ')]) }} onDownloaded={() => say('got it')} /></div>
          <div className="relative h-96 overflow-hidden rounded-[28px]"><GlassPanel className="h-full p-5"><h2 className="font-semibold">{w.hints}</h2><ol className="mt-3 list-decimal ps-5">{['Count the birds.', 'Not the birds outside.', 'Seven.'].slice(0, hints).map((h) => <li key={h}>{h}</li>)}</ol><div className="mt-4 flex gap-2"><GlassSoftButton onClick={() => setHints((h) => Math.min(3, h + 1))}>One more hint</GlassSoftButton><GlassSoftButton onClick={() => setLocked(true)}>Put away</GlassSoftButton></div></GlassPanel>
            <GlassLockScreen inline locked={locked} onLockedChange={(l) => { say('locked ' + l); setLocked(l) }} wallpaper={ROOMS[0].img} check={async (c) => { say('code ' + c); await wait(600); if (++tries.current === 1) throw new Error('offline'); return c === '1911' }}><GlassItemGroup><GlassItem title="Game master" description={run ? 'Hints cost two minutes' : 'Start the clock first'} /></GlassItemGroup></GlassLockScreen></div></div>}
      </main>
      <GlassSheet side={lang === 'ar' ? 'left' : 'right'} open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>{w.cart}</GlassSheetTitle><GlassSheetBody>
        <GlassShoppingCart variant="bare" title={null} aria-label={w.cart} items={items} currency="EUR" labels={w.lab} onQuantityChange={(id, quantity) => setCart((c) => c.map((x) => (x.id === id ? { ...x, quantity } : x)))} onRemove={async (id) => { await wait(500); setCart((c) => c.filter((x) => x.id !== id)) }} adjustments={off ? [{ label: w.code, amount: -off }] : []} onCheckout={async () => { await wait(900); if (++pays.current === 1) { toast.error('The bank did not answer'); throw new Error('bank') } setBooked(cart.map((x) => x.id)); await wait(0); setTimeout(() => { setCart([]); setOff(0); setOpen(false); setView('play') }, 1200) }}>
          <form className="flex items-end gap-2" onSubmit={(e) => { e.preventDefault(); if (code === 'NINE') setOff(9); else toast.error('No such code') }}><GlassField name="code" className="min-w-0 flex-1"><GlassFieldLabel>{w.code}</GlassFieldLabel><GlassInput value={code} onValueChange={setCode} className="w-full" /></GlassField><GlassSoftButton size="lg" type="submit">OK</GlassSoftButton></form></GlassShoppingCart></GlassSheetBody></GlassSheetContent></GlassSheet><GlassToaster /><span hidden data-testid="booked">{booked.join()}</span>
    </div>
  )
}
