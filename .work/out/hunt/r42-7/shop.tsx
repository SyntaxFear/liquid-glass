import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { useEffect, useRef, useState } from 'react'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassPopoverTitle, GlassPopoverDescription, GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
const w = window as any
const say = (s: string) => (w.said ??= []).push(s)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export const pic = (c: string, d: string, t = '') => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient></defs><rect width="600" height="400" fill="url(#g)"/><circle cx="200" cy="230" r="90" fill="#fff8"/><rect x="340" y="120" width="160" height="200" rx="20" fill="#0005"/><text x="20" y="50" font-size="36" fill="#fff">${t}</text></svg>`)}`
const people = (seen: string[]) => ['Ana', 'Luka', 'Nino'].map((name, p) => ({ id: name.toLowerCase(), name, src: pic('#e6a03c', '#0b6b57'), stories: [1, 2].map((n) => ({ id: `${p}${n}`, src: pic(['#e6a03c', '#2563eb', '#b4486e'][p], '#111', `${name} ${n}`), alt: `${name} ${n}`, caption: `Caption ${name} ${n}`, when: `${n}h`, seen: seen.includes(`${p}${n}`) })) }))
const PARTS = [{ id: 'cup', x: 33, y: 57, name: 'Cup', price: '12 €' }, { id: 'box', x: 70, y: 55, name: 'Box', price: '30 €' }]
export function Shop() {
  const [ppl, setPpl] = useState<any[]>([]), [seen, setSeen] = useState<string[]>([]), [room, setRoom] = useState('living'), [parts, setParts] = useState<typeof PARTS>([]), [cart, setCart] = useState<string[]>([]), [open, setOpen] = useState<string | null>(null), [q, setQ] = useState('')
  useEffect(() => { const t = setTimeout(() => setPpl(people([])), 500); return () => clearTimeout(t) }, [])
  useEffect(() => { setParts([]); const t = setTimeout(() => setParts(room === 'living' ? PARTS : PARTS.map((p) => ({ ...p, x: 100 - p.x, name: 'Kitchen ' + p.name }))), 400); return () => clearTimeout(t) }, [room])
  w.shop = { seen, room, cart, open }; w.setPpl = setPpl; w.people = people
  return <div className="mx-auto flex max-w-4xl flex-col gap-6">
    <GlassPageHeader title="Clay & Oak" actions={<GlassButton size="sm">Cart {cart.length}</GlassButton>} />
    <GlassStoryViewer people={ppl} duration={3} onSeen={(s, p) => { say(`seen ${p.id} ${s.id}`); setSeen((a) => [...a, s.id]) }} onPersonChange={(id) => say('person ' + id)} onOpenChange={(o, d: any) => say(`open ${o} ${d?.reason}`)}
      actions={(person: any) => <form className="flex w-full items-center gap-2" onSubmit={async (e) => { e.preventDefault(); const f = e.currentTarget; const v = new FormData(f).get('reply'); await wait(200); say(`reply ${person.id} ${v}`); f.reset() }}><GlassInput name="reply" aria-label="Reply" placeholder="Reply" className="min-w-0 flex-1" /><GlassLikeButton aria-label="Like" /></form>} />
    <GlassToggleGroup aria-label="Room" value={room} onValueChange={(v: any) => v && setRoom(v)}><GlassToggleGroupItem value="living">Living room</GlassToggleGroupItem><GlassToggleGroupItem value="kitchen">Kitchen</GlassToggleGroupItem></GlassToggleGroup>
    <GlassHotspots aria-label="In this room" className="overflow-hidden rounded-3xl"><img src={pic('#0b6b57', '#e6a03c')} width={600} height={400} alt="A room" className="h-auto w-full" />
      {parts.map((p, i) => <GlassHotspot key={p.id} x={p.x} y={p.y} label={p.name} mark={i + 1} open={open === p.id} onOpenChange={(o) => setOpen(o ? p.id : null)}><GlassPopoverTitle>{p.name}</GlassPopoverTitle><GlassPopoverDescription>{p.price}, by hand.</GlassPopoverDescription>
        <div className="mt-3 flex flex-wrap items-center gap-2"><GlassSelect aria-label="Colour" options={[{ value: 'w', label: 'White' }, { value: 'b', label: 'Blue' }]} defaultValue="w" /><GlassPopoverClose onClick={() => setCart([...cart, p.name])}>Add</GlassPopoverClose></div></GlassHotspot>)}
      <GlassHotspot x={98} y={4} label="Next room" mark="→" onClick={() => setRoom(room === 'living' ? 'kitchen' : 'living')} /></GlassHotspots>
    <ul className="space-y-1">{parts.map((p) => <li key={p.id}><button onClick={() => setOpen(p.id)}>Show {p.name}</button></li>)}</ul>
    <div className="grid gap-4 sm:grid-cols-3">{[['Ana Beridze', 5, 'The oven went at six in the morning. We were open again by noon. '.repeat(3)], ['Luka', 4, 'Good.'], ['ნინო მაისურაძე', null, 'ძალიან კარგია, მადლობა.']].map(([n, r, t]: any) => <GlassTestimonial key={n} name={n} description="Customer, Tbilisi" rating={r} lines={3} href="#said" trailing="May 2026">{t}</GlassTestimonial>)}</div>
  </div>
}
const Q = 'The oven went at six in the morning. We were open again by noon, and nobody in the queue had noticed that anything was wrong.'
export const Said = () => <div className="space-y-6"><section className="relative overflow-hidden rounded-3xl p-6 sm:p-12" style={{ background: `url("${pic('#0b6b57', '#e6a03c')}") center/cover` }}><GlassTestimonial variant="glass" size="lg" name="Ana Beridze" description="Bakery owner, Tbilisi" rating={5} trailing="May 2026" className="max-w-xl mx-auto">{Q}</GlassTestimonial></section>
  <GlassMarquee>{['Ana', 'Luka', 'Nino', 'Gio'].map((n) => <GlassTestimonial key={n} variant="plate" name={n} rating={4} className="w-72">{Q.slice(0, 40)}</GlassTestimonial>)}</GlassMarquee>
  <div className="columns-2 gap-4 sm:columns-3">{['Ana', 'Luka', 'Nino', 'Gio', 'Mari'].map((n, i) => <GlassTestimonial key={n} name={n} avatar={i === 1 ? null : undefined} description="Customer" lines={i ? undefined : 2} className="mb-4 break-inside-avoid">{Q.slice(0, 30 + i * 22)}</GlassTestimonial>)}</div></div>
/** Your own stories: one is deleted out of a menu, asked in a dialog. */
export function Mine() {
  const [st, set] = useState([1, 2, 3].map((n) => ({ id: 's' + n, src: pic('#2563eb', '#111', 'S' + n), alt: 'S' + n }))), [ask, setAsk] = useState<string | null>(null), [open, setOpen] = useState(false)
  w.mine = { st: st.map((s) => s.id), open, ask }
  return <div><GlassStoryViewer open={open} onOpenChange={setOpen} duration={2} people={[{ id: 'me', name: 'You', src: pic('#2563eb', '#111'), stories: st }]} actions={(p: any, s: any) => <><GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => setAsk(s.id)}>Delete</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassDialog open={!!ask} onOpenChange={(o) => !o && setAsk(null)}><GlassDialogContent><GlassDialogTitle>Delete it?</GlassDialogTitle><GlassDialogDescription>{ask}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose onClick={() => set((x) => x.filter((y) => y.id !== ask))}>Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></>} /></div>
}

/** A page of flat colour in three bands under a dark story: nothing of the page may be seen in the field. */
export const Over = () => <div><div style={{ height: 800, background: 'linear-gradient(90deg,#f00 0 33%,#0f0 33% 66%,#00f 66%)' }} /><GlassStoryViewer row={false} defaultOpen duration={Infinity} people={[{ id: 'a', name: 'Ana', src: pic('#444', '#444'), stories: [{ id: '1', src: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 16" width="720" height="1280"><rect width="9" height="16" fill="#444"/></svg>')}`, alt: 'grey' }] }]} actions={<><GlassInput aria-label="Reply" placeholder="Reply" className="min-w-0 flex-1" /><GlassLikeButton /><GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One</GlassMenuItem><GlassMenuItem>Two</GlassMenuItem></GlassMenuContent></GlassMenu></>} /></div>
