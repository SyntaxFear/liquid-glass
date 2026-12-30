import { useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassAccordion, GlassAccordionList, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
const svg = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><path fill="${a}" d="M0 0h900v600H0z"/><path fill="${b}" d="M450 0h450v600H450zM0 0h200v300H0z"/></svg>`)}`
const A = svg('#2f6f8f', '#c8402f'), B = svg('#e8b020', '#205030')
const act = (f: () => void) => { (window as any).act = f }
const useAct = () => { const [on, set] = useState(false); useEffect(() => act(() => set(true)), []); return on }
const COLOURS = ['#2f6f8f', '#e8b020', '#c8402f', '#205030', '#7a4fc0', '#111111']
const Pane = () => <GlassCard className="w-64 p-4"><p>By the water</p><GlassButton>Book a room</GlassButton></GlassCard>
const Tiles = ({ n = 12, skip }: { n?: number; skip?: boolean }) => <>{Array.from({ length: n }, (_, i) => i).filter((i) => !skip || i % 3 === 2).map((i) => <article key={i} className="mb-4 h-40 rounded-2xl p-4 text-white" style={{ background: COLOURS[i % 6] }}>Room {i}</article>)}</>
const Foot = () => <div className="fixed bottom-4 left-4 z-10"><Pane /></div>
const Head = () => <GlassNavbar><GlassNavbarBrand href="#">Bay</GlassNavbarBrand><GlassNavbarLinks><GlassNavbarLink href="#">Rooms</GlassNavbarLink></GlassNavbarLinks></GlassNavbar>
// a question is opened over a list of coloured cards, a pane is fixed at the foot
export function Faq() { useEffect(() => act(() => (document.querySelector('main button') as HTMLElement).click()), []); return <div><main className="w-[460px] p-4"><Ask /><Tiles /></main><Foot /></div> }
export function Details() { const on = useAct(); return <div><main className="w-[460px] p-4"><details open={on}><summary>More</summary><p className="h-24">Words</p></details><Tiles /></main><Foot /></div> }
// a notice at the top is closed
export function Notice() { const on = useAct(); return <div><main className="w-[460px] p-4">{!on && <p className="h-24">We are closed on Monday</p>}<Tiles /></main><Foot /></div> }
// settings in tabs: every panel stays in the page, one is shown
export function Panels() { const on = useAct(); return <div><main className="w-[460px] p-4">{[0, 1].map((i) => <section key={i} hidden={(on ? 1 : 0) !== i}><div className="h-[900px] rounded-2xl" style={{ background: COLOURS[i * 2] }}>Panel {i}</div></section>)}</main><Foot /></div> }
// a shop: the filter takes rows out, the header stays
export function Shop() { const on = useAct(); useEffect(() => { scrollTo(0, 60) }, []); return <div><Head /><main className="w-[460px] p-4"><Tiles n={18} skip={on} /></main></div> }
export function ShopFoot() { const on = useAct(); return <div><main className="w-[460px] p-4"><Tiles n={18} skip={on} /></main><Foot /></div> }
// pictures without a size that come late and push the page
export function Late() { const on = useAct(); return <div><main className="w-[460px] p-4"><img src={on ? A : undefined} alt="" className="w-full" /><Tiles /></main><Foot /></div> }
// a photo in a box of its own (next/image fill) behind a section that grows
export function Wrapped() { const on = useAct(); return <section className="relative w-[460px] overflow-hidden p-6"><div className="absolute inset-0"><img src={A} alt="" className="size-full object-cover" /></div><div className="relative"><Pane /><p className="mt-4 h-32 text-white">Text</p>{on && <p className="mt-4 h-64 text-white">More</p>}</div></section> }
// a slide of the page's own, another element for each
export function Keyed() { const on = useAct(); return <div className="relative h-[300px] w-[450px] overflow-hidden"><div key={+on} className="absolute inset-0" style={{ background: on ? COLOURS[2] : COLOURS[0] }} /><div className="absolute inset-0 grid place-items-center"><Pane /></div></div> }
export function KeyedFade() { const on = useAct(); return <div className="relative h-[300px] w-[450px] overflow-hidden"><style>{'@keyframes f{from{opacity:0}}'}</style><div key={+on} className="absolute inset-0" style={{ animation: 'f .5s both', background: on ? COLOURS[2] : COLOURS[0] }} /><div className="absolute inset-0 grid place-items-center"><Pane /></div></div> }
export function KeyedPhoto() { const on = useAct(); return <div className="relative h-[300px] w-[450px] overflow-hidden"><div key={+on} className="absolute inset-0 bg-cover" style={{ backgroundImage: `url("${on ? B : A}")` }} /><div className="absolute inset-0 grid place-items-center"><Pane /></div></div> }
// a cover that is taken away
export function Cover() { const on = useAct(); return <div className="relative h-[300px] w-[450px] overflow-hidden" style={{ background: COLOURS[2] }}>{!on && <div className="absolute inset-0 bg-neutral-300" />}<div className="absolute inset-0 grid place-items-center"><Pane /></div></div> }
// the theme turns with a fade
export function Theme() { useEffect(() => act(() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }), []); return <div className="h-[600px] w-[460px] bg-white p-6 transition-colors duration-700 dark:bg-neutral-900"><div className="h-40 rounded-2xl bg-sky-300 p-6 transition-colors duration-1000 dark:bg-sky-900"><Pane /></div></div> }
// an app of one screen: its middle scrolls, a pane lies over its foot
export function Shell() { useEffect(() => act(() => (document.querySelector('main button') as HTMLElement).click()), []); return <div className="relative h-[600px] w-[480px]"><main className="h-full overflow-auto"><div className="p-4"><Ask /><Tiles /></div></main><div className="absolute bottom-4 left-4"><Pane /></div></div> }
export function ShellShop() { const on = useAct(); return <div className="relative h-[600px] w-[480px]"><main className="h-full overflow-auto"><div className="p-4"><Tiles n={18} skip={on} /></div></main><div className="absolute bottom-4 left-4"><Pane /></div></div> }
// the router whose pages fade in
export function RouterFade() { const on = useAct(); return <div><style>{'@keyframes pg{from{opacity:0;transform:translateY(8px)}}'}</style><main key={+on} style={{ animation: 'pg .4s ease-out both' }} className="w-[460px] p-4">{on ? <section className="h-[800px] bg-[#c8402f]">Rooms</section> : <section className="h-[800px] bg-[#205030]">Home</section>}</main><Foot /></div> }

const Ask = () => <GlassAccordion><GlassAccordionList>{['When do you open?', 'Where are you?', 'May I bring a dog?'].map((q) => <GlassAccordionItem key={q} value={q}><GlassAccordionTrigger>{q}</GlassAccordionTrigger><GlassAccordionContent><p>At nine, by the water, and yes: on a lead, in the garden and in the rooms on the ground floor.</p></GlassAccordionContent></GlassAccordionItem>)}</GlassAccordionList></GlassAccordion>
// questions over the rest of the page, nothing pinned
export function FaqAlone() { useEffect(() => act(() => (document.querySelector('main button') as HTMLElement).click()), []); return <main className="w-[460px] p-4"><Ask /><h2 className="mt-4 text-3xl font-bold">Rooms and prices for the summer</h2><Tiles /></main> }
export function FaqLast() { useEffect(() => act(() => ([...document.querySelectorAll('main button')].at(-1) as HTMLElement).click()), []); return <main className="w-[460px] p-4"><Ask /><Tiles /></main> }
