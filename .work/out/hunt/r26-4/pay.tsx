import { useEffect, useState, type ReactNode } from 'react'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassTicket, type GlassTicketStatus } from '@/components/liquid-glass/glass-ticket'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const w = window as any
const Shell = ({ children }: { children: ReactNode }) => (
  <div className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6">
    <header className="flex items-center justify-between border-b border-current/10 pb-3"><b>Harbour Hall</b><nav className="flex gap-4 text-sm"><a href="#a">Shows</a><a href="#b">Orders</a></nav></header>
    {children}
    <footer className="mt-auto border-t border-current/10 pt-3 text-sm">© Harbour Hall</footer>
  </div>
)
/** Buy a ticket, get it, keep the invoice; go through the gate. */
export function Shop() {
  const [step, go] = useState('pay')
  const [card, setCard] = useState<GlassCardValue | null>(null)
  const [status, setStatus] = useState<GlassTicketStatus>('valid')
  w.gate = setStatus; w.card = card; w.go = go
  return (
    <Shell>
      {step === 'pay' ? (
        <>
          <h1 className="text-2xl font-semibold">Two seats, 14 February</h1>
          <p>Pay by card. You get the tickets at once.</p>
          <GlassForm className="max-w-md" onSubmit={async (data: any) => { w.sent = JSON.stringify(data instanceof FormData ? [...data] : data); await new Promise((r) => setTimeout(r, 500)); if (!w.failed) { w.failed = 1; return { card: 'Your bank said no. Try another card.' } } go('paid') }}>
            <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError match="valueMissing">Enter your email.</GlassFieldError></GlassField>
            <GlassField name="card">
              <GlassFieldLabel>Card</GlassFieldLabel>
              <GlassCardInput required className="w-full" onValueChange={(card, { complete }) => setCard(complete ? card : null)} />
              <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError>
              <GlassFieldError match="customError" />
            </GlassField>
            <div className="flex items-center gap-4"><GlassFormMessage /><GlassFormSubmit className="ms-auto">Pay $123.75</GlassFormSubmit></div>
          </GlassForm>
        </>
      ) : (
        <>
          <h1 className="text-2xl font-semibold">Paid. See you on the 14th.</h1>
          <GlassTicket title="Night of the Tides" description="Harbour Hall, main floor" details={[{ label: 'Date', value: 'Sat, 14 Feb' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }]} code="https://harbourhall.example/t/48213" number="NT-48213" status={status}>
            <GlassSoftButton>Add to calendar</GlassSoftButton>
          </GlassTicket>
          <div className="flex flex-wrap items-start gap-6">
            <GlassReceipt title="Harbour Hall" description="12 Harbour Street" details={[{ label: 'Order', value: 'HH-20417', copy: true }, { label: 'Date', value: '28 Dec 2026, 14:05' }]} items={[{ id: 'a', title: 'Night of the Tides', description: 'Main floor', price: 60, quantity: 2 }]} adjustments={[{ label: 'Fee', amount: 3.75 }]} payments={[{ label: 'Visa ending 4242', amount: 123.75 }]} code="https://harbourhall.example/r/20417">Thank you.</GlassReceipt>
            <div className="flex flex-col items-start gap-3">
              <GlassDownloadButton href="/files/invoice.pdf" label="Download the invoice" />
              <GlassDownloadButton href="/files/tickets.zip" filename="Tickets.zip" variant="soft" label="All tickets" />
              <GlassButton onClick={() => go('pay')}>Buy more</GlassButton>
            </div>
          </div>
        </>
      )}
    </Shell>
  )
}
/** Past orders: tickets and receipts in the kit's containers. */
export function Orders() {
  const [tab, setTab] = useState<'t' | 'r'>('t')
  const receipt = (n: number) => <GlassReceipt variant="bare" className="w-full" title="North & Pine" details={[{ label: 'Order', value: `NP-${n}`, copy: true }]} items={[{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }, { id: 'lamp', title: 'Reading lamp', price: 89.5 }]} adjustments={[{ label: 'Delivery', amount: 4.5 }]} payments={[{ label: 'Visa ending 4242', amount: 142 }]} code="https://northandpine.example/r/20417">Thank you.</GlassReceipt>
  return (
    <Shell>
      <GlassTabs aria-label="Orders" value={tab} onValueChange={setTab} options={[{ value: 't', label: 'Tickets' }, { value: 'r', label: 'Receipts' }]} />
        {tab === 't' ? <div className="grid gap-4 sm:grid-cols-2">{(['valid', 'used', 'expired', 'cancelled'] as const).map((s, i) => <GlassTicket key={s} title={['Night of the Tides', 'Harbour to Hill', 'Open day', 'Concert'][i]} description="Harbour Hall" details={[{ label: 'Date', value: '14 Feb' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }]} code={`https://harbourhall.example/t/${i}`} number={`NT-${i}`} status={s} />)}</div> : <>
          <GlassAccordion>{[20417, 20418].map((n) => <GlassAccordionItem key={n} value={`${n}`}><GlassAccordionTrigger>{`Order ${n}`}</GlassAccordionTrigger><GlassAccordionContent>{receipt(n)}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>
          <GlassSheet><GlassSheetTrigger>Last receipt</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Receipt</GlassSheetTitle>{receipt(3)}</GlassSheetContent></GlassSheet>
          <GlassReceipt title="Paper" items={[{ id: 'a', title: 'A', price: 3 }]} prints={false} />
        </>}
    </Shell>
  )
}
/** A run with laps, kept. As the docs say: what onRunningChange tells is given back. */
export function Run() {
  const [laps, setLaps] = useState<number[]>(() => JSON.parse(localStorage.laps ?? '[]'))
  const spent = +(localStorage.ms ?? 0)
  const save = (ms: number) => (localStorage.ms = `${ms}`)
  useEffect(() => void (localStorage.laps = JSON.stringify(laps)), [laps])
  return (
    <Shell>
      <h1 className="text-2xl font-semibold">Morning run</h1>
      <GlassStopwatch aria-label="Run" defaultValue={spent} defaultLaps={laps} onLapsChange={setLaps} onRunningChange={(running, ms) => running || save(ms)} />
      <GlassPanel className="w-80 p-5"><GlassStopwatch id="task" variant="plain" precision={0} lappable={false} defaultValue={3599000} className="w-full" /></GlassPanel>
      <p>{laps.length} laps</p>
    </Shell>
  )
}
/** One thing at a time: work that runs only one watch. */
export function Tasks() {
  const [on, set] = useState<string | null>(null)
  return <Shell>{['Draw', 'Write'].map((t) => <GlassPanel key={t} className="flex items-center gap-4 p-4"><b className="flex-1">{t}</b><GlassStopwatch id={t} variant="plain" size="sm" precision={0} lappable={false} className="w-60" running={on === t} onRunningChange={(r) => set(r ? t : null)} /></GlassPanel>)}</Shell>
}
