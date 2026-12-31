import { startTransition, useLayoutEffect, useState } from 'react'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
const W = () => window as any
const T = (k: string) => { (W().tl ??= []).push(k + ' ' + Math.round(performance.now())) }
export const Dra = () => { const [v, set] = useState<GlassDrawing | null>(null); W().draw = v; useLayoutEffect(() => T('commit ' + (v?.strokes.length ?? 0)), [v]); return <GlassDrawingCanvas aria-label="S" value={v} onValueChange={(d) => { T('told ' + (d?.strokes.length ?? 0)); (W().drawn ??= []).push(d?.strokes.length); startTransition(() => set(d)) }} /> }
