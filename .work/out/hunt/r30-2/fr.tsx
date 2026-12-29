import { useRef, useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

const w = (typeof window === 'undefined' ? {} : window) as any
w.calls ??= []
const say = (what: string) => (...v: any[]) => void w.calls.push([what, ...v.filter((x) => typeof x !== 'object' || Array.isArray(x))])
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
export const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><path fill="#f3c9a5" d="M0 0h600v400H0z"/><circle cx="300" cy="200" r="120" fill="#2b7a99"/><path d="M260 160h80v80h-80z" fill="#fff"/><path d="M40 40h60v60H40zM500 300h60v60h-60z" fill="#e4573d"/></svg>')}`
const first = [
  { id: 'mug', title: 'Enamel mug', description: 'Sea blue', media: <img src={pic} alt="" />, price: 24, originalPrice: 32, quantity: 2 },
  { id: 'lamp', title: 'Reading lamp', description: 'Poppy red', media: <img src={pic} alt="" />, price: 89.5, max: 3 },
  { id: 'book', title: 'Field notebook', price: 6.8 },
]
function Cart({ bare }: { bare?: boolean }) {
  const [items, setItems] = useState<any[]>(first)
  return <GlassShoppingCart variant={bare ? 'bare' : 'panel'} title={bare ? null : 'Cart'} aria-label="Cart" items={items} onQuantityChange={(id, quantity) => { say('q')(id, quantity); setItems((all) => all.map((item) => (item.id === id ? { ...item, quantity } : item))) }} onRemove={(id) => { say('rm')(id); setItems((all) => all.filter((item) => item.id !== id)) }} adjustments={[{ label: 'Delivery', amount: 4.5 }]} onCheckout={() => { say('pay')(); return wait(900) }} className="max-w-sm" />
}
const words = [['quiet', 64], ['breakfast', 41, 'orange'], ['garden', 33, 'green'], ['the view', 27], ['friendly', 25], ['apricot jam', 19, 'orange'], ['old stairs', 14], ['swallows', 13, 'green'], ['linen', 12], ['coffee', 12]].map(([label, value, tone]) => ({ label, value, tone })) as any[]
const steps: any[] = [{ id: 'ask', label: 'A guest asks', description: 'By letter, by phone or on the site.' }, { id: 'free', label: 'Room free?', description: 'The calendar knows.' }, { id: 'offer', label: 'Send an offer', description: 'With the price of every night.' }, { id: 'other', label: 'Other nights', description: 'The nearest that are free.' }]
const ways = [{ from: 'ask', to: 'free' }, { from: 'free', to: 'offer', label: 'Yes' }, { from: 'free', to: 'other', label: 'No' }, { from: 'other', to: 'free', label: 'Try these' }]
function Pin() {
  const [pin, setPin] = useState('')
  return <div className="grid justify-items-center gap-4"><GlassOtpInput aria-label="PIN" length={4} value={pin} onValueChange={(v) => { say('otp')(v); setPin(v) }} onComplete={say('otpdone')} /><GlassNumberKeypad className="w-full max-w-72" value={pin} onValueChange={(v) => { say('pad')(v); setPin(v) }} maxLength={4} onComplete={say('paddone')} corner={<GlassSoftButton size="sm" variant="bare">Help</GlassSoftButton>} /></div>
}
function Keys() {
  return <div className="grid gap-3"><GlassInput aria-label="Name" inputMode="none" className="w-full" /><GlassVirtualKeyboard size="sm" className="w-full" extra={['@', '.com']} /></div>
}
function Scroll() {
  return <div className="relative"><div data-box="" className="h-56 overflow-y-auto">{Array.from({ length: 20 }, (_, i) => <p key={i} className="py-2">Line {i + 1} of a long text that goes on for a while.</p>)}</div><GlassScrollProgress className="absolute" /></div>
}
const seats = ['A', 'B', 'C'].map((label) => ({ label, seats: [1, 2, null, 3, 4, null, 5, 6].map((n) => (n ? { id: `${label}${n}`, tier: label === 'A' ? 'stalls' : label === 'B' ? 'circle' : undefined } : null)) }))
export const PARTS: Record<string, (bare: boolean) => ReactNode> = {
  'flip-card': () => <GlassFlipCard aria-label="Word" className="h-52 w-full max-w-72 p-5" onFlippedChange={say('flip')} front={<div><h3 className="pe-8 text-lg font-semibold">Saudade</h3><p>What does it mean?</p></div>} back={<div className="flex flex-col gap-3"><p className="pe-8">A longing for someone far away.</p><GlassSelect label="Again" options={[{ value: 'a', label: 'Tomorrow' }, { value: 'b', label: 'Next week' }]} defaultValue="a" onValueChange={say('sel')} /></div>} />,
  'flow-diagram': () => <GlassFlowDiagram aria-label="How" nodes={steps} data={ways} onActiveChange={say('active')} className="max-w-md" />,
  'follow-button': (bare) => <div className="flex flex-wrap gap-3">{bare ? <GlassFollowButton variant="soft" aria-label="Follow Ana" onPressedChange={say('follow')} /> : <GlassFollowButton aria-label="Follow Ana" onPressedChange={say('follow')} />}<GlassFollowButton variant="soft" size="sm" aria-label="Follow Bo" defaultPressed onPressedChange={say('follow2')} /></div>,
  'pricing-table': () => <GlassPricingTable periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a month, paid yearly' }]} plans={[{ value: 'solo', title: 'Solo', price: { month: 10, year: 8 }, features: ['1 seat', { label: 'Help by phone', included: false }] }, { value: 'team', title: 'Team', price: { month: 20, year: 16 }, highlighted: true, badge: 'Most taken', features: ['10 seats'] }]} compare={[{ label: 'Seats', values: { solo: 1, team: 10 } }]} onChoose={async (...a) => { say('choose')(...a); await wait(700) }} />,
  'shopping-cart': (bare) => <Cart bare={bare} />,
  'scroll-progress': () => <Scroll />,
  stopwatch: (bare) => <GlassStopwatch variant={bare ? 'plain' : 'glass'} aria-label="Run" onLapsChange={say('laps')} onRunningChange={say('run')} onReset={say('reset')} />,
  'word-cloud': () => <GlassWordCloud aria-label="Words" data={words} height={220} onActiveChange={say('active')} className="w-full max-w-md" />,
  footer: (bare) => <GlassFooter variant={bare ? 'plain' : 'glass'}><GlassFooterBrand href="#top" description="Slow travel, since 2014.">Wayfare</GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Trips" onOpenChange={(o) => say('open')(o)}><GlassFooterLink href="#a">Svaneti</GlassFooterLink><GlassFooterLink href="#b" current>Lofoten</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Company"><GlassFooterLink href="#c">About</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026 Wayfare<GlassFooterLink href="#t">Terms</GlassFooterLink><GlassFooterActions><GlassSelect label="Language" options={[{ value: 'en', label: 'English' }, { value: 'ka', label: 'Georgian' }]} defaultValue="en" onValueChange={say('lang')} /></GlassFooterActions></GlassFooterEnd></GlassFooter>,
  'number-keypad': () => <Pin />,
  magnifier: () => <GlassMagnifier className="aspect-[3/2] max-w-sm" rest={{ x: 20, y: 25 }}><img src={pic} alt="A disc" /></GlassMagnifier>,
  'product-card': () => <GlassProductCard title="Enamel mug" href="#mug" price={24} originalPrice={32} badge="New" rating={4.5} ratingCount={12} media={<img src={pic} alt="" />} mediaAction={<GlassToggle size="sm" iconOnly aria-label="Keep">+</GlassToggle>} onAdd={async () => { say('add')(); await wait(700) }} className="max-w-64" />,
  'virtual-keyboard': () => <Keys />,
  'seat-picker': () => <GlassSeatPicker aria-label="Seats" rows={seats} taken={['A3', 'B4']} tiers={[{ id: 'stalls', label: 'Stalls', price: '$84', tone: 'orange' }, { id: 'circle', label: 'Circle', price: '$56', tone: 'green' }]} max={3} defaultValue={['B2']} onValueChange={say('seats')} />,
}
const part = () => new URLSearchParams(location.search).get('d')!.split('/')[2]
const Part = ({ bare = false }) => <div data-part="">{PARTS[part()](bare)}</div>
const Ground = ({ children }: { children: ReactNode }) => <main className="relative isolate min-h-screen overflow-clip p-5"><span aria-hidden className="absolute top-24 left-[8%] -z-10 size-56 rounded-full bg-[#0a84ff]" /><span aria-hidden className="absolute top-60 right-[10%] -z-10 size-64 rounded-full bg-[#ff9f0a]" />{children}</main>
export const Page = () => <Ground><Part /></Ground>
export const Popover = () => <Ground><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-96 max-w-[calc(100vw-2rem)]"><GlassPopoverTitle>Title</GlassPopoverTitle><Part bare /></GlassPopoverContent></GlassPopover></Ground>
export const Dialog = () => <Ground><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><Part bare /></GlassDialogContent></GlassDialog></Ground>
export const Sheet = () => <Ground><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><Part bare /></GlassSheetBody></GlassSheetContent></GlassSheet></Ground>
