import { useState } from 'react'
import { GlassDrawingCanvas, drawingToPng, drawingToSvg, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

export function Report() {
  const [d, setD] = useState<GlassDrawing | null>(null), [sent, setSent] = useState(''), [n, setN] = useState(0)
  return (
    <main className="mx-auto max-w-2xl space-y-5 text-neutral-900 dark:text-white">
      <h1 className="text-2xl font-semibold">Report damage</h1>
      <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setSent([...new FormData(e.currentTarget)].map(([k, v]) => `${k}:${String(v).slice(0, 22)}`).join(' ')) }}>
        <GlassField name="where"><GlassFieldLabel>Mark the place</GlassFieldLabel>
          <GlassDrawingCanvas required value={d} onValueChange={(v) => { setD(v); setN((x) => x + 1) }} className="-mx-4 md:mx-0"><div className="h-64 bg-[#e4ebf2]"><div className="h-full w-1/2 bg-[#c9d8e6]" /></div></GlassDrawingCanvas>
          <GlassFieldError match="valueMissing">Mark the place first.</GlassFieldError></GlassField>
        <GlassField name="note"><GlassFieldLabel>Sketch</GlassFieldLabel><GlassDrawingCanvas className="h-72" size="sm" /></GlassField>
        <div className="flex gap-2"><GlassButton type="submit">Send</GlassButton><GlassButton type="reset">Reset</GlassButton></div>
      </form>
      <p data-out="">{`${d?.strokes.length ?? 'none'} ${n} ${sent}`}</p><p data-png="">{d ? `${drawingToPng(d).slice(0, 22)} ${drawingToSvg(d).slice(0, 4)}` : ''}</p>
      {d && <GlassDrawingCanvas readOnly value={d} aria-label="Shown" className="w-40 h-24" />}
    </main>
  )
}
const NAMES = 'Ana Beridze,Tomás Rivera,Mina Sato,Kwame Mensah,Priya Raman,Jonas Weber,Amara Osei,Emre Demir,Li Wei,Nino Kapanadze'.split(',')
export function Scores() {
  const [w, setW] = useState('week'), [open, setOpen] = useState(''), [bonus, setBonus] = useState(0)
  const items = NAMES.concat(Array.from({ length: 20 }, (_, i) => `Player ${i + 11}`)).map((name, i) => ({ id: name, name, description: i % 3 ? undefined : 'Harbour team', score: (w === 'week' ? 980 - i * 31 : 12400 - ((i * 7) % 30) * 311) + (i === 7 ? bonus : 0), change: (i % 5) - 2, me: i === 7, onSelect: () => setOpen(name) }))
  return (
    <main className="mx-auto max-w-lg space-y-4 text-neutral-900 dark:text-white">
      <div className="flex items-center justify-between gap-3"><h1 className="text-2xl font-semibold">Quiz night</h1><GlassTabs aria-label="Span" size="sm" value={w} onValueChange={setW} options={[{ value: 'week', label: 'Week' }, { value: 'all', label: 'All time' }]} /></div>
      <GlassLeaderboard aria-label="Ranking" podium max={7} items={items} />
      <GlassButton onClick={() => setBonus(bonus + 90)}>Give Emre 90</GlassButton><p data-out="">{open}</p>
      <GlassLeaderboard aria-label="Small" size="sm" items={items.slice(0, 3).map(({ onSelect: _, ...one }) => one)} />
    </main>
  )
}
export function Order() {
  const [k, setK] = useState<'pending' | 'done' | 'error' | 'warning'>('pending'), [step, setStep] = useState(1)
  const title = { pending: 'Waiting for your bank', done: 'Your order is placed', error: 'Your card was refused', warning: 'Paid, but the address is missing' }[k]
  return (
    <main className="text-neutral-900 dark:text-white">
      <div className="flex gap-2">{(['pending', 'done', 'error', 'warning'] as const).map((one) => <button key={one} onClick={() => setK(one)}>{one}</button>)}</div>
      {step === 0 ? <GlassButton onClick={() => setStep(1)}>Pay</GlassButton> : <GlassResultPage autoFocus kind={k} title={title} className="min-h-[70vh] mx-4 sm:mx-0" details={<GlassDescriptionList><GlassDescriptionItem label="Order" copy>10-2041</GlassDescriptionItem><GlassDescriptionItem label="Arrives">Friday 9 January, between 9 and 12</GlassDescriptionItem><GlassDescriptionItem label="Paid">{k === 'pending' ? null : '€ 412.00'}</GlassDescriptionItem></GlassDescriptionList>} actions={<><GlassResultPageAction asChild><a href="#orders">To my orders</a></GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setStep(0)}>Back to the shop</GlassResultPageAction></>}>We send you a mail with everything in it.</GlassResultPage>}
    </main>
  )
}
const T: Record<string, [string, number][]> = {
  reviews: [['quiet', 64], ['breakfast', 41], ['garden', 33], ['the view', 27], ['friendly', 25], ['apricot jam', 19], ['old stairs', 14], ['swallows', 13], ['linen', 12], ['coffee', 12], ['the bells', 9], ['fig tree', 9], ['slow', 8], ['warm bread', 7], ['cool rooms', 7], ['bicycles', 6], ['lavender', 6], ['candles', 5], ['the dog', 5], ['honey', 5], ['rain', 4], ['books', 4], ['a long table', 4], ['olives', 3], ['roses', 3], ['parking', 3]],
  three: [['quiet', 3], ['garden', 2], ['view', 1]],
}
export function Cloud() {
  const [s, setS] = useState('reviews'), [a, setA] = useState<number | null>(null)
  return (
    <main className="space-y-4 text-neutral-900 dark:text-white">
      <GlassTabs aria-label="Which" value={s} onValueChange={setS} options={[{ value: 'reviews', label: 'All' }, { value: 'three', label: 'Three' }]} />
      <GlassPanel className="p-4"><GlassWordCloud aria-label="What guests wrote" active={a} onActiveChange={setA} format={(n) => `${n} times`} data={T[s].map(([label, value], i) => ({ label, value, tone: i % 4 === 1 ? 'orange' : undefined }))} /></GlassPanel>
      <p data-out="">{String(a)}</p>
      <GlassWordCloud aria-label="Bare" height={180} data={T.reviews.map(([label, value]) => ({ label, value }))} /><GlassWordCloud aria-label="None" height={120} data={[]} />
    </main>
  )
}
