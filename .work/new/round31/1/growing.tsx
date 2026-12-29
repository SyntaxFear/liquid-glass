import { useEffect, useRef, useState } from 'react'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
// Papers for a landlord: files chosen by hand in a sheet, looked at, one taken out after a question
export const Papers = () => { const [files, set] = useState<File[]>([])
  return <main className="p-4"><GlassSheet><GlassSheetTrigger>Papers</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Your papers</GlassSheetTitle><input type="file" multiple aria-label="Add" onChange={(e) => { const l = [...e.target.files!]; set((f) => [...f, ...l]); e.target.value = '' }} />
    <GlassQuickLook files={files} actions={(file) => <GlassPopconfirm asChild title="Take it out?" onConfirm={() => set((f) => f.filter((x) => x !== file))}><GlassSoftButton size="lg" variant="bare" iconOnly aria-label="Take out">X</GlassSoftButton></GlassPopconfirm>}><div className="flex flex-wrap">{files.map((f, i) => <GlassQuickLookItem key={i} index={i} />)}</div></GlassQuickLook></GlassSheetContent></GlassSheet></main> }
// A meeting that is written down as it is spoken; one scrolls up to read what was said
export const Meeting = () => { const [n, setN] = useState(14); (window as any).say = () => setN((x) => x + 1)
  const lines = Array.from({ length: n }, (_, i) => ({ time: i * 3, text: `Sentence ${i} of what was said in the meeting` }))
  return <main className="max-w-sm p-4"><GlassLyrics label="Transcript" size="sm" value={(n - 1) * 3 + 1} onValueChange={() => {}} lines={lines} className="h-60" /></main> }
// Lyrics with the translation turned on in the middle
export const Learn = () => { const [t, setT] = useState(false), [at, setAt] = useState(21); return <main className="max-w-sm p-4"><GlassButton onClick={() => setT(!t)}>Meaning</GlassButton><GlassLyrics value={at} onValueChange={setAt} lines={Array.from({ length: 15 }, (_, i) => ({ time: i * 3, text: `Zeile ${i} von dem Lied`, translation: t ? `Line ${i} of the song, in other words` : undefined }))} className="mt-3 h-72" /></main> }
// A shopkeeper's stock: figures written in the cells, a menu in each row, a search over it, what is ticked thrown out
type R = { id: string; name: string; n?: number; children?: R[] }
const stock: R[] = [{ id: 'f', name: 'Fruit', children: [{ id: 'a', name: 'Apples', n: 4 }, { id: 'p', name: 'Pears', n: 7 }] }, { id: 'v', name: 'Vegetables', children: [{ id: 'l', name: 'Leeks', n: 2 }, { id: 'r', name: 'Roots', children: [{ id: 'c', name: 'Carrots', n: 9 }, { id: 'b', name: 'Beets', n: 1 }] }] }]
const map = (rows: R[], f: (r: R) => R | null): R[] => rows.flatMap((r) => { const x = f(r); return x ? [{ ...x, children: x.children && map(x.children, f) }] : [] })
const find = (rows: R[], q: string): R[] => rows.flatMap((r) => { if (r.name.toLowerCase().includes(q)) return [r]; const c = r.children && find(r.children, q); return c?.length ? [{ ...r, children: c }] : [] })
export const Stock = () => { const [rows, set] = useState(stock), [sel, setSel] = useState<string[]>([]), [q, setQ] = useState('')
  const cols: GlassTreeTableColumn<R>[] = [{ accessor: 'name', header: 'Goods' }, { id: 'n', accessor: 'n' as any, header: 'Pieces', align: 'end', width: 130, cell: (r) => r.children ? '' : <GlassNumberInput aria-label={`Pieces of ${r.name}`} value={r.n ?? null} onValueChange={(v: any) => set((l) => map(l, (x) => x.id === r.id ? { ...x, n: v } : x))} /> }, { id: 'm', accessor: 'id', header: '', width: 60, cell: (r) => <GlassMenu><GlassMenuTrigger aria-label={`More for ${r.name}`}>…</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => set((l) => map(l, (x) => x.id === r.id ? null : x))}>Delete</GlassMenuItem></GlassMenuContent></GlassMenu> }]
  return <main className="max-w-xl p-4"><GlassInput aria-label="Search" value={q} onChange={(e: any) => setQ(e.target.value.toLowerCase())} /><GlassSoftButton disabled={!sel.length} onClick={() => { set((l) => map(l, (x) => sel.includes(x.id) ? null : x)); setSel([]) }}>Throw out {sel.length}</GlassSoftButton><p data-sel="">{sel.join()}</p>
    <GlassTreeTable aria-label="Stock" columns={cols} data={q ? find(rows, q) : rows} defaultExpanded={['f', 'v', 'r']} selectable selected={sel} onSelectedChange={setSel} /></main> }
// A room to buy from: what is on the picture goes into the basket; the owner of the shop moves a point
const room = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="#f2c14e"/><rect x="300" y="400" width="600" height="300" fill="#2f6f8f"/></svg>')}`
export const Room = () => { const [n, setN] = useState<Record<string, number>>({}), [x, setX] = useState(40), [tab, setTab] = useState('sofa')
  return <main className="max-w-xl p-4"><GlassTabs aria-label="Room" value={tab} onValueChange={setTab} options={[{ value: 'sofa', label: 'Sofa' }, { value: 'bath', label: 'Bath' }]} /><p data-n="">{JSON.stringify(n)}</p><GlassHotspots aria-label="Room" className="mt-3 overflow-hidden rounded-3xl"><img src={room} width={1200} height={800} alt="A room" className="h-auto w-full" />
    {(tab === 'sofa' ? ['Sofa', 'Lamp'] : ['Tub']).map((s, i) => <GlassHotspot key={s} x={i ? 85 : x} y={i ? 20 : 60} label={s}><GlassPopoverTitle>{s}</GlassPopoverTitle><GlassPopoverDescription>Oak and wool.</GlassPopoverDescription><GlassNumberInput aria-label="How many" value={n[s] ?? 0} min={0} onValueChange={(v: any) => setN((o) => ({ ...o, [s]: v }))} /><GlassSoftButton onClick={() => setX((v) => v + 10)}>Move</GlassSoftButton><GlassPopoverClose>Done</GlassPopoverClose></GlassHotspot>)}</GlassHotspots></main> }
// A shoe in two colours, in a dialog beside its price
const shoe = (h: number) => Array.from({ length: 24 }, (_, i) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect x="${50 + i * 8}" y="100" width="120" height="100" fill="hsl(${h} 70% 50%)"/><text x="20" y="40" font-size="30">${i}</text></svg>`)}`)
const [red, blue] = [shoe(0), shoe(210)]
export const Shoe = () => { const [c, setC] = useState('red'), [v, setV] = useState(0); return <main className="p-4"><GlassDialog><GlassDialogTrigger>Look closer</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Runner, {c}</GlassDialogTitle><GlassViewer360 alt={`A ${c} shoe`} images={c === 'red' ? red : blue} ratio={4 / 3} autoPlay value={v} onValueChange={setV} /><p data-v="">{v}</p><GlassTabs aria-label="Colour" value={c} onValueChange={setC} options={[{ value: 'red', label: 'Red' }, { value: 'blue', label: 'Blue' }]} /></GlassDialogContent></GlassDialog></main> }
