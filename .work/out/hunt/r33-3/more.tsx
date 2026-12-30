import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'

const w = window as any
w.calls = []
const say = (n: string) => (v?: any) => void w.calls.push([n, v])
/** A layout with the line, whose page changes under it. */
export function Route() {
  const [page, go] = useState('a'); w.go = go
  return <><GlassScrollProgress from="article" />{page === 'a' ? <main key="a"><article style={{ height: 3000, background: '#cde' }} /></main> : page === 'b' ? <main key="b"><article style={{ height: 1500, background: '#edc' }} /><div style={{ height: 1500 }} /></main> : <main key="c" style={{ height: 3000 }}>no text here</main>}</>
}
export const Sticks = () => <div className="flex gap-6"><GlassJoystick label="Move" onValueChange={say('L')} /><GlassJoystick label="Look" onValueChange={say('R')} /></div>
const WHERE = [{ value: 'lake', label: 'Lake', votes: 2 }, { value: 'park', label: 'Park', votes: 1 }]
export const Polls = () => <form onSubmit={(e) => { e.preventDefault(); w.sent = [...new FormData(e.currentTarget)].map(String) }}><GlassPoll name="q" question="One" options={WHERE} /><GlassPoll name="q" question="Two" options={WHERE} /><GlassPoll name="m" multiple question="Three" options={WHERE} /><button id="send">Send</button></form>
export function Boards() {
  const a = useRef<HTMLInputElement>(null); const [two, set] = useState(true); w.two = set
  return <><GlassInput aria-label="A" ref={a} onValueChange={say('A')} />{two && <GlassInput aria-label="B" onValueChange={say('B')} />}<GlassVirtualKeyboard size="sm" target={a} data-k="1" /><GlassVirtualKeyboard size="sm" data-k="2" /></>
}
export const Loads = () => <div className="flex gap-3">{['a', 'b'].map((n) => <GlassDownloadButton key={n} label={`Get ${n}`} onDownload={({ progress, signal }) => new Promise((done, fail) => { say('start')(n); progress(null); signal.addEventListener('abort', () => { say('stop')(n); fail(signal.reason) }); (w.d ??= {})[n] = { progress, done } })} onDownloaded={() => say('there')(n)} onDownloadError={() => say('error')(n)} />)}</div>
export const Links = () => <div onClick={(e) => { if ((e.target as Element).closest('a')) e.preventDefault() }}><GlassLanguageSwitcher languages={[{ value: 'en', href: '/en' }, { value: 'de', href: '/de' }, { value: 'fr', href: '/fr' }]} onValueChange={say('value')} /></div>
/** Signed out from its own item, which takes the menu away and opens a dialog. */
export function Out() {
  const [user, set] = useState<any>({ name: 'Ana Beridze', email: 'ana@example.com' }); const [ask, setAsk] = useState(false)
  return <><GlassNavbar><span className="flex-1">Shop</span>{user ? <GlassUserMenu variant="plain" user={user}><GlassMenuItem onSelect={() => setAsk(true)}>Delete account</GlassMenuItem><GlassMenuItem onSelect={() => set(null)}>Sign out</GlassMenuItem></GlassUserMenu> : <button id="in" onClick={() => set({ name: 'Bo Li' })}>Sign in</button>}</GlassNavbar>
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Sure?</GlassDialogTitle><GlassButton onClick={() => { setAsk(false); set(null) }}>Delete</GlassButton></GlassDialogContent></GlassDialog><div style={{ height: 2000 }} /></>
}
/** One kind inside the other: a menu, a pane of apps, a receipt and a poll in a popover. */
export const In = () => <GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-96"><div className="flex gap-2"><GlassLanguageSwitcher variant="plain" languages={['en', 'de', 'fr']} /><GlassAppSwitcher variant="plain" apps={[{ value: 'a', label: 'Mail' }, { value: 'b', label: 'Docs' }]} defaultValue="a" onValueChange={say('app')} /></div><GlassPoll question="Where?" options={WHERE} onValueChange={say('vote')} /><GlassReceipt variant="bare" title="Shop" items={[{ id: 'a', title: 'Mug', price: 3 }]} /></GlassPopoverContent></GlassPopover>
export const Moving = () => <GlassMarquee className="w-[600px]">{['Ana', 'Bo', 'Cy'].map((n) => <GlassTestimonial key={n} variant="plate" name={n} rating={5} className="w-64">We were open again by noon.</GlassTestimonial>)}</GlassMarquee>
/** New data every second, as a live log gives it. */
export function Live() {
  const [n, set] = useState(0); useEffect(() => { w.next = () => set((x) => x + 1) }, [])
  return <GlassJsonViewer aria-label="Log" search="Search" defaultExpanded={2} data={{ at: n, list: Array.from({ length: 2000 }, (_, i) => ({ id: i, v: i === 3 ? n : 0 })) }} />
}
const FLOW = [{ from: 'Order', to: 'In stock?' }, { from: 'In stock?', to: 'Pack', label: 'Yes' }, { from: 'In stock?', to: 'Reorder', label: 'No' }, { from: 'Reorder', to: 'In stock?' }]
/** All of them for a picture, with real glass. */
export const All = () => (
  <div className="grid grid-cols-3 items-start gap-6">
    <GlassTestimonial name="Ana Beridze" description="Runs a bakery" rating={4}>We were open again by noon.</GlassTestimonial>
    <GlassPoll question="Where shall we meet?" options={WHERE} defaultValue="lake" note="2 days left" />
    <GlassReceipt title="North & Pine" items={[{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }]} code="https://a.example/1" className="w-60" />
    <GlassJoystick label="Camera" />
    <div className="grid gap-3"><GlassMaskedInput aria-label="Plate" mask="@@-###" defaultValue="AB1" className="w-full" /><div className="flex gap-3"><GlassUserMenu user={{ name: 'Ana Beridze', status: 'online' }} /><GlassLanguageSwitcher languages={['en', 'de']} /><GlassAppSwitcher apps={[{ value: 'a', label: 'Mail' }]} /></div><GlassDownloadButton href="/a" /><GlassFlipClock seconds size="sm" /></div>
    <GlassFlowDiagram aria-label="Order" data={FLOW} />
    <GlassJsonViewer title="response.json" data={{ id: 1, user: { name: 'Ana' }, ok: true }} />
    <GlassAddressInput legend="Ship to" defaultValue={{ country: 'US' }} className="w-full" />
    <GlassVirtualKeyboard size="sm" className="w-full" />
    <GlassScrollProgress /><div style={{ height: 900 }} />
  </div>
)
