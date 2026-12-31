import { useState } from 'react'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import A from '@/docs/demos/glass-control-center-basic'
import B from '@/docs/demos/glass-control-center-popover'
const w = globalThis as any; w.heard = []; const say = (k: string) => (...a: any[]) => { w.heard.push([k, typeof a[0] === 'object' ? a[0]?.type : a[0]]) }
const S = ({ d = 'M4 12h16M12 4v16', t }: { d?: string; t?: string }) => <svg data-i={t} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>
const Form = ({ children }: any) => <form id="ff" onSubmit={(e) => e.preventDefault()} onChange={(e) => say('formchange')((e.target as any).value)}>{children}<button type="reset">Reset</button></form>
export function Parts() { const [p, set] = useState<any>({ c: {}, t: {}, s: {}, b: {} }); w.use = (k: string, n: any) => set((o: any) => ({ ...o, [k]: { ...o[k], ...n } })); w.fns = () => w.use('s', { format: (v: number) => `${v} Grad` }); w.cancel = () => w.use('t', { onPressedChange: (_: boolean, d: any) => { say('asked')(_); d.cancel() } })
  return <Form><GlassControlCenter id="cc" title="tt" aria-label="Controls" {...p.c}>
    <GlassControlToggle id="t" data-x="1" label="Wi-Fi" icon={<S t="off" />} pressedIcon={<S t="on" d="M4 4l16 16" />} description="Home" onPressedChange={say('pressed')} onClick={say('tclick')} {...p.t} />
    <GlassControlSlider id="s" data-x="1" label="Light" icon={<S />} name="light" onValueChange={say('v')} onValueCommit={say('commit')} {...p.s} />
    <GlassControlButton id="b" label="Torch" icon={<S t="b" />} description="Off" onClick={say('bclick')} {...p.b} />
    <GlassControlButton label="Go" icon={<S />} columns={2} asChild description="Now"><a href="#there" id="lnk" /></GlassControlButton>
    <GlassControlGroup label="Group" id="g"><GlassControlToggle label="g1" icon={<S />} /><GlassControlToggle label="g2" icon={<S />} defaultPressed /></GlassControlGroup>
    <GlassControlTile label="Playing" id="tile">Song</GlassControlTile></GlassControlCenter></Form> }
const tones = ['blue', 'green', 'orange', 'red', 'neutral'] as const
const Set1 = () => <>{tones.map((t) => <GlassControlToggle key={t} label={t} tone={t} icon={<S />} defaultPressed />)}<GlassControlToggle label="off" icon={<S />} disabled />
  <GlassControlToggle columns={2} label="Do not disturb me" description="Until tomorrow morning" icon={<S />} defaultPressed tone="orange" /><GlassControlButton columns={2} rows={2} label="Screen mirroring" description="Living room" icon={<S />} />
  <GlassControlSlider label="a" icon={<S />} defaultValue={60} /><GlassControlSlider label="b" icon={<S />} defaultValue={30} tone="green" columns={2} />
  <GlassControlSlider label="c" icon={<S />} orientation="horizontal" defaultValue={45} tone="orange" /><GlassControlSlider label="d" icon={<S />} orientation="horizontal" columns={3} disabled defaultValue={70} /><GlassControlTile label="P">What is playing now</GlassControlTile></>
export const Looks = () => <div className="relative p-5"><div className="absolute left-0 top-10 size-72 rounded-full bg-[#ff9f0a]" /><div className="relative grid grid-cols-1 gap-6 md:grid-cols-2"><GlassControlCenter aria-label="x"><Set1 /></GlassControlCenter><GlassControlCenter variant="glass" aria-label="y"><Set1 /></GlassControlCenter><GlassControlCenter variant="bare" aria-label="z" className="md:col-span-2"><Set1 /></GlassControlCenter></div></div>
export const All = () => <div className="grid grid-cols-1 gap-8 overflow-x-clip p-5 lg:grid-cols-2">{[A, B].map((X, i) => <div key={i} className="grid min-w-0 grid-cols-1 place-items-center overflow-clip py-6"><X /></div>)}</div>
