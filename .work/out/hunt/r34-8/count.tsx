import { useState, type ReactNode } from 'react'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const w = window as any
const All = ({ v }: { v: number }) => <div className="flex flex-col gap-3 p-4">
  <div data-k="counter"><GlassCounter value={v} onRest={() => (w.rests = (w.rests ?? 0) + 1)} /></div><div data-k="ticker"><GlassNumberTicker value={v} {...({ duration: 1500 } as any)} /></div><div data-k="stat"><GlassStat label="Nights" value={v} {...({ change: 0.12 } as any)} /></div><div data-k="gauge"><GlassGauge aria-label="g" value={v} max={2000} /></div><div data-k="battery"><GlassBattery value={v % 100} aria-label="b" {...({ showValue: true } as any)} /></div><div data-k="circle"><GlassProgressCircle aria-label="c" value={v % 100} {...({ showValue: true } as any)} /></div><div data-k="storage"><GlassStorageMeter label="Disk" max={5000} data={[{ label: 'A', value: v }]} /></div><div data-k="like"><GlassLikeButton count={v} /></div><div data-k="knob"><GlassKnob aria-label="k" value={v % 100} onValueChange={() => {}} /></div><div data-k="rating"><GlassRating aria-label="r" value={(v % 5) + 0} onValueChange={() => {}} {...({ showValue: true } as any)} /></div><div data-k="number"><GlassNumberInput aria-label="n" value={v} onValueChange={() => {}} /></div><div data-k="slider"><RangeSlider value={v % 100} onChange={() => {}} label="s" /></div></div>
const V = ({ children }: { children: (v: number) => ReactNode }) => { const [v, set] = useState(1234); w.v = set; return children(v) }
export const Below = () => <V>{(v) => <main><div style={{ height: 1600 }}>top</div><All v={v} /><div style={{ height: 1600 }} /></main>}</V>
export const Box = () => <V>{(v) => <main className="p-4"><GlassScrollArea aria-label="b" className="h-72"><div style={{ height: 900 }}>top</div><All v={v} /></GlassScrollArea></main>}</V>
export const Dia = () => <V>{(v) => <main className="p-4"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>D</GlassDialogTitle><div className="max-h-[70vh] overflow-auto"><All v={v} /></div></GlassDialogContent></GlassDialog></main>}</V>
