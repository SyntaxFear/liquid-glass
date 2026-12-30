import { useEffect, useRef, useState } from 'react'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
const w = (typeof window === 'undefined' ? {} : window) as any
w.said = []
const say = (k: string) => (...a: any[]) => void w.said.push([k, ...a])
const Dot = () => <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8" /></svg>
export const HoUsage = () => <div className="flex flex-col items-start gap-3 p-4"><GlassHoldButton pendingLabel="Deleting" successLabel="Deleted" onConfirm={() => (say('ok')(performance.now()), new Promise((d) => setTimeout(d, 500)))}>Hold to delete</GlassHoldButton>
  <GlassHoldButton tone="blue" duration={400} resetAfter={600} onConfirm={say('fast')}>Fast</GlassHoldButton>
  <GlassHoldButton variant="soft" duration={300} errorLabel="Nope" onConfirm={() => { throw new Error('bad') }} onConfirmError={(e) => say('err')((e as Error).message)}>Fails</GlassHoldButton>
  <GlassHoldButton disabled onConfirm={say('off')}>Off</GlassHoldButton>
  {(['sm', 'md', 'lg'] as const).flatMap((s) => (['glass', 'soft'] as const).map((v) => <GlassHoldButton key={s + v} size={s} variant={v} iconOnly icon={<Dot />} data-size={s + v} onConfirm={() => {}}>{`Lock ${s} ${v}`}</GlassHoldButton>))}</div>
export const TiUsage = () => <div className="flex gap-8 p-8"><GlassTiltCard id="a" className="w-72 p-5"><GlassTiltLayer depth={40}><h3>Night at the opera</h3></GlassTiltLayer><p>Row 4, seat 12</p></GlassTiltCard>
  <GlassTiltCard id="b" tilt={0} className="w-40 p-5">still</GlassTiltCard><GlassTiltCard id="c" variant="bare" tilt={14} className="h-40 w-40 rotate-3 translate-y-2 bg-sky-400"><GlassTiltLayer id="deep">24</GlassTiltLayer><button onClick={say('b')}>press</button></GlassTiltCard>
  <a href="#in" id="l"><GlassTiltCard id="d" className="h-40 w-40 p-5">link</GlassTiltCard></a></div>
export function CoUsage() { const [on, set] = useState(false); w.set = set; w.throwIt = throwConfetti; return <div className="grid h-[500px] place-items-center"><GlassConfetti active={on} onEnd={say('end')} className="mine" data-x="1"><GlassProgressCircle value={on ? 100 : 20} label="For the bicycle" /></GlassConfetti></div> }
export const CoFrom = () => <GlassConfetti active count={12} spread={0} colors={['rebeccapurple']} onEnd={say('end')} />
export const MaUsage = () => <GlassMagnifier className="aspect-[3/2] w-96" detail="/detail.png" id="m"><img src="/map.jpg" alt="The old town, seen from above" /></GlassMagnifier>
export const MaFar = () => <GlassMagnifier className="aspect-[3/2] w-96" rest={{ x: 50, y: 50 }}><img src="https://other.example/map.jpg" alt="far" /></GlassMagnifier>
function Live({ live }: { live: boolean }) { const c = useRef<HTMLCanvasElement>(null); useEffect(() => { let n = 0; const t = setInterval(() => { const x = c.current!.getContext('2d')!; x.fillStyle = n++ % 2 ? '#ff0000' : '#0000ff'; x.fillRect(0, 0, 300, 200) }, 400); return () => clearInterval(t) }, []); return <GlassMagnifier live={live} rest={{ x: 50, y: 50 }} className="h-40 w-60"><canvas ref={c} width={300} height={200} className="size-full" /></GlassMagnifier> }
export const MaLive = () => <Live live />
export const MaText = () => <div className="flex flex-col gap-3">{(['sm', 'md', 'lg'] as const).map((s) => <GlassMagnifier key={s} size={s} zoom={3} rest={{ x: 30, y: 50 }} label={`Lupe ${s}`} className="w-[500px] rounded-[12px]"><div className="bg-white p-6 text-black"><p>Wash by hand in cold water</p><a href="#no">a link</a><div className="h-32" /></div></GlassMagnifier>)}<fieldset disabled><GlassMagnifier label="off" className="w-60"><div className="h-20 bg-white" /></GlassMagnifier></fieldset></div>
