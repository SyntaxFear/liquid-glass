import { useState } from 'react'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassChart } from '@/components/liquid-glass/glass-chart'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel, GlassFieldError, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const say = (x: unknown) => { ((window as any).said ??= []).push(x) }
const later = (ms: number, bad?: unknown) => new Promise<void>((y, n) => setTimeout(() => (bad ? n(bad) : y()), ms))

/** Sign in by email: the press opens a second step, and Back comes back to the buttons. */
export const Steps = () => {
  const [step, setStep] = useState<'ways' | 'email'>('ways')
  const [last, setLast] = useState<string | null>(null)
  const [error, setError] = useState<string>()
  return (
    <GlassPanel className="mx-auto w-full max-w-sm p-6">
      {step === 'ways' ? (
        <GlassSignInButtons last={last} error={error} onSignIn={async (way) => {
          say(way); setError(undefined)
          if (way === 'email') { setLast('email'); setStep('email'); return }
          await later(300)
          if (way === 'work') { setError('Your company has no account.'); return }
          throw new Error('x')
        }}>
          <GlassSignInButton value="email" icon={<Glyph name="file" />}>Continue with email</GlassSignInButton>
          <GlassSignInButton value="passkey" icon={<Glyph name="check" />}>Continue with a passkey</GlassSignInButton>
          <GlassSignInButton value="work">Continue with work</GlassSignInButton>
          <GlassSignInButton value="home" asChild><a href="#home">Go home</a></GlassSignInButton>
        </GlassSignInButtons>
      ) : <button onClick={() => setStep('ways')}>Back</button>}
    </GlassPanel>
  )
}
export const Row = () => <div className="p-6"><GlassSignInButtons variant="glass" layout="row" last="b" onSignIn={() => later(500)}><GlassSignInButton value="a" icon={<Glyph name="file" />}>Email</GlassSignInButton><GlassSignInButton value="b" icon={<Glyph name="check" />}>Passkey</GlassSignInButton><GlassSignInButton value="c">Work</GlassSignInButton></GlassSignInButtons></div>

const people = Array.from({ length: 60 }, (_, i) => ({ who: `Runner ${i}`, age: 18 + ((i * 7) % 50), time: 180 + ((i * 37) % 120), club: ['North', 'South', 'East'][i % 3], money: i * 1200 }))
export const Scatter = () => {
  const [club, setClub] = useState('All')
  const data = people.filter((p) => club === 'All' || p.club === club)
  return <div className="grid max-w-2xl gap-4 p-4">
    <div className="flex gap-2">{['All', 'North', 'None'].map((c) => <button key={c} onClick={() => setClub(c)}>{c}</button>)}</div>
    <GlassScatterPlot aria-label="Runners" data={data} x="age" xLabel="Age" y="time" yLabel="Minutes" label="who" group="club" groups={[{ key: 'North' }, { key: 'South' }, { key: 'East' }]} onActiveChange={(a) => say(a)} />
    <GlassChart aria-label="Line" data={people.slice(0, 12)} x="who" series={[{ key: 'time', label: 'Minutes' }]} />
  </div>
}
export const Dates = () => <div className="max-w-xl p-4"><GlassScatterPlot aria-label="Money" data={people} x="age" y="money" format={{ style: 'currency', currency: 'EUR' }} /></div>

export const Countries = () => {
  const [c, setC] = useState<string | null>(null)
  return <form className="grid max-w-sm gap-5 p-4" onSubmit={(e) => { e.preventDefault(); say(Object.fromEntries(new FormData(e.currentTarget))) }}>
    <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
    <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker value={c} onValueChange={(v) => { say(v); setC(v) }} suggested={['GE', 'TR']} required className="w-full" /><GlassFieldHint>Where you live</GlassFieldHint><GlassFieldError match="valueMissing">Choose one.</GlassFieldError></GlassField>
    <GlassField name="kind"><GlassFieldLabel>Kind</GlassFieldLabel><GlassSelect aria-label="Kind" className="w-full" options={[{ value: 'a', label: 'Private' }, { value: 'b', label: 'Company' }]} /></GlassField>
    <button>Send</button><button type="reset">Reset</button>
  </form>
}

const flow = [{ from: 'Order', to: 'In stock?' }, { from: 'In stock?', to: 'Pack', label: 'Yes' }, { from: 'In stock?', to: 'Reorder', label: 'No' }, { from: 'Reorder', to: 'In stock?' }, { from: 'Pack', to: 'Send' }]
export const Flow = () => {
  const [more, set] = useState(false), [on, setOn] = useState<string | null>(null)
  return <div className="max-w-2xl p-4"><button onClick={() => set(!more)}>More</button><button onClick={() => setOn('Pack')}>Pack!</button>
    <GlassFlowDiagram aria-label="An order" active={on} onActiveChange={(a) => { say(a); setOn(a) }} nodes={[{ id: 'Pack', description: 'In a box of paper', tone: 'blue' }, { id: 'Send', label: 'Send it', tone: 'green' }]} data={more ? [...flow, { from: 'Send', to: 'Paid?' }, { from: 'Paid?', to: 'Done', label: 'Yes' }, { from: 'Paid?', to: 'Remind', label: 'Not yet' }, { from: 'Remind', to: 'Paid?' }] : flow} /></div>
}

export const Holds = () => {
  const [items, set] = useState(['One', 'Two', 'Three']), [ask, setAsk] = useState(false)
  return <div className="grid gap-4 p-4">
    <div className="flex items-center gap-2"><GlassButton>Edit</GlassButton><GlassHoldButton duration={300} onConfirm={() => say('page')}>Hold to delete</GlassHoldButton><GlassHoldButton icon={<Glyph name="trash" />} iconOnly duration={300} onConfirm={() => later(300)}>Hold to clear</GlassHoldButton></div>
    <GlassPanel className="grid w-80 gap-2 p-4">{items.map((i) => <div key={i} className="flex items-center justify-between">{i}<GlassHoldButton size="sm" variant="soft" duration={300} pendingLabel="Deleting" onConfirm={async () => { await later(200); set((l) => l.filter((x) => x !== i)); say('gone ' + i) }}>Hold to delete</GlassHoldButton></div>)}</GlassPanel>
    <GlassHoldButton duration={300} successLabel="Done" onConfirm={() => { setAsk(true) }}>Hold it</GlassHoldButton>{ask && <p>asked</p>}
  </div>
}
