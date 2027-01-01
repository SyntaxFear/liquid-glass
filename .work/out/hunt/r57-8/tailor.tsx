'use client'
// A tailor's workshop: a suit is ordered in four steps, signed for, and goes on the list of the week.
import { useEffect, useState } from 'react'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks, GlassNavbarActions, GlassNavbarAction } from '@/components/liquid-glass/glass-navbar'
import { GlassStepper, GlassStepperNext, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const toast = createToaster()
const STEPS = ['Cloth', 'Measure', 'Fitting', 'Sign']
type Order = { id: number; name: string; cloth: string; colour: string; chest: number; day: string; time: string; sent?: string }
const cloths = [{ value: 'wool', title: 'Wool', trailing: '€420', description: 'For the whole year, from Biella.' }, { value: 'linen', title: 'Linen', trailing: '€360', description: 'Cool, and it creases.' }, { value: 'velvet', title: 'Velvet', trailing: '€510', description: 'For the evening.' }]
export function App() {
  const [at, setAt] = useState('New order'); const [orders, setOrders] = useState<Order[]>([{ id: 1, name: 'Ana Beridze, jacket', cloth: 'linen', colour: '#2a9d8f', chest: 92, day: '2027-01-12', time: '10:00' }])
  const [step, setStep] = useState('Cloth'); const [cloth, setCloth] = useState<string>('wool'); const [colour, setColour] = useState('#1f3a5f'); const [chest, setChest] = useState<number | null>(98); const [sleeve, setSleeve] = useState<number | null>(64)
  const [day, setDay] = useState<string | null>(null); const [time, setTime] = useState<string | null>(null); const [signed, setSigned] = useState(false); const [failed, setFailed] = useState(false); const [tries, setTries] = useState(0); const [round, setRound] = useState(0)
  const ready = { Cloth: !!cloth, Measure: !!chest && !!sleeve, Fitting: !!day && !!time, Sign: signed }[step]
  const place = async () => { await new Promise((r) => setTimeout(r, 700)); setTries((n) => n + 1); if (!tries) { setFailed(true); throw new Error('no line') } setFailed(false); setOrders((l) => [{ id: Date.now(), name: 'Kofi Mensah, suit', cloth, colour, chest: chest!, day: day!, time: time! }, ...l]); setAt('Orders'); setStep('Cloth'); setSigned(false); setDay(null); setTime(null); setRound((n) => n + 1); toast('Order placed', { description: 'The first fitting is set.' }) }
  const remove = (o: Order) => { const i = orders.indexOf(o); setOrders((l) => l.filter((x) => x.id !== o.id)); toast('Order removed', { action: { label: 'Undo', onAction: () => setOrders((l) => [...l.slice(0, i), o, ...l.slice(i)]) } }) }
  return <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#top">Needle &amp; Thread</GlassNavbarBrand><GlassNavbarLinks>{['New order', 'Orders'].map((n) => <GlassNavbarLink key={n} href="#main" current={n === at} onClick={(e) => (e.preventDefault(), setAt(n))}>{n}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction onClick={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Dark</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-6 px-4 pt-6 pb-24">
      <h1 className="text-3xl font-semibold">{at}</h1>
      {at === 'New order' ? <>
        <GlassStepper aria-label="Order" steps={STEPS.map((s) => ({ value: s, label: s }))} value={step} onValueChange={setStep}>
          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-5">
            {step === 'Cloth' && <><GlassChoiceCardGroup aria-label="Cloth" value={cloth} onValueChange={(v) => setCloth(v as string)}>{cloths.map((c) => <GlassChoiceCard key={c.value} {...c} />)}</GlassChoiceCardGroup><GlassField className="w-72 max-w-full"><GlassFieldLabel>Colour</GlassFieldLabel><GlassColorPicker value={colour} onValueChange={setColour} swatches={[{ value: '#1f3a5f', label: 'Navy' }, { value: '#7f1d1d', label: 'Wine' }, { value: '#3f3f46', label: 'Slate' }]} className="w-full" /></GlassField></>}
            {step === 'Measure' && <div className="grid grid-cols-1 gap-5 sm:grid-cols-2"><GlassField><GlassFieldLabel>Chest, cm</GlassFieldLabel><GlassNumberInput value={chest} onValueChange={setChest} min={70} max={140} /></GlassField><GlassField><GlassFieldLabel>Sleeve, cm</GlassFieldLabel><GlassNumberInput value={sleeve} onValueChange={setSleeve} min={40} max={90} step={0.5} /></GlassField></div>}
            {step === 'Fitting' && <div className="flex flex-wrap gap-6"><GlassCalendar aria-label="Fitting day" value={day} onValueChange={setDay} defaultMonth="2027-01" min="2027-01-04" /><GlassField className="w-52"><GlassFieldLabel>Time</GlassFieldLabel><GlassTimePicker value={time} onValueChange={setTime} className="w-full" /></GlassField></div>}
            {step === 'Sign' && <><GlassDescriptionList><GlassDescriptionItem label="Cloth">{cloths.find((c) => c.value === cloth)?.title}</GlassDescriptionItem><GlassDescriptionItem label="Colour" copy>{colour}</GlassDescriptionItem><GlassDescriptionItem label="Chest">{chest && `${chest} cm`}</GlassDescriptionItem><GlassDescriptionItem label="Fitting">{day && `${day} ${time ?? ''}`}</GlassDescriptionItem></GlassDescriptionList><GlassSignaturePad key={round} aria-label="Signature" onValueChange={(v: any) => setSigned(!!v && (!Array.isArray(v) || v.length > 0))} /></>}
            {failed && <GlassAlert tone="red" title="The order was not placed">Try once more. Nothing you wrote is lost.</GlassAlert>}
            <div className="flex gap-3"><GlassStepperPrevious />{step !== 'Sign' ? <GlassStepperNext disabled={!ready} /> : <GlassSplitButton aria-label="Place" disabled={!ready} actions={[{ value: 'now', label: 'Place order' }, { value: 'quote', label: 'Send as a quote' }]} onAction={place} pendingLabel="Placing" menuLabel="Other ways" />}</div>
          </div>
        </GlassStepper></> : <>
        <GlassStatGroup aria-label="This week"><GlassStat label="Orders" value={orders.length} /><GlassStat label="Metres of cloth" value={orders.length * 3.2} /></GlassStatGroup>
        {orders.length ? <GlassItemGroup aria-label="Orders">{orders.map((o) => <GlassItem key={o.id} media={<span className="size-8 rounded-full" style={{ background: o.colour }} />} title={<GlassEditableText label="Name" value={o.name} required onSave={(name) => setOrders((l) => l.map((x) => (x.id === o.id ? { ...x, name } : x)))} />} description={`${o.cloth}, chest ${o.chest}, ${o.day} at ${o.time}`} actions={<GlassPopconfirm size="sm" title="Remove this order?" confirmLabel="Remove" cancelLabel="Keep" onConfirm={() => remove(o)}>Remove</GlassPopconfirm>} />)}</GlassItemGroup> : <GlassEmptyState title="No orders" description="What you take in stands here." />}</>}
    </main><GlassToaster toaster={toast} title="Notes" /></div>
}
