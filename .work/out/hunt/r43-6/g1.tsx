import { useEffect, useRef, useState } from 'react'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import DockA from '@/docs/demos/glass-dock-basic'
import DockB from '@/docs/demos/glass-dock-apps'
import DurA from '@/docs/demos/glass-duration-picker-basic'
import DurB from '@/docs/demos/glass-duration-picker-form'
import ScA from '@/docs/demos/glass-scroll-progress-basic'
import ScB from '@/docs/demos/glass-scroll-progress-article'
const W = window as any
const log = (...a: any[]) => (W.log ??= []).push(a)
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16v12H4zM4 7l8 6 8-6" /></svg>
const PIC = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='40'%3E%3Crect width='80' height='40' fill='tomato'/%3E%3C/svg%3E"
export function Dock() {
  const [p, set] = useState<any>({})
  const [n, setN] = useState<any>(3)
  const [empty, setEmpty] = useState(false)
  const r = useRef<HTMLDivElement>(null), b = useRef<HTMLButtonElement>(null)
  W.set = set; W.badge = setN; W.empty = setEmpty; W.r = r; W.b = b
  return <div className="flex min-h-96 flex-col items-center gap-20 bg-white p-20 dark:bg-black">
    <GlassDock aria-label="Apps" ref={r} id="d1" data-x="1" title="hey" {...p}>
      {empty ? null : <>
        <GlassDockItem label="Mail" icon={<I />} badge={n} running id="mail" data-y="2" ref={b} className="mine" onClick={() => log('click')} onSelect={() => { log('sel') }} />
        <GlassDockItem label="Word" icon={<I />} badge="New" id="word" />
        <GlassDockItem label="Long" icon={<I />} badge="Maintenance" badgeLabel="under repair" running runningLabel="läuft" id="long" />
        <GlassDockItem label="Fun" icon={<I />} badge={120} badgeLabel={(c) => `${c} ungelesen`} id="fun" />
        <GlassDockItem label="Off" icon={<I />} disabled id="off" onSelect={() => log('off')} />
        <GlassDockSeparator className="bg-red-500!" />
        <GlassDockItem label="Pic" id="pic"><img alt="" src={PIC} /></GlassDockItem>
        <GlassDockItem label="Work" icon={<I />} color="rebeccapurple" id="work" onSelect={() => { log('work'); return new Promise((ok) => (W.end = ok)) }} />
        <GlassDockItem label="Fail" icon={<I />} id="fail" onSelect={() => { log('fail'); return new Promise((_, no) => (W.no = no)) }} />
        <GlassDockItem label="Help" icon={<I />} asChild badge={2} running color="#0a0" id="help"><a href="#help" className="link" /></GlassDockItem>
        <GlassDockItem label="OffLink" icon={<I />} asChild disabled id="offlink"><a href="#bad" /></GlassDockItem>
      </>}
    </GlassDock>
    <GlassDock id="d2" size="sm"><GlassDockItem label="Mail" icon={<I />} badge={3} running /><GlassDockItem label="B" icon={<I />} badge="New" /></GlassDock>
    <GlassDock id="d3" size="md" magnify={false} surface="frosted" tempo="quick"><GlassDockItem label="Mail" icon={<I />} badge="New" running /><GlassDockItem label="B" icon={<I />} badge={100} /></GlassDock>
    <GlassDock id="d4" surface="liquid" className="hidden sm:block"><GlassDockItem label="One" icon={<I />} color="oklch(0.6 0.2 30)" /></GlassDock>
  </div>
}
const M = 60000
export function Dur() {
  const [p, set] = useState<any>({})
  const [c, setC] = useState<number | null>(null)
  const r = useRef<HTMLDivElement>(null)
  W.set = set; W.setC = setC; W.r = r
  return <form id="fo" onSubmit={(e) => { e.preventDefault(); log('sent', Object.fromEntries(new FormData(e.currentTarget))) }} className="flex flex-col items-start gap-6 p-6">
    <GlassDurationPicker key={p.key} aria-label="Cook for" id="a" data-x="1" ref={r} name="cook" defaultValue={45 * M} step={5} onValueChange={(v) => log('a', v)} {...p} />
    <GlassDurationPicker aria-label="Ctl" id="c" value={c} onValueChange={(v) => { log('c', v); setC(v) }} units={['minutes', 'seconds']} min={0.5 * M} max={10 * M} />
    <GlassDurationPicker aria-label="All" id="all" name="all" units={['seconds', 'days', 'hours', 'minutes']} defaultValue={86400000 + 3661000} onValueChange={(v) => log('all', v)} />
    <GlassDurationPicker aria-label="Out" id="out" name="out" form="other" units={['hours']} defaultValue={2 * 3600000} onValueChange={(v) => log('out', v)} />
    <GlassDurationPicker aria-label="Gap" id="gap" units={['days', 'minutes']} defaultValue={86400000 + 90 * M} step={30} intro={false} onValueChange={(v) => log('gap', v)} />
    <button type="submit">Send</button><button type="reset">Reset</button>
  </form>
}
export function Other() { return <><form id="other" onSubmit={(e) => { e.preventDefault(); log('other', Object.fromEntries(new FormData(e.currentTarget))) }}><button>o</button></form><Dur /></> }
export function Page() {
  const [from, setFrom] = useState<any>(undefined), [col, setCol] = useState<any>(undefined), [cls, setCls] = useState('top-14')
  const r = useRef<HTMLDivElement>(null)
  W.from = (x: any) => setFrom(x === 'ref' ? r : x); W.col = setCol; W.cls = setCls
  return <div className="text-black dark:text-white"><GlassScrollProgress id="sp" data-x="1" from={from} color={col} className={cls} />
    <div className="h-[600px]">head</div><div ref={r} id="art" className="h-[2000px] bg-amber-200 dark:bg-amber-900">text</div><div className="h-[900px]">foot</div></div>
}
export function Box() {
  return <div className="p-10"><div className="relative" id="w1"><div id="b1" className="h-96 overflow-y-auto bg-white dark:bg-black"><div className="h-[1200px]">x</div></div><GlassScrollProgress id="s1" className="absolute" /></div>
    <div id="b2" className="mt-10 h-60 overflow-y-auto bg-white dark:bg-black"><GlassScrollProgress id="s2" className="sticky top-0" /><div className="h-[1200px]">y</div></div></div>
}
export const DockDemos = () => <div className="flex flex-col items-center gap-6 p-4"><DockA /><DockB /></div>
export const DurDemos = () => <div className="flex flex-col items-center gap-6 overflow-hidden p-4"><DurA /><DurB /></div>
export const ScDemos = () => <div className="flex flex-col items-center gap-6 p-4"><ScA /><ScB /></div>
