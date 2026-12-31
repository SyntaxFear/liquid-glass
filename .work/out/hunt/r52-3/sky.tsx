// A planetarium's site: what is on, stories from the dome, tonight's sky, seats, the bag, signing in.
import { useEffect, useMemo, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Compass01Icon, UserIcon, AlarmClockIcon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = <T,>(ms: number, v?: T) => new Promise<T>((r) => setTimeout(r, ms, v as T))
const pic = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${a}" d="M0 0h90v160H0z"/><circle cx="45" cy="70" r="24" fill="${b}"/><path fill="#fff" d="M14 22h2v2h-2zM40 12h2v2h-2zM70 30h2v2h-2z"/></svg>`)}`
const SHOWS = [
  { id: 'saturn', name: 'Rings of Saturn', at: '2026-10-16T17:00Z', price: 14, c: ['#26406b', '#f0b429'] },
  { id: 'dust', name: 'Star dust', at: '2026-10-16T19:30Z', price: 12, c: ['#3b1d4d', '#ef8a4c'] },
  { id: 'night', name: 'One polar night', at: '2026-10-17T18:15Z', price: 16, c: ['#0f3d3a', '#cfe3d6'] },
]
const PEOPLE = [
  { id: 'nino', name: 'Nino', src: pic('#26406b', '#fff'), stories: [{ id: 'n1', src: pic('#26406b', '#f0b429'), alt: 'Saturn over the dome', caption: 'Tonight at nine', when: '2h' }, { id: 'n2', src: pic('#111', '#f4f4f4'), alt: 'The full moon' }] },
  { id: 'otto', name: 'Otto', src: pic('#0f3d3a', '#fff'), stories: [{ id: 'o1', src: pic('#0f3d3a', '#cfe3d6'), alt: 'Green light in the north', caption: 'Seen from Oslo' }] },
]
const ROWS = ['A', 'B', 'C', 'D'].map((r, i) => ({ label: r, gap: i === 2, seats: [...[1, 2, 3].map((n) => ({ id: `${r}${n}`, tier: i < 1 ? 'pillow' : 'seat' })), null, ...[4, 5, 6].map((n) => ({ id: `${r}${n}`, tier: i < 1 ? 'pillow' : 'seat' }))] }))
const TIERS = [{ id: 'pillow', label: 'Pillow', price: '+$6', tone: 'orange' as const }, { id: 'seat', label: 'Seat', price: 'no more' }]
const time = (at: string) => new Intl.DateTimeFormat('en', { timeZone: 'Asia/Tbilisi', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(at))

type Page = 'home' | 'seats' | 'visit'
export function Sky() {
  const [page, setPage] = useState<Page>('home')
  const [show, setShow] = useState('saturn')
  const [seats, setSeats] = useState<Record<string, string[]>>({})
  const [taken, setTaken] = useState<string[]>([])
  const [bag, setBag] = useState<(GlassShoppingCartItem & { show?: string; seats?: string[] })[]>([])
  const [bagOpen, setBagOpen] = useState(false)
  const [sign, setSign] = useState(false)
  const [user, setUser] = useState<string | null>(null)
  const [last, setLast] = useState<string | null>(null)
  const [tries, setTries] = useState(0)
  const [seen, setSeen] = useState<string[]>([])
  const [code, setCode] = useState('')
  const [off, setOff] = useState(false)
  const [wrong, setWrong] = useState(false)
  const s = SHOWS.find((x) => x.id === show)!
  const mine = seats[show] ?? []
  useEffect(() => { w().take = (id: string) => setTaken((t) => [...t, id]) }, [])
  useEffect(() => { setTaken([]); let on = true; later(600).then(() => on && setTaken(show === 'dust' ? ['B2', 'B3'] : ['A3', 'A4', 'C5'])); return () => { on = false } }, [show])
  useEffect(() => { scrollTo(0, 0) }, [page])
  const people = useMemo(() => PEOPLE.map((p) => ({ ...p, stories: p.stories.map((x) => ({ ...x, seen: seen.includes(x.id) })) })), [seen])
  const sum = bag.reduce((n, i) => n + (i.price ?? 0) * (i.quantity ?? 1), 0)
  const go = (p: Page) => (e: any) => { e.preventDefault(); setPage(p) }
  const cost = (ids: string[]) => s.price + (ids.some((i) => i[0] === 'A') ? 6 : 0)
  const put = () => {
    setBag((b) => [...b.filter((i) => i.id !== `seat-${show}`), { id: `seat-${show}`, title: s.name, description: `${time(s.at)}, ${mine.join(', ')}`, price: cost(mine), quantity: mine.length, min: mine.length, max: mine.length }])
    setBagOpen(true)
  }
  const pay = async () => {
    if (!user) { setBagOpen(false); setSign(true); return }
    await later(700)
    if (tries === 0) { setTries(1); throw new Error('card') }
    later(900).then(() => { setBag([]); setSeats({}); setBagOpen(false); toast.success('See you under the dome') })
  }
  return (
    <div className="flex min-h-dvh flex-col bg-stage text-neutral-900 dark:text-white">
      <GlassToaster />
      <GlassNavbar>
        <GlassNavbarBrand href="#" onClick={go('home')}><HugeiconsIcon icon={Compass01Icon} strokeWidth={2} />Zenith</GlassNavbarBrand>
        <GlassNavbarLinks aria-label="Zenith">
          <GlassNavbarLink href="#" current={page === 'home'} onClick={go('home')}>Tonight</GlassNavbarLink>
          <GlassNavbarLink href="#" current={page === 'seats'} onClick={go('seats')}>Seats</GlassNavbarLink>
          <GlassNavbarLink href="#" current={page === 'visit'} onClick={go('visit')}>Visit</GlassNavbarLink>
        </GlassNavbarLinks>
        <GlassNavbarActions>
          <GlassThemeSwitcher compact variant="plain" />
          <GlassNavbarAction onClick={() => setBagOpen(true)}>Bag {bag.length || ''}</GlassNavbarAction>
        </GlassNavbarActions>
      </GlassNavbar>
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6">
        {page === 'home' && <>
          <GlassStoryViewer people={people} onSeen={(x, p) => { log('seen', p.id, x.id); setSeen((a) => [...a, x.id]) }} onOpenChange={(o, d) => log('story', o, d.reason)} actions={(p) => <GlassButton size="lg" onClick={() => { log('go', p.id); setShow(p.id === 'otto' ? 'night' : 'saturn'); setPage('seats') }}>Seats</GlassButton>} />
          <div className="grid gap-5 md:grid-cols-3">
            {SHOWS.map((x) => (
              <a key={x.id} href={`#${x.id}`} className="block rounded-[28px]" onClick={(e) => { e.preventDefault(); setShow(x.id); setPage('seats') }}>
                <GlassTiltCard variant="bare" className="relative h-64 overflow-hidden rounded-[28px] p-5 text-white" style={{ background: x.c[0] }}>
                  <GlassTiltLayer depth={-20} className="absolute -inset-6"><div className="absolute top-14 left-1/2 size-28 rounded-full" style={{ background: x.c[1] }} /></GlassTiltLayer>
                  <GlassTiltLayer depth={40} className="relative"><h2 className="text-xl font-semibold">{x.name}</h2><p>{time(x.at)}</p></GlassTiltLayer>
                </GlassTiltCard>
              </a>
            ))}
          </div>
        </>}
        {page === 'seats' && <>
          <GlassPageHeader className="top-20" title={s.name} description={`${time(s.at)} in the dome`} back={<GlassPageHeaderBack asChild><button type="button" onClick={() => setPage('home')}>Tonight</button></GlassPageHeaderBack>} actions={<GlassSoftButton size="lg" iconOnly aria-label="Remind me" onClick={() => toast('We will remind you')}><HugeiconsIcon icon={AlarmClockIcon} /></GlassSoftButton>}>
            <GlassTabs aria-label="Show" value={show} onValueChange={setShow} options={SHOWS.map((x) => ({ value: x.id, label: x.name.split(' ').pop()! }))} />
          </GlassPageHeader>
          <div className="grid items-start gap-6 md:grid-cols-[1fr_auto]">
            <GlassPanel className="flex flex-col gap-5 p-5">
              <GlassSeatPicker key={show} aria-label="Seats" stage="Projector" rows={ROWS} tiers={TIERS} taken={taken} max={4} value={mine} onValueChange={(v) => { log('seats', v); setSeats((a) => ({ ...a, [show]: v })) }} />
              <p data-testid="sum">{mine.length ? `${mine.length} for $${cost(mine) * mine.length}` : 'No seat yet'}</p>
              <GlassSoftButton size="lg" variant="solid" disabled={!mine.length} onClick={put}>Put in the bag</GlassSoftButton>
            </GlassPanel>
            <GlassAnalogClock at={s.at} timeZone="Asia/Tbilisi" label={time(s.at)} className="mx-auto w-44" />
          </div>
          <div className="h-[500px]"><p>Doors open twenty minutes before.</p></div>
        </>}
        {page === 'visit' && <>
          <GlassPageHeader sticky={false} title="Visit" description="Open from noon, but on Mondays." actions={user ? <GlassSoftButton size="lg" onClick={() => setUser(null)}>Sign out {user}</GlassSoftButton> : <GlassSoftButton size="lg" onClick={() => setSign(true)}>Sign in</GlassSoftButton>} />
          <div className="flex flex-wrap gap-6"><GlassAnalogClock seconds label="Here" timeZone="Asia/Tbilisi" size="md" /><GlassAnalogClock label="The south dome" timeZone="America/Santiago" size="md" /></div>
        </>}
      </main>
      <GlassFooter className="mt-auto">
        <GlassFooterBrand href="#" onClick={go('home')} description="A dome, 212 seats and the whole sky."><HugeiconsIcon icon={Compass01Icon} /> Zenith</GlassFooterBrand>
        <GlassFooterLinks>
          <GlassFooterGroup title="See" defaultOpen>{SHOWS.map((x) => <GlassFooterLink key={x.id} href="#" current={page === 'seats' && show === x.id} onClick={(e) => { e.preventDefault(); setShow(x.id); setPage('seats') }}>{x.name}</GlassFooterLink>)}</GlassFooterGroup>
          <GlassFooterGroup title="House"><GlassFooterLink href="#" current={page === 'visit'} onClick={go('visit')}>Visit</GlassFooterLink><GlassFooterLink asChild><button type="button" onClick={() => setSign(true)}>Members</button></GlassFooterLink></GlassFooterGroup>
        </GlassFooterLinks>
        <GlassFooterEnd>© 2026 Zenith <GlassFooterLink href="#terms">Terms</GlassFooterLink><GlassFooterActions><GlassThemeSwitcher size="sm" /></GlassFooterActions></GlassFooterEnd>
      </GlassFooter>
      <GlassSheet side="right" open={bagOpen} onOpenChange={setBagOpen}>
        <GlassSheetContent initialFocus="content">
          <GlassSheetTitle>Your bag</GlassSheetTitle>
          <GlassSheetBody>
            <GlassShoppingCart variant="bare" title={null} aria-label="Bag" items={bag} onQuantityChange={(id, quantity) => { log('q', id, quantity); setBag((b) => b.map((i) => (i.id === id ? { ...i, quantity } : i))) }}
              onRemove={async (id) => { log('remove', id); await later(300); setBag((b) => b.filter((i) => i.id !== id)) }}
              adjustments={off ? [{ label: 'Member', amount: -sum / 10 }] : []} onCheckout={pay} empty={<div className="py-6 text-center"><p>Nothing in it yet</p><GlassSoftButton onClick={() => { setBagOpen(false); setPage('seats') }}>Choose seats</GlassSoftButton></div>}>
              <GlassInputGroup variant="soft" className="w-full"><GlassInputGroupInput aria-label="Code" value={code} onValueChange={(v) => { setCode(v); setWrong(false) }} aria-invalid={wrong || undefined} /><GlassInputGroupButton onClick={() => { const ok = code === 'STAR'; setOff(ok); setWrong(!ok) }}>Apply</GlassInputGroupButton></GlassInputGroup>
              <GlassSoftButton onClick={() => setBag((b) => [...b.filter((i) => i.id !== 'poster'), { id: 'poster', title: 'Star map', description: 'Paper, 50 × 70', price: 9.5, quantity: 1, max: 3 }])}>Add a star map</GlassSoftButton>
            </GlassShoppingCart>
          </GlassSheetBody>
        </GlassSheetContent>
      </GlassSheet>
      <GlassDialog open={sign} onOpenChange={setSign}>
        <GlassDialogContent><GlassDialogTitle>Sign in</GlassDialogTitle><GlassDialogDescription>So that your seats find you.</GlassDialogDescription>
          <GlassSignInButtons last={last} onSignIn={async (way) => { log('sign', way); await later(600); if (way === 'passkey') throw new DOMException('no', 'NotAllowedError'); if (way === 'mail') throw new DOMException('x', 'AbortError'); setLast(way); setUser('Mia'); setSign(false); toast('Hello, Mia'); if (bag.length) setBagOpen(true) }}>
            <GlassSignInButton value="mail" icon={<HugeiconsIcon icon={AlarmClockIcon} />}>Continue with email</GlassSignInButton>
            <GlassSignInButton value="passkey" icon={<HugeiconsIcon icon={UserIcon} />}>Continue with a passkey</GlassSignInButton>
            <GlassSignInButton value="card" icon={<HugeiconsIcon icon={Compass01Icon} />}>Continue with the member card</GlassSignInButton>
          </GlassSignInButtons>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
