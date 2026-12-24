import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const X = <svg viewBox="0 0 20 20"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" /></svg>
const names = ['Ana', 'Kwame', 'Mei', 'Bilal', 'Priya', 'Kofi', 'Lena', 'Tomas']
const w = window as any
w.log = []
/** Sections, a filter, a selection, undo, rows that are links. Delete loses it; Pin moves it to the other section; Archive is no red one. */
function Mail() {
  const [rows, set] = useState(names.map((n, i) => ({ id: n, pin: i < 2 })))
  const [q, setQ] = useState(''); const [sel, setSel] = useState('Mei'); const [undo, setUndo] = useState<any>(null)
  const seen = rows.filter((r) => r.id.toLowerCase().includes(q.toLowerCase()))
  const lose = (id: string) => { w.log.push('lose ' + id); setUndo(rows); set((r) => r.filter((x) => x.id !== id)); if (sel === id) setSel(rows[rows.findIndex((r) => r.id === id) + 1]?.id ?? '') }
  const row = (r: any) => (
    <GlassItem key={r.id} data-id={r.id} title={r.id} description="The jeep leaves at six" meta="2 h" href={`#${r.id}`} selected={sel === r.id} onClick={(e) => { e.preventDefault(); w.log.push('open ' + r.id); setSel(r.id) }}
      swipeActions={[{ label: 'Delete', icon: X, tone: 'red', onSelect: () => lose(r.id) }, { label: r.pin ? 'Unpin' : 'Pin', icon: X, onSelect: () => set((a) => a.map((x) => (x.id === r.id ? { ...x, pin: !x.pin } : x))) }, { label: 'Archive', icon: X, tone: 'blue', onSelect: () => lose(r.id) }]} />
  )
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <GlassInput aria-label="Filter" value={q} onValueChange={(v: any) => setQ(v)} />
      <button data-undo onClick={() => undo && set(undo)}>undo</button>
      <h3>Pinned</h3>
      <GlassItemGroup aria-label="Pinned" data-g="pin">{seen.filter((r) => r.pin).map(row)}</GlassItemGroup>
      <h3>Others</h3>
      <GlassItemGroup aria-label="Others" data-g="rest">{seen.filter((r) => !r.pin).map(row)}</GlassItemGroup>
      <p data-under>under</p>
    </div>
  )
}
/** A window over 500 rows, by spacers and by places. */
function Virtual({ abs = false }) {
  const [rows, set] = useState(() => Array.from({ length: 500 }, (_, i) => 'Row ' + i)); const [top, setTop] = useState(0)
  const a = Math.max(0, Math.floor(top / 48) - 2), b = Math.min(rows.length, a + 12)
  return (
    <div data-scroll={abs ? 'abs' : 'pad'} onScroll={(e) => setTop(e.currentTarget.scrollTop)} className="h-80 w-full max-w-md overflow-y-auto">
      <GlassItemGroup variant="bare" className="p-0" style={abs ? { height: rows.length * 48 } : { paddingTop: a * 48, paddingBottom: (rows.length - b) * 48 }}>
        {rows.slice(a, b).map((r, i) => (
          <GlassItem key={r} data-id={r} title={r} style={abs ? { position: 'absolute', top: (a + i) * 48, left: 0, right: 0 } : undefined} swipeActions={[{ label: 'Star', icon: X, onSelect: () => {} }, { label: 'Delete', icon: X, tone: 'red', onSelect: () => set((x) => x.filter((y) => y !== r)) }]} />
        ))}
      </GlassItemGroup>
    </div>
  )
}
export default { mail: Mail, vpad: () => <Virtual />, vabs: () => <Virtual abs /> }
