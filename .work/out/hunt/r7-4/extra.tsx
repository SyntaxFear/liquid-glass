import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const opts = Array.from({ length: 8 }, (_, i) => ({ value: 'v' + i, label: 'Option ' + i }))
const N = (n: number) => Array.from({ length: n }, (_, i) => i)
const Many = ({ k = 1 }: { k?: number }) => { const [n, set] = useState(0); (window as any).bump = () => set((x) => x + 1); return <div className="p-4" data-stage="many" data-n={n}>
  <div className="flex flex-wrap gap-3">{N(200 * k).map((i) => <GlassButton key={i}>Button {i}</GlassButton>)}</div>
  <div className="mt-6 grid grid-cols-3 gap-3">{N(60 * k).map((i) => <GlassInput key={i} aria-label={'f' + i} placeholder={'Field ' + i} />)}</div>
  <div className="mt-6 grid grid-cols-3 gap-3">{N(32 * k).map((i) => <GlassSelect key={i} label={'Select ' + i} placeholder="Choose" options={opts} />)}</div></div> }
const Long = () => <div data-stage="long" className="relative">
  <header className="sticky top-0 z-20 p-3"><GlassCard className="mx-auto w-[600px] p-3">Sticky glass over it all</GlassCard></header>
  {N(75).map((i) => <section key={i} className="relative mx-auto h-[400px] w-[800px] p-6"><div className="absolute top-20 left-10 size-40 rounded-full" style={{ background: `hsl(${i * 37} 80% 55%)` }} /><p className="text-foreground">Section {i}: words of the page that go by under the glass, one line after another.</p><div className="absolute top-32 left-24 flex gap-3"><GlassButton>Read {i}</GlassButton><GlassButton>Save</GlassButton></div>{i % 5 === 0 && <GlassCard className="absolute top-24 right-10 w-64 p-5">Card {i}</GlassCard>}</section>)}</div>
const Live = ({ live, kind }: { live?: boolean; kind: string }) => { const c = useRef<HTMLCanvasElement>(null)
  useEffect(() => { const x = c.current?.getContext('2d'); if (!x) return; let r = 0, i = 0; const f = () => { x.fillStyle = `hsl(${(i += 2) % 360} 90% 50%)`; x.fillRect(0, 0, 600, 300); (window as any).hue = i % 360; r = requestAnimationFrame(f) }; f(); return () => cancelAnimationFrame(r) }, [])
  return <div data-stage={kind} className="relative m-6 h-[300px] w-[600px]"><canvas ref={c} width={600} height={300} className="absolute inset-0" /><div className="absolute top-10 left-10"><GlassButton>Over it</GlassButton></div><GlassCard live={live} className="absolute top-28 left-10 w-72 p-6">A card over a canvas</GlassCard></div> }
const Late = () => { const [tab, setTab] = useState("a"); return <div data-stage="late" className="relative m-6 h-[420px] w-[700px]" style={{ fontFamily: 'LateFont, monospace' }}>
  <img src="/late.png" alt="" className="absolute top-0 left-0 h-[200px] w-[340px]" /><div className="absolute top-0 left-[360px] h-[200px] w-[340px]" style={{ backgroundImage: 'url(/late-bg.png)', backgroundSize: 'cover' }} />
  <p className="absolute top-[230px] left-4 text-[28px] text-foreground">WWWiiiiMMMlllWWWiiiiMMMlllWWW</p>
  <div className="absolute top-20 left-20"><GlassButton surface="liquid" optics={{}}>On image</GlassButton></div><div className="absolute top-20 left-[440px]"><GlassButton surface="liquid" optics={{}}>On background</GlassButton></div>
  <GlassCard surface="clear" className="absolute top-[215px] left-24 h-16 w-56 p-2"> </GlassCard>
  <div className="absolute top-[320px] left-4"><GlassTabs aria-label="t" value={tab} onValueChange={setTab} options={[{ value: "a", label: "iiiiWWWW" }, { value: "b", label: "llllMMMM" }, { value: "c", label: "WiWi" }]} /></div></div> }
export default { many: Many, many4: () => <Many k={0.25} />, long: Long, live: () => <Live live kind="live" />, dead: () => <Live kind="dead" />, late: Late } as any
