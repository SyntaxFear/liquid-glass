import { StrictMode, Suspense, lazy, startTransition, useDeferredValue, useEffect, useState } from 'react'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
const W = () => (typeof window === 'undefined' ? {} : window) as any
const log = (k: string, v: unknown) => void (W()[k] = [...(W()[k] ?? []), v])
export function useLate<T>(first: T, how: string): [T, (v: T) => void] {
  const [v, set] = useState(first), d = useDeferredValue(v)
  return [how === 'deferred' ? d : v, (n) => how === 'raf' ? void requestAnimationFrame(() => set(n)) : how === 'transition' ? startTransition(() => set(n)) : how === 'late' ? void setTimeout(() => set(n), 150) : set(n)]
}
const Stop = ({ how }: { how: string }) => {
  const [run, setRun] = useLate(false, how), [laps, setLaps] = useLate<number[]>([], how)
  W().laps = laps; W().running = run
  return <GlassStopwatch aria-label="Run" running={run} onRunningChange={(on, ms) => { log('ran', [on, ms]); setRun(on) }} laps={laps} onLapsChange={(l) => { log('lapsTold', l); setLaps(l) }} onReset={() => log('reset', 1)} />
}
export const StopRaf = () => <Stop how="raf" />
export const StopTransition = () => <Stop how="transition" />
export const StopDeferred = () => <Stop how="deferred" />
export const StopLate = () => <Stop how="late" />
export const StopOwn = () => <GlassStopwatch aria-label="Run" onRunningChange={(on, ms) => log('ran', [on, ms])} onLapsChange={(l) => log('lapsTold', l)} onReset={() => log('reset', 1)} />
export const StopRoll = () => <GlassStopwatch aria-label="Run" precision={0} onRunningChange={(on, ms) => log('ran', [on, ms])} />
const Lazy = lazy(() => new Promise<{ default: typeof GlassStopwatch }>((r) => setTimeout(() => r({ default: GlassStopwatch }), 1000)))
export const StopLazy = () => <Suspense fallback={<p>Wait</p>}><Lazy aria-label="Run" defaultRunning defaultValue={5000} /></Suspense>
const Fol = ({ how, variant }: { how: string; variant?: 'soft' }) => { const [on, set] = useLate(false, how); W().on = on; return <><GlassFollowButton variant={variant} pressed={on} onPressedChange={(v) => { log('fol', v); set(v) }} /><button id="away">away</button></> }
export const FolRaf = () => <Fol how="raf" />
export const FolTransition = () => <Fol how="transition" />
export const FolDeferred = () => <Fol how="deferred" />
export const FolLate = () => <Fol how="late" variant="soft" />
export const FolSends = () => { const [t, setT] = useState(0); return <><GlassFollowButton onPressedChange={(on) => { log('fol', on); const i = (W().sent = (W().sent ?? 0) + 1); return new Promise<void>((ok, no) => { (W().answers ??= {})[i] = (y: boolean) => (y ? ok() : no(new Error('no'))) }) }} onPressError={() => setT(t + 1)} /><i data-t={t} /></> }
const Dra = ({ how }: { how: string }) => { const [v, set] = useLate<GlassDrawing | null>(null, how); W().draw = v; return <GlassDrawingCanvas aria-label="S" value={v} onValueChange={(d) => { log('drawn', d?.strokes.length ?? 0); set(d) }} /> }
export const DraRaf = () => <Dra how="raf" />
export const DraTransition = () => <Dra how="transition" />
export const DraDeferred = () => <Dra how="deferred" />
export const DraLate = () => <Dra how="late" />
export const DraOwn = () => <GlassDrawingCanvas aria-label="S" onValueChange={(d) => { W().draw = d; log('drawn', d?.strokes.length ?? 0) }} />
export const DraPhoto = () => { const [src, set] = useState<string>(); const [d, setD] = useState<GlassDrawing | null>(null); useEffect(() => { const t = setTimeout(() => { set('data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="#8ab"/></svg>')); setD({ width: 800, height: 500, strokes: [{ color: '#ff383c', points: [[400, 250, 8], [600, 250, 8]] }] }) }, 1000); return () => clearTimeout(t) }, []); W().draw = d; return <GlassDrawingCanvas aria-label="S" value={d} onValueChange={setD}><img src={src} alt="car" className="block w-full" /></GlassDrawingCanvas> }
