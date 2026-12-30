import { useEffect, useState } from 'react'
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: unknown) => (w[n] ??= []).push(v)
function room() {
  const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 })
  const x = c.getContext('2d')!
  let n = 0
  const t = setInterval(() => { x.fillStyle = `hsl(210 20% ${60 + (n++ % 5)}%)`; x.fillRect(0, 0, 640, 480) }, 50)
  const s = c.captureStream(20)
  for (const k of s.getTracks()) { const stop = k.stop.bind(k); k.stop = () => (log('stopped', 1), clearInterval(t), stop()) }
  return s
}
w.room = room
const reader: GlassBarcodeDetector = { detect: async () => (w.codes ?? []).map((v: string) => ({ rawValue: v, format: 'ean_13', boundingBox: { x: 200, y: 100, width: 200, height: 100 } })) }
export const ScanNative = () => <GlassBarcodeScanner id="sc" data-x="1" style={{ marginTop: 3 }} formats={['ean_13', 'ean_8']} facing="user" constraints={{ frameRate: 15 }} onScan={(c) => log('read', c)} onProblem={(p) => log('prob', p)} className="w-96" />
export const ScanLazy = () => <GlassBarcodeScanner detector={async () => (log('loaded', 1), reader)} continuous onScan={(c) => log('read', { ...c, at: performance.now() })} className="h-80 w-96" />
export const ScanForm = () => {
  const [off, set] = useState(false); w.off = set
  return <form onSubmit={(e) => (e.preventDefault(), log('sent', 1))}><GlassBarcodeScanner detector={reader} disabled={off} onScan={(c) => log('read', c)} labels={{ scanner: 'A1', title: 'A2', about: 'A3', start: 'A4', starting: 'A5', hint: 'A6', read: 'A7', again: 'A8', stop: 'A9', light: 'B1', other: 'B2', type: 'B3', use: 'B4', retry: 'B5', instead: 'B6', denied: 'B7', missing: 'B8', unsupported: 'B9' }} /><GlassButton type="submit">Send</GlassButton></form>
}

const T = Array.from({ length: 200 }, (_, i) => i)
export const Pile = () => { const [n, set] = useState(T.slice(0, 5)); w.set = set; return <div><GlassCardStack id="pile" aria-label="Tips" className="max-w-72" onValueChange={(v) => log('v', v)} previousLabel="Zurück" nextLabel="Weiter" countLabel={(a, b) => `${a} von ${b}`} cardClassName="p-8 rounded-[12px]" empty="Nichts">{n.map((i) => <article key={i} className="h-32"><h3>Tip {i}</h3><button type="button" onClick={() => log('press', i)}>B{i}</button></article>)}</GlassCardStack><p className="mt-4">after</p></div> }
export const Many = () => <GlassCardStack aria-label="M" defaultValue={3} className="h-60 w-72">{T.map((i) => <p key={i} data-card="">C{i}</p>)}</GlassCardStack>
export const Loop = () => <div className="w-60 pt-4"><GlassCardStack loop controls={false} variant="bare" aria-label="P" className="h-72" onValueChange={(v) => log('v', v)}>{T.slice(0, 4).map((i) => <div key={i} data-card="" className="size-full rounded-[28px]" style={{ background: ['#f87171', '#60a5fa', '#4ade80', '#facc15'][i] }}>P{i}</div>)}</GlassCardStack></div>
export const Kept = () => { const [v, set] = useState(1); return <GlassCardStack aria-label="K" value={v} onValueChange={(n) => (log('v', n), set(n))} className="w-72">{T.slice(0, 4).map((i) => <div key={i} data-card="">K{i}<GlassTextarea aria-label="note" /></div>)}</GlassCardStack> }
export const Page = () => <div className="flex flex-col gap-6"><p className="h-40">top</p><GlassCardStack aria-label="S" className="max-w-72">{T.slice(0, 4).map((i) => <div key={i} data-card="" className="h-40">S{i}</div>)}</GlassCardStack><div className="h-[1500px]">long</div></div>

const now = Date.now(), H = 36e5
const e = (id: string, name: string, h: number, more: Partial<GlassActivityEntry> = {}): GlassActivityEntry => ({ id, people: [{ name }], action: 'did ' + id, time: now - h * H, ...more })
const L = [e('1', 'Ana', 0.1, { group: 'g', unread: true }), e('2', 'Bo', 0.2, { group: 'g' }), e('3', 'Cy', 0.3, { group: 'g' }), e('4', 'Di', 0.4, { group: 'g', time: now - 0.4 * H }), e('5', 'Ed', 30, { icon: <svg viewBox="0 0 24 24" />, tone: 'green', body: 'Body' }), ...Array.from({ length: 30 }, (_, i) => e('o' + i, 'Old ' + i, 60 + i))]
export const Feed = () => { const [items, set] = useState<GlassActivityEntry[]>(L); w.feed = (n: number) => set((a) => [...Array.from({ length: n }, (_, i) => e('n' + a.length + i, 'New', 0)), ...a]); return <GlassActivityFeed id="feed" data-x="y" aria-label="Activity" className="max-w-md" hold items={items} onLoadMore={async () => { await new Promise((r) => setTimeout(r, 200)); set((a) => [...a, e('z' + a.length, 'Zed', 200)]) }} /> }
export const FeedLate = () => { const [items, set] = useState<GlassActivityEntry[]>([]); useEffect(() => { const t = setTimeout(() => set(L), 300); return () => clearTimeout(t) }, []); return <GlassActivityFeed aria-label="Activity" size="lg" hold groupByDay={false} items={items} /> }
export const FeedTime = () => <GlassActivityFeed aria-label="Activity" locale="de" labels={{ others: (n) => `${n} weitere`, unread: 'Neu', fresh: (n) => `${n} neu`, empty: 'x', loadMore: 'Mehr' }} items={[{ id: '2', people: [{ name: 'Yuki Ono', href: '/people/yuki' }], action: <>moved <a href="/boats">Boat list</a> to Done</>, time: '2026-12-24T08:02' }, { id: '1', people: [{ name: 'Ana Beridze' }, { name: 'B' }, { name: 'C' }], action: ({ who, count }) => <>{who} haben {count} Fotos</>, group: 'like harbour', time: new Date('2026-12-24T07:40') }]} />
