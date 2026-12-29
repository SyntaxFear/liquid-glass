// XY Pad: (computer) a wedding photographer grades a picture with warmth and tint, with presets beside it; (phone) a DJ in a sheet; (developer) the pad and two Number Inputs on one state, an Undo.
// Result Page: (computer) a teacher who books a museum tour in a dialog; (phone) a buyer whose bank takes its time; (developer) a form, its result and "Book another" in one place.
// Gauge: (computer) a brewer watches a kettle and changes from Celsius to Fahrenheit; (phone) a driver looks at tyre pressures two in a row; (developer) readings polled each second, some missing.
// Sign-in: (computer) a customer who closes the passkey window and takes the mail; (phone) a guest in a sheet; (developer) mail opens a field of its own in the same place.
// Card Stack: (computer) a student learns words and turns the cards; (phone) someone swipes flats, likes one; (developer) a quiz with a choice on each card, and the result at the end.
import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

export function Grade() {
  const [look, setLook] = useState({ x: 0, y: 0 })
  const [past, setPast] = useState([{ x: 0, y: 0 }])
  const put = (next: { x: number; y: number }) => { setLook(next); setPast((all) => [...all, next]) }
  return (
    <GlassPanel className="flex w-full max-w-md flex-col gap-4 p-5">
      <GlassXYPad aria-label="Colour" className="w-full" value={look} onValueChange={setLook} onValueCommit={(next) => { say(next); setPast((all) => [...all, next]) }} x={{ label: 'Warmth', min: -100, max: 100 }} y={{ label: 'Tint', min: -50, max: 50, step: 0.5 }} />
      <div className="flex gap-2"><GlassNumberInput aria-label="Warmth" min={-100} max={100} value={look.x} onValueChange={(x) => put({ ...look, x: x ?? 0 })} /><GlassNumberInput aria-label="Tint" min={-50} max={50} step={0.5} value={look.y} onValueChange={(y) => put({ ...look, y: y ?? 0 })} /></div>
      <div className="flex gap-2"><GlassButton onClick={() => put({ x: 60, y: -10 })}>Evening</GlassButton><GlassButton disabled={past.length < 2} onClick={() => { const rest = past.slice(0, -1); setPast(rest); setLook(rest.at(-1)!) }}>Undo</GlassButton></div>
      <p data-look="">{look.x} {look.y} {past.length}</p>
    </GlassPanel>
  )
}
export function Dj() { return <div><GlassSheet><GlassSheetTrigger>Filter</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Filter</GlassSheetTitle><GlassSheetBody>{Array.from({ length: 6 }, (_, i) => <p key={i} className="py-3">Line {i}</p>)}<GlassXYPad aria-label="Filter" className="w-full" x={{ label: 'Cutoff', min: 20, max: 20000, format: (n) => `${n} Hz` }} y={{ label: 'Resonance', max: 1, step: 0.01 }} onValueCommit={say} />{Array.from({ length: 6 }, (_, i) => <p key={i} className="py-3">Line {i}</p>)}</GlassSheetBody></GlassSheetContent></GlassSheet></div> }

export function Tour() {
  const [step, setStep] = useState<'form' | 'pending' | 'done' | 'error'>('form')
  const [n, setN] = useState(0)
  return (
    <GlassDialog>
      <GlassDialogTrigger>Book a tour</GlassDialogTrigger>
      <GlassDialogContent>
        {step === 'form' ? (
          <form className="flex flex-col gap-4" onSubmit={async (event) => { event.preventDefault(); setStep('pending'); await wait(700); setN(n + 1); setStep(n === 0 ? 'error' : 'done') }}>
            <GlassDialogTitle>Book a tour</GlassDialogTitle>
            <GlassField name="mail"><GlassFieldLabel>Mail</GlassFieldLabel><GlassInput required defaultValue="a.very.long.name.of.a.teacher@the-municipal-school-of-kutaisi.example.org" className="w-full" /></GlassField>
            <GlassButton type="submit">Book</GlassButton>
          </form>
        ) : (
          <GlassResultPage autoFocus size="md" kind={step} title={{ pending: 'One moment', done: 'You are booked', error: 'The tour is full' }[step]}
            details={step === 'done' && <GlassDescriptionList variant="bare"><GlassDescriptionItem label="Booking" copy>MU-2041</GlassDescriptionItem></GlassDescriptionList>}
            actions={step !== 'pending' && <><GlassResultPageAction onClick={() => setStep('form')}>{step === 'done' ? 'Book another' : 'Choose another day'}</GlassResultPageAction><GlassResultPageAction variant="quiet" asChild><a href="#tours">All tours</a></GlassResultPageAction></>}>
            {step === 'done' ? 'We wrote to a.very.long.name.of.a.teacher@the-municipal-school-of-kutaisi.example.org.' : step === 'error' ? 'Nothing was booked.' : 'We ask the museum.'}
          </GlassResultPage>
        )}
      </GlassDialogContent>
    </GlassDialog>
  )
}
export function Bank() {
  const [paid, set] = useState(false)
  useEffect(() => { const t = setTimeout(set, 1500, true); return () => clearTimeout(t) }, [])
  return <GlassResultPage kind={paid ? 'done' : 'pending'} title={paid ? 'Paid. It is on its way' : 'Waiting for your bank'} details={<GlassDescriptionList><GlassDescriptionItem label="Order" copy>7731</GlassDescriptionItem><GlassDescriptionItem label="Sum">€ 84.20</GlassDescriptionItem></GlassDescriptionList>} actions={<><GlassResultPageAction asChild><a href="#order">See the order and follow the parcel</a></GlassResultPageAction><GlassResultPageAction variant="quiet">Go on shopping</GlassResultPageAction></>}>{paid ? 'The receipt is in your mail.' : 'You can close this page.'}</GlassResultPage>
}

export function Kettle() {
  const [far, setFar] = useState(false)
  const [t, setT] = useState<number | null>(62)
  useEffect(() => { let i = 0; const all = [64, 66, null, 69, 71, 78, 99, 104]; const t = setInterval(() => setT(all[i++ % all.length]), 450); return () => clearInterval(t) }, [])
  const at = (c: number) => (far ? (c * 9) / 5 + 32 : c)
  return (
    <div className="flex flex-col items-center gap-4">
      <GlassGauge size="lg" label="Kettle" value={t === null ? null : at(t)} min={at(0)} max={at(100)} target={at(72)} showRange format={(v) => `${Math.round(v)}°${far ? 'F' : 'C'}`} zones={[{ from: at(0), label: 'Cold' }, { from: at(66), label: 'Mash', tone: 'green' }, { from: at(80), label: 'Too hot', tone: 'red' }]} />
      <GlassButton onClick={() => setFar(!far)}>{far ? 'Celsius' : 'Fahrenheit'}</GlassButton>
      <GlassPanel className="grid w-full max-w-xs grid-cols-2 justify-items-center gap-4 p-4">{[['Front left', 2.3], ['Front right', 2.35], ['Rear left', 1.8], ['Rear right', 2.4]].map(([name, v]) => <GlassGauge key={name} label={name} value={v as number} min={0} max={3.5} format={(n) => `${n.toFixed(2)} bar`} />)}</GlassPanel>
      <GlassGauge label="Air" min={950} max={1050} value={1013} format={(v) => `${v} hPa`} showRange />
    </div>
  )
}

export function Door() {
  const [mail, setMail] = useState(false)
  const [open, setOpen] = useState(false)
  const [who, setWho] = useState('')
  const n = useRef(0)
  return (
    <GlassSheet open={open} onOpenChange={setOpen}>
      <GlassSheetTrigger>Sign in</GlassSheetTrigger><p data-who="">{who}</p>
      <GlassSheetContent>
        <GlassSheetTitle>Welcome</GlassSheetTitle>
        {mail ? (
          <form className="flex flex-col gap-3" onSubmit={(event) => { event.preventDefault(); setOpen(false); setWho('mail') }}><GlassInput autoFocus aria-label="Mail" type="email" className="w-full" /><GlassButton type="submit">Send me a link</GlassButton><GlassButton onClick={() => setMail(false)}>Other ways</GlassButton></form>
        ) : (
          <GlassSignInButtons last="mail" errorLabel={(error) => (error instanceof Error && /Abort|NotAllowed/.test(error.name) ? null : 'That did not work. Try again.')} onSignIn={async (way) => { say(way); if (way === 'mail') return setMail(true); await wait(500); if (way === 'key') { if (n.current++ === 0) throw new DOMException('closed', 'NotAllowedError'); throw new Error('no') } setOpen(false); setWho(way) }}>
            <GlassSignInButton value="key" icon={<b>K</b>}>Continue with a passkey</GlassSignInButton><GlassSignInButton value="mail" icon={<b>@</b>}>Continue with mail</GlassSignInButton><GlassSignInButton value="shop" icon={<b>S</b>}>Continue with the shop</GlassSignInButton>
          </GlassSignInButtons>
        )}
      </GlassSheetContent>
    </GlassSheet>
  )
}

const VOCAB = [['ship', 'გემი'], ['bread', 'პური'], ['window', 'ფანჯარა'], ['snow', 'თოვლი']]
export function Vocab() { return <GlassCardStack variant="bare" aria-label="Words" className="h-56 max-w-72">{VOCAB.map(([en, ka]) => <GlassFlipCard key={en} className="h-full w-full" front={en} back={ka} />)}</GlassCardStack> }
export function Flats() {
  const [liked, setLiked] = useState<string[]>([])
  return <div><p data-liked="">{liked.join()}</p><GlassCardStack aria-label="Flats" className="h-72 w-full" onValueChange={say}>{['Vake', 'Saburtalo', 'Sololaki', 'Gldani'].map((name) => <article key={name} className="flex h-full flex-col"><h3>{name}</h3><p>Three rooms and a balcony over the yard.</p><div className="mt-auto flex gap-2"><GlassLikeButton aria-label={`Like ${name}`} pressed={liked.includes(name)} onPressedChange={(on) => setLiked((all) => (on ? [...all, name] : all.filter((one) => one !== name)))} /><a href={`#${name}`}>See it</a></div></article>)}</GlassCardStack></div>
}
export function Quiz() {
  const [answers, set] = useState<Record<number, string>>({})
  const [at, setAt] = useState(0)
  const done = Object.keys(answers).length === 3 && at === 3
  return <div><GlassCardStack aria-label="Quiz" className="h-80 max-w-80" value={at} onValueChange={setAt}>{[...['Which river?', 'Which year?', 'Which king?'].map((ask, i) => <div key={i} className="flex flex-col gap-3"><h3>{ask}</h3><RadioGroup aria-label={ask} value={answers[i] ?? ''} onChange={(value) => set((all) => ({ ...all, [i]: value }))} options={['a', 'b', 'c'].map((value) => ({ value, label: `Answer ${value}` }))} /><GlassInput aria-label={`Why ${i}`} /></div>), <p key="end">{done ? 'All answered' : 'Some are missing'}</p>]}</GlassCardStack><GlassButton onClick={() => setAt(at + 1)}>Skip</GlassButton><p data-a="">{JSON.stringify(answers)}</p></div>
}
