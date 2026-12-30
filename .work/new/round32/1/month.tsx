import { useEffect, useRef, useState } from 'react'
import * as TL from '@/components/liquid-glass/glass-transfer-list'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem, GlassCarouselControls, GlassCarouselIndicators } from '@/components/liquid-glass/glass-carousel'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassCard } from '@/components/liquid-glass/glass-card'

const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="500"><rect width="300" height="500" fill="${c}"/></svg>`)}`
const opts = ['Projector', 'Whiteboard', 'Microphone', 'Tea', 'Coffee', 'Water', 'Flipchart'].map((l) => ({ value: l.toLowerCase(), label: l }))
const names = ['Ana Beridze', 'Yuki Tanaka', 'Kwame Mensah', 'Priya Raman', 'Jonas Weber', 'Mina Sato']
export const D: Record<string, any> = {
  'transfer-list': { 'aria-label': 'Room', options: opts, defaultValue: ['tea'] },
  battery: { value: 64, label: 'Phone' },
  equalizer: { 'aria-label': 'Sound', defaultValue: [3, 5, 0, -2, 4, 6] },
  testimonial: { name: 'Ana Beridze', description: 'Runs a bakery in Batumi', rating: 5, trailing: 'May 2026', children: 'We were open again by noon, and the ovens have not been cold since. I would do it again.' },
  leaderboard: { 'aria-label': 'Week', podium: true, items: names.map((name, i) => ({ id: name.split(' ')[0].toLowerCase(), name, score: 1204 - i * 120, change: i - 2, me: i === 5, description: i % 2 ? 'Kitchen' : undefined })) },
  'story-viewer': { people: ['Ana', 'Yuki', 'Kwame'].map((n, i) => ({ id: n.toLowerCase(), name: n, stories: [1, 2, 3].slice(i).map((k) => ({ src: pic(['#0a84ff', '#30b060', '#c04020'][k % 3]) + '#' + n + k, alt: `${n} ${k}`, caption: `Caption ${n} ${k}`, when: '2h' })) })) },
  'org-chart': { 'aria-label': 'House', items: [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'yuki', label: 'Yuki Tanaka' }, { value: 'jonas', label: 'Jonas Weber' }] }, { value: 'lena', label: 'Lena Vogt', description: 'Garden' }] }] },
  'analog-clock': { at: '2026-10-16T09:10:30Z', timeZone: 'Asia/Tokyo', label: 'Tokyo', seconds: true },
  coupon: { offer: '20% off', title: 'Your first order', description: 'On everything but gift cards', code: 'HELLO20', expires: '2030-01-31', onApply: () => new Promise((r) => setTimeout(r, 300)) },
  joystick: { label: 'Camera' },
  'xy-pad': { 'aria-label': 'Filter', defaultValue: { x: 30, y: 60 }, x: { label: 'Cutoff' }, y: { label: 'Resonance' } },
  'booking-slots': { 'aria-label': 'Visit', today: '2026-10-14', slots: ['2026-10-16T09:00', '2026-10-16T09:30', '2026-10-16T13:00', '2026-10-19T10:00', '2026-10-19T18:30', '2026-11-03T11:00'] },
  'storage-meter': { label: 'iPhone', max: 128e9, data: [{ label: 'Photos', value: 41.2e9 }, { label: 'Apps', value: 22.8e9 }, { label: 'Music', value: 6.1e9 }] },
}
export const C: Record<string, any> = { 'transfer-list': TL.GlassTransferList, battery: GlassBattery, equalizer: GlassEqualizer, testimonial: GlassTestimonial, leaderboard: GlassLeaderboard, 'story-viewer': GlassStoryViewer, 'org-chart': GlassOrgChart, 'analog-clock': GlassAnalogClock, coupon: GlassCoupon, joystick: GlassJoystick, 'xy-pad': GlassXYPad, 'booking-slots': GlassBookingSlots, 'storage-meter': GlassStorageMeter }
const q = () => new URLSearchParams(location.search)
const extra = (c: string) => { try { return (JSON.parse(q().get('p') ?? '{}') ?? {})[c] ?? {} } catch { return {} } }
const One = ({ c }: { c: string }) => { const T = C[c]; return <T {...D[c]} {...extra(c)} /> }

// Every component in one width: ?w=240&only=a,b
export const Width = () => {
  const w = +(q().get('w') ?? 240), only = q().get('only')?.split(',') ?? Object.keys(C)
  return <main className="flex flex-wrap items-start gap-6 p-6">{only.map((c) => <div key={c} data-c={c} style={{ width: w }} className="outline outline-1 outline-red-500/40"><One c={c} /></div>)}</main>
}
// One place, on from the start or opened later: ?where=sheet-left&c=…
export const Place = () => {
  const where = q().get('where')!, only = (q().get('c') ?? '').split(','), later = q().get('later')
  const [open, setOpen] = useState(!later); (window as any).go = setOpen
  const [tab, setTab] = useState(later ? 'a' : 'b'); (window as any).tab = setTab
  const box = <div className="flex flex-col gap-5" data-in="">{only.map((c) => <div key={c} data-c={c}><One c={c} /></div>)}</div>
  const page = <div className="p-4"><p>Page</p>{Array.from({ length: 40 }, (_, i) => <p key={i} className="py-2">Line {i}</p>)}</div>
  if (where.startsWith('sheet')) return <main>{page}<GlassSheet side={where.split('-')[1] as any} open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle>{q().get('body') ? <GlassSheetBody>{box}</GlassSheetBody> : box}</GlassSheetContent></GlassSheet></main>
  if (where === 'dialog') return <main>{page}<GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle>{box}</GlassDialogContent></GlassDialog></main>
  if (where === 'popover') return <main className="p-10"><GlassPopover open={open} onOpenChange={setOpen}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Title</GlassPopoverTitle>{box}</GlassPopoverContent></GlassPopover>{page}</main>
  if (where === 'tabs') return <main className="p-6"><GlassTabs aria-label="T" value={tab} onValueChange={setTab} options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} /><div role="tabpanel" className="pt-4">{(q().get('keep') ? <><p hidden={tab !== 'a'}>First</p><div hidden={tab !== 'b'}>{box}</div></> : tab === 'a' ? <p>First</p> : box)}</div></main>
  if (where === 'collapsible') return <main className="p-6"><GlassCollapsible open={open} onOpenChange={setOpen}><GlassCollapsibleTrigger>More</GlassCollapsibleTrigger><GlassCollapsibleContent>{box}</GlassCollapsibleContent></GlassCollapsible></main>
  if (where === 'carousel') return <main className="p-6"><GlassCarousel aria-label="C" className="w-full max-w-md"><GlassCarouselSlides>{['x', ...only].map((c, i) => <GlassCarouselItem key={c}>{i ? <div data-c={c} className="p-3"><One c={c} /></div> : <p>First</p>}</GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls><GlassCarouselIndicators /></GlassCarouselControls></GlassCarousel></main>
  if (where === 'fixed') return <main>{page}<div data-scroll="" className="fixed inset-y-0 right-0 w-80 overflow-y-auto bg-white p-4 dark:bg-neutral-900">{open && box}</div></main>
  if (where === 'navbar') return <main><GlassNavbar className="sticky top-2"><b>Brand</b></GlassNavbar><div className="p-6">{box}</div>{page}</main>
  return <main className="p-6">{open && box}</main>
}
// Props put from the test: put({…}) in one render; hold: 'yes' | 'no' | 'refuse'
export const Live = () => {
  const c = q().get('c')!, T = C[c], key = c === 'coupon' ? 'applied' : 'value', on = c === 'coupon' ? 'onAppliedChange' : 'onValueChange'
  const [p, set] = useState<any>({ ...D[c], ...extra(c) })
  const W = window as any; W.log ??= []; W.put = (n: any) => set((o: any) => ({ ...o, ...n }))
  const mode = q().get('mode')
  const cb = c === 'analog-clock' || c === 'battery' || c === 'storage-meter' || c === 'testimonial' || c === 'leaderboard' || c === 'story-viewer' ? {} : { [on]: (v: any) => { W.log.push(v); if (mode === 'hold') set((o: any) => ({ ...o, [key]: v })); if (mode === 'late') setTimeout(() => set((o: any) => ({ ...o, [key]: v })), 120) } }
  const form = useRef<HTMLFormElement>(null); W.sent = () => [...new FormData(form.current!)].map(([a, b]) => `${a}=${b}`).join('&')
  return <main className="p-6"><form ref={form} style={{ width: q().get('w') ? +q().get('w')! : undefined }}><T {...p} {...cb} {...(q().get('fn') ? {} : {})} /></form></main>
}
export const Top = () => {
  const where = q().get('where')!, [open, setOpen] = useState(true); (window as any).go = setOpen
  const lines = Array.from({ length: 80 }, (_, i) => <p key={i} className="py-2">Line {i}</p>), b = <GlassBackToTop {...extra('t')} />
  if (where.startsWith('sheet')) return <main>{lines}<GlassSheet side={where.split('-')[1] as any} open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle>{q().get('body') ? <><GlassSheetBody>{lines}</GlassSheetBody>{b}</> : <>{lines}{b}</>}</GlassSheetContent></GlassSheet></main>
  if (where === 'dialog') return <main>{lines}<GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Terms</GlassDialogTitle>{lines}{b}</GlassDialogContent></GlassDialog></main>
  if (where === 'box') return <main className="p-6"><div className="relative w-60"><div data-scroll="" className="h-80 overflow-y-auto">{lines}</div><GlassBackToTop className="absolute" after={100} {...extra('t')} /></div><GlassCard className="mt-4 p-4">x</GlassCard>{lines}</main>
  if (where === 'fixed') return <main>{lines}<div data-scroll="" className="fixed inset-y-0 right-0 w-80 overflow-y-auto bg-white p-4">{lines}{b}</div></main>
  if (where === 'tabs') return <main className="p-6"><GlassTabs aria-label="T" value={open ? 'a' : 'b'} onValueChange={(v) => setOpen(v === 'a')} options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} />{open ? lines : 'Short'}{b}</main>
  return <main>{lines}{b}</main>
}
