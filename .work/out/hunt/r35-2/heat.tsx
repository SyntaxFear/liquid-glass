import { useState } from 'react'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const year = (n: number) => Array.from({ length: n }, (_, i) => ({ date: new Date(Date.UTC(2025, 5, 1 + i)).toISOString().slice(0, 10), value: i % 7 }))
const Y = year(365), S = year(40)
const G = ({ c = '' }) => <GlassHeatmap data-h="" aria-label="v" className={c} rows={['Mon', 'Tue', 'Wed']} columns={['Jan', 'Feb', 'Mar']} data={[[1, 2, 3], [4, 5, 6], [1, 2, 3]]} />
export const Sizes = () => <main className="p-4"><div className="flex flex-col gap-4"><GlassHeatmapDays data-h="" aria-label="y" data={Y} /><GlassHeatmapDays data-h="" aria-label="s" data={S} /><G /><GlassHeatmapDays data-h="" aria-label="none" data={[]} /><GlassHeatmapDays data-h="" aria-label="nl" legend={false} data={Y} /></div></main>
export const Words = () => <main className="p-4"><div className="font-bold" data-w="bold"><G /></div><div className="uppercase" data-w="upper"><G /></div><div className="text-xs" data-w="xs"><G /></div><div className="tracking-widest" data-w="wide"><G /></div><div className="italic" data-w="italic"><G /></div></main>
export const Card = () => <main className="grid grid-cols-2 gap-4 p-4"><div className="rounded-3xl bg-white p-5"><GlassHeatmapDays data-h="" aria-label="year" data={Y} /></div><p>Beside it</p><p id="next">What comes under it</p></main>
