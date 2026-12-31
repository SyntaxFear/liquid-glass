import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const C = ['#2f6f8f', '#e8b020', '#c8402f', '#205030', '#7a4fc0', '#111111']
const act = (f: () => void) => { (window as any).act = f }
const useAct = () => { const [on, set] = useState(false); useEffect(() => act(() => set(true)), []); return on }
const Row = ({ i, c = '' }: { i: number; c?: string }) => <article className={`mb-3 h-24 rounded-2xl p-4 text-white ${c}`} style={{ background: C[i % 6] }}>Letter {i} from the harbour office</article>
const Bar = () => <GlassCard className="flex items-center gap-3 p-3"><span>3 chosen</span><GlassButton>Archive</GlassButton></GlassCard>
const Foot = () => <div className="fixed bottom-4 left-4 z-10"><Bar /></div>
const Over = () => <div className="absolute bottom-4 left-4 z-10"><Bar /></div>
const Table = ({ on }: { on: boolean }) => <table className="w-full"><tbody>{Array.from({ length: 30 }, (_, i) => i).filter((i) => !on || i < 3).map((i) => <tr key={i} style={{ background: C[i % 6] }}><td className="h-14 text-white">Order {i}</td></tr>)}</tbody></table>
// a shell whose list is filtered to three rows: the box that scrolls ends above the pane
export function ShrinkList() { const on = useAct(); return <div className="relative h-screen"><div className="max-h-full overflow-auto p-4">{Array.from({ length: 24 }, (_, i) => i).filter((i) => !on || i < 3).map((i) => <Row key={i} i={i} />)}</div><Over /></div> }
// the same with a table in a box that scrolls sideways, in a main that scrolls
export function ShrinkTable() { const on = useAct(); return <div className="flex h-screen flex-col"><header className="h-14 p-4">Orders</header><div className="relative min-h-0 flex-1"><main className="h-full overflow-auto"><div className="overflow-x-auto"><Table on={on} /></div></main><Over /></div></div> }
export function ShrinkFixed() { const on = useAct(); return <div className="p-4"><div className="overflow-x-auto"><Table on={on} /></div><Foot /></div> }
// a chat whose thread is changed for a short one
export function ShrinkChat() { const on = useAct(); return <div className="relative flex h-screen flex-col"><ul className="overflow-y-auto p-4">{Array.from({ length: on ? 2 : 12 }, (_, i) => <li key={i}><Row i={i} /></li>)}</ul><Over /></div> }
export function ShrinkHidden() { const on = useAct(); return <div className="relative h-screen"><div className="max-h-full overflow-auto p-4">{Array.from({ length: 24 }, (_, i) => <Row key={i} i={i} c={on && i > 2 ? 'hidden' : ''} />)}</div><Over /></div> }
// rows that fade into another colour by a class
export function ChosenFade() { const on = useAct(); return <div><div className="p-4">{Array.from({ length: 12 }, (_, i) => <div key={i} className={`mb-3 h-24 rounded-2xl p-4 transition-colors duration-300 ${on ? 'bg-red-500 text-white' : 'bg-neutral-200'}`}>Row {i}</div>)}</div><Foot /></div> }
export function ChosenDefault() { const on = useAct(); return <div><div className="p-4">{Array.from({ length: 12 }, (_, i) => <button key={i} className={`mb-3 block h-24 w-full rounded-2xl p-4 transition ${on ? 'bg-red-500 text-white' : 'bg-neutral-200'}`}>Row {i}</button>)}</div><Foot /></div> }
export function ChosenPlain() { const on = useAct(); return <div><div className="p-4">{Array.from({ length: 12 }, (_, i) => <button key={i} className={`mb-3 block h-24 w-full rounded-2xl p-4 ${on ? 'bg-red-500 text-white' : 'bg-neutral-200'}`}>Row {i}</button>)}</div><Foot /></div> }
export function ChosenData() { const on = useAct(); return <div><div className="p-4">{Array.from({ length: 12 }, (_, i) => <div key={i} data-state={on ? 'selected' : undefined} className="mb-3 h-24 rounded-2xl bg-neutral-200 p-4 data-[state=selected]:bg-red-500">Row {i}</div>)}</div><Foot /></div> }
export function Fade700() { const on = useAct(); return <div><div className="p-4">{Array.from({ length: 12 }, (_, i) => <div key={i} className={`mb-3 h-24 rounded-2xl p-4 transition-colors duration-700 ${on ? 'bg-red-500 text-white' : 'bg-neutral-200'}`}>Row {i}</div>)}</div><Foot /></div> }
export function Fade1000() { const on = useAct(); return <div><div className="p-4">{Array.from({ length: 12 }, (_, i) => <div key={i} className={`mb-3 h-24 rounded-2xl p-4 transition-colors duration-1000 ${on ? 'bg-red-500 text-white' : 'bg-neutral-200'}`}>Row {i}</div>)}</div><Foot /></div> }
// a side bar that folds by a class, the rows beside it change their width
export function SideFold() { const on = useAct(); return <div className="flex h-screen"><nav className={`shrink-0 bg-neutral-900 transition-[width] duration-300 ${on ? 'w-12' : 'w-48'}`} /><main className="min-w-0 flex-1 overflow-auto p-4">{Array.from({ length: 20 }, (_, i) => <Row key={i} i={i} />)}</main><Foot /></div> }
// a page laid by its sides that is longer than the window
export function AbsLong() { const on = useAct(); return <div><header className="h-14 p-4">Shop</header><main className="absolute inset-x-0 top-14 p-4">{Array.from({ length: 12 }, (_, i) => <Row key={i} i={i + (on ? 1 : 0)} />)}</main><Foot /></div> }
// a detail page that lies over the list, under the bar
export function Detail() { const on = useAct(); return <div><div className="p-4">{Array.from({ length: 12 }, (_, i) => <Row key={i} i={i} />)}</div>{on && <div className="fixed inset-0 bg-[#7a4fc0] p-6 text-3xl text-white">Letter 4</div>}<Foot /></div> }
export function DetailBack() { const on = useAct(); return <div><div className="p-4">{Array.from({ length: 12 }, (_, i) => <Row key={i} i={i} />)}</div>{!on && <div className="fixed inset-0 bg-[#7a4fc0] p-6 text-3xl text-white">Letter 4</div>}<Foot /></div> }
export function DetailAbs() { const on = useAct(); return <div className="relative h-screen overflow-hidden"><div className="p-4">{Array.from({ length: 12 }, (_, i) => <Row key={i} i={i} />)}</div>{on && <div className="absolute inset-0 bg-[#7a4fc0] p-6 text-3xl text-white">Letter 4</div>}<Over /></div> }
export function DetailAbsBack() { const on = useAct(); return <div className="relative h-screen overflow-hidden"><div className="p-4">{Array.from({ length: 12 }, (_, i) => <Row key={i} i={i} />)}</div>{!on && <div className="absolute inset-0 bg-[#7a4fc0] p-6 text-3xl text-white">Letter 4</div>}<Over /></div> }
// a theme of the page's own, on a wrapper
export function OwnTheme() { const on = useAct(); return <div className={`min-h-screen ${on ? 'bg-neutral-900 text-white' : 'bg-white'}`}><div className="p-4">{Array.from({ length: 12 }, (_, i) => <p key={i} className={`mb-3 h-24 rounded-2xl p-4 ${on ? 'bg-neutral-700' : 'bg-neutral-200'}`}>Row {i}</p>)}</div><Foot /></div> }
// two photos that cross by a class
export function PhotoCross() { const on = useAct(); return <div className="relative h-screen"><div className={`absolute inset-0 bg-[#e8b020] transition-opacity duration-500 ${on ? 'opacity-0' : 'opacity-100'}`} /><div className={`absolute inset-0 bg-[#7a4fc0] transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`} /><Over /></div> }
export function Fade500() { const on = useAct(); return <div><div className="p-4">{Array.from({ length: 12 }, (_, i) => <div key={i} className={`mb-3 h-24 rounded-2xl p-4 transition-colors duration-500 ${on ? 'bg-red-500 text-white' : 'bg-neutral-200'}`}>Row {i}</div>)}</div><Foot /></div> }
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
const Long = () => <div className="px-4 pt-0">{Array.from({ length: 12 }, (_, i) => <Row key={i} i={i} />)}</div>
const Menu = () => <div className="fixed inset-0 z-40 bg-[#7a4fc0] px-6 pt-28 text-3xl text-white"><p>Rooms</p><p>Prices</p></div>
const Top = () => <header className="fixed inset-x-0 top-0 z-50 p-3"><GlassCard className="flex items-center gap-3 p-3"><span>Bay</span><GlassButton>Menu</GlassButton></GlassCard></header>
// the menu of a phone: a page of its own under the bar that stays
export function MenuBefore() { const on = useAct(); return <div>{on && <Menu />}<Top /><Long /></div> }
export function MenuAfter() { const on = useAct(); return <div><Top />{on && <Menu />}<Long /></div> }
export function MenuIn() { const on = useAct(); return <div><header className="fixed inset-x-0 top-0 z-50 p-3"><GlassCard className="flex items-center gap-3 p-3"><span>Bay</span><GlassButton>Menu</GlassButton></GlassCard>{on && <div className="fixed inset-0 -z-10 bg-[#7a4fc0] px-6 pt-28 text-3xl text-white">Rooms</div>}</header><Long /></div> }
export function MenuKit() { const on = useAct(); return <div><GlassNavbar><GlassNavbarBrand href="#">Bay</GlassNavbarBrand></GlassNavbar>{on && <Menu />}<Long /></div> }
export function MenuClass() { const on = useAct(); return <div><Top /><div className={on ? '' : 'hidden'}><Menu /></div><Long /></div> }
export function MenuOver() { const on = useAct(); return <div><Top />{on && <div className="fixed inset-0 z-[60] bg-black/50" />}<Long /></div> }
