import { useState } from 'react'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassChart } from '@/components/liquid-glass/glass-chart'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
export const Theme = () => <div className="p-6"><GlassThemeSwitcher options={['light', 'dark']} showLabel /></div>
export const Three = () => <div className="p-6"><GlassThemeSwitcher /><GlassThemeSwitcher compact options={['light', 'dark']} /></div>
const rows = [{ k: 'Speed', v: '4.50' }, { k: 'Power', v: '7.25' }, { k: 'Range', v: null }, { k: 'Grip', v: '6' }]
export const Text = () => <div className="flex w-full flex-col gap-4"><GlassRadarChart aria-label="r" data={rows} x="k" series={[{ key: 'v' }]} /><GlassChart aria-label="c" mark="bar" data={rows} x="k" series={[{ key: 'v' }]} /></div>
export const Word = () => <GlassFlipCard aria-label="Word" className="w-56 p-5" front={<h3 className="pe-8 text-xl">Geschwindigkeitsbegrenzung</h3>} back={<p>Speed limit</p>} />
export const More = () => { const [n, set] = useState(30); return <div className="relative w-96"><div id="box" className="h-60 overflow-y-auto bg-white">{Array.from({ length: n }, (_, i) => <p key={i}>Line {i}</p>)}</div><GlassScrollProgress id="line" className="absolute" /><button onClick={() => set(n + 60)}>more</button></div> }
