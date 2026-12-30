import { useState } from 'react'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassGradientPanel, GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
const w = () => window as any
const F = [{ from: 'Search', to: 'Shop', value: 40 }, { from: 'Ads', to: 'Shop', value: 25 }, { from: 'Shop', to: 'Bought', value: 30 }, { from: 'Shop', to: 'Left', value: 35 }, { from: 'Mail', to: 'Left', value: 0.5 }]
export const Flow = () => { const [d, set] = useState(F); w().flow = set; return <div className="p-4"><GlassSankeyChart className={w().cls} aria-label="V" data={d} onActiveChange={(a) => (w().act ??= []).push(a)} /></div> }
export const Grad = () => <div className="p-4"><form><GlassGradientPanel name="g" defaultValue="linear-gradient(90deg, #ff0000 0%, #00ff00 50%, #0000ff 100%)" maxStops={5} presets={['radial-gradient(red, blue)', 'linear-gradient(0deg, white 0%, black 100%)']} onValueChange={(v) => (w().v = v)} onValueCommit={(v) => (w().c = v)} /></form></div>
export const Pick = () => <div className="flex min-h-screen flex-col justify-end p-4"><GlassGradientPicker onValueChange={(v) => (w().v = v)} /></div>
export const Lock = () => { const [on, set] = useState(true); w().lock = set; w().on = on; return <div style={{ position: 'relative', height: 640 }}><button>Under</button><GlassLockScreen inline locked={on} onLockedChange={set} check={async (c) => { (w().codes ??= []).push(c); await new Promise((r) => setTimeout(r, 150)); return c === '1234' }} wallpaper={<div style={{ background: '#446' }} />}>{Array.from({ length: w().many ?? 12 }, (_, i) => <button key={i} className="block h-16 w-full" onClick={() => (w().hit = i)}>Note {i}</button>)}</GlassLockScreen></div> }
export const Plain = () => { const [on, set] = useState(true); w().lock = set; return <><button>Page</button><GlassLockScreen className={w().cls ?? ''} locked={on} onLockedChange={set} time={new Date(2026, 11, 31, 23, 59, 59)} /></> }
