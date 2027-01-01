// A ski resort: the mountain today, a pass for the season, and the pass in one's hand.
import { useEffect, useState } from 'react'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
const hill = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="700" viewBox="0 0 120 70"><path fill="#9fd0f0" d="M0 0h120v70H0z"/><path fill="#fff" d="m0 60 30-40 14 16 24-32 52 60v10H0z"/><path fill="#c9dbe8" d="m68 4 52 60H92zM30 20l14 16-6 24z"/><path stroke="#333" stroke-width=".5" fill="none" d="M20 60 66 8M50 64l40-34"/></svg>')}`
type Lift = { id: string; name: string; x: number; y: number; open: boolean; wait: number }
const LIFTS: Lift[] = [{ id: 'eagle', name: 'Eagle', x: 55, y: 12, open: true, wait: 4 }, { id: 'lake', name: 'Lake', x: 74, y: 44, open: true, wait: 12 }, { id: 'fir', name: 'Fir', x: 17, y: 85, open: false, wait: 0 }]
type Pass = { number: string; from: string; name: string }
export function App() {
  const [page, setPage] = useState<'today' | 'pass' | 'mine'>('today'), [lifts, setLifts] = useState(LIFTS), [open, setOpen] = useState<string | null>(null), [snow, setSnow] = useState<number[]>([])
  const [who, setWho] = useState<string | null>(null), [asking, setAsking] = useState(false), [pass, setPass] = useState<Pass | null>(null), [used, setUsed] = useState<'valid' | 'used' | 'cancelled'>('valid'), [share, setShare] = useState<null | 'pass' | string>(null), [look, setLook] = useState<'plain' | 'glass'>('plain'), [cancel, setCancel] = useState(false)
  useEffect(() => { const t = setTimeout(() => setSnow([40, 42, 42, 55, 80, 78, 90]), 900); return () => clearTimeout(t) }, [])
  useEffect(() => { const t = setInterval(() => setLifts((l) => l.map((x) => (x.open ? { ...x, wait: (x.wait % 15) + 1 } : x))), 4000); return () => clearInterval(t) }, [])
  const go = (p: typeof page) => { setPage(p); window.scrollTo(0, 0) }
  const shared = lifts.find((l) => l.id === share)
  return (
    <div className="min-h-dvh text-neutral-900 dark:text-white">
      <GlassNavbar><GlassNavbarBrand href="#t" onClick={(e: any) => { e.preventDefault(); go('today') }}>Stormfjell</GlassNavbarBrand><GlassNavbarLinks>{(['today', 'pass', 'mine'] as const).map((p) => <GlassNavbarLink key={p} href={'#' + p} current={page === p} onClick={(e: any) => { e.preventDefault(); go(p) }}>{{ today: 'Today', pass: 'Buy a pass', mine: 'My pass' }[p]}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction variant={who ? 'quiet' : 'solid'} onClick={() => (who ? (setWho(null), toast('Signed out')) : setAsking(true))}>{who ? 'Sign out' : 'Sign in'}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
      <main id="main" className="mx-auto flex max-w-4xl flex-col gap-6 py-6">
        {page === 'today' && <><h1 className="text-3xl font-semibold">Today on the mountain</h1>
          <GlassBentoGrid>
            <GlassBentoTile across={2} down={2} title={<h2>Lifts</h2>} description={`${lifts.filter((l) => l.open).length} of 3 open`} media={<GlassHotspots aria-label="Lifts"><img src={hill} width={1200} height={700} alt="The mountain" className="h-auto w-full" />{lifts.map((l) => <GlassHotspot key={l.id} x={l.x} y={l.y} label={l.name} pulse={l.open} tint={l.open ? undefined : 0.4} open={open === l.id} onOpenChange={(o) => { say(`${l.id} ${o}`); setOpen((n) => (o ? l.id : n === l.id ? null : n)) }}><GlassPopoverTitle>{l.name}</GlassPopoverTitle><GlassPopoverDescription>{l.open ? `${l.wait} minutes to wait` : 'Closed for the wind'}</GlassPopoverDescription><div className="mt-3 flex gap-2"><GlassPopoverClose>Done</GlassPopoverClose><GlassPopoverClose variant="solid" onClick={() => setShare(l.id)}>Meet here</GlassPopoverClose></div></GlassHotspot>)}</GlassHotspots>} />
            <GlassBentoTile title={<h2>Last ride down</h2>}><div className="flex h-full items-end justify-center"><GlassAnalogClock at="2027-01-01T15:45Z" timeZone="UTC" size="md" variant="bare" aria-label="Last ride" /></div></GlassBentoTile>
            <GlassBentoTile title={<h2>Now</h2>}><div className="flex h-full items-end justify-center"><GlassAnalogClock seconds variant="bare" className="w-28" aria-label="Now" /></div></GlassBentoTile>
            <GlassBentoTile across={2} title={<h2><a href="#snow" className="after:absolute after:inset-0" onClick={(e) => { e.preventDefault(); say('snow') }}>Snow</a></h2>} description={snow.length ? `${snow.at(-1)} cm on top` : 'Measuring'}>{snow.length ? <GlassSparkline aria-label="Snow this week" area data={snow} className="h-12 w-full" /> : <div className="h-12" />}<GlassSoftButton className="relative z-2 mt-2" onClick={() => setShare('snow')}>Tell somebody</GlassSoftButton></GlassBentoTile>
          </GlassBentoGrid>
          <ul className="flex flex-wrap gap-2">{lifts.map((l) => <li key={l.id}><GlassButton size="sm" onClick={() => setOpen(l.id)}><GlassStatusDot tone={l.open ? 'green' : 'red'} /> {l.name}</GlassButton></li>)}</ul></>}
        {page === 'pass' && <div className="mx-auto w-full max-w-md"><h1 className="mb-4 text-3xl font-semibold">A pass for the season</h1>
          {!who ? <GlassPanel className="p-6"><p className="mb-4 text-center text-sm opacity-70">Sign in first, so that it is yours.</p><SignIn onDone={setWho} /></GlassPanel>
            : <GlassForm onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(900); if (v.card === '12345678') return { card: 'This card is another person’s.' }; setPass({ number: v.card, from: v.from, name: v.name }); setUsed('valid'); setTimeout(() => go('mine'), 700) }}>
              <GlassField name="name"><GlassFieldLabel>Name on it</GlassFieldLabel><GlassInput required defaultValue={who} className="w-full" /><GlassFieldError match="valueMissing">Whose is it?</GlassFieldError></GlassField>
              <GlassField name="card"><GlassFieldLabel>Number of your key card</GlassFieldLabel><GlassMaskedInput required mask="SF-####-####" className="w-full" /><GlassFieldHint>On the back. None? Ask at the till.</GlassFieldHint><GlassFieldError match="valueMissing">Enter the number.</GlassFieldError><GlassFieldError match="customError">It has eight digits.</GlassFieldError></GlassField>
              <GlassField name="from"><GlassFieldLabel>From</GlassFieldLabel><GlassMonthPicker required today="2027-01-01" min="2027-01" max="2027-05" className="w-full" /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError></GlassField>
              <div className="flex items-center gap-4"><GlassFormMessage sent="It is yours." className="ps-4" /><GlassFormSubmit pendingLabel="Buying" successLabel="Bought" className="ms-auto">Buy for €420</GlassFormSubmit></div></GlassForm>}</div>}
        {page === 'mine' && <div className="mx-auto flex w-full max-w-lg flex-col gap-5"><div className="flex items-center gap-3"><h1 className="flex-1 text-3xl font-semibold">My pass</h1><GlassTabs size="sm" aria-label="Look" value={look} onValueChange={setLook} options={[{ value: 'plain', label: 'Plain' }, { value: 'glass', label: 'Glass' }]} /></div>
          {pass ? <><div className={look === 'glass' ? 'rounded-3xl bg-[#2b7a99] p-4' : ''}><GlassTicket variant={look} title="Season pass" description="All lifts" details={[{ label: 'Name', value: pass.name }, { label: 'From', value: pass.from }, { label: 'Card', value: pass.number.slice(0, 4) }]} code={`https://storm.example/p/${pass.number}`} number={`SF-${pass.number}`} status={used}><div className="flex flex-wrap gap-2"><GlassSoftButton onClick={() => setShare('pass')}>Share</GlassSoftButton><GlassSoftButton disabled={used !== 'valid'} onClick={() => setCancel(true)}>Give it back</GlassSoftButton></div></GlassTicket></div>
            <GlassButton className="self-start" onClick={() => setUsed((u) => (u === 'valid' ? 'used' : 'valid'))}>{used === 'valid' ? 'Go through the gate' : 'Come out again'}</GlassButton></> : <GlassEmptyState title="No pass yet" description="It is here once you have bought it."><GlassButton onClick={() => go('pass')}>Buy one</GlassButton></GlassEmptyState>}</div>}
      </main>
      <GlassDialog open={asking} onOpenChange={setAsking}><GlassDialogContent><GlassDialogTitle>Sign in</GlassDialogTitle><div className="mt-4"><SignIn onDone={(w) => { setWho(w); setAsking(false); toast(`Hello ${w}`) }} /></div></GlassDialogContent></GlassDialog>
      <GlassDialog alert open={cancel} onOpenChange={setCancel}><GlassDialogContent><GlassDialogTitle>Give it back?</GlassDialogTitle><GlassDialogDescription>You get €380.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="solid" action={async () => { await wait(600); setUsed('cancelled') }}>Give back</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassShareSheet open={!!share} onOpenChange={(o) => { say('share ' + o); if (!o) setShare(null) }}><GlassShareSheetContent title={share === 'pass' ? 'Season pass' : share === 'snow' ? 'Snow today' : shared ? `At ${shared.name}` : 'Share'} description={shared ? `${shared.wait} minutes to wait` : undefined} url={`/s/${share}`} image={hill}>
        <GlassShareSheetRow label="People">{['Nils Aas', 'Kari Moe', 'Tor Lie', 'Eva Strand', 'Jon Bakke', 'Liv Haug', 'Per Dahl'].map((n, i) => <GlassShareSheetTarget key={n} label={n} shape="circle" onSelect={async () => { await wait(700); if (i === 1) throw new Error('x'); toast(`Sent to ${n}`) }} />)}</GlassShareSheetRow>
        <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => say('copied ' + t)} /><GlassShareSheetAction label="Print" icon={<I d="M7 9V4h10v5M6 18H4v-8h16v8h-2M8 15h8v5H8z" />} onSelect={() => say('print')} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
      <GlassToaster />
    </div>
  )
}
function SignIn({ onDone }: { onDone: (w: string) => void }) {
  return <GlassSignInButtons last="email" onSignIn={async (w) => { say('in ' + w); await wait(900); if (w === 'passkey') throw new Error('no'); onDone('Ola Vik') }} errorLabel="No passkey here yet. Try another way."><GlassSignInButton value="email" icon={<I d="M4 6h16v12H4zM4 7l8 6 8-6" />}>Continue with email</GlassSignInButton><GlassSignInButton value="passkey" icon={<I d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M5 20a7 7 0 0 1 14 0" />}>Continue with a passkey</GlassSignInButton><GlassSignInButton value="work" asChild><a href="#work" onClick={() => say('work link')}>Continue with work</a></GlassSignInButton></GlassSignInButtons>
}
