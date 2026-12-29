import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
export const One = () => <main className="p-4"><header className="flex items-center justify-between"><b>Harbour</b><GlassGauge label="Humidity" value={72} showRange /></header></main>
export const Bare = () => <main className="p-4"><header className="flex items-center justify-between"><b>Harbour</b><GlassGauge size="sm" aria-label="Humidity" value={72} /></header></main>
export const Full = () => <main className="p-4"><GlassGauge label="Humidity" value={12480} max={20000} className="w-full" size="lg" /></main>
export const Three = () => <main className="grid grid-cols-3 gap-4 p-4"><GlassGauge label="A" value={7} /><GlassGauge label="B" value={7} /><GlassGauge label="C" value={7} /></main>
