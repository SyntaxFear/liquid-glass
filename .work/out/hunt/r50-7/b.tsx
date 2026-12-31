import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNotificationBell, GlassNotificationCenter, useToastNotifications, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassTimeZonePicker, useTimeZoneOptions } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const W = () => window as any
const log = (...a: any[]) => { (W().heard ??= []).push(a) }
const save = (v: unknown) => log(v)
const ago = (m: number) => new Date(Date.now() - m * 60_000).toISOString()
const server = [{ id: 's1', title: 'From the server', time: ago(500), group: 'Server' }, { id: 's2', title: 'And another', time: ago(700), group: 'Server' }]
/** The usage code, and two buttons that say something. */
export function Header() {
  const [news, setNews] = useToastNotifications()
  useEffect(() => void Object.assign(W(), { news, toast }))
  return (
    <header className="flex gap-4 p-6 ps-[420px]">
      <GlassNotificationBell items={news} onItemsChange={setNews} />
      <GlassToaster side="bottom" />
      <button onClick={() => toast({ title: 'Saved', description: 'draft.md', type: 'success' })}>Say</button>
      <button onClick={() => toast('Only words')}>Words</button>
      <button onClick={() => toast.promise(new Promise((r) => setTimeout(r, 400)), { loading: 'Sending', success: 'Sent', error: 'No' })}>Promise</button>
      <button onClick={() => setNews((now) => [...now, ...server])}>Server</button>
    </header>
  )
}
const NEWS: GlassNotification[] = [
  { id: 'a', group: 'Mail', title: 'Ana', description: 'Signed', time: ago(2), type: 'success', href: '#ana' },
  { id: 'b', group: 'Website', title: 'Preview', time: ago(5), onSelect: () => log('preview') },
  { id: 'c', group: 'Mail', title: 'Ben', description: 'Photos', time: ago(48), actions: <GlassItemAction aria-label="Reply" onClick={() => log('reply')}>R</GlassItemAction> },
  { id: 'd', group: 'Mail', title: 'Cem', time: ago(180), read: true },
  { id: 'e', group: 'Mail', title: 'Dan', time: ago(1500) },
  { id: 'f', group: 'Mail', title: 'Eva', time: ago(9000), type: 'error' },
  { id: 'g', title: 'No group', time: 'not a date', description: 'plain words' },
]
export function Center() {
  const [v, setV] = useState<any>({})
  const [items, setItems] = useState<readonly GlassNotification[]>(NEWS)
  useEffect(() => void Object.assign(W(), { use: setV, set: setItems }), [])
  return <div className="p-6"><GlassNotificationCenter id="nc" items={items} onItemsChange={(next) => { log(next.map((x) => x.id + (x.read ? '+' : '')).join(' ')); setItems(next) }} {...v} /><GlassNotificationBell variant="plain" size="sm" defaultItems={NEWS} readOnClose={false} label="Neues" title="Neuigkeiten" labels={{ unread: (n) => `${n} neu` }} /></div>
}
export function Zone() {
  const [sent, setSent] = useState('')
  const [v, setV] = useState<any>({})
  const [zone, setZone] = useState<string | null>('Asia/Calcutta')
  const several = useTimeZoneOptions({ chosen: ['Europe/Kiev'], date: '2026-07-01' })
  useEffect(() => void Object.assign(W(), { use: setV }), [])
  return (
    <form className="grid max-w-sm gap-4 p-4 pb-96" onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify([...new FormData(e.currentTarget)])) }}>
      <GlassField name="zone">
        <GlassFieldLabel>Time zone</GlassFieldLabel>
        <GlassTimeZonePicker defaultValue="local" onValueChange={save} className="w-full" {...v} />
      </GlassField>
      <GlassTimeZonePicker aria-label="Kept" name="kept" value={zone} onValueChange={(z) => { log('kept', z); setZone(z) }} date="2026-07-01" />
      <GlassTimeZonePicker aria-label="Few" name="few" required zones={['Europe/Berlin', 'Asia/Tokyo', 'UTC']} suggested={['Asia/Tokyo']} allLabel="Rest" />
      <GlassMultiSelect aria-label="Several" name="several" defaultValue={['Europe/Kiev']} {...several} />
      <GlassCombobox aria-label="Combo" name="combo" {...several} />
      <div className="flex gap-2"><GlassButton type="submit">Send</GlassButton><GlassButton type="reset">Reset</GlassButton></div>
      <output>{sent}</output>
    </form>
  )
}
const Text = ({ n = 12 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="mb-6">{'A long story about a bridge and a lake. '.repeat(12)}</p>)}</>
export function Scroll() {
  const [n, setN] = useState(12)
  const [which, setWhich] = useState(0)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => void Object.assign(W(), { n: setN, which: setWhich }), [])
  return (
    <div className="mx-auto max-w-2xl p-4">
      <GlassScrollProgress data-s="page" />
      <GlassScrollProgress data-s="article" from="article" className="top-14" color="var(--mine)" style={{ ['--mine' as string]: 'rgb(255, 0, 128)' }} />
      <GlassScrollProgress data-s="ref" from={ref} className="top-20" color="oklch(0.7 0.2 150)" />
      <div className="h-[500px]">Before</div>
      <article key={which} className={which ? 'text-lg' : ''}><Text n={n} /></article>
      <aside ref={ref}><Text n={5} /></aside>
      <div className="relative"><div data-box="1" className="h-96 overflow-y-auto"><Text n={6} /></div><GlassScrollProgress data-s="box" className="absolute" /></div>
      <div data-box="2" className="h-96 overflow-y-auto"><GlassScrollProgress data-s="stuck" className="sticky top-0" /><Text n={6} /></div>
      <div className="relative"><div className="h-96 overflow-y-auto">Short</div><GlassScrollProgress data-s="short" className="absolute" /></div>
      <div className="h-[700px]">After</div>
    </div>
  )
}
export const NoScroll = () => <div><GlassScrollProgress data-s="page" />Short</div>
export function Masonry() {
  const [letters, setLetters] = useState(() => Array.from({ length: 11 }, (_, i) => ({ id: i, text: 'A letter. '.repeat(3 + ((i * 7) % 11) * 4) })))
  const [v, setV] = useState<any>({})
  const [open, setOpen] = useState(false)
  useEffect(() => void Object.assign(W(), { use: setV, letters: setLetters }), [])
  return (
    <div className="p-4">
      <GlassMasonryGrid data-m="use" {...v}>
        {letters.map((letter) => (
          <GlassPanel key={letter.id} data-id={letter.id} className="p-5"><button onClick={() => setOpen(!open)}>{letter.id}</button> {letter.text}{open && letter.id === 0 && 'And more to say. '.repeat(30)}</GlassPanel>
        ))}
      </GlassMasonryGrid>
      <GlassMasonryGrid data-m="pics" className="mt-10 w-[700px] gap-6" columns={2} columnWidth={100}>
        {[[900, 400], [300, 600], [120, 90], [800, 800]].map(([w, h], i) => <img key={i} alt={`p${i}`} src={`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="teal"/></svg>`)}`} />)}
      </GlassMasonryGrid>
    </div>
  )
}
