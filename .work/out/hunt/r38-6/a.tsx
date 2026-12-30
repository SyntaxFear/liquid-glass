import { useState, type ReactNode } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'

type S = Record<string, any>
const init = (): S => { try { return JSON.parse(decodeURIComponent(new URLSearchParams(location.search).get('d')!.split('/').slice(2).join('/'))) } catch { return JSON.parse(new URLSearchParams(location.search).get('d')!.split('/').slice(2).join('/') || '{}') } }
const GROUND: S = { a: 'linear-gradient(120deg,#ffb457,#ff5e8a 40%,#5b7bff 75%,#22c3a6)', b: 'linear-gradient(200deg,#0b1f4b,#127a5a 50%,#e8d65a)', none: undefined }
export const live = (draw: (s: S, put: (p: S) => void) => ReactNode) => function Scene() {
  const [s, set] = useState<S>(init); const put = (p: S) => set((was) => ({ ...was, ...p })); (window as any).put = put; (window as any).s = s
  return <div style={{ background: GROUND[s.ground ?? 'a'], padding: 20, width: s.w ?? 'auto', minHeight: 640, boxSizing: 'border-box' }}>{s.above && <div style={{ height: s.above, background: '#0008' }} />}<style>{'@keyframes come{from{opacity:0;transform:translateY(80px)}}'}</style><div style={{ display: s.hidden ? 'none' : undefined, animation: s.fade ? 'come .5s both ease-out' : undefined }}>{draw(s, put)}</div></div>
}
const NAMES = ['Ana', 'Kwame', 'Yuki', 'Mateo', 'Lucía', 'Noah', 'Amara', 'Ivo', 'Leila', 'Tom', 'Priya']
const LISTS: S = { many: Array.from({ length: 3000 }, (_, i) => ({ id: i, name: `${NAMES[i % 11]} ${i}` })), three: [5, 1, 900].map((i) => ({ id: i, name: `${NAMES[i % 11]} ${i}` })), none: [], back: Array.from({ length: 3000 }, (_, i) => ({ id: 2999 - i, name: `${NAMES[(2999 - i) % 11]} ${2999 - i}` })) }
export const VL = live((s) => <GlassVirtualList aria-label="Guests" items={LISTS[s.data ?? 'many']} itemKey={(g: any) => g.id} variant={s.variant} edges={s.edges} empty={s.empty} className={s.cls ?? 'h-96 w-80'}>{(g: any) => <GlassItem media={<GlassAvatar name={g.name} size="sm" aria-hidden />} title={g.name} meta={String(g.id)} description={s.long && g.id % 3 === 0 ? 'Would like to be back at the car park before it is dark, with boots and one rope.' : undefined} selected={g.id === 5} />}</GlassVirtualList>)
const W: S = { a: [['quiet', 64], ['breakfast', 41, 'orange'], ['garden', 27, 'green'], ['sea', 22], ['slow', 18], ['warm bread', 15], ['dog', 11], ['stairs', 8, 'red'], ['late', 5]], b: [['noise', 64], ['garden', 60, 'green'], ['quiet', 6], ['bed', 22], ['tea', 18]], ar: [['هادئ', 64], ['فطور', 41], ['حديقة', 27], ['بحر', 22]], none: [] }
export const WC = live((s, put) => <GlassWordCloud aria-label="Words" data={W[s.data ?? 'a'].map(([label, value, tone]: any) => ({ label, value, tone }))} height={s.height} className={`${s.dark ? 'dark' : ''} ${s.cls ?? ''}`} active={s.active} onActiveChange={(active: any) => put({ told: active })} format={s.format} locale={s.locale} />)
const O: S = { a: ['Projector', 'Whiteboard', 'Microphone', 'Coffee', 'Tea', 'Water'].map((l) => ({ value: l.toLowerCase(), label: l })), b: ['Tea', 'Chairs', 'Projector', 'Flowers'].map((l) => ({ value: l.toLowerCase(), label: l, description: 'On the table' })), many: Array.from({ length: 80 }, (_, i) => ({ value: `v${i}`, label: `Thing ${i}`, group: i < 40 ? 'First' : 'Second' })), none: [] }
export const TL = live((s, put) => <GlassTransferList aria-label="For the room" options={O[s.data ?? 'a']} value={s.value ?? ['tea']} onValueChange={(value) => put({ value })} filterable={s.filterable} size={s.size} disabled={s.disabled} readOnly={s.readOnly} className={s.cls} />)
const F: S = { a: { data: [{ from: 'Order', to: 'In stock?' }, { from: 'In stock?', to: 'Pack', label: 'Yes' }, { from: 'In stock?', to: 'Reorder', label: 'No' }, { from: 'Reorder', to: 'In stock?' }, { from: 'Pack', to: 'Send' }] }, b: { data: [{ from: 'Order', to: 'Paid?' }, { from: 'Paid?', to: 'Pack', label: 'Yes' }, { from: 'Paid?', to: 'Remind', label: 'Not yet' }, { from: 'Remind', to: 'Paid?', label: 'again' }, { from: 'Pack', to: 'Send' }, { from: 'Send', to: 'Order' }], nodes: [{ id: 'Pack', tone: 'green', description: 'By hand' }, { id: 'Send', label: 'Send it off today' }] }, none: { data: [] } }
export const FD = live((s, put) => <GlassFlowDiagram aria-label="An order" {...F[s.data ?? 'a']} orientation={s.o} active={s.active} onActiveChange={(a) => put({ told: a })} className={s.cls} />)
export const Mix = live((s) => <div className="grid grid-cols-2 gap-4"><GlassVirtualList aria-label="G" items={LISTS[s.data ?? 'many']} itemKey={(g: any) => g.id} className="h-64">{(g: any) => <GlassItem title={g.name} meta={<GlassBadge>{g.id}</GlassBadge>} />}</GlassVirtualList><GlassButton>Save</GlassButton></div>)
