// A swimming pool's office: what each lane is used for, counted live; a tape of calls of which some are taken off while they play; a 360 of a locker in tabs; the card of a guest opened again.
import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassTabs, } from '@/components/liquid-glass/glass-tabs'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
function hush(seconds: number) { const rate = 8000, size = Math.floor(seconds * rate), v = new DataView(new ArrayBuffer(44 + size)); [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size].forEach((x, i) => v.setUint32(i * 4, x, x < 0x50000000)); for (let i = 0; i < size; i++) v.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([v], { type: 'audio/wav' })) }
const pics = Array.from({ length: 24 }, (_, i) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 100 100"><path fill="#dde" d="M0 0h100v100H0z"/><text x="30" y="60" font-size="30">${i}</text></svg>`))
export function App() {
  const [n, setN] = useState(0), [run, setRun] = useState(true), [tab, setTab] = useState('lanes'), [ids, setIds] = useState<{ id: string; title: string; src: string; duration: number }[]>([]), [at, setAt] = useState<number | null>(null)
  useEffect(() => { if (!run) return; const t = setInterval(() => setN((x) => x + 1), 900); return () => clearInterval(t) }, [run])
  useEffect(() => { setIds(['One', 'Two', 'Three', 'Four'].map((t, i) => ({ id: 'c' + i, title: t, src: hush(i === 1 ? 4 : 3), duration: i === 1 ? 4 : 3 }))) }, [])
  const data = [{ label: 'Lanes', children: [{ label: 'Fast', value: 10 + n * 3 }, { label: 'Slow', value: 18 }, { label: 'Back', value: n % 5 ? 6 : 0 }] }, { label: 'School', children: [{ label: 'Class 4', value: 24 }, { label: 'Class 5', value: 21 + (n % 3) }] }]
  return <div className="flex max-w-xl flex-col gap-4"><GlassTabs aria-label="Office" value={tab} onValueChange={setTab} options={['lanes', 'calls', 'locker'].map((v) => ({ value: v, label: v }))} />
    {tab === 'lanes' && <><GlassTreemap aria-label="Who swims" data={data} valueLabel="Swimmers" height={240} active={at} onActiveChange={(i) => { say('at', i); setAt(i) }} /><p>{at == null ? 'nobody' : data.flatMap((g) => g.children)[at].label}</p><GlassStorageMeter aria-label="Lockers" max={100} format={String} data={data.map((g) => ({ label: g.label, value: g.children.reduce((a, c) => a + c.value, 0) }))} /><GlassButton onClick={() => setRun(!run)}>{run ? 'Hold' : 'Go on'}</GlassButton></>}
    <div hidden={tab !== 'calls'}><GlassPlaylist title="Calls" tracks={ids} defaultRepeat="all" onValueChange={(v) => say('call', v)} className="w-full" trackActions={({ id }) => [{ label: 'Remove', icon: <Glyph name="trash" />, onSelect: () => setIds((a) => a.filter((x) => x.id !== id)) }]} /></div>
    {tab === 'locker' && <GlassViewer360 alt="A locker" images={pics} autoPlay duration={3} className="w-56" onValueCommit={(v) => say('rest', v)} />}
  </div>
}
