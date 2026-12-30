import { useState } from 'react'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
const w = (typeof window === 'undefined' ? {} : window) as any
export const Steps = () => { const [ids, set] = useState(['a', 'b', 'c']); const [done, setDone] = useState<string[]>([]); Object.assign(w, { ids: set, done })
  return <main className="p-4"><GlassOnboardingChecklist title="Start" doneTitle="All set" steps={ids.map((v) => ({ value: v, label: `Step ${v}`, description: `About ${v}`, action: <GlassSoftButton onClick={() => setDone((d) => [...d, v])}>Do {v}</GlassSoftButton> }))} value={done} onValueChange={setDone} /></main> }
export const Funnel = () => { const [d, set] = useState<any[]>([['Seen', 1000], ['Tried', 400], ['Paid', 90]]); Object.assign(w, { data: set }); return <main className="p-4"><GlassFunnelChart aria-label="f" className="max-w-md" data={d.map(([label, value]) => ({ label, value }))} onActiveChange={(i) => (w.active = i)} /><button>After</button></main> }
export const Eq = () => { const [p, set] = useState<any>({}); Object.assign(w, { use: set }); return <main className="p-10"><GlassEqualizer aria-label="eq" onValueChange={(v) => (w.v = v)} onValueCommit={(v) => ((w.c ??= []).push(v))} {...p} /></main> }
export const Products = () => <main className="p-4"><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{[0, 1, 2].map((i) => <GlassProductCard key={i} title={`Mug ${i}`} href={`#m${i}`} price={[0, 24, null][i]} originalPrice={32} rating={[0, 5, null][i]} ratingCount={[0, 1, 2][i]} onAdd={() => ((w.adds ??= []).push(i), new Promise((r, no) => setTimeout(i === 1 ? no : r, 300)).catch((e) => { throw new Error('x') }))} />)}</div></main>
export const Watch = () => { const [l, set] = useState<number[] | undefined>(); Object.assign(w, { laps: set }); return <main className="flex flex-col gap-4 p-4"><GlassStopwatch onLapsChange={(x) => (w.l = x)} onRunningChange={(r, ms) => ((w.r ??= []).push([r, ms]))} /><GlassStopwatch defaultValue={3599980} data-hour="" /><GlassStopwatch defaultLaps={[1000]} defaultValue={1000} data-one="" /></main> }
export const Bento = () => { const [n, set] = useState(5); Object.assign(w, { n: set }); return <main className="p-4"><GlassBentoGrid>{Array.from({ length: n }, (_, i) => <GlassBentoTile key={i} data-i={i} title={`T${i}`} across={i === 0 ? 2 : 1} />)}</GlassBentoGrid></main> }
export const BentoHidden = () => <main className="w-[600px] p-4"><GlassBentoGrid>{['a', 'b', 'c'].map((t, i) => <GlassBentoTile key={t} data-i={i} title={t} className={i === 1 ? 'hidden lg:flex' : ''} />)}</GlassBentoGrid></main>
export const Down = () => { const [here, set] = useState(true); Object.assign(w, { here: set }); return <main className="p-4">{here && <GlassDownloadButton label="Get" onDownload={({ progress, signal }) => new Promise((ok, no) => { w.p = progress; w.ok = (x: any) => ok(x); w.no = no; signal.addEventListener('abort', () => (w.aborted = (w.aborted ?? 0) + 1)) })} onDownloaded={() => (w.got = (w.got ?? 0) + 1)} />}</main> }
export const Conf = () => { const [a, set] = useState(false); const [b, setB] = useState(true); const [n, setN] = useState(80); Object.assign(w, { a: set, b: setB, n: setN }); return <main className="p-20">{b && <GlassConfetti active={a} count={n} onEnd={() => (w.end = (w.end ?? 0) + 1)}><button>Go</button></GlassConfetti>}</main> }
export const Keys = () => { const [v, set] = useState('f1'); w.set = set; w.v = v; return <main className="p-4"><GlassShortcutRecorder aria-label="k" value={v} onValueChange={(x) => (set(x), (w.log ??= []).push(x))} refuse={(k) => (k === 'mod+s' ? 'Taken by Save' : undefined)} onRecordingChange={(r) => ((w.rec ??= []).push(r))} /><button>After</button></main> }
