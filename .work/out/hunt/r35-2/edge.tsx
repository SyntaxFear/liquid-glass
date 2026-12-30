import { useState } from 'react'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const H = ({ children }: any) => { const [on, set] = useState(false); return <main className="flex max-w-md flex-col gap-6 p-4 text-neutral-900 dark:text-white"><button id="show" onClick={() => set((x) => !x)}>Show</button><div id="hid" style={{ display: on ? undefined : 'none' }}>{children}</div></main> }
const log = (n: string) => (v: any) => { const w = window as any; (w.log ??= []).push(n + ' ' + JSON.stringify(v)) }
export const Xy = () => <H><GlassXYPad data-k="" x={{ label: 'A very long name of this axis', name: 'a' }} y={{ label: 'Resonance of the thing', name: 'b' }} defaultValue={{ x: 0, y: 100 }} onValueChange={log('v')} onValueCommit={log('c')} /></H>
export const Code = () => <H><GlassCodeEditor data-k="" title="x.ts" lang="ts" defaultValue={'const a = 1\nconst b = "' + 'x'.repeat(200) + '"\n'} onValueChange={log('v')} problems={[{ line: 1, message: 'one' }, { line: 2, message: 'two' }]} /></H>
export const Draw = () => { const [v, set] = useState<any>(null); return <H><GlassDrawingCanvas data-k="" value={v} onValueChange={(x) => (log('v')(x?.strokes.length ?? 0), set(x))} /><GlassDrawingCanvas data-k="" value={v} readOnly className="mt-4 w-40" /></H> }
const hour = Array.from({ length: 24 }, (_, i) => `${i}:00`)
export const Heat = () => <H><GlassHeatmap data-k="" aria-label="h" rows={['Mon', 'Tue', 'Wed']} columns={hour} data={[0, 1, 2].map((r) => hour.map((_, i) => (i === 3 ? null : (i + r) % 6)))} onActiveChange={log('a')} /><GlassHeatmapDays data-k="" aria-label="d" data={Array.from({ length: 400 }, (_, i) => ({ date: new Date(Date.UTC(2025, 5, 1 + i)).toISOString().slice(0, 10), value: i % 7 }))} onActiveChange={log('d')} /></H>
