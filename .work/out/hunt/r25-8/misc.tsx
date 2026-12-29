import { Activity, useEffect, useRef, useState } from 'react'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import Win from '@/docs/demos/glass-floating-window-basic'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
const w = globalThis as any
const useIt = (n: string, first: any) => { const [v, set] = useState<any>(first); useEffect(() => { w['set_' + n] = set }, []); w[n] = v; return v }
export function Cal() { const on = useIt('on', false), start = useIt('start', 8), h = useIt('h', 500); return <div style={{ display: on ? undefined : 'none' }}><GlassEventCalendar aria-label="C" defaultView="week" defaultDate="2026-10-14" startHour={start} className="w-full" style={{ height: h }} {...({} as any)} /></div> }
export function Float() { const on = useIt('on', true); return <div style={{ display: on ? undefined : 'none' }}><Win /></div> }
export function Down() { const url = useIt('url', undefined), n = useIt('n', 0); return <form onSubmit={(e) => { e.preventDefault(); w.sent = 1 }}><button type="button" id="b">before</button><GlassDownloadButton id="d" href={url} filename="a.txt" onDownloaded={() => { w.done = (w.done ?? 0) + 1 }} /><GlassDownloadButton id="e" variant="soft" iconOnly label="Film" onDownload={async ({ progress }) => { for (let i = 0; i < 5; i++) { progress(i / 5); await new Promise((r) => setTimeout(r, 150)) } return new Blob(['x']) }} /><i>{n}</i></form> }
export function Count() { const v = useIt('v', 10), show = useIt('show', true), order = useIt('order', ['a', 'b']); w.rests ??= 0; return <><Activity mode={show ? 'visible' : 'hidden'}><div id="c"><GlassCounter value={v} onRest={() => { w.rests++ }} /></div></Activity>{order.map((k: string) => <div key={k} id={k}><GlassCounter value={k === 'a' ? v : v * 7} /></div>)}<GlassStat label="S" value={v} /></> }
const lines = Array.from({ length: 30 }, (_, i) => ({ time: i * 4, text: `Line number ${i}` }))
export function Lyr() { const ref = useRef<any>({ currentTime: 0 }); const audio = useRef<HTMLAudioElement>(null); void ref; useEffect(() => { w.audio = audio.current }, []); return <><audio ref={audio} src="/x.mp3" /><GlassLyrics lines={lines} media={audio as any} className="h-64" /></> }
export function Code() { const text = Array.from({ length: useIt('n', 60) }, (_, i) => `const a${i} = ${i}`).join('\n'); return <><GlassCodeEditor aria-label="E" defaultValue={text} className={useIt('cls', 'max-h-60')} /><div style={{ height: 1500 }} /></> }
export const Mar = () => <div className="grid gap-3 [grid-template-columns:minmax(0,1fr)]">{[<GlassCoupon offer="Kostenlose Lieferung" title="Erste" code="AB12" />, <GlassTestimonial name="A">Good.</GlassTestimonial>, <GlassTestimonial name="A" className="w-full sm:w-96">Good.</GlassTestimonial>, <GlassTestimonial name="A" className="w-[calc(100%-2rem)]">Good.</GlassTestimonial>].map((c, i) => <GlassMarquee key={i} aria-label="x" speed={0} pauseLabel={null}><div className="contents" data-c="">{c}</div>{c}</GlassMarquee>)}</div>
export const Clocks = () => <div className="grid grid-cols-3">{['plain', 'glass', 'x'].map((v) => <GlassAnalogClock key={v} {...(v === 'glass' ? { variant: 'glass' } : {} as any)} seconds className="w-full" />)}</div>
