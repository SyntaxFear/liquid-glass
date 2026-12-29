import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassLikeButton, createToggleController } from '@/components/liquid-glass/glass-like-button'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: unknown) => void (w['L' + n] = [...(w['L' + n] ?? []), v])
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

export const Wheel = () => (
  <form className="flex gap-8" onSubmit={(e) => e.preventDefault()}>
    <GlassField name="g"><GlassFieldLabel>Fit</GlassFieldLabel><GlassWheelPicker required defaultValue={null} options={['Extra large and very comfortable', 'Small', 'Medium']} intro={false} /><GlassFieldError match="valueMissing">Choose a fit.</GlassFieldError></GlassField>
    <GlassWheelPicker aria-label="Two" loop options={['On', 'Off']} intro={false} onValueChange={(v) => log('two', v)} /><button>Send</button>
  </form>
)
export const Fail = () => { const [n, setN] = useState(0); return <div className="w-64"><GlassProductCard title="Mug" href="#/m" price={24} onAdd={async () => { setN(n + 1); await wait(300); if (!n) return false }} /></div> }
const A = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'].map((t, i) => ({ time: i * 3, text: 'Song A ' + t })), B = A.map((l) => ({ ...l, text: l.text.replace('A', 'B') }))
const wav = () => { const n = 8000 * 40, b = new Uint8Array(44 + n), d = new DataView(b.buffer), s = (o: number, t: string) => [...t].forEach((c, i) => (b[o + i] = c.charCodeAt(0))); s(0, 'RIFF'); d.setUint32(4, 36 + n, true); s(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); s(36, 'data'); d.setUint32(40, n, true); b.fill(128, 44); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })) }
export const Media = () => {
  const audio = useRef<HTMLAudioElement>(null); const src = useMemo(wav, []); const [song, setSong] = useState(A); const [here, setHere] = useState(false)
  w.swap = () => { setSong(B); audio.current!.currentTime = 0 }; w.come = () => setHere(true)
  return <div className="max-w-sm">{here && <audio ref={audio} src={src} muted controls />}<GlassLyrics media={audio} lines={song} /></div>
}
export const LateCards = () => {
  const [all, setAll] = useState<string[]>([]); const [on, setOn] = useState(2)
  w.load = () => setAll(['a', 'b', 'c', 'd']); w.cur = on; w.jump = setOn
  return <GlassCardStack aria-label="Late" className="max-w-72" value={on} onValueChange={async (i) => { log('on', i); await wait(150); setOn(i) }}>{all.map((x) => <div key={x} data-name={x} className="h-40"><a href={'#/' + x}>Open {x}</a><p>{x}</p></div>)}</GlassCardStack>
}
export const Fun = () => { const [n, setN] = useState(4); w.n = setN; return <div className="max-w-md"><GlassFunnelChart aria-label="F" onActiveChange={(x) => log('act', x)} data={[{ label: 'Seen', value: 0 }, { label: 'B', value: 10 }, { label: 'C', value: null }, { label: 'D', value: 3.5 }].slice(0, n)} /></div> }
export const MonthDialog = () => { const [v, setV] = useState<string | null>('2026-05'); w.v = v; return <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Card</GlassDialogTitle><form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }}><GlassMonthPicker aria-label="Expires" name="exp" min="2026-03" max="2031-12" today="2026-10-10" value={v} onValueChange={setV} className="w-full" /><button>Save</button></form></GlassDialogContent></GlassDialog> }
export const Editor = () => {
  const [t, setT] = useState(Array.from({ length: 40 }, (_, i) => `line ${i + 1}${i === 20 ? ' long '.repeat(60) : ''}`).join('\r\n')); w.t = t; const [up, setUp] = useState('')
  return <div className="max-w-lg"><GlassCodeEditor aria-label="big" lang="ts" className="h-64" value={t} onValueChange={setT} problems={[{ line: 30, message: 'Wrong here' }]} /><GlassCodeEditor aria-label="up" value={up} onValueChange={(x) => setUp(x.toUpperCase())} rows={2} /><GlassCodeEditor aria-label="max" maxLength={10} defaultValue="" rows={2} /><GlassCodeEditor aria-label="ro" readOnly defaultValue="read" rows={2} /></div>
}
const pic = (c: number, i: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="hsl(${c} 70% ${30 + i}%)"/></svg>`)}`
export const Chair = () => { const [c, setC] = useState(0); const [off, setOff] = useState(false); w.off = setOff; const images = Array.from({ length: 24 }, (_, i) => pic(c, i)); return <div className="w-72"><GlassViewer360 autoPlay duration={4} images={images} alt="chair" disabled={off} onValueChange={(x) => (w.a = x)} onValueCommit={(x) => log('c', x)} /><button onClick={() => setC(200)}>Blue</button></div> }
export const Fresh = () => {
  const [slots, setSlots] = useState<string[]>([]); const [loading, setL] = useState(true); const [v, setV] = useState<string | null>(null); w.v = v
  w.come = () => { setSlots(['2026-10-20T09:00', '2026-10-20T10:00', '2026-10-22T09:00']); setL(false) }; w.taken = () => setSlots((s) => s.filter((x) => x !== '2026-10-20T10:00'))
  return <form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }}><GlassBookingSlots aria-label="V" name="v" today="2026-10-10" slots={slots} loading={loading} value={v} onValueChange={setV} /><button>Send</button></form>
}
const tree = [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal', children: [{ value: 'lis', label: 'Lisbon' }] }] }, { value: 'far', label: 'Far', children: [] }]
export const Late = () => {
  const [o, setO] = useState<any[]>([]); const n = useRef(0); w.come = () => setO(tree)
  return <div className="flex flex-col gap-3"><GlassCascader aria-label="Any" anyLevel options={o} defaultValue={['eu', 'pt']} onValueChange={(v) => log('any', v)} /><GlassCascader aria-label="Err" options={o} onValueChange={(v) => log('err', v)} loadChildren={async () => { await wait(150); if (!n.current++) throw new Error('x'); return [{ value: 'q', label: 'Q' }] }} /></div>
}
export const Sync = () => <GlassCascader aria-label="Sync" options={tree} defaultValue={['far', 'q']} loadChildren={() => { throw new Error('no net') }} />
export const Grow = () => {
  const [items, setItems] = useState(Array.from({ length: 300 }, (_, i) => i)); const [open, setOpen] = useState<number | null>(null); const [list] = useState(() => createVirtualListController())
  useEffect(() => list.scrollTo(200, { align: 'start' }), [list]); w.pre = () => setItems((x) => [-3, -2, -1, ...x]); w.none = () => setItems([]); w.again = () => setItems(Array.from({ length: 300 }, (_, i) => i))
  return <GlassVirtualList className="h-96 max-w-sm" controller={list} items={items} itemKey={(x) => x} aria-label="G">{(x) => <GlassItem title={'Row ' + x} description={open === x ? 'more '.repeat(60) : undefined} onClick={() => setOpen(open === x ? null : x)} />}</GlassVirtualList>
}
export const Heart = () => { const [c] = useState(createToggleController); w.ctl = c; return <div className="flex gap-2"><GlassLikeButton label="C" controller={c} count={5} onPressedChange={(x) => log('p', x)} /><GlassLikeButton label="Off" disabled count={5} defaultPressed /></div> }
export const EqForm = () => { const [n, setN] = useState(3); w.n = setN; return <form dir="rtl" onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }} onChange={() => log('ch', 1)}><GlassEqualizer aria-label="Q" name="q" min={0} max={100} step={10} curve={false} format={{ style: 'unit', unit: 'percent' }} bands={['Bass', 'Mid', 'High', 'Top', 'Air'].slice(0, n)} defaultValue={[50, 20, 80]} /><button type="reset">Reset</button><button>Send</button></form> }
