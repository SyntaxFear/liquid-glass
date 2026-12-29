import { useEffect, useRef, useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassDrawingCanvas, drawingToPng, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'

const w = () => window as any
const SAID = { spring: [['quiet', 64], ['breakfast', 41], ['garden', 27], ['friendly staff', 25], ['view', 20], ['beach', 14], ['parking', 9], ['noise', 4]], autumn: [['breakfast', 70], ['rain', 40], ['quiet', 30], ['fireplace', 28], ['soup', 12], ['long walks', 11], ['view', 6]] } as const
/** A cloud that filters what is said under it. */
export function Cloud() {
  const [when, setWhen] = useState<'spring' | 'autumn'>('spring')
  const [at, setAt] = useState<number | null>(null)
  const data = SAID[when].map(([label, value], i) => ({ label, value, tone: i === 1 ? ('orange' as const) : i === 2 ? ('green' as const) : undefined }))
  return (
    <GlassPanel className="mx-auto w-full max-w-xl p-5">
      <GlassTabs aria-label="When" options={[{ value: 'spring', label: 'Spring' }, { value: 'autumn', label: 'Autumn' }]} value={when} onValueChange={setWhen} />
      <GlassWordCloud aria-label="What guests wrote" data={data} onActiveChange={(i: any) => setAt(i)} className="mt-4" />
      <p id="at">{at === null ? 'none' : data[at]?.label}</p>
    </GlassPanel>
  )
}
const H = 36e5, NOW = Date.now()
const P = ['Ana Beridze', 'Kwame Mensah', 'Yuki Ono', 'Priya Raman', 'Jonas Weber', 'Amara Osei']
const e = (id: number, h: number, more: Partial<GlassActivityEntry> = {}): GlassActivityEntry => ({ id: `e${id}`, people: [{ name: P[((id % 6) + 6) % 6], href: '#p' + id }], action: <>moved <a href={'#b' + id} className="underline">Boat list {id}</a> to Done</>, time: NOW - h * H, ...more })
const START = [e(20, 1, { unread: true }), ...[0, 1, 2, 3, 4].map((i) => e(10 + i, 2 + i * 0.1, { action: 'liked Harbour plan', group: 'like' })), e(9, 20, { body: 'The jeep leaves at six.' }), e(8, 27), e(7, 50), e(6, 80)]
/** A page that asks the server for news every so often, filters and marks as read. */
export function Feed() {
  const [items, setItems] = useState(START)
  const [who, setWho] = useState<'all' | 'likes'>('all')
  const [end, setEnd] = useState(false)
  const n = useRef(30)
  return (
    <div className="mx-auto max-w-md">
      <div className="flex flex-wrap gap-2"><GlassTabs aria-label="Which" options={[{ value: 'all', label: 'All' }, { value: 'likes', label: 'Likes' }]} value={who} onValueChange={setWho} />
        <GlassButton size="sm" onClick={() => setItems((x) => [e(n.current++, 0), ...x])}>News</GlassButton><GlassButton size="sm" onClick={() => setItems((x) => x.map((i) => ({ ...i, unread: false })))}>All read</GlassButton></div>
      <GlassActivityFeed className="mt-6" aria-label="Activity" hold items={who === 'all' ? items : items.filter((i) => i.group)} onLoadMore={end ? undefined : async () => { await new Promise((d) => setTimeout(d, 400)); setItems((x) => [...x, e(5, 100), e(4, 110), e(3, 130)]); setEnd(true) }} />
    </div>
  )
}
/** A kiosk: every field of the kit, one keyboard. */
export function Kiosk() {
  const [v, setV] = useState({ name: '', card: '' })
  return (
    <form className="mx-auto grid max-w-2xl grid-cols-2 gap-3" onSubmit={(ev) => { ev.preventDefault(); w().form = Object.fromEntries(new FormData(ev.currentTarget)) }}>
      <GlassInput name="name" aria-label="Name" inputMode="none" value={v.name} onValueChange={(name) => setV({ ...v, name })} className="w-full" />
      <GlassPasswordInput name="pass" aria-label="Password" className="w-full" />
      <GlassNumberInput name="guests" aria-label="Guests" defaultValue={2} />
      <GlassMaskedInput name="phone" aria-label="Phone" mask="(###) ###-###" className="w-full" />
      <GlassTagsInput name="tags" aria-label="Tags" className="w-full" />
      <GlassTextarea name="note" aria-label="Note" className="w-full" />
      <div className="col-span-2"><GlassOtpInput name="code" aria-label="Code" length={4} /></div>
      <GlassButton type="submit">Send</GlassButton>
      <div className="col-span-2"><GlassVirtualKeyboard className="w-full" size="sm" extra={['@']} /></div>
    </form>
  )
}
export function KioskDialog() {
  const [s, setS] = useState('')
  return <GlassDialog><GlassDialogTrigger asChild><GlassButton>Write</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Your name</GlassDialogTitle><GlassInput aria-label="Name" value={s} onValueChange={setS} className="w-full" /><GlassVirtualKeyboard className="mt-3 w-full" size="sm" /></GlassDialogContent></GlassDialog>
}
/** A damage report: a photo to draw on, a sheet, a saved drawing that comes later, and a form. */
export function Report() {
  const [d, setD] = useState<GlassDrawing | null>(null)
  return (
    <form id="f" className="mx-auto flex max-w-md flex-col gap-4" onSubmit={(ev) => { ev.preventDefault(); const f = new FormData(ev.currentTarget); w().form = Object.fromEntries([...f].map(([k, x]) => [k, String(x).slice(0, 30)])) }}>
      <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
      <GlassField name="sketch"><GlassFieldLabel>Sketch</GlassFieldLabel><GlassDrawingCanvas required /><GlassFieldError match="valueMissing">Draw something.</GlassFieldError></GlassField>
      <GlassDrawingCanvas aria-label="Mark" value={d} onValueChange={setD} size="sm"><div className="h-40 bg-[#c8d8e8]" /></GlassDrawingCanvas>
      <p id="n">{d?.strokes.length ?? 0} {d ? drawingToPng(d).length > 100 ? 'png' : '' : ''}</p>
      <div className="flex gap-2"><GlassButton type="submit">Send</GlassButton><GlassButton type="reset">Reset</GlassButton><GlassButton onClick={() => { const s = localStorage.getItem('d'); if (s) setD(JSON.parse(s)) }}>Load</GlassButton><GlassButton onClick={() => localStorage.setItem('d', JSON.stringify(d))}>Keep</GlassButton></div>
    </form>
  )
}
