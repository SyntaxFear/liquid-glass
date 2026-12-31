import { useRef, useState } from 'react'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import D1 from '@/docs/demos/glass-download-button-basic'
import D2 from '@/docs/demos/glass-download-button-files'
import D3 from '@/docs/demos/glass-download-button-unknown'
import J1 from '@/docs/demos/glass-json-viewer-basic'
import J2 from '@/docs/demos/glass-json-viewer-log'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (...v: unknown[]) => void (w[name] = [...(w[name] ?? []), v.map((x) => x instanceof Error ? 'E:' + x.message : x)])
const run = ({ signal, progress }: any) => new Promise<any>((res, rej) => { w.progress = progress; w.res = res; w.rej = rej; signal.addEventListener('abort', () => { log('abort')(1); rej(signal.reason) }) })
export const Dl = () => { const [o, set] = useState<any>({}); w.set = set; const ref = useRef<HTMLButtonElement>(null); w.ref = ref
  return <GlassDownloadButton ref={ref} filename="Film.mp4" onDownload={run} onDownloaded={log('done')} onDownloadError={log('err')} {...o} /> }
export const Href = () => <div className="flex flex-wrap gap-3"><GlassDownloadButton href="/files/map.pdf" data-k="a" onDownloaded={log('done')} onDownloadError={log('err')} /><GlassDownloadButton href="/files/named" data-k="b" /><GlassDownloadButton href="/files/none" data-k="c" onDownloadError={log('err')} /><GlassDownloadButton data-k="d" /></div>
export const DlVar = () => <div className="flex max-w-90 flex-wrap items-center gap-3">
  {(['sm', 'md', 'lg'] as const).map((s) => <GlassDownloadButton key={s} size={s} href="/x" icon={<b>↧</b>} surface="liquid" />)}
  {(['sm', 'md', 'lg'] as const).map((s) => <GlassDownloadButton key={s} size={s} href="/x" iconOnly material="tinted" className="bg-[#0088ff] text-white" />)}
  {(['sm', 'md', 'lg'] as const).map((s) => <GlassDownloadButton key={s} size={s} href="/x" variant="soft" />)}
  <GlassDownloadButton href="/x" tint={0.6} pull={false as any} surface="frosted" data-run="" onDownload={({ progress }) => { progress(0.42); return new Promise(() => {}) }} /><GlassDownloadButton data-run="" iconOnly size="lg" href="/x" onDownload={({ progress }) => { progress(0.42); return new Promise(() => {}) }} />
  <GlassDownloadButton data-run="" variant="soft" href="/x" onDownload={() => Promise.reject(new Error('x'))} /><GlassDownloadButton data-run="" material="tinted" className="bg-emerald-600 text-white" href="/x" onDownload={() => undefined} /></div>
export const DlPage = () => <div className="flex flex-col items-center gap-8"><D1 /><D2 /><D3 /></div>
const self: any = { name: 'me', list: [1, 2, { a: 'x' }], 'a/b': { 't~u': 1 }, when: new Date(0), big: 10n, un: undefined, nul: null, no: NaN, map: new Map<any, any>([['k', { v: 1 }]]), set: new Set([1]), empty: {}, none: [], fn: function hi() {}, one: ['x'], ok: { z: 1 } }; self.self = self
export const Js = () => { const [o, set] = useState<any>({}); w.set = set; const ref = useRef<HTMLDivElement>(null); w.ref = ref
  return <GlassJsonViewer ref={ref} data={self} onExpandedChange={log('exp')} title="t.json" data-mine="" id="mine" {...o} /> }
export const JsKeep = () => { const [e, set] = useState<string[]>(['/a~1b']); return <GlassJsonViewer data={self} expanded={e} onExpandedChange={(n) => { log('exp')(n); set(n) }} search="Find" title={<b>File</b>} aria-label="Named" countLabel={(n, k) => `${n} ${k}!`} foundLabel={(n) => `${n} gefunden`} noMatchLabel={<i>Nichts</i>} circularLabel="Kreis" copyLabel="Alles" copyRowLabel="Zeile" /> }
export const JsVar = () => <div className="flex flex-col gap-3">{(['sm', 'lg'] as const).map((s) => <GlassJsonViewer key={s} size={s} data={self} defaultExpanded={2} title="t.json" className="h-60 w-full rounded-lg" />)}<GlassJsonViewer variant="bare" data={self} search="Find" copy={false} className="max-h-60" /></div>
export const JsPage = () => <div className="flex flex-col items-center gap-8"><J1 /><J2 /></div>
