import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
const w = window as any; w.said = []
const say = (s: string) => void w.said.push(s)
const wait = (ms: number, bad?: Error) => new Promise((y, n) => setTimeout(() => (bad ? n(bad) : y(0)), ms))
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg>
const ways = (extra?: any) => (
  <>
    <GlassSignInButton value="email" icon={<I />}>Continue with email</GlassSignInButton>
    <GlassSignInButton value="passkey" icon={<I />}>Continue with a passkey</GlassSignInButton>
    <GlassSignInButton value="work" icon={<I />} asChild><a href="#work">Continue with work</a></GlassSignInButton>
    {extra}
  </>
)
export const Sign = () => {
  const [last, setLast] = useState<string | null>(null); const [error, setError] = useState('')
  return (
    <form data-form="" onSubmit={(e) => { e.preventDefault(); say('submit') }} className="mx-auto max-w-sm p-6">
      <GlassInput aria-label="Mail" name="mail" />
      <GlassSignInButtons last={last} error={error} onSignIn={async (way) => { say(way); setError(''); await wait(400, way === 'passkey' ? new Error('no') : undefined); setLast(way); if (way === 'email') setError('Mail is off today.') }}>{ways()}</GlassSignInButtons>
      <button type="reset">reset</button>
    </form>
  )
}
/** Next to each other for a look. */
export const Look = () => (
  <div className="grid gap-4 p-4 md:grid-cols-3">
    <div className="flex flex-col gap-4">
      <GlassSignInButtons variant="glass" last="email" error="That did not work.">{ways()}</GlassSignInButtons>
      <GlassSignInButtons variant="glass" layout="row" size="md" pending="a"><GlassSignInButton value="a" icon={<I />}>One</GlassSignInButton><GlassSignInButton value="b" icon={<I />}>Two</GlassSignInButton><GlassSignInButton value="c">Three</GlassSignInButton></GlassSignInButtons>
      <GlassButton size="lg">A button</GlassButton>
      <GlassCard className="p-4"><GlassSignInButtons last="passkey" size="md">{ways()}</GlassSignInButtons></GlassCard>
    </div>
    <GlassResultPage kind="error" className="py-6" title="Nothing was paid" details={<GlassDescriptionList><GlassDescriptionItem label="Booking" copy>WF-20931</GlassDescriptionItem></GlassDescriptionList>} actions={<><GlassResultPageAction>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet">Help</GlassResultPageAction></>}>Your bank said no.</GlassResultPage>
    <div className="flex flex-col gap-4"><Steps /><Steps variant="glass" readOnly /></div>
  </div>
)
export const Steps = (props: any) => {
  const [value, set] = useState<string[]>(['home'])
  w.done = (v: string) => set((x) => [...x, v])
  return <GlassOnboardingChecklist title="Get ready to travel" doneTitle="Off you go" value={value} onValueChange={(v: string[]) => { say(v.join('+')); setTimeout(() => set(v), 300) }} onDismiss={() => say('dismiss')}
    steps={[{ value: 'home', label: 'Say where you start', description: 'So that we know your station.' }, { value: 'friends', label: 'Bring your friends', description: 'They see the plan.', action: <Invite /> }, { value: 'pay', label: 'Pay', description: 'By card', action: <GlassSoftButton asChild><a href="#pay">Go</a></GlassSoftButton> }, { value: 'pack', label: 'Pack' }]} {...props} />
}
/** Its button opens a dialog, and what is done there makes the step done. */
const Invite = () => {
  const [open, setOpen] = useState(false)
  return (
    <>
      <GlassSoftButton onClick={() => setOpen(true)}>Invite</GlassSoftButton>
      <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Whom?</GlassDialogTitle><GlassInput aria-label="Who" /><GlassButton onClick={() => { w.done('friends'); setOpen(false) }}>Send invite</GlassButton></GlassDialogContent></GlassDialog>
    </>
  )
}
/** A form whose place the result takes, in a dialog too. */
const Order = ({ size }: { size?: 'md' }) => {
  const [at, set] = useState<'form' | 'pending' | 'done' | 'error'>('form'); const [n, setN] = useState(0)
  if (at === 'form') return <GlassForm onSubmit={async (d: any) => { await wait(200); setN((x) => x + 1); set('pending') }}><GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required /></GlassField><GlassFormSubmit>Order</GlassFormSubmit></GlassForm>
  return <GlassResultPage size={size} autoFocus kind={at} title={at === 'pending' ? 'Waiting for your bank' : at === 'error' ? 'Nothing was paid' : 'You are going'} actions={at === 'error' ? <><GlassResultPageAction onClick={() => { set('pending') }}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => set('form')}>Change it</GlassResultPageAction></> : at === 'done' ? <GlassResultPageAction asChild><a href="#trips">To my trips</a></GlassResultPageAction> : undefined} details={at === 'done' && <GlassDescriptionList variant={size ? 'bare' : undefined}><GlassDescriptionItem label="Booking">1</GlassDescriptionItem></GlassDescriptionList>}><Next go={at === 'pending'} to={() => set(n === 1 && !w.once ? ((w.once = 1), 'error') : 'done')} /></GlassResultPage>
}
const Next = ({ go, to }: any) => { useEffect(() => { if (go) { const t = setTimeout(to, 500); return () => clearTimeout(t) } }, [go]); return <>words</> }
export const Page = () => <div className="p-6"><div className="h-[300px]" /><Order /></div>
export const Dial = () => <div className="p-6"><GlassDialog><GlassDialogTrigger>Book</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Book it</GlassDialogTitle><Order size="md" /><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog></div>
