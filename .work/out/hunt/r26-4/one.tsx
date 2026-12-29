import { useEffect, useState } from 'react'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const w = window as any
export const Words = () => (
  <div className="flex flex-col gap-6">
    <GlassReceipt locale="ka" currency="GEL" title={<img alt="ნაძვი" src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='90' height='30'><rect width='90' height='30' fill='teal'/></svg>" />} description="რუსთაველის გამზირი 12, თბილისი" details={[{ label: 'შეკვეთის ნომერი', value: 'NP-20417', copy: true }, { label: 'თარიღი', value: '28 დეკემბერი 2026, 14:05' }]} items={[{ id: 'a', title: 'მინანქრის ფინჯანი', description: 'ზღვისფერი', price: 1249.99, quantity: 12 }]} adjustments={[{ label: 'მისასალმებელი ფასდაკლება', amount: -1500 }, { label: 'მიწოდება', amount: 'უფასო' }]} payments={[{ label: 'Visa ბარათი 4242', amount: 13499.88 }]} labels={{ subtotal: 'შუალედური ჯამი', total: 'სულ' }} code="https://x.example/r/1" className="w-full max-w-sm" />
    <GlassReceipt locale="tr" currency="TRY" title="Kuzey & Çam" details={[{ label: 'Sipariş numarası', value: 'NP-20417', copy: true }, { label: 'Tarih', value: '28 Aralık 2026 14:05' }]} items={Array.from({ length: 25 }, (_, i) => ({ id: `${i}`, title: `Ürün ${i}`, price: 12.5, quantity: i % 3 + 1 }))} />
    <GlassTicket title="Nacht der Gezeiten" description="Hafenhalle, Hauptgeschoss" details={[{ label: 'Datum', value: 'Samstag' }, { label: 'Einlass', value: '19:30' }, { label: 'Reihe', value: 'C' }, { label: 'Platz', value: '12' }, { label: 'Gast', value: 'Maria Papadopoulou' }, { label: 'Kategorie', value: 'Parkett' }]} number="NT-48213-AB" />
    <GlassTicket title="ზღვის ღამე" details={[{ label: 'თარიღი', value: '14 თებერვალი' }, { label: 'კარი', value: '19:30' }]} code="x" status="expired" labels={{ expired: 'ვადაგასული' }} />
    <GlassDownloadButton className="w-full" href="/files/a.pdf" label="ჩამოტვირთვა" pendingLabel="იტვირთება" successLabel="ჩამოტვირთულია" errorLabel="სცადეთ ხელახლა" />
    <GlassStopwatch size="lg" className="w-full" startLabel="დაწყება" stopLabel="შეჩერება" lapLabel="წრე" resetLabel="განულება" lapName={(n) => `წრე ${n}`} fastestLabel="უსწრაფესი" slowestLabel="უნელესი" defaultValue={36000000} defaultLaps={[60000, 61000, 70000, 80000, 90000, 100000, 42000]} />
    <GlassStopwatch size="sm" lapName={(n) => `Runde ${n}`} fastestLabel="Schnellste" slowestLabel="Langsamste" defaultValue={400000} defaultLaps={[60000, 61000, 70000]} startLabel="Fortsetzen" resetLabel="Zurücksetzen" />
  </div>
)
/** The address comes from a server; the first try fails; another file afterwards. */
export function File() {
  const [url, set] = useState<string>()
  useEffect(() => { const t = setTimeout(() => set('/files/one.pdf'), 400); return () => clearTimeout(t) }, [])
  w.url = set
  return <form onSubmit={(e) => { e.preventDefault(); w.sent = 1 }}><GlassDownloadButton href={url} onDownloadError={(e) => (w.err = String(e))} onDownloaded={() => (w.done = (w.done ?? 0) + 1)} resetAfter={1500} /></form>
}
/** Settings: the card on file is changed in a dialog; saved, the dialog shuts. Opened again, it is empty. */
export function Change() {
  const [last, setLast] = useState('4242')
  const [card, setCard] = useState<GlassCardValue | null>(null)
  const [open, setOpen] = useState(false)
  w.card = card
  return (
    <div className="flex flex-col gap-4"><p>Card ending {last}</p>
      <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Change</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Another card</GlassDialogTitle>
        <GlassForm onSubmit={async () => { await new Promise((r) => setTimeout(r, 300)); setLast(card!.number.slice(-4)); setCard(null); setOpen(false) }}>
          <GlassField><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required className="w-full" value={card} onValueChange={setCard} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
          <GlassFormSubmit>Save</GlassFormSubmit>
        </GlassForm><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogContent></GlassDialog>
    </div>
  )
}
export function Late() {
  const [laps, set] = useState<number[]>([])
  const [on, setOn] = useState(false)
  return <GlassStopwatch laps={laps} onLapsChange={(l) => setTimeout(set, 250, l)} running={on} onRunningChange={(r) => setTimeout(setOn, 250, r)} />
}
