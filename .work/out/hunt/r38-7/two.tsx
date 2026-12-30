import { useState } from 'react'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { Stage } from './one'
const w = window as any
const P = [{ value: 'linear-gradient(90deg, #ff2d55, #6155f5)', label: 'Evening' }, { value: 'linear-gradient(135deg, #00c3d0, #0088ff, #6155f5)', label: 'Lagoon' }, { value: 'radial-gradient(circle, #fdf3e1, #ff8d28)', label: 'Lamp' }]
export const Gradient = () => <Stage first={{ value: P[0].value, size: 'md' }}>{(s) => <div className="flex h-[600px] w-72 flex-col gap-4"><GlassGradientPicker aria-label="Cover" value={s.value} onValueChange={(value: any) => w.put({ value })} size={s.size} presets={s.presets ? P : undefined} disabled={s.disabled} defaultOpen={s.open} className="w-full" /><GlassColorPicker aria-label="C" defaultValue="#ff2d55" /></div>}</Stage>
const T = Date.UTC(2026, 9, 1)
const L: any[] = [
  { id: 'a', author: 'Ana Beridze', time: T, body: 'The bridge at Zemo is closed until May. The bus goes round by the lake.', likes: 12, liked: true },
  { id: 'b', parentId: 'a', author: 'Kwame Mensah', time: T, body: 'How much longer is that?', likes: 1 },
  { id: 'c', parentId: 'b', author: 'Ana Beridze', time: T, body: 'Forty minutes, but you see the lake.', likes: 4 },
  { id: 'd', parentId: 'a', author: 'Mina Sato', time: T, body: 'Then I will bring breakfast.', mine: true, edited: true },
  { id: 'e', author: 'Tomás Oliveira', time: T, body: 'Is there a place for bicycles on that bus? '.repeat(6) }]
const lists: any = { all: L, none: [], one: [L[0]], turned: [L[4], L[0], L[3], L[2], L[1]], removed: L.map((c) => (c.id === 'a' ? { ...c, removed: true } : c)), liked: L.map((c) => ({ ...c, liked: !c.liked, likes: (c.likes ?? 0) + (c.liked ? -1 : 1) })), many: Array.from({ length: 12 }, (_, i) => ({ ...L[i % 5], id: 'n' + i, parentId: undefined })) }
export const Thread = () => <Stage first={{ list: 'all', send: true }}>{(s) => <GlassCommentThread className="max-w-120" comments={toCommentTree(lists[s.list])} onSend={s.send ? async () => {} : undefined} onLike={s.nolike ? undefined : () => {}} onEdit={() => {}} onRemove={() => {}} maxDepth={s.depth} lines={s.lines} onLoadMore={s.more ? () => {} : undefined} locale={s.locale} />}</Stage>
const icon = <Glyph name="check" />
const APPS = ['Mail', 'Calendar', 'Calls', 'Notes', 'People', 'Billing', 'Maps', 'Photos', 'Files', 'Music', 'Weather', 'Clock'].map((label, i) => ({ value: label, label, icon, color: i % 4 ? ['#1e6ef4', '#df2530', '#168529'][i % 3] : undefined }))
export const Apps = () => <Stage first={{ n: 6, value: 'Mail', size: 'md', columns: 3 }}>{(s) => { const apps = (s.turned ? [...APPS].reverse() : APPS).slice(0, s.n).map((a, i) => ({ ...a, label: s.ar ? 'تطبيق ' + i : a.label, badge: s.badge && i < 3 ? i * 40 + 1 : undefined, disabled: s.off && i === 1 })) as any
  return <div className="flex h-[600px] items-start gap-4"><GlassAppSwitcher apps={apps} value={s.value} onValueChange={(value) => w.put({ value })} size={s.size} columns={s.columns} variant={s.variant} align={s.align} defaultOpen={s.open}>{s.foot && <GlassSoftButton>All apps</GlassSoftButton>}</GlassAppSwitcher><GlassButton size={s.size}>Beside</GlassButton></div> }}</Stage>
const IT = ['Photo', 'Note', 'Place', 'Date', 'Song', 'Friend', 'File', 'List', 'Call', 'Mail'].map((label) => ({ label, icon, onSelect: () => {} }))
export const Radial = () => <Stage first={{ n: 6, size: 'lg', spread: 'around' }}>{(s) => <div className="flex h-[640px] w-full items-center justify-center"><GlassRadialMenu label="Add" items={(s.turned ? [...IT].reverse() : IT).slice(0, s.n).map((i, k) => ({ ...i, disabled: s.off && k === 1 }))} size={s.size} spread={s.spread} radius={s.radius} disabled={s.disabled} defaultOpen={s.open} material={s.tinted ? 'tinted' : undefined} buttonClassName={s.tinted ? 'bg-[#0088ff] text-white' : undefined} /></div>}</Stage>
export const Uncontrolled = () => { const [n] = useState(0); return <p>{n}</p> }
