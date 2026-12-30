import { useState } from 'react'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassControlCenter, GlassControlGroup, GlassControlToggle, GlassControlSlider, GlassControlButton } from '@/components/liquid-glass/glass-control-center'
// grid-cols-1 rotate-6 scale-75 p-6 h-20 h-32 h-44
const w = window as any
const log = (n: string) => (...v: any[]) => void (w['_' + n] = [...(w['_' + n] ?? []), v.length > 1 ? v : v[0]])
export const Hold = () => { const [l, set] = useState([3, 1, 2]); w.set = set
  return <main className="grid gap-3 p-6"><GlassHoldButton duration={400} resetAfter={500} successLabel="Done" onConfirm={() => log('a')(1)}>Again and again</GlassHoldButton>
    <GlassHoldButton duration={400} pendingLabel="Wait" errorLabel="Failed" successLabel="Fine" onConfirm={() => { log('b')(1); return new Promise<void>((y, n) => setTimeout(w._b.length === 1 ? n : y, 300)) }}>Fails once</GlassHoldButton>
    {l.map((n) => <GlassHoldButton key={n} variant="soft" duration={400} onConfirm={() => { log('row')(n); set((a) => a.filter((x) => x !== n)) }}>{'Delete ' + n}</GlassHoldButton>)}</main> }
export const Mason = () => { const [l, set] = useState<number[]>([]); const [on, show] = useState(true); w.set = set; w.show = show
  return <main className="p-6">{on && <GlassMasonryGrid columnWidth={150}>{l.map((n) => <div key={n} id={'m' + n} className="rounded-xl bg-black/20 p-2" style={{ height: 60 + ((n * 37) % 90) }}>{n}<button onClick={() => set((a) => a.filter((x) => x !== n))}>x</button></div>)}</GlassMasonryGrid>}<p id="after">after</p></main> }
export const Dock = () => { const [l, set] = useState(['Mail', 'Notes', 'Maps']); const [b, badge] = useState<any>(3); const [on, show] = useState(true); Object.assign(w, { set, badge, show })
  return <main className="p-6 pt-40">{on && <GlassDock aria-label="Apps">{l.map((n, i) => <GlassDockItem key={n} label={n} icon={<b>{n[0]}</b>} badge={i ? null : b} onSelect={() => { log('sel')(n); return n === 'Notes' ? new Promise((y) => setTimeout(y, 900)) : undefined }} />)}<GlassDockSeparator /><GlassDockItem label="Help" icon={<b>?</b>} asChild><a href="#help" /></GlassDockItem></GlassDock>}<GlassDock aria-label="Two"><GlassDockItem label="Solo" icon={<b>S</b>} onSelect={() => log('sel')('solo')} /></GlassDock></main> }
export const Center = () => { const [v, set] = useState(40); const [p, press] = useState(false); const [on, show] = useState(true); const [l, list] = useState(['Wi-Fi', 'Bluetooth']); Object.assign(w, { show, list, v, setV: set })
  return <main className="w-[420px] p-6">{on && <GlassControlCenter aria-label="Controls"><GlassControlGroup label="Net">{l.map((n) => <GlassControlToggle key={n} label={n} icon={<b>{n[0]}</b>} defaultPressed={n === 'Wi-Fi'} onPressedChange={(x: any) => log(n)(x)} />)}</GlassControlGroup>
    <GlassControlSlider label="Light" icon={<b>L</b>} value={v} onValueChange={(x) => { log('light')(x); set(x) }} onValueCommit={log('commit')} /><GlassControlSlider label="Sound" icon={<b>S</b>} defaultValue={60} onValueCommit={log('sound')} />
    <GlassControlToggle columns={2} label="Focus" description="Until 6 pm" pressed={p} onPressedChange={(x: any) => { log('focus')(x); press(x) }} icon={<b>F</b>} /><GlassControlButton label="Torch" icon={<b>T</b>} onClick={() => log('torch')(1)} /></GlassControlCenter>}</main> }
export const CenterTurned = () => <div className="origin-top-left rotate-6 scale-75"><Center /></div>
