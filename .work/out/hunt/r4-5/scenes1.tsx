import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassSortableList, GlassSortableGroup } from '@/components/liquid-glass/glass-sortable-list'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow, GlassTableFooter } from '@/components/liquid-glass/glass-table'
const long = 'Uluslararası Karadeniz Kıyı Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi'
const it = (n: string[], p = '') => n.map((l, i) => ({ value: p + i, label: l }))
const A = it(['Tram 28', 'Alfama walk with the guide', 'Tea', 'x'])
const B = it(['One', 'Two with a much longer name', 'Three'], 'b')
const Box = ({ id, children, c }: any) => <div data-case={id} className={`w-[560px] max-w-full rounded border border-dashed border-current/20 p-2 ${c ?? ''}`}>{children}</div>
export const sort = () => <div className="flex flex-col items-start gap-4">
  <Box id="full"><GlassSortableList defaultItems={A} /></Box>
  <Box id="wfit"><GlassSortableList defaultItems={A} className="w-fit" /></Box>
  <Box id="max"><GlassSortableList defaultItems={A} className="max-w-80" /></Box>
  <Box id="flexrow" c="flex gap-4"><GlassSortableList defaultItems={A} /><p data-by>Beside it a paragraph of words</p></Box>
  <Box id="flexmax" c="flex gap-4"><GlassSortableList defaultItems={A} className="max-w-64" /><p data-by>Beside it</p></Box>
  <Box id="flexauto" c="flex gap-4"><GlassSortableList defaultItems={A} className="w-auto" /><p data-by>Beside it</p></Box>
  <Box id="flexcol" c="flex flex-col items-start"><GlassSortableList defaultItems={A} className="w-auto" /></Box>
  <Box id="gridcell" c="grid grid-cols-[auto_1fr] gap-4"><GlassSortableList defaultItems={A} /><p data-by>Beside it</p></Box>
  <Box id="grid2" c="grid grid-cols-2 gap-4"><GlassSortableList defaultItems={A} /><GlassSortableList defaultItems={it([long, 'b'], 'l')} /></Box>
  <Box id="flex1" c="flex gap-4"><GlassSortableList defaultItems={A} className="flex-1" /><GlassSortableList defaultItems={B} className="flex-1" /></Box>
  <Box id="bare"><GlassSortableList defaultItems={A} variant="bare" className="w-fit" /></Box>
  <Box id="ownpad"><GlassSortableList defaultItems={A} className="w-fit" listClassName="p-4 gap-2" /></Box>
</div>
export const sort2 = () => { const [on, set] = useState(true); return <div className="flex flex-col items-start gap-4">
  <Box id="gfit" c="flex items-start gap-4"><GlassSortableGroup defaultLists={{ a: A, b: B, c: [] }}><GlassSortableList name="a" aria-label="a" className="w-fit" /><GlassSortableList name="b" aria-label="b" className="w-fit" /><GlassSortableList name="c" aria-label="c" className="w-fit" /></GlassSortableGroup></Box>
  <Box id="gflex" c="flex items-start gap-4"><GlassSortableGroup defaultLists={{ a: A, b: B }}><GlassSortableList name="a" aria-label="a" /><GlassSortableList name="b" aria-label="b" /></GlassSortableGroup></Box>
  <Box id="gflex1" c="flex items-start gap-4"><GlassSortableGroup defaultLists={{ a: A, b: B }}><GlassSortableList name="a" aria-label="a" className="flex-1" /><GlassSortableList name="b" aria-label="b" className="flex-1" /></GlassSortableGroup></Box>
  <Box id="cells"><GlassSortableList layout="grid" defaultItems={it('abcdefg'.split(''), 'c')} /></Box>
  <Box id="cellsfit"><GlassSortableList layout="grid" className="w-fit" listClassName="grid-cols-3" defaultItems={it(['a', 'long label one', 'c', 'd', 'e'], 'd')} /></Box>
  <Box id="cellsauto"><GlassSortableList layout="grid" className="w-fit" listClassName="grid-cols-[auto_auto]" defaultItems={it(['a', 'long label one', 'c', 'd', 'e'], 'e')} /></Box>
  <Box id="row"><GlassSortableList layout="horizontal" defaultItems={it(['Mon', 'Tuesday long', 'Wed', 'Thu', 'Fri', 'Sat', 'Sunday', 'Again', 'More', 'And more'], 'h')} /></Box>
  <Box id="rowfit"><GlassSortableList layout="horizontal" className="w-fit" defaultItems={it(['Mon', 'Tuesday long', 'Wed'], 'k')} /></Box>
  <Box id="tall"><GlassSortableList className="h-40" defaultItems={it(Array.from({ length: 40 }, (_, i) => 'Row ' + i), 't')} /></Box>
  <Box id="flexh" c="flex h-48 flex-col"><GlassSortableList className="min-h-0 flex-1" defaultItems={it(Array.from({ length: 40 }, (_, i) => 'Row ' + i), 'u')} /></Box>
  <Box id="gone"><button onClick={() => set(!on)}>toggle</button>{on && <GlassSortableList className="w-fit" defaultItems={A} />}</Box>
  <Box id="two"><GlassSortableList defaultItems={it(['only'], 'o')} /><GlassSortableList defaultItems={[]} /></Box>
</div> }

type R = { id: string; name: string; note: string; n: number }
const make = (n: number, from = 0): R[] => Array.from({ length: n }, (_, i) => ({ id: 'r' + (i + from), name: 'Name ' + String(i + from).padStart(4, '0'), note: 'n' + ((i * 7) % 11), n: (i * 7919) % 1000 }))
const cols: any[] = [{ accessor: 'name', header: 'Name', sortable: true }, { accessor: 'note', header: 'Note', sortable: true, hideable: true }, { accessor: 'n', header: 'Amount', align: 'end', sortable: true }]
const Data = ({ n, ...p }: any) => { const [d, set] = useState(() => make(n)); const next = useRef(n)
  useEffect(() => { Object.assign(window, { del: (i: number) => set((o) => o.filter((_, k) => k !== i)), delId: (id: string) => set((o) => o.filter((r) => r.id !== id)), addAt: (i: number) => set((o) => [...o.slice(0, i), ...make(1, next.current++), ...o.slice(i)]), back: (r: R, i: number) => set((o) => [...o.slice(0, i), r, ...o.slice(i)]), all: (n: number) => set(make(n)), rev: () => set((o) => [...o].reverse()), tick: () => set((o) => o.map((r) => ({ ...r, n: Math.floor(Math.random() * 1000) }))) }) }, [])
  return <div className="w-full max-w-2xl"><GlassDataTable aria-label="t" columns={cols} data={d} {...p} /></div> }
export const t8 = () => <Data n={8} filterable selectable detail={(r: any) => <p>About {r.name}</p>} />
export const t23 = () => <Data n={23} filterable selectable pageSize={7} />
export const t23card = () => <Data n={23} filterable selectable pageSize={7} variant="glass" />
export const tstick = () => <Data n={40} stickyHeader stickyColumn className="max-h-80" />
export const tsorted = () => <Data n={12} defaultSort={[{ id: 'n', desc: true }]} />
export const t2000 = () => <Data n={2000} filterable selectable stickyHeader className="max-h-96" />
export const t2000p = () => <Data n={2000} filterable selectable pageSize={20} />
export const tstack = () => <Data n={8} stack selectable detail={(r: any) => <p>About {r.name}</p>} />
export const compact = () => { const c = 'ABCDEFGH'.split(''); const T = ({ id, w, foot, sticky, ...p }: any) => <div data-case={id} className={w}><GlassTable density="compact" {...p}><GlassTableHeader><GlassTableRow>{c.map((c) => <GlassTableHead key={c}>Col {c}</GlassTableHead>)}</GlassTableRow></GlassTableHeader><GlassTableBody>{[1, 2, 3].map((i) => <GlassTableRow key={i}>{c.map((c) => <GlassTableCell key={c}>{c === 'C' && p.btn ? <button className="h-7 rounded bg-current/10 px-2">Go</button> : `gypq ${i}`}</GlassTableCell>)}</GlassTableRow>)}</GlassTableBody>{foot && <GlassTableFooter><GlassTableRow>{c.map((c) => <GlassTableCell key={c}>foot</GlassTableCell>)}</GlassTableRow></GlassTableFooter>}</GlassTable></div>
  return <div className="flex w-full flex-col gap-4"><T id="narrow" w="w-80" /><T id="wide" w="w-[720px]" /><T id="foot" w="w-80" foot /><T id="btn" w="w-80" btn /><T id="stick" w="w-80" stickyHeader stickyColumn className="max-h-28" /><div data-case="data" className="w-80"><GlassDataTable density="compact" aria-label="c" columns={cols.map((c) => ({ ...c, width: 200 }))} data={make(3)} selectable detail={() => 'x'} /></div><div data-case="none" className="w-80"><GlassDataTable density="compact" aria-label="c" columns={cols.map((c) => ({ ...c, width: 200 }))} data={[]} /></div></div> }
