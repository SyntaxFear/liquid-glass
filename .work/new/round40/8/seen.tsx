import { useEffect, type ReactNode } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const svg = (a: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><path fill="${a}" d="M0 0h900v600H0z"/></svg>`)}`
const R = svg('#c8402f'), T = svg('#2f6f8f')
const Over = ({ children }: { children: ReactNode }) => <div className="relative h-[300px] w-[450px] overflow-hidden">{children}<div className="absolute inset-0 grid place-items-center"><GlassCard id="card" className="h-32 w-64 p-4">By the water</GlassCard></div><div className="absolute right-3 top-3"><GlassButton>Go</GlassButton></div></div>
const img = <img src={R} alt="" className="absolute inset-0 size-full object-cover" />
export const Straight = () => <Over>{img}</Over>
export const Track = () => <Over><div className="flex h-full" style={{ transform: 'translate3d(-100%,0,0)' }}>{[T, R, T].map((s, i) => <img key={i} src={s} alt="" className="h-full w-full shrink-0 object-cover" />)}</div></Over>
export const TrackThird = () => <Over><div className="flex h-full" style={{ transform: 'translate3d(-200%,0,0)' }}>{[T, T, R].map((s, i) => <div key={i} className="min-w-0 shrink-0 grow-0 basis-full"><img src={s} alt="" className="h-full w-full object-cover" /></div>)}</div></Over>
export const TrackColours = () => <Over><div className="flex h-full -translate-x-full">{['#2f6f8f', '#c8402f'].map((c) => <div key={c} className="size-full shrink-0" style={{ background: c }} />)}</div></Over>
export const TrackUp = () => <Over><div className="flex h-full flex-col" style={{ transform: 'translateY(-100%)' }}>{[T, R].map((s, i) => <img key={i} src={s} alt="" className="h-full w-full shrink-0 object-cover" />)}</div></Over>
export const Wrapped = () => <Over><div>{img}</div></Over>
export const Picture = () => <Over><picture><source srcSet={R} media="(min-width: 1px)" />{img}</picture></Over>
export const Linked = () => <Over><a href="#x">{img}</a></Over>
const Fixed = () => <div className="fixed left-24 top-20 z-10"><GlassCard id="card" className="h-32 w-64 p-4">By the water</GlassCard></div>
const Long = () => <>{['#2f6f8f', '#c8402f', '#2f6f8f'].map((c, i) => <div key={i} style={{ background: c, height: 700 }} />)}</>
const down = () => { useEffect(() => { setTimeout(() => scrollTo(0, 850), 300) }, []) }
export function Scrolled() { down(); return <div><Fixed /><Long /></div> }
export function FullBody() { down(); return <div><style>{'html,body{height:100%}'}</style><Fixed /><Long /></div> }
export function FullAll() { down(); return <div className="h-full"><style>{'html,body,#root{height:100%}'}</style><Fixed /><main className="h-full"><Long /></main></div> }
export function Screen() { down(); return <div className="h-screen"><Fixed /><main><Long /></main></div> }
export function FullHidden() { down(); return <div><style>{'html,body{height:100%}body{overflow-x:hidden}'}</style><Fixed /><Long /></div> }
