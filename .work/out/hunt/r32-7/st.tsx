import { useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNotificationBell, GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
const w = globalThis as any; w.log = []
const WORDS = ['The last tram leaves at two', 'With nobody but you', 'And the driver hums a song', '', 'That we never knew', 'Lamps go by like years', 'Someone waves goodbye', 'All along the river', 'Under a paper sky', 'Take me round again', 'Till the morning comes', 'Nobody is waiting', 'Nobody ever runs', 'The last tram leaves at two']
export const LINES = WORDS.map((text, i) => ({ time: i * 4, text }))
export const NEWS: GlassNotification[] = [
  { id: '1', group: 'Mail', title: 'Inès Moreau', description: 'The contract is signed and on its way back to you.', time: Date.now() - 60000 * 5 },
  { id: '2', group: 'Mail', title: 'Tomás', description: 'Lunch on Friday?', time: Date.now() - 60000 * 50 },
  { id: '3', group: 'Mail', title: 'Billing', description: 'Invoice 204 is paid', type: 'success', time: Date.now() - 60000 * 500 },
  { id: '4', group: 'Mail', title: 'Old one', description: 'Behind the fold', time: Date.now() - 86400000 * 3, read: true },
  { id: '5', group: 'Calendar', title: 'Design review', description: 'In ten minutes', type: 'info', time: Date.now(), onSelect: () => w.log.push('review') },
  { id: '6', title: 'Disk almost full', type: 'warning' },
]
const HOURS = Array.from({ length: 12 }, (_, i) => `${i + 8}:00`), D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const DAYS = Array.from({ length: 200 }, (_, i) => ({ date: new Date(Date.UTC(2026, 3, 1) + i * 86400000).toISOString().slice(0, 10), value: (i * 7) % 11 }))
export const TRACKS = ['Night Tram', 'Rain on Rustaveli', 'The Long Way Home Along the River', 'Lamps Go On', 'Salt', 'Sixth', 'Seventh', 'Eighth'].map((title, i) => ({ id: `t${i}`, title, artist: 'Loma & Co', src: `/no${i}.mp3`, duration: 100 + i, peaks: Array.from({ length: 60 }, (_, k) => 0.3 + ((k * 7) % 10) / 15) }))
export const SEATS = ['A', 'B', 'C', 'D'].map((label) => ({ label, seats: ['1', '2', null, '3', '4', '5', '6', null, '7', '8'].map((n) => (n ? label + n : null)) }))
export const CART = [{ id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, originalPrice: 30, quantity: 2, media: <div className="bg-sky-500" /> }, { id: 'pot', title: 'Cast iron pot with a lid', description: '4 litres', price: 1189.5, quantity: 1 }, { id: 'x', title: 'Linen towel', price: 12, soldOut: true }]
const f = (n: string) => (v: any) => w.log.push(`${n} ${JSON.stringify(v)}`)
export const PARTS: Record<string, (p: { size?: any; w?: string }) => ReactNode> = {
  tilt: ({ w = 'w-64' }) => <GlassTiltCard className={`${w} p-5`}><p className="font-semibold">Quiet Harbour</p><GlassTiltLayer depth={30}><p>Row 4, seat 12</p></GlassTiltLayer><GlassButton size="sm">Open</GlassButton></GlassTiltCard>,
  lyrics: ({ size, w = '' }) => <GlassLyrics lines={LINES} value={41} onValueChange={f('lyric')} size={size} className={w} />,
  receipt: ({ w = '' }) => <GlassReceipt title="North & Pine" description="12 Harbour Street" details={[{ label: 'Order', value: 'NP-20417', copy: true }, { label: 'Date', value: '12 October 2026' }]} items={CART} adjustments={[{ label: 'Delivery', amount: 4.5 }, { label: 'Welcome', amount: -10 }]} payments={[{ label: 'Visa ending 4242', amount: 1232 }]} code="https://northandpine.example/r/20417" className={w}>Thank you</GlassReceipt>,
  receiptbare: ({ w = '' }) => <GlassReceipt variant="bare" title="North & Pine" items={CART} payments={[{ label: 'Visa ending 4242', amount: 1232 }]} className={w} />,
  notif: ({ w = '' }) => <GlassNotificationCenter defaultItems={NEWS} onItemsChange={(i) => w && f('n')(i.length)} className={w} />,
  bell: () => <GlassNotificationBell defaultItems={NEWS} />,
  cart: ({ w = '' }) => { const [items, set] = useState(CART); return <GlassShoppingCart items={items} onQuantityChange={(id, quantity) => { f('q')([id, quantity]); set((a) => a.map((x) => (x.id === id ? { ...x, quantity } : x))) }} onRemove={(id) => set((a) => a.filter((x) => x.id !== id))} adjustments={[{ label: 'Delivery', amount: 4.5 }]} onCheckout={() => new Promise((y) => setTimeout(y, 500))} className={w} /> },
  wheel: () => <GlassWheelPicker aria-label="Size" options={['Extra small', 'Small', 'Medium', 'Large', 'Extra large']} defaultValue="Large" onValueChange={f('wheel')} />,
  wheels: () => <GlassWheelPicker aria-label="Cook for"><GlassWheel aria-label="Hours" unit="hours" options={[0, 1, 2, 3, 4, 5]} defaultValue={2} onValueChange={f('h')} /><GlassWheel aria-label="Minutes" unit="min" loop options={[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]} defaultValue={30} onValueChange={f('m')} /></GlassWheelPicker>,
  month: ({ size, w = '' }) => <GlassMonthPicker aria-label="Billing month" size={size} defaultValue="2026-10" today="2026-12-29" onValueChange={f('month')} className={w} />,
  keys: ({ size, w = '' }) => <div className="flex min-w-0 flex-col gap-3"><GlassInput aria-label="Name" inputMode="none" className="w-full" /><GlassVirtualKeyboard size={size} extra={['@', '.com']} className={w} /></div>,
  heat: ({ w = '' }) => <GlassHeatmap aria-label="Visitors" rows={D} columns={HOURS} data={D.map((_, r) => HOURS.map((_, c) => (r === 2 && c === 3 ? null : (r * 13 + c * 7) % 40)))} onActiveChange={f('heat')} className={w} />,
  days: ({ w = '' }) => <GlassHeatmapDays aria-label="Runs" data={DAYS} onActiveChange={f('day')} className={w} />,
  seats: ({ size, w = '' }) => <GlassSeatPicker aria-label="Seats" rows={SEATS} taken={['A3', 'B4']} defaultValue={['C3']} max={3} size={size} onValueChange={f('seat')} className={w} />,
  download: ({ size, w = '' }) => <GlassDownloadButton size={size} onDownload={({ progress }) => new Promise<void>((y) => { let i = 0; const t = setInterval(() => { progress(++i / 10); if (i > 9) { clearInterval(t); y() } }, 120) })} className={w} />,
  list: ({ w = '' }) => <GlassPlaylist tracks={TRACKS} defaultValue="t5" title="Harbour Evenings" trackActions={(t) => [{ label: 'Remove', onSelect: () => f('rm')(t.id) }]} onValueChange={f('song')} className={w} />,
  country: ({ size, w = '' }) => <GlassCountryPicker aria-label="Country" defaultValue="GE" suggested={['TR', 'US']} size={size} onValueChange={f('country')} className={w} />,
}
const Part = ({ n, size, w }: { n: string; size?: any; w?: string }) => { const C = PARTS[n] as any; return <C size={size} w={w} /> }
const Sh = ({ side, body, children }: any) => { const [o, s] = useState(false); w.open = () => s(true); w.close = () => s(false); return <GlassSheet side={side} open={o} onOpenChange={s}><GlassSheetContent><GlassSheetTitle>Details</GlassSheetTitle>{body ? <GlassSheetBody>{children}</GlassSheetBody> : children}</GlassSheetContent></GlassSheet> }
const PLACES: Record<string, (p: { children: ReactNode }) => ReactNode> = {
  page: ({ children }) => <>{children}</>,
  sheet: ({ children }) => <Sh side="bottom" body>{children}</Sh>, sheetRaw: ({ children }) => <Sh side="bottom">{children}</Sh>, sheetLeft: ({ children }) => <Sh side="left" body>{children}</Sh>, sheetTop: ({ children }) => <Sh side="top" body>{children}</Sh>,
  dialog: ({ children }) => { const [o, s] = useState(false); w.open = () => s(true); w.close = () => s(false); return <GlassDialog open={o} onOpenChange={s}><GlassDialogContent><GlassDialogTitle>Details</GlassDialogTitle>{children}</GlassDialogContent></GlassDialog> },
  popover: ({ children }) => { const [o, s] = useState(false); w.open = () => s(true); w.close = () => s(false); return <div className="flex justify-center"><GlassPopover open={o} onOpenChange={s}><GlassPopoverTrigger>More</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Details</GlassPopoverTitle>{children}</GlassPopoverContent></GlassPopover></div> },
  tabs: ({ children }) => { const [o, s] = useState('a'); w.open = () => s('b'); w.close = () => s('a'); return <div className="flex flex-col gap-3"><GlassTabs aria-label="View" value={o} onValueChange={s} options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} /><GlassPanel className="p-4"><div hidden={o !== 'a'}>One</div><div hidden={o !== 'b'}>{children}</div></GlassPanel></div> },
  accordion: ({ children }) => { const [o, s] = useState<string[]>([]); w.open = () => s(['b']); w.close = () => s([]); return <GlassAccordion className="w-full max-w-md" value={o} onValueChange={(v: any) => s(v)}><GlassAccordionItem value="a"><GlassAccordionTrigger>First</GlassAccordionTrigger><GlassAccordionContent>One</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Second</GlassAccordionTrigger><GlassAccordionContent>{children}</GlassAccordionContent></GlassAccordionItem></GlassAccordion> },
  collapsible: ({ children }) => { const [o, s] = useState(false); w.open = () => s(true); w.close = () => s(false); return <GlassPanel className="max-w-md p-4"><GlassCollapsible open={o} onOpenChange={s}><GlassCollapsibleTrigger>More</GlassCollapsibleTrigger><GlassCollapsibleContent>{children}</GlassCollapsibleContent></GlassCollapsible></GlassPanel> },
  carousel: ({ children }) => { w.open = () => (document.querySelector('[aria-label*="ext"]') as any)?.click(); return <GlassCarousel aria-label="Cards" slideSize="min(86cqw, 380px)"><GlassCarouselSlides><GlassCarouselItem><GlassPanel className="h-40 p-4">One</GlassPanel></GlassCarouselItem><GlassCarouselItem><GlassPanel className="p-4">{children}</GlassPanel></GlassCarouselItem><GlassCarouselItem><GlassPanel className="h-40 p-4">Three</GlassPanel></GlassCarouselItem></GlassCarouselSlides><GlassCarouselControls /></GlassCarousel> },
  fixed: ({ children }) => { const [o, s] = useState(false); w.open = () => s(true); w.close = () => s(false); return o ? <div data-box="" className="fixed right-4 bottom-4 h-96 w-80 overflow-y-auto rounded-3xl bg-white p-4 dark:bg-neutral-900"><div className="h-24">Above</div>{children}<div className="h-64">Below</div></div> : null },
  navbar: ({ children }) => <><GlassNavbar className="sticky top-3 z-10"><GlassNavbarBrand>Harbour</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction>Sign in</GlassNavbarAction></GlassNavbarActions></GlassNavbar><div className="mt-6 flex justify-center">{children}</div><div className="h-[900px]" /></>,
}
let key = 0
export const Kit = () => {
  const [at, set] = useState<[string, string, any, string?]>(['page', 'tilt', undefined])
  w.show = (...a: any) => { key++; flushSync(() => set(a)) }
  const P = PLACES[at[0]]
  return <main key={key} className="p-4"><P><Part n={at[1]} size={at[2]} w={at[3]} /></P></main>
}
// Its room: each in boxes of 160, 240, 300 px, and one that is wide.
export const Room = () => {
  const [[n, sizes, wide], set] = useState<[string, any[], boolean]>(['tilt', [undefined], false])
  w.room = (...a: any) => { key++; flushSync(() => set(a)) }
  return <main key={key} className="p-4">{wide ? <Part n={n} w="w-full" /> : sizes.map((s: any) => <div key={String(s)} className="mb-6 flex items-start gap-6">{[160, 240, 300].map((x) => <div key={x} data-x={x} style={{ width: x }} className="min-w-0 shrink-0 outline-1 outline-red-400 outline-dashed"><Part n={n} size={s} w={['tilt', 'cart', 'heat', 'days', 'seats', 'receiptbare'].includes(n) ? (n === 'tilt' ? 'w-full' : '') : n === 'keys' || n === 'notif' || n === 'list' || n === 'lyrics' ? 'w-full' : ''} /></div>)}</div>)}</main>
}
