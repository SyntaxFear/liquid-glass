import { useState } from 'react'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d={d} /></svg>
const icons = Array.from({ length: 40 }, (_, i) => ({ name: `icon-${i}`, icon: <I d={`M4 ${4 + (i % 16)}h16M${4 + (i % 16)} 4v16`} />, group: i < 20 ? 'Lines' : 'More lines' }))
const hit = (n: string) => () => { const w = window as any; (w.hits ??= []).push(n) }
const A = ({ n }: { n: string }) => <a href={`#${n}`} onClick={hit(n)} className="underline">{n}</a>
const B = ({ n }: { n: string }) => <GlassSoftButton size="sm" onClick={hit(n)}>{n}</GlassSoftButton>
const LONG = 'Donaudampfschifffahrtsgesellschaftskapitaen'
const M = ({ children }: any) => <main className="flex max-w-md flex-col gap-6 p-4 text-neutral-900 dark:text-white">{children}</main>
export const Coupon = () => <M>
  <GlassCoupon id="c1" offer={<A n="offer" />} title={<A n="title" />} description={<B n="terms" />} code="HELLO20" onApply={hit('apply')} />
  <GlassCoupon id="c2" offer={LONG} title={LONG} description={LONG} code={LONG} />
  <GlassCoupon id="c3" offer={0} title="" description={0} />
  <GlassCoupon id="c4" offer="" title={null} description={null} code="" expires="" />
  <GlassCoupon id="c5" variant="glass" offer="5" title={<span>Switch <Switch label="sw" onChange={hit('switch')} /></span>} /></M>
export const Code = () => <M>
  <GlassCodeEditor id="e1" title={<A n="file" />} defaultValue="a" />
  <GlassCodeEditor title={<span className="flex items-center gap-2">file <Switch label="wrap" onChange={hit('switch')} /><B n="run" /></span>} defaultValue="a" />
  <GlassCodeEditor title={LONG + LONG} defaultValue="a" />
  <GlassCodeEditor title={0} defaultValue="a" /><GlassCodeEditor title="" defaultValue="a" /><GlassCodeEditor title={null} defaultValue="a" /><GlassCodeEditor title={false} defaultValue="a" /></M>
export const Draw = () => <M>
  <GlassDrawingCanvas id="d1">{null}</GlassDrawingCanvas><GlassDrawingCanvas id="d2">{''}</GlassDrawingCanvas><GlassDrawingCanvas id="d3">{false}</GlassDrawingCanvas>
  <GlassDrawingCanvas id="d4"><div className="bg-white p-6"><A n="under" /> {LONG}{LONG}</div></GlassDrawingCanvas></M>
export const Heat = () => <M>
  <GlassHeatmap aria-label="h" rows={['a']} columns={['b']} data={[[null]]} empty={<B n="load" />} /><GlassHeatmap aria-label="h2" rows={['a']} columns={['b']} data={[[null]]} empty={LONG} /><GlassHeatmap id="h3" aria-label="h3" rows={[]} columns={[]} data={[]} empty={null} /><GlassHeatmap id="h4" aria-label="h4" rows={[LONG, 'b']} columns={[LONG, 'c', 'd']} data={[[1, 2, 3], [4, 5, 6]]} /></M>
export const Cart = () => { const [items, set] = useState<any[]>([{ id: 'a', title: <A n="mug" />, description: <B n="edit" />, media: <a href="#pic" onClick={hit('pic')}><img alt="Mug" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 9'/%3E" /></a>, price: 3 }, { id: 'b', title: LONG, description: LONG, href: '#b', price: 0 }, { id: 'c', title: 'Gone', soldOut: true, price: 2, href: '#c' }]); return <M>
  <GlassShoppingCart title={<A n="cart" />} items={items} onQuantityChange={(id, q) => (hit(id + q)(), set((l) => l.map((i) => i.id === id ? { ...i, quantity: q } : i)))} onRemove={(id) => (hit('rm ' + id)(), set((l) => l.filter((i) => i.id !== id)))} adjustments={[{ label: LONG, amount: 1 }, { label: 'Free', amount: 0 }, { label: 'Tax', amount: null as any }]} actions={<GlassButton asChild size="lg"><a href="#pay" onClick={hit('pay')}>Pay</a></GlassButton>} empty={<div className="p-4 text-center">Nothing <B n="shop" /></div>}><GlassCoupon offer="5%" title="Code" code="X" onApply={hit('apply')} /></GlassShoppingCart>
  <GlassShoppingCart id="k2" title="" items={[]} actions={null} empty={null} /><GlassShoppingCart id="k3" title={0} items={[]} empty="" /></M> }
export const Map1 = () => <M><GlassMap id="m" defaultSelected="0" places={[{ lat: 1, lng: 1, label: LONG, detail: <span>Open <A n="site" /> <B n="book" /> <Switch label="alert" onChange={hit('switch')} /> {LONG}</span>, icon: <b>7</b> }, { lat: 2, lng: 2, label: 'Two', detail: 0, icon: '' }]} attribution={<>© <A n="osm" /></>} actions={<GlassButtonGroupItem aria-label="me" onClick={hit('me')}>M</GlassButtonGroupItem>} /></M>
export const Spot = () => <M><GlassSpotlightCard id="s" className="p-5"><A n="link" /> <B n="go" /> <Switch label="x" onChange={hit('switch')} /> <input aria-label="f" /></GlassSpotlightCard><GlassSpotlightCard variant="glass" className="relative p-5"><a href="#all" onClick={hit('all')} className="after:absolute after:inset-0">All of it</a></GlassSpotlightCard></M>
export const Lead = () => <M><GlassLeaderboard podium items={[{ id: '1', name: LONG, score: 9, href: '#1', description: <A n="team" /> }, { id: '2', name: 'B', score: 8, onSelect: hit('two'), description: <B n="b" /> }, { id: '3', name: '', score: 7 }, { id: '4', name: 'D', score: 6, href: '#4', description: <A n="club" /> }, { id: '5', name: 'E', score: 5, onSelect: hit('five'), description: <B n="follow" /> }, { id: '6', name: LONG, score: 0, description: 0 }]} /><GlassLeaderboard id="l2" items={[]} /></M>
export const Icon = () => <M><GlassIconPicker icons={[...icons, { name: 'emoji', icon: '🙂' }, { name: LONG, icon: <img alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 9'%3E%3Cpath d='M0 0h9v9H0z'/%3E%3C/svg%3E" />, group: LONG }]} defaultValue="emoji" onValueChange={(v) => hit('v ' + v)()} /><GlassIconPicker icons={icons} aria-label="Word">{'Add'}</GlassIconPicker><GlassIconPicker icons={icons} aria-label="Zero">{null}</GlassIconPicker><GlassIconPicker icons={icons} asChild><GlassButton>Choose</GlassButton></GlassIconPicker></M>
const t = (id: string, o = {}) => ({ id, title: 'Song ' + id, src: '', duration: 60, ...o })
export const Play = () => <M><GlassPlaylist title={<A n="album" />} tracks={[t('a', { cover: <a href="#cover" onClick={hit('cover')}>c</a> }), t('b', { title: LONG, artist: LONG }), t('c', { title: '', artist: '', duration: 0 })]} trackActions={(x) => [{ label: 'Remove', onSelect: hit('rm ' + x.id) }]} /><GlassPlaylist title={<span className="flex items-center gap-2">Mix <B n="save" /></span>} tracks={[t('a')]} /><GlassPlaylist id="p3" title={null} tracks={[]} /><GlassPlaylist id="p4" title="" tracks={[t('z')]} /></M>
