import { useState } from 'react'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
const flows = [
  { from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Garden flat', to: 'Budget', value: 900 },
  { from: 'Budget', to: 'Home', value: 1750 }, { from: 'Budget', to: 'Food', value: 780 }, { from: 'Budget', to: 'Travel', value: 420 }]
const S = () => <GlassSankeyChart aria-label="Money" data={flows} data-k="sankey" />
const J = (q: { className?: string }) => <GlassJsonViewer title="order.json" data={{ id: 4120, items: [1, 2], who: { a: 1 } }} data-k="json" className={q.className} />
const D = () => <div data-k="div" className="h-10 bg-black/20" />
export const Boxes = () => <div className="p-4">{([['block', ''], ['col', 'flex flex-col gap-3'], ['row', 'flex gap-3 *:min-w-0 *:flex-1'], ['grid', 'grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3'], ['space', 'space-y-4']] as const).map(([n, c]) =>
  <section key={n} data-s={n} className={'mb-6 ' + c}><S /><J /><D /></section>)}</div>
const me: Record<string, unknown> = { name: 'Ana' }; me.self = me
const odd = { me, map: new Map<unknown, unknown>([['k', 1], [{ x: 1 }, 'obj key']]), set: new Set(['a', 'b']), big: 12345678901234567890n, undef: undefined, date: new Date(0), 'a/b~c': { deep: { deeper: true } }, empty: {}, none: [], fn: () => 1, bad: new Date(NaN) }
export function Json() {
  const [e, setE] = useState<string[]>(['/a~1b~0c', '/map'])
  return <div className="flex flex-col gap-4 p-4"><GlassJsonViewer title="odd" data={odd} expanded={e} onExpandedChange={setE} className="max-h-none w-full" /><output data-out>{JSON.stringify(e)}</output>
    <GlassJsonViewer aria-label="text" data="just words" className="w-full" /><GlassJsonViewer aria-label="nul" data={null} className="w-full" /><GlassJsonViewer aria-label="all" data={odd} defaultExpanded={Infinity} className="w-full" search="Find" /></div>
}
export function Down() {
  const [log, setLog] = useState<string[]>([]); const [href, setHref] = useState<string>()
  const add = (x: string) => setLog((l) => [...l, x])
  const of = (n: string) => ({ onDownloaded: () => add(n + ' ok'), onDownloadError: (e: unknown) => add(n + ' ' + String(e)) })
  return <div className="flex flex-wrap gap-3 p-6">
    <GlassDownloadButton label="Named" href="/f/named" {...of('named')} />
    <GlassDownloadButton label="Tail" href="/f/tail%20end.pdf?x=1" {...of('tail')} />
    <GlassDownloadButton label="Own" href="/f/named" filename="Mine.pdf" {...of('own')} />
    <GlassDownloadButton label="Gone" href="/f/gone.pdf" {...of('gone')} />
    <GlassDownloadButton label="Later" href={href} {...of('later')} /><button onClick={() => setHref('/f/later.csv')}>address</button>
    <GlassDownloadButton label="Nothing" onDownload={() => {}} resetAfter={600} {...of('nothing')} />
    <GlassDownloadButton label="Sync" onDownload={() => { throw new Error('sync') }} {...of('sync')} />
    <GlassDownloadButton label="Resp" onDownload={({ signal }) => fetch('/f/named', { signal })} {...of('resp')} />
    <output data-out>{log.join(' | ')}</output></div>
}
export function Watch() {
  const [run, setRun] = useState(false); const [laps, setLaps] = useState<number[]>([1000, 2000, 1500]); const [log, setLog] = useState<string[]>([])
  return <div className="flex flex-col items-center gap-4 p-4"><GlassStopwatch aria-label="Kept" running={run} onRunningChange={(r, ms) => { setRun(r); setLog((l) => [...l, `${r} ${Math.round(ms / 100)}`]) }} laps={laps} onLapsChange={setLaps} onReset={() => setLog((l) => [...l, 'reset'])} defaultValue={4500} />
    <button onClick={() => setRun((r) => !r)}>outside</button><button onClick={() => setLaps((l) => l.slice(1))}>drop</button><output data-out>{log.join(' | ')} L{laps.length}</output>
    <GlassStopwatch aria-label="Second" size="lg" defaultValue={359_999_000} defaultRunning lappable={false} /></div>
}
