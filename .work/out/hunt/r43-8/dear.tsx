import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const act = (f: () => void) => { (window as any).act = f }
const every = (ms: number, times: number, f: (i: number) => void) => { let i = 0; const t = setInterval(() => { f(i); if (++i >= times) clearInterval(t) }, ms) }
const Parts = ({ n = 100 }) => <div className="grid grid-cols-10 gap-2">{Array.from({ length: n }, (_, i) => i % 2 ? <GlassButton key={i}>Go {i}</GlassButton> : <GlassCard key={i} className="p-2 text-xs">Card {i}</GlassCard>)}</div>
const Pins = () => <>{['left-4', 'left-[280px]', 'left-[540px]'].map((c) => <div key={c} className={`fixed bottom-4 z-10 ${c}`}><GlassCard className="w-56 p-4">Pinned</GlassCard></div>)}</>
const Grid = ({ rows, cls }: { rows: number; cls: (r: number, c: number) => string }) => <table><tbody>{Array.from({ length: rows }, (_, r) => <tr key={r}>{Array.from({ length: 8 }, (_, c) => <td key={c} className={cls(r, c)}>{r}.{c}</td>)}</tr>)}</tbody></table>
// one press gives every cell of a table another class (density), parts below the table
export function Dense() { const [on, set] = useState(0); useEffect(() => act(() => every(1500, 4, (i) => set(i + 1))), []); return <div className="p-4"><Grid rows={200} cls={() => on % 2 ? 'p-2' : 'p-1'} /><Parts /><Pins /></div> }
// prices that light up by a class twice a second, twenty rows, sixteen parts below
export function Prices() { const [on, set] = useState(0); useEffect(() => act(() => every(500, 14, (i) => set(i + 1))), []); return <div className="p-4"><Grid rows={20} cls={(r, c) => (r + c + on) % 3 ? '' : 'text-green-600'} /><Parts n={16} /><Pins /></div> }
export function PricesMany() { const [on, set] = useState(0); useEffect(() => act(() => every(500, 14, (i) => set(i + 1))), []); return <div className="p-4"><Grid rows={100} cls={(r, c) => (r + c + on) % 3 ? '' : 'text-green-600'} /><Parts /></div> }
// a class at the root of the page on every step of a scroll
export function ScrollClass() { const [y, set] = useState(0); useEffect(() => { const f = () => set(Math.round(scrollY / 20)); addEventListener('scroll', f); act(() => every(50, 60, (i) => scrollTo(0, i * 20))); return () => removeEventListener('scroll', f) }, []); return <div className={`p-4 ${y % 2 ? 'odd' : 'even'}`}><Parts /><Grid rows={100} cls={() => ''} /><Pins /></div> }
// a pointer that moves over a board: a class for the cell under it, sixty a second
export function Hover() { const [n, set] = useState(0); useEffect(() => act(() => every(16, 240, set)), []); return <div className="p-4"><Grid rows={40} cls={(r, c) => r * 8 + c === n ? 'bg-sky-200' : ''} /><Parts /><Pins /></div> }
