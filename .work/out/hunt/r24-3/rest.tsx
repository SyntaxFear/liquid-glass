import { useEffect, useRef, useState } from 'react'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const w = globalThis as any
const say = (x: any) => (w.told ??= []).push(x)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const P = (n: number) => Array.from({ length: n }, (_, i) => <p key={i} className="my-3">Paragraph {i}. Six days on foot, from Mestia to Ushguli, with a pack and a map, and a good deal of rain on the way over the pass.</p>)

// a trip's page: back within the app, edit in place, a menu, delete dialog, progress of the article
export function Trip() {
  const [page, go] = useState('trip'); const [name, set] = useState('Svaneti'); const [liked, like] = useState(false)
  if (page === 'trips') return <main className="px-4"><GlassPageHeader title="Trips" description="All of them." actions={<GlassSoftButton size="lg" onClick={() => say('new')}>New</GlassSoftButton>} /><button id="open" onClick={() => go('trip')}>Open Svaneti</button>{P(30)}</main>
  return <main className="scroll-pt-20 px-4"><GlassPageHeader title={name} description="Six days on foot, from Mestia to Ushguli." back={<GlassPageHeaderBack asChild><button type="button" onClick={() => go('trips')}>Trips</button></GlassPageHeaderBack>}
    actions={<><GlassSoftButton size="lg" onClick={() => like(!liked)}>{liked ? 'Liked' : 'Like'}</GlassSoftButton><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg" iconOnly aria-label="More">…</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => set('Svaneti in the autumn, with everybody from the office')}>Rename</GlassMenuItem></GlassMenuContent></GlassMenu></>}>
    <GlassChipGroup aria-label="Days">{['One', 'Two'].map((x) => <GlassChip key={x}>{x}</GlassChip>)}</GlassChipGroup></GlassPageHeader><GlassScrollProgress from="article" className="z-50" /><article>{P(25)}</article><footer>{P(6)}</footer></main>
}
// a filter: the list gets short while scrolled; tabs under the header
export function Filter() {
  const [t, set] = useState('all')
  return <main className="px-4"><GlassPageHeader title="Guides" actions={<GlassTabs aria-label="Which" size="sm" value={t} onValueChange={set} options={[{ value: 'all', label: 'All' }, { value: 'one', label: 'One' }]} />} /><GlassItemGroup aria-label="Guides">{Array.from({ length: t === 'all' ? 30 : 2 }, (_, i) => <GlassItem key={i} title={`Guide ${i}`} description="Georgia" />)}</GlassItemGroup><GlassScrollProgress /></main>
}
// Sign in: email opens a field, passkey fails once, then in; then the result in place of the form
export function SignIn() {
  const [way, set] = useState<string | null>(null); const [inn, setIn] = useState(false); const tries = useRef(0)
  if (inn) return <GlassResultPage autoFocus title="You are in" actions={<GlassResultPageAction onClick={() => setIn(false)}>Sign out</GlassResultPageAction>}>Welcome back.</GlassResultPage>
  return <GlassDialog><GlassDialogTrigger>Sign in</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sign in</GlassDialogTitle>{way === 'email' ? <form onSubmit={(e) => { e.preventDefault(); setIn(true) }}><GlassInput id="mail" aria-label="Email" autoFocus required type="email" /><GlassSoftButton type="button" onClick={() => set(null)}>Another way</GlassSoftButton></form> : <GlassSignInButtons last="passkey" onSignIn={async (x) => { say(x); if (x === 'email') return set('email'); await wait(400); if (!tries.current++) throw new Error('no'); setIn(true) }}><GlassSignInButton value="email">Continue with email</GlassSignInButton><GlassSignInButton value="passkey">Continue with a passkey</GlassSignInButton><GlassSignInButton value="work" asChild><a href="#work">Continue with work</a></GlassSignInButton></GlassSignInButtons>}<GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
}
// Paying: a form, pending, then done or refused, back to the form
export function Pay() {
  const [k, set] = useState<string>('form'); const n = useRef(0)
  const pay = async () => { set('pending'); await wait(500); set(n.current++ ? 'done' : 'error') }
  return <GlassCard className="max-w-md p-5">{k === 'form' ? <GlassButton id="pay" onClick={pay}>Pay</GlassButton> : <GlassResultPage size="md" autoFocus kind={k as any} title={k === 'pending' ? 'Waiting for your bank' : k === 'done' ? 'Paid' : 'Your card was refused'} details={k === 'pending' ? undefined : <GlassDescriptionList variant="bare"><GlassDescriptionItem label="Amount" copy>€ 412.00</GlassDescriptionItem></GlassDescriptionList>} actions={k === 'error' ? <><GlassResultPageAction onClick={pay}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => set('form')}>Change the card</GlassResultPageAction></> : k === 'done' ? <GlassResultPageAction onClick={() => set('form')}>Another</GlassResultPageAction> : undefined}>{k === 'pending' ? 'This takes a moment.' : k === 'done' ? 'The receipt is on its way.' : 'Nothing was paid.'}</GlassResultPage>}</GlassCard>
}
// First steps, kept by a server; an action opens a dialog whose save does the step
export function Steps() {
  const [v, set] = useState<string[]>(['home']); const [d, setD] = useState(false); const [shown, show] = useState(true)
  const save = async (x: string[]) => { say(x); await wait(200); set(x) }
  return <div className="flex flex-col gap-4 p-2"><div className="h-20" />{shown && <GlassOnboardingChecklist title="Get ready to travel" doneTitle="All set" value={v} onValueChange={save} onDismiss={() => show(false)} steps={[{ value: 'home', label: 'Say where you start', description: 'So that we know your station.' }, { value: 'friends', label: 'Bring your friends', description: 'They see the plan and can add to it.', action: <GlassSoftButton onClick={() => setD(true)}>Invite</GlassSoftButton> }, { value: 'pay', label: 'Say how you pay', description: 'Nothing is taken yet.', action: <GlassSoftButton onClick={() => save([...v, 'pay'])}>Add a card</GlassSoftButton> }, { value: 'app', label: 'Get the app' }]} />}
    <GlassDialog open={d} onOpenChange={setD}><GlassDialogContent><GlassDialogTitle>Invite</GlassDialogTitle><GlassInput aria-label="Mail" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => save([...v, 'friends'])}>Send</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}
