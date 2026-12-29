import { useEffect, useState, type FormEvent } from 'react'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDialog, GlassDialogContent, GlassDialogFooter, GlassDialogClose, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDrawingCanvas, drawingToPng, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPoll, type GlassPollOption } from '@/components/liquid-glass/glass-poll'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const say = (...a: unknown[]) => void w.log.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400"><path fill="${c}" d="M0 0h200v200H0z"/><circle cx="100" cy="100" r="50" fill="#fff"/></svg>`)}`

/** A band's page: which song next. The votes come in live, the most wanted first, and one can add a song. */
export const Songs = () => {
  const [options, setOptions] = useState<GlassPollOption[]>([
    { value: 'a', label: 'Harbour lights', votes: 12 }, { value: 'b', label: 'Slow train', votes: 11 }, { value: 'c', label: 'Paper boats', votes: 4 },
  ])
  const [mine, setMine] = useState<string | null>(null)
  const [text, setText] = useState('')
  const [live, setLive] = useState(false)
  useEffect(() => {
    if (!live) return
    const t = setInterval(() => setOptions((all) => all.map((o) => (o.value === 'c' ? { ...o, votes: o.votes + 3 } : o)).sort((x, y) => y.votes - x.votes)), 400)
    return () => clearInterval(t)
  }, [live])
  const add = (e: FormEvent) => { e.preventDefault(); if (!text) return; setOptions([...options, { value: text, label: text, votes: 0 }]); setMine(text); setText('') }
  return (
    <main className="mx-auto max-w-md p-6">
      <GlassPoll question="What do we play last?" options={options} value={mine} onValueChange={(v) => { say('vote', v); setMine(v) }} note="Until Sunday" />
      <form onSubmit={add} className="mt-4 flex gap-2"><GlassInput aria-label="Another song" value={text} onChange={(e: any) => setText(e.target.value)} /><GlassButton type="submit">Add</GlassButton></form>
      <button type="button" onClick={() => setLive(!live)}>live</button><button type="button" onClick={() => setMine(null)}>take back</button>
    </main>
  )
}
/** A parents' group on a phone: several days, in a sheet, sent with Done. */
export const Days = () => {
  const [days, setDays] = useState<string[]>([])
  const [sent, setSent] = useState('')
  return (
    <main className="p-4">
      <GlassSheet><GlassSheetTrigger>Which days?</GlassSheetTrigger>
        <GlassSheetContent><GlassSheetTitle>School trip</GlassSheetTitle><GlassSheetBody>
          <GlassPoll multiple question="Which days could you come along?" voters={9} value={days} onValueChange={setDays} options={['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((d, i) => ({ value: d, label: d, votes: i * 2 }))} />
        </GlassSheetBody><GlassSheetFooter><GlassSheetClose variant="solid" onClick={() => setSent(days.join())}>Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent>
      </GlassSheet><p data-sent="">{sent}</p>
    </main>
  )
}
/** Fetched: nothing at first, then the poll with one's own vote. The server refuses a later one. */
export const Fetched = () => {
  const [poll, setPoll] = useState<{ options: GlassPollOption[]; mine: string | null } | null>(null)
  useEffect(() => { const t = setTimeout(() => setPoll({ options: [{ value: 'y', label: 'Yes', votes: 1 }, { value: 'n', label: 'No', votes: 0 }], mine: 'y' }), 500); return () => clearTimeout(t) }, [])
  return <main className="mx-auto max-w-sm p-6"><GlassToaster /><GlassPoll question="Is the lift working?" options={poll?.options ?? []} value={poll?.mine ?? null} disabled={!poll} onValueChange={async (v) => { const was = poll!; setPoll({ ...was, mine: v }); await wait(400); setPoll(was); toast('Not saved', { description: 'You are offline' }) }} /></main>
}

/** A notebook: pages, each a drawing. */
export const Notebook = () => {
  const [pages, setPages] = useState<(GlassDrawing | null)[]>([null, null, null])
  const [at, setAt] = useState(0)
  w.pages = pages
  return (
    <main className="mx-auto max-w-xl p-6">
      <div className="mb-3 flex gap-2">{pages.map((_, i) => <GlassChip key={i} pressed={i === at} onPressedChange={() => setAt(i)}>{`Page ${i + 1}`}</GlassChip>)}</div>
      <GlassDrawingCanvas aria-label="Page" value={pages[at]} onValueChange={(d) => { say('page', at, d?.strokes.length ?? 0); setPages((all) => all.map((one, i) => (i === at ? d : one))) }} className="h-72" />
    </main>
  )
}
/** Mark a scratch on a photo of a hired car, in a dialog, and one more photo after it. */
export const Car = () => {
  const [photo, setPhoto] = useState(0)
  const [drawing, setDrawing] = useState<GlassDrawing | null>(null)
  const [saved, setSaved] = useState<string[]>([])
  w.saved = saved
  return (
    <main className="p-6">
      <GlassDialog><GlassDialogTrigger>Mark a scratch</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Photo {photo + 1}</GlassDialogTitle>
        <GlassDrawingCanvas aria-label="Marks" value={drawing} onValueChange={setDrawing}><img src={pic(['#4a7a99', '#994a5a', '#5a994a'][photo % 3])} alt="The door" className="block w-full" /></GlassDrawingCanvas>
        <GlassDialogFooter><GlassSoftButton size="xl" disabled={!drawing} onClick={() => { setSaved([...saved, drawingToPng(drawing)]); setDrawing(null); setPhoto(photo + 1) }}>Next photo</GlassSoftButton><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter>
      </GlassDialogContent></GlassDialog><p data-n="">{saved.length}</p>
    </main>
  )
}

const goods = [
  { id: 'mug', title: 'Enamel mug', price: 24 }, { id: 'lamp', title: 'Reading lamp', price: 89.5 }, { id: 'pen', title: 'Pen', price: 3.2 }, { id: 'map', title: 'Map of the hills', price: 12 },
]
const colors: any = { mug: '#f3c9a5', lamp: '#dfe6ef', pen: '#cfe3d6', map: '#e8d8a0' }
/** A shop: cards, a cart in a popover of the header with a count, Undo in a toast, another currency. */
export const Shop = () => {
  const [items, setItems] = useState<GlassShoppingCartItem[]>([])
  const [eur, setEur] = useState(false)
  const [only, setOnly] = useState(false)
  const n = items.reduce((s, i) => s + (i.quantity ?? 1), 0)
  w.items = items
  const add = async (g: (typeof goods)[number]) => { await wait(300); setItems((all) => all.some((i) => i.id === g.id) ? all.map((i) => i.id === g.id ? { ...i, quantity: (i.quantity ?? 1) + 1 } : i) : [...all, { ...g, quantity: 1, media: <img src={pic(colors[g.id])} alt="" /> }]) }
  const remove = (id: string) => { const was = items; const at = was.findIndex((i) => i.id === id); const gone = was[at]; setItems((all) => all.filter((i) => i.id !== id)); toast(`${gone.title} removed`, { action: { label: 'Undo', onAction: () => setItems((all) => [...all.slice(0, at), gone, ...all.slice(at)]) } }) }
  return (
    <main className="p-4"><GlassToaster />
      <header className="mb-4 flex items-center gap-3"><b className="grow">Hill shop</b>
        <GlassChip pressed={eur} onPressedChange={setEur}>EUR</GlassChip><GlassChip pressed={only} onPressedChange={setOnly}>Under 20</GlassChip>
        <GlassPopover><GlassPopoverTrigger>Cart {n > 0 && <GlassBadge>{n}</GlassBadge>}</GlassPopoverTrigger>
          <GlassPopoverContent className="w-90 max-w-[calc(100vw-1rem)]"><GlassPopoverTitle>Your cart</GlassPopoverTitle>
            <GlassShoppingCart variant="bare" title={null} aria-label="Cart" items={items} currency={eur ? 'EUR' : 'USD'} locale={eur ? 'de' : undefined} onQuantityChange={(id, quantity) => { say('q', id, quantity); setItems((all) => all.map((i) => (i.id === id ? { ...i, quantity } : i))) }} onRemove={remove} adjustments={items.length ? [{ label: 'Delivery', amount: 4.5 }] : []} onCheckout={async () => { await wait(500); setItems([]) }} />
          </GlassPopoverContent></GlassPopover></header>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">{goods.filter((g) => !only || g.price < 20).map((g) => <li key={g.id} className="flex"><GlassProductCard title={g.title} href={`#${g.id}`} price={eur ? g.price * 0.9 : g.price} currency={eur ? 'EUR' : 'USD'} media={<img src={pic(colors[g.id])} alt={g.title} />} onAdd={() => add(g)} /></li>)}</ul>
    </main>
  )
}
/** Cards in a carousel, each with a quick look in a dialog. */
export const Seen = () => (
  <main className="py-6"><GlassCarousel aria-label="You looked at" slideSize="240px"><GlassCarouselSlides>{goods.map((g) => <GlassCarouselItem key={g.id}><GlassProductCard title={g.title} href={`#${g.id}`} price={g.price} media={<img src={pic(colors[g.id])} alt={g.title} />} onAdd={() => say('add', g.id)}>
    <GlassDialog><GlassDialogTrigger size="sm">Quick look</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{g.title}</GlassDialogTitle><p>More</p><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog></GlassProductCard></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></main>
)

/** First steps in a popover of the header, kept by the server; the rest of them known only later; a step in a sheet. */
export const Steps = () => {
  const [done, setDone] = useState<string[]>([])
  const [more, setMore] = useState(false)
  useEffect(() => { const t = setTimeout(() => { setDone(['one']); setMore(true) }, 700); return () => clearTimeout(t) }, [])
  const save = (next: string[]) => { say('done', next); setTimeout(() => setDone(next), 150) }
  const steps = [
    { value: 'one', label: 'Confirm your address', description: 'We sent you a mail.', action: <GlassSoftButton>Send again</GlassSoftButton> },
    { value: 'two', label: 'Add your team', description: 'Up to five are free.', action: <GlassSheet><GlassSheetTrigger size="sm">Invite</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Invite</GlassSheetTitle><GlassInput aria-label="Mail" /><GlassSheetFooter><GlassSheetClose variant="solid" onClick={() => setDone((d) => [...d, 'two'])}>Send</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet> },
    ...(more ? [{ value: 'three', label: 'Bring your old files', description: 'From any drive.', action: <GlassSoftButton onClick={() => setDone((d) => [...d, 'three'])}>Import</GlassSoftButton> }] : []),
  ]
  return <main className="p-6"><GlassPopover><GlassPopoverTrigger>First steps {done.length}/{steps.length}</GlassPopoverTrigger><GlassPopoverContent className="w-88 max-w-[calc(100vw-1rem)]"><GlassOnboardingChecklist variant="bare" className="w-full" title="First steps" doneTitle="All set" steps={steps} value={done} onValueChange={save} /></GlassPopoverContent></GlassPopover></main>
}
export const StepsPage = () => { const [d, s] = useState(['one']); return <main className="p-4"><GlassOnboardingChecklist className="w-full" title="First steps" doneTitle="All set" steps={[{ value: 'one', label: 'Confirm your address', description: 'We sent you a mail.' }, { value: 'two', label: 'Add your team', description: 'Up to five are free.', action: <GlassSoftButton onClick={() => s([...d, 'two'])}>Invite</GlassSoftButton> }]} value={d} onValueChange={s} /></main> }
