import { useState } from 'react'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
const log = (n: string) => (...v: any) => { const w = window as any; (w.log ??= []).push(n + " " + JSON.stringify(v.map((x: any) => (x?.nativeEvent ? "ev" : x)))) }
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d={d} /></svg>
const icons = Array.from({ length: 80 }, (_, i) => ({ name: `icon-${i}`, icon: <I d={`M4 ${4 + (i % 16)}h16M${4 + (i % 16)} 4v16`} />, group: i < 40 ? 'Lines' : 'More lines' }))
const H = ({ children, c = '' }: any) => { const [on, set] = useState(false); return <main className="p-4 text-neutral-900 dark:text-white"><button id="show" onClick={() => set((x) => !x)}>Show</button><div id="hid" className={c} style={{ display: on ? undefined : 'none' }}>{children}</div></main> }
export const Cart = () => { const [items, set] = useState([{ id: 'a', title: 'Mug', price: 3, quantity: 2, href: '#mug' }, { id: 'b', title: 'Lamp', price: 4, max: 3, description: 'Red' }, { id: 'c', title: 'Book', price: 5 }]); return <H c="max-w-sm"><GlassShoppingCart data-k="" items={items} onQuantityChange={(id, q) => (log('q')(id, q), set((l) => l.map((i) => i.id === id ? { ...i, quantity: q } : i)))} onRemove={(id) => (log('rm')(id), set((l) => l.filter((i) => i.id !== id)))} onCheckout={() => log('pay')()} /></H> }
const places = [{ label: 'Harbour', lat: 38.18, lng: -33.0, detail: 'Open.' }, { label: 'Library', lat: 38.21, lng: -33.02 }]
export const Map1 = () => <H><GlassMap data-k="" places={places} onSelectedChange={log('s')} onValueCommit={log('z')} defaultSelected="0" /></H>
export const Grad = () => <H><div className="flex gap-2"><GlassGradientPicker name="g" onValueCommit={log('c')} onOpenChange={log('o')} presets={['linear-gradient(90deg, #000, #fff)', 'linear-gradient(90deg, #f00, #00f)']} /></div><GlassGradientPanel data-k="" onValueCommit={log('p')} presets={['linear-gradient(90deg, #000, #fff)', 'linear-gradient(90deg, #f00, #00f)']} /></H>
export const Lead = () => <H><GlassLeaderboard data-k="" podium items={['Ana', 'Bo', 'Cy', 'Di', 'Ed'].map((name, i) => ({ id: name, name, score: 90 - i, onSelect: log(name) }))} /></H>
export const Icon = () => <H c="flex flex-col gap-4"><GlassIconPicker icons={icons} defaultValue="icon-70" onValueChange={log('v')} /><GlassIconPanel data-k="" icons={icons} defaultValue="icon-70" onValueChange={log('p')} /></H>
export const Play = () => <H><GlassPlaylist data-k="" tracks={Array.from({ length: 30 }, (_, i) => ({ id: 's' + i, title: 'Song ' + i, src: '', duration: 9 }))} defaultValue="s25" onValueChange={log('v')} trackActions={(t) => [{ label: 'Remove', onSelect: () => log('rm')(t.id) }]} /></H>
export const Prog = () => <main><div className="sticky top-0 bg-white"><p>Bar</p><GlassScrollProgress data-k="" className="absolute top-full" /></div><div className="flex h-64 flex-col overflow-y-auto" id="box"><GlassScrollProgress id="in" className="sticky top-0" /><p style={{ height: 1200, flexShrink: 0 }}>text</p></div><div style={{ height: 3000 }}><a href="#x" id="top" className="block" onClick={log('link')}>A link at the top</a></div></main>
export const Spot = () => <H><GlassSpotlightGroup className="grid grid-cols-2 gap-3">{[1, 2, 3, 4].map((i) => <GlassSpotlightCard data-k="" key={i} className="p-5">Card {i}<br /><button onClick={log('b' + i)}>press</button></GlassSpotlightCard>)}</GlassSpotlightGroup></H>
export const Now = () => <main className="p-4"><GlassIconPanel data-k="" icons={icons} defaultValue="icon-70" /></main>
