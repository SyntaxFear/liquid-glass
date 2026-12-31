import { useState, useRef, useEffect } from 'react'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassFontPicker, SYSTEM_FONTS } from '@/components/liquid-glass/glass-font-picker'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubTrigger, GlassMenuSubContent, GlassMenuCheckboxItem } from '@/components/liquid-glass/glass-menu'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const w = globalThis as any
w.heard = []
const say = (k: string) => (...a: any[]) => { w.heard.push([k, ...a.map((x) => (typeof x === 'object' && x && 'nativeEvent' in x ? 'event' : x && typeof x === 'object' && 'reason' in x ? { reason: x.reason } : x))]) }
const useProps = (first: any) => { const [p, set] = useState<any>(first); w.use = (n: any) => set((o: any) => ({ ...o, ...n })); w.p = p; return p }
const Dot = () => <svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="5" fill="currentColor" /></svg>
const timer = { id: 'timer', label: 'Pasta timer', leading: <Dot />, trailing: '4:32', content: <div>Pasta <button>Stop</button></div> }
const song = { id: 'song', label: 'Now playing', leading: <Dot />, minimal: <b>9</b>, trailing: 'Side B', content: <div>Song</div> }
export function Isle() { const p = useProps({ activities: [timer, song] }); return <><button>Before</button><GlassDynamicIsland className="mt-4" onExpandedChange={say('exp')} {...p} /></> }
w.timer = timer; w.song = song
export function Font() { const p = useProps({}); const [v, set] = useState<string | null>(null)
  return <form id="f" onSubmit={(e) => { e.preventDefault(); w.sent = [...new FormData(e.currentTarget)] }}><GlassFontPicker aria-label="Font" name="font" className="w-72" value={v} onValueChange={(x) => { say('font')(x); set(x) }} loadFont={(f) => { say('load')(f) }}
    fonts={['Loma', { family: 'Inter', label: 'Inter Sans', category: 'Sans', css: 'var(--font-inter)' }, { family: 'Noto Color Emoji', symbols: true, category: 'Pictures' }, { family: 'Lora', category: 'Serif' }]} {...p} /><button>Send</button><button type="reset">Reset</button></form> }
export const FontPlain = () => <GlassFontPicker aria-label="Font" defaultValue="Georgia" data-n={SYSTEM_FONTS.length} />
const spaces = [{ value: 'a', name: 'Harbour', detail: '24 members' }, { value: 'b', name: 'Personal', color: 'rebeccapurple' }, { value: 'c', name: 'Closed', disabled: true }]
export function Work() { const p = useProps({}); return <div className="flex justify-center p-40"><GlassWorkspaceSwitcher workspaces={spaces} onValueChange={say('ws')} onOpenChange={say('open')} onAdd={say('add')} data-mine="1" title="hello" onClick={say('click')} {...p}>
  <GlassMenuSeparator /><GlassMenuItem onSelect={say('leave')}>Leave</GlassMenuItem><GlassMenuCheckboxItem defaultChecked onCheckedChange={say('mute')}>Mute</GlassMenuCheckboxItem><GlassMenuSub><GlassMenuSubTrigger>More</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={say('deep')}>Deep</GlassMenuItem></GlassMenuSubContent></GlassMenuSub></GlassWorkspaceSwitcher></div> }
export function Tilt() { const p = useProps({}); const r = useRef<HTMLDivElement>(null); useEffect(() => { w.el = r.current })
  return <div className="flex gap-4 p-10"><GlassTiltCard ref={r} className="w-72 p-5" onClick={say('click')} {...p}><GlassTiltLayer depth={40} className="text-lg" ref={(e) => { w.layer = e }} onClick={say('layer')}><h3>Night</h3></GlassTiltLayer><GlassTiltLayer depth={-20}>Under</GlassTiltLayer><GlassTiltLayer>Mid</GlassTiltLayer><p>Row 4</p></GlassTiltCard></div> }
export const Looks = () => <div className="grid gap-8 p-6 bg-[#bfe3d0] dark:bg-[#173a2c]"><div className="absolute left-10 top-20 size-60 rounded-full bg-[#0a84ff]" />
  {(['hybrid','liquid','frosted'] as const).map((s, i) => <div key={s} className="relative grid gap-3"><GlassDynamicIsland surface={s} size={(['sm','md','lg'] as const)[i]} activities={[timer, song]} /><GlassFontPicker aria-label="F" surface={s} size={(['sm','md','lg'] as const)[i]} defaultValue="Courier New" className="w-72" /><div className="flex gap-2"><GlassWorkspaceSwitcher surface={s} size={(['sm','md','lg'] as const)[i]} workspaces={spaces} /><GlassWorkspaceSwitcher surface={s} compact size={(['sm','md','lg'] as const)[i]} workspaces={spaces} /><GlassWorkspaceSwitcher variant="plain" size={(['sm','md','lg'] as const)[i]} workspaces={spaces} defaultValue={null} /></div></div>)}
  <GlassButton>ref</GlassButton></div>
