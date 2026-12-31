import { useRef, useState } from 'react'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassDrawingCanvas, drawingToPng, drawingToSvg, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const W = window as any
const say = (n: string) => (...a: any[]) => { (W[n] ??= []).push(a[0]) }
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const pic = (c: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="${c}"/><circle cx="200" cy="200" r="90" fill="#fff"/></svg>`)
const tracks = [
  { id: 'tram', title: 'Night Tram', artist: 'Loma & Co', src: quiet(70), cover: <img src={pic('#246')} alt="" />, duration: 70 },
  { id: 'rain', title: 'Rain on Rustaveli', artist: 'Loma & Co', src: quiet(20, 1), duration: 20 },
  { id: 'bad', title: 'Broken', src: 'data:audio/wav;base64,AAAA', duration: 5 },
  { id: 'off', title: 'Not here', src: quiet(5, 2), duration: 5, disabled: true },
  { id: 'end', title: 'The end', src: quiet(9, 3), duration: 9 },
]
export const Album = () => <GlassPlaylist tracks={tracks.slice(0, 2)} title="Harbour Evenings" />
export const Queue = () => { const [l, set] = useState(tracks); const a = useRef<HTMLAudioElement>(null); W.audio = a; return <GlassPlaylist ref={a} tracks={l} onValueChange={say('v')} onRepeatChange={say('r')} onShuffleChange={say('s')} speeds={[1, 1.5, 2]} moreLabel="Mehr" labels={{ shuffle: 'Mischen' }} tone="green" className="h-96 w-full max-w-md" trackActions={(t) => [{ label: 'Remove', icon: <i>x</i>, tone: 'red', onSelect: () => set((x) => x.filter((y) => y.id !== t.id)) }]} /> }
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8" /></svg>
export const Controls = () => { const [b, setB] = useState(30); const [n, setN] = useState(0); return <form className="h-[1400px]" onSubmit={(e) => { e.preventDefault(); say('sent')([...new FormData(e.currentTarget)]) }}><GlassControlCenter aria-label="Controls" data-cc="">
  <GlassControlGroup label="Connections"><GlassControlToggle label="Wi-Fi" icon={<I />} defaultPressed onPressedChange={say('wifi')} /><GlassControlToggle label="Bluetooth" icon={<I />} /></GlassControlGroup>
  <GlassControlSlider label="Brightness" icon={<I />} defaultValue={60} name="bright" onValueChange={say('bv')} onValueCommit={say('bc')} />
  <GlassControlSlider label="Volume" icon={<I />} value={b} onValueChange={(v) => setB(v)} onValueCommit={say('vc')} min={0} max={50} step={5} format={(v) => `${v} dB`} orientation="horizontal" />
  <GlassControlToggle columns={2} label="Focus" description="Until 6 pm" icon={<I />} pressedIcon={<b>on</b>} tone="orange" onPressedChange={(_, d) => { d.cancel() }} />
  <GlassControlToggle columns={2} rows={2} label="Lamp" description="On" icon={<I />} disabled defaultPressed />
  <GlassControlButton label="Torch" icon={<I />} onClick={() => setN(n + 1)} /><GlassControlButton label="Dead" icon={<I />} disabled onClick={say('dead')} />
  <GlassControlButton asChild columns={2} label="Open" description="all" icon={<I />}><a href="#settings" /></GlassControlButton>
  <GlassControlTile label="Now playing"><p>Playing {n}</p></GlassControlTile>
</GlassControlCenter><button>send</button></form> }
export const Shop = () => { const [price, setPrice] = useState<number | null>(24); W.setPrice = setPrice; return <div className="grid grid-cols-3 gap-4">
  <GlassProductCard title="Enamel mug" description="Sea blue" href="#enamel-mug" media={<GlassImage src={pic('#38b')} alt="" />} price={price} originalPrice={32} currency="EUR" rating={4.3} ratingCount={128} badge="New" mediaAction={<GlassToggle aria-label="Keep" size="sm" onPressedChange={say('keep')}>♥</GlassToggle>} onAdd={() => new Promise((r) => { say('add')(1); setTimeout(r, 900) })}><button onClick={say('colour')}>Red</button></GlassProductCard>
  <GlassProductCard title={<a href="#b">Bowl</a>} media={<img src={pic('#b83')} alt="" />} price={24.5} onAdd={() => Promise.reject(new Error('no')).catch((e) => { throw e })} addLabel="In den Korb" />
  <GlassProductCard title="Plate" media={<GlassImage src={pic('#3b8')} alt="" />} price={null} soldOut badge="New" onAdd={say('sold')} ratio="4 / 5" /></div> }
export const Glassy = () => <div className="p-8" style={{ background: 'linear-gradient(120deg,#f55,#36f,#3c8)' }}><GlassProductCard variant="glass" className="w-72" title="Mug" description="Sea blue" media={<GlassImage src={pic('#38b')} alt="" />} price={24} originalPrice={32} rating={4} onAdd={() => {}} /></div>
export const Sketch = () => <form onSubmit={(e) => { e.preventDefault(); say('sent')([...new FormData(e.currentTarget)].map(([k, v]) => [k, String(v).slice(0, 22)])) }}><GlassDrawingCanvas name="sketch" aria-label="Sketch" onBrushChange={say('brush')} /><button>send</button><button type="reset">reset</button></form>
export const Keep = () => { const [drawing, setDrawing] = useState<GlassDrawing | null>(null); W.png = () => drawingToPng(drawing); W.svg = () => drawingToSvg(drawing, { background: '#fff' }); W.d = drawing; W.setD = setDrawing; return <div className="grid gap-4"><GlassDrawingCanvas value={drawing} onValueChange={(d) => { say('t')(d); setDrawing(d) }} /><div className="w-60" data-small=""><GlassDrawingCanvas value={drawing} readOnly aria-label="Copy" /></div></div> }
export const Over = () => <form noValidate={false} onSubmit={(e) => { e.preventDefault(); say('sent')(1) }}><GlassField name="scratch"><GlassFieldLabel>Where is the scratch?</GlassFieldLabel><GlassDrawingCanvas required colors={['#f00']} brush={{ tool: 'marker' }} size="sm" labels={{ undo: 'Zurück' }}><img src={pic('#ccc')} alt="" className="h-60 w-full object-cover" /></GlassDrawingCanvas><GlassFieldError match="valueMissing">Mark it.</GlassFieldError></GlassField><GlassButton type="submit">Go</GlassButton></form>
