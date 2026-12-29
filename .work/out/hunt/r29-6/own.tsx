import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { ICONS } from './frames'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const arg = () => new URLSearchParams(location.search).get('d')!.split('/')[2]
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const flat = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><path fill="${c}" d="M0 0h300v200H0z"/><circle cx="150" cy="100" r="50" fill="#fff"/></svg>`)}`
const Ask = ({ open, set }: any) => <GlassDialog open={open} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>Keep it?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
export const Eq = () => {
  const m = arg(), [rows, set] = useState([{ id: 1, v: [1, 0, 0, 0, 0, 0] }, { id: 2, v: [2, 0, 0, 0, 0, 0] }]), [ask, setAsk] = useState(false), [off, setOff] = useState(false)
  w.rows = rows
  return <main className="grid gap-4 p-4">{rows.map((r) => <div key={r.id} data-eq={r.id}><GlassEqualizer aria-label={`Row ${r.id}`} value={r.v} disabled={off} onValueChange={(v) => set((a) => a.map((o) => (o.id === r.id ? { ...o, v } : o)))} onValueCommit={(v) => { w.log.push(v); if (m === 'dialog') setAsk(true); if (m === 'sort') set((a) => [...a].sort((x, y) => y.v[0] - x.v[0])); if (m === 'off') { setOff(true); setTimeout(() => setOff(false), 400) } }} /></div>)}<Ask open={ask} set={setAsk} /></main>
}
export const Gallery = () => {
  const [i, set] = useState(0), [zoom, setZoom] = useState(2), C = ['#f3c9a5', '#2b7a99', '#5b3f86']
  return <main className="p-4"><GlassDialog><GlassDialogTrigger>Look</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Pictures</GlassDialogTitle><GlassMagnifier zoom={zoom} className="aspect-[3/2]" onPointerLeave={() => w.log.push('leave')}><img src={flat(C[i])} alt={'Picture ' + i} /></GlassMagnifier><div className="flex gap-2">{C.map((_, k) => <GlassButton key={k} onClick={() => set(k)}>{'P' + k}</GlassButton>)}<GlassButton onClick={() => setZoom((z) => z + 1)}>Zoom</GlassButton></div></GlassDialogContent></GlassDialog></main>
}
export const Shop = () => {
  const m = arg(), [toast] = useState(() => createToaster()), [cart, setCart] = useState<number[]>([]), [open, setOpen] = useState(false), [ask, setAsk] = useState(false), [liked, setLiked] = useState<number[]>([])
  w.cart = cart; w.liked = liked
  const all = [1, 2, 3].filter((i) => m !== 'remove' || !cart.includes(i)).sort((a, b) => (m === 'sort' ? +cart.includes(b) - +cart.includes(a) : 0))
  return <main className="grid gap-4 p-4"><div className="grid grid-cols-3 gap-3">{all.map((i) => <GlassProductCard key={i} title={`Mug ${i}`} href={`#mug${i}`} price={20 + i} soldOut={m === 'sold' && cart.includes(i)} media={<img src={flat('#f3c9a5')} alt="" />} mediaAction={<GlassLikeButton variant="soft" size="sm" label={`Keep ${i}`} pressed={liked.includes(i)} onPressedChange={(on) => setLiked((l) => (on ? [...l, i] : l.filter((x) => x !== i)))} />}
    onAdd={async () => { await wait(300); setCart((c) => [...c, i]); if (m === 'toast') toast('In your cart'); if (m === 'sheet') setOpen(true); if (m === 'dialog') setAsk(true); if (m === 'fail') throw new Error('no') }} />)}</div>
    <GlassInput aria-label="After" /><Ask open={ask} set={setAsk} /><GlassSheet side="right" open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>Cart</GlassSheetTitle><GlassSheetBody>{cart.join()}</GlassSheetBody><GlassSheetClose>Go on</GlassSheetClose></GlassSheetContent></GlassSheet><GlassToaster toaster={toast as any} /></main>
}
export const Desk = () => {
  const [ask, setAsk] = useState(false), [apps, set] = useState([0, 1, 2, 3, 4])
  w.apps = apps
  return <main className="flex h-[600px] flex-col justify-between p-4"><GlassInput aria-label="Before" /><div className="flex justify-center"><GlassDock aria-label="Apps">
    <GlassDockItem label="Ask" icon={ICONS[0].icon} onSelect={() => setAsk(true)} />
    <GlassDialog><GlassDialogTrigger asChild><GlassDockItem label="Weather" icon={ICONS[1].icon} /></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sunny</GlassDialogTitle></GlassDialogContent></GlassDialog>
    <GlassMenu><GlassMenuTrigger asChild><GlassDockItem label="More" icon={ICONS[2].icon} /></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => w.log.push('quit')}>Quit</GlassMenuItem></GlassMenuContent></GlassMenu>
    {apps.map((i) => <GlassDockItem key={i} label={`App ${i}`} icon={ICONS[i + 3].icon} running onSelect={() => { w.log.push(i); if (i === 2) set((a) => a.filter((x) => x !== 2)); if (i === 3) set((a) => [3, ...a.filter((x) => x !== 3)]); if (i === 4) return wait(300).then(() => set((a) => [...a, 6])) }} />)}
  </GlassDock></div><Ask open={ask} set={setAsk} /></main>
}
export const Words = () => {
  const [q, setQ] = useState(''), [lang, setLang] = useState('en')
  const T = 'I changed the date twice and never had to call anyone. The second time was half past eleven at night, from a bus with one bar of signal, and the new booking was in my mail before the next stop. My guests never noticed that anything had moved.'
  return <main className="grid gap-4 p-4"><GlassInput aria-label="Filter" value={q} onValueChange={setQ} /><GlassButton onClick={() => setLang('de')}>Deutsch</GlassButton><div className="grid grid-cols-3 gap-3">{['Ana', 'Mateo', 'Hana'].filter((n) => n.toLowerCase().includes(q)).map((n) => <GlassTestimonial key={n} name={n} rating={5} lines={3} description={lang} href="#x" moreLabel={lang === 'de' ? 'Mehr lesen' : undefined} lessLabel={lang === 'de' ? 'Weniger' : undefined}>{T}</GlassTestimonial>)}</div></main>
}
