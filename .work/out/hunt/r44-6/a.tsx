import { StrictMode, Suspense, lazy, startTransition, useDeferredValue, useEffect, useState } from 'react'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
const log = (x: any) => ((window as any).log ??= []).push(x)
function useLate<T>(first: T, how: string) { const [v, set] = useState(first); const d = useDeferredValue(v); const put = (n: T) => { if (how === 'frame') requestAnimationFrame(() => set(n)); else if (how === 'transition') startTransition(() => set(n)); else if (how === 'ms100') setTimeout(() => set(n), 100); else set(n) }; return [how === 'deferred' ? d : v, put] as const }
const Tip = ({ i }: { i: number }) => <div data-tip={i}><h3 className="font-semibold">Tip {i}</h3><p>Hold the card and push it to either side.</p><button onClick={() => log('press ' + i)}>More</button></div>
const tips = [0, 1, 2, 3, 4, 5]
export const Own = () => <GlassCardStack id="s" aria-label="Tips" className="h-56 w-72" onValueChange={(v) => log(v)}>{tips.map((i) => <Tip key={i} i={i} />)}</GlassCardStack>
export const Loop = () => <GlassCardStack id="s" loop variant="bare" aria-label="Photos" className="h-56 w-72" onValueChange={(v) => log(v)}>{tips.slice(0, 3).map((i) => <div key={i} data-tip={i} className="size-full rounded-[28px]" style={{ background: ['#e25', '#2a7', '#27e'][i] }}>P{i}</div>)}</GlassCardStack>
const Kept = ({ how }: { how: string }) => { const [v, set] = useLate(0, how); return <><GlassCardStack id="s" aria-label="Tips" className="h-56 w-72" value={v} onValueChange={(n) => { log(n); set(n) }}>{tips.map((i) => <Tip key={i} i={i} />)}</GlassCardStack><output id="v">{v}</output></> }
export const KFrame = () => <Kept how="frame" />
export const KTransition = () => <Kept how="transition" />
export const KDeferred = () => <Kept how="deferred" />
export const K100 = () => <Kept how="ms100" />
/** The card that is swiped is taken out of the page's list (a pile to be worked through). */
export const Inbox = () => { const [l, set] = useState(tips); return <GlassCardStack id="s" aria-label="Tips" className="h-56 w-72" value={0} onValueChange={(n) => { log(n); set((l) => l.slice(1)) }}>{l.map((i) => <Tip key={i} i={i} />)}</GlassCardStack> }
export const Parts = () => { const [l, set] = useState<number[]>([]); useEffect(() => { const a = setTimeout(() => set([0, 1]), 500), b = setTimeout(() => set(tips), 1500); return () => { clearTimeout(a); clearTimeout(b) } }, []); return <GlassCardStack id="s" aria-label="Tips" className="h-56 w-72" onValueChange={(v) => log(v)}>{l.map((i) => <Tip key={i} i={i} />)}</GlassCardStack> }
const L = lazy(() => new Promise<any>((r) => setTimeout(() => r({ default: Own }), 700)))
export const Lazy = () => <Suspense fallback="…"><L /></Suspense>
