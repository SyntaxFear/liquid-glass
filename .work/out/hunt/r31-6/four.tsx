// Not seen tried. XY Pad: settings that load (off, then the server's value), then moved while the phone is turned; one on a slide of a Carousel. Result Page: a Suspense around it, a Download Button and Confetti in it, pressed Copy. Gauge: each a link to its room; from the same page printed.
// Sign-in: Enter held, two quick presses; one way that comes later (passkeys are asked for). Card Stack: found by a search field over it, shuffled, and one that turns by itself until somebody touches it.
import { Suspense, use, useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
export function Loads() {
  const [at, set] = useState<{ x: number; y: number }>()
  useEffect(() => { const t = setTimeout(set, 700, { x: 20, y: 80 }); return () => clearTimeout(t) }, [])
  return <form onSubmit={(e) => { e.preventDefault(); say(Object.fromEntries(new FormData(e.currentTarget))) }}><GlassXYPad aria-label="Lamp" className="w-full" disabled={!at} value={at ?? { x: 50, y: 50 }} onValueChange={set} x={{ label: 'Pan', name: 'pan' }} y={{ label: 'Tilt', name: 'tilt' }} /><GlassButton type="submit">Save</GlassButton></form>
}
export function Slides() { return <GlassCarousel aria-label="Lamps" className="w-full"><GlassCarouselSlides>{['Hall', 'Desk', 'Bed'].map((name) => <GlassCarouselItem key={name}><GlassPanel className="p-4"><h3>{name}</h3><GlassXYPad aria-label={name} className="w-full" onValueCommit={(v) => say([name, v])} /></GlassPanel></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel> }
const answer = new Promise<{ paid: boolean }>((done) => setTimeout(done, 900, { paid: true }))
function Said() { const { paid } = use(answer); return <GlassResultPage autoFocus kind={paid ? 'done' : 'error'} title="You are going to Svaneti" details={<GlassDescriptionList><GlassDescriptionItem label="Booking" copy>SV-2041</GlassDescriptionItem></GlassDescriptionList>} actions={<GlassResultPageAction onClick={() => say('trips')}>To my trips</GlassResultPageAction>} >The tickets are on their way.</GlassResultPage> }
export function Waits() { return <Suspense fallback={<GlassSpinner />}><Said /></Suspense> }
export function Rooms() {
  const [n, set] = useState(0)
  useEffect(() => { const t = setTimeout(set, 500, 1); return () => clearTimeout(t) }, [])
  return <div className="grid grid-cols-3 gap-3">{['Hall', 'Kitchen', 'Attic'].map((name, i) => <GlassPanel key={name} className="p-3"><a href={`#${name}`} className="block text-center"><GlassGauge size="sm" label={name} value={n ? 20 + i * 1.5 : undefined} min={10} max={30} format={{ maximumFractionDigits: 1, minimumFractionDigits: 1 }} /></a></GlassPanel>)}</div>
}
export function Enter() {
  const [key, set] = useState(false)
  useEffect(() => { const t = setTimeout(set, 600, true); return () => clearTimeout(t) }, [])
  return <GlassSignInButtons onSignIn={(way) => { say(way); return new Promise((done) => setTimeout(done, 700)) }}>{key && <GlassSignInButton value="key">Passkey</GlassSignInButton>}<GlassSignInButton value="mail">Mail</GlassSignInButton><GlassSignInButton value="work" asChild><a href="#work">Work</a></GlassSignInButton></GlassSignInButtons>
}
const DISHES = ['Khinkali', 'Lobio', 'Badrijani', 'Khachapuri', 'Pkhali', 'Lobiani']
export function Dishes() {
  const [q, setQ] = useState('')
  const [all, setAll] = useState(DISHES)
  return <div><GlassInput aria-label="Find" value={q} onValueChange={setQ} /><GlassButton onClick={() => setAll(['Pkhali', 'Lobiani', 'Khinkali', 'Badrijani', 'Lobio', 'Khachapuri'])}>Mix</GlassButton><GlassCardStack aria-label="Dishes" className="h-48 max-w-72">{all.filter((one) => one.toLowerCase().includes(q.toLowerCase())).map((one) => <h3 key={one}>{one}</h3>)}</GlassCardStack></div>
}
export function Turns() {
  const [at, set] = useState(0)
  const [stop, setStop] = useState(false)
  useEffect(() => { if (stop) return; const t = setInterval(() => set((n) => (n + 1) % 3), 500); return () => clearInterval(t) }, [stop])
  return <GlassCardStack loop aria-label="News" className="h-48 max-w-72" value={at} onValueChange={set} onPointerDown={() => setStop(true)}>{['One', 'Two', 'Three'].map((one) => <h3 key={one}>{one}</h3>)}</GlassCardStack>
}
