import { useEffect, useState } from 'react'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
/** A crane: two sticks, two thumbs; and a pad beside. */
export function Crane() { const [a, setA] = useState({ x: 0, y: 0 }); const [b, setB] = useState({ x: 0, y: 0 }); const [c, setC] = useState({ x: 50, y: 50 }); return <div className="grid gap-8 p-6"><div className="flex justify-between"><GlassJoystick label="Arm" onValueChange={setA} /><GlassJoystick label="Hook" axis="y" onValueChange={setB} /></div><GlassXYPad aria-label="Light" value={c} onValueChange={setC} /><p data-s="">{JSON.stringify({ a, b, c })}</p></div> }
export function Masks() { const [v, set] = useState(''); const [d, setD] = useState(false); return <div className="grid gap-4 p-6"><GlassMaskedInput aria-label="Phone" mask="+47 ## ## ## ##" inputMode="tel" value={v} onValueChange={(t, { complete }) => { set(t); setD(complete) }} /><p data-s="">{JSON.stringify([v, d])}</p><GlassMaskedInput aria-label="Plate" mask={['@@-###', '@@-####']} uppercase /><GlassMaskedInput aria-label="IBAN" mask="GE## @@## #### #### #### ##" uppercase /></div> }
const ROWS = Array.from({ length: 300 }, (_, i) => i)
export function Hidden() { const [t, setT] = useState('a'); return <div className="grid gap-4 p-6"><GlassTabs aria-label="T" value={t} onValueChange={setT} options={[{ value: 'a', label: 'List' }, { value: 'b', label: 'Other' }]} /><div className={t === 'a' ? '' : 'hidden'}><GlassVirtualList aria-label="Rows" items={ROWS} className="h-80">{(i) => <GlassItem title={`Row ${i}`} description={i % 3 ? undefined : 'Two lines'} />}</GlassVirtualList></div></div> }
/** A like in each row, its number from the server half a second later, the row sorted by likes. */
export function Votes() { const [v, set] = useState([{ id: 'a', n: 4, on: false }, { id: 'b', n: 4, on: false }, { id: 'c', n: 9, on: true }]); return <GlassMasonryGrid columns={2} className="p-6">{[...v].sort((x, y) => y.n - x.n).map((o) => <GlassPanel key={o.id} className="p-4"><p>{o.id}</p><GlassLikeButton variant="soft" label={`Like ${o.id}`} count={o.n} defaultPressed={o.on} onPressedChange={async (on: boolean) => { await new Promise((r) => setTimeout(r, 500)); set((all) => all.map((x) => (x.id === o.id ? { ...x, n: x.n + (on ? 1 : -1), on } : x))) }} /></GlassPanel>)}</GlassMasonryGrid> }
/** Months and keys in the cells of a table, and in an accordion. */
export function Cells() { const [m, setM] = useState<Record<string, string | null>>({ Boiler: '2025-11', Lift: null }); const [n, tick] = useState(0); useEffect(() => { const t = setInterval(() => tick((i) => i + 1), 300); return () => clearInterval(t) }, []); return <div className="grid gap-6 p-6"><GlassTable aria-label="Checks"><GlassTableHeader><GlassTableRow><GlassTableHead>What</GlassTableHead><GlassTableHead>Looked at</GlassTableHead><GlassTableHead>Key {n > 1e9 ? n : ''}</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{Object.keys(m).map((k) => <GlassTableRow key={k}><GlassTableCell>{k}</GlassTableCell><GlassTableCell><GlassMonthPicker aria-label={k} size="sm" today="2026-10-16" value={m[k]} onValueChange={(v) => setM((a) => ({ ...a, [k]: v }))} /></GlassTableCell><GlassTableCell><GlassShortcutRecorder aria-label={`Key of ${k}`} size="sm" className="w-44" /></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>
 <GlassAccordion><GlassAccordionItem value="a"><GlassAccordionTrigger>Steer</GlassAccordionTrigger><GlassAccordionContent><div className="flex flex-wrap gap-6 p-2"><GlassXYPad aria-label="Wind" className="w-56" /><GlassJoystick label="Boat" size="sm" /></div></GlassAccordionContent></GlassAccordionItem></GlassAccordion><p data-s="">{JSON.stringify(m)}</p></div> }
