import { useState, type ReactNode } from 'react'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverTitle, GlassPopoverDescription } from '@/components/liquid-glass/glass-popover'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

type S = Record<string, any>
const init = (): S => { const t = new URLSearchParams(location.search).get('d')!.split('/').slice(2).join('/'); return JSON.parse(t || '{}') }
const GROUND: S = { a: 'linear-gradient(120deg,#ffb457,#ff5e8a 40%,#5b7bff 75%,#22c3a6)', none: undefined }
const live = (draw: (s: S, put: (p: S) => void) => ReactNode) => function Scene() {
  const [s, set] = useState<S>(init); const put = (p: S) => set((was) => ({ ...was, ...p })); (window as any).put = put; (window as any).s = s
  return <div style={{ background: GROUND[s.ground ?? 'a'], padding: 20, width: s.w ?? 'auto', minHeight: 480, boxSizing: 'border-box' }}>{s.above && <div style={{ height: s.above, background: '#0008' }} />}<style>{'@keyframes come{from{opacity:0;transform:translateY(80px)}}'}</style><div style={{ display: s.hidden ? 'none' : undefined, animation: s.fade ? 'come .5s both ease-out' : undefined }}>{draw(s, put)}</div></div>
}
const pic = (w: number, h: number, a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 100 100" preserveAspectRatio="none"><path fill="${a}" d="M0 0h100v100H0z"/><circle cx="70" cy="30" r="14" fill="#fff"/><path fill="${b}" d="M0 60 40 30 100 70v30H0z"/></svg>`)}`
const FILES: S = { a: [{ name: 'Bay.svg', src: pic(800, 440, '#f6b38b', '#2f6f8f'), size: 2480000 }, { name: 'Four days.txt', src: 'data:text/plain,Friday%0ASaturday%0ASunday', size: 312 }, { name: 'Tall.svg', src: pic(300, 900, '#204080', '#e8c050') }, { name: 'Old.zip', src: 'data:application/zip;base64,UEsF', size: 48200000 }], b: [{ name: 'Tall.svg', src: pic(300, 900, '#204080', '#e8c050') }, { name: 'New.svg', src: pic(500, 500, '#60a060', '#a02020') }] }
export const QL = live((s, put) => <GlassQuickLook files={FILES[s.data ?? 'a']} defaultOpen={s.open0} open={s.open} onOpenChange={(open) => put({ open })} index={s.index} onIndexChange={(index) => put({ index })} locale={s.locale} className={s.cls}><div className="flex flex-wrap gap-2">{FILES[s.data ?? 'a'].map((f: any, i: number) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook>)
const row = (l: string, n: number) => ({ label: l, seats: Array.from({ length: n }, (_, i) => (i === 3 ? null : { id: `${l}${i + 1}`, tier: l === 'A' ? 'v' : 'n' })) })
const ROWS: S = { a: [row('A', 8), row('B', 10), row('C', 10)], b: [row('A', 5), row('D', 16)], none: [] }
export const SP = live((s, put) => <GlassSeatPicker aria-label="Seats" rows={ROWS[s.data ?? 'a']} tiers={s.noTiers ? undefined : [{ id: 'v', label: 'Front', price: '€40', tone: 'orange' }, { id: 'n', label: 'Back', price: '€20' }]} value={s.value ?? ['A1']} onValueChange={(value) => put({ value })} taken={s.taken ?? ['B2']} size={s.size} max={s.max} disabled={s.disabled} readOnly={s.readOnly} legend={s.legend} stage={s.stage} />)
export const FP = live((s, put) => <GlassField className="w-64"><GlassFieldLabel>Font</GlassFieldLabel><GlassFontPicker value={s.value === undefined ? 'Georgia' : s.value} onValueChange={(value) => put({ value })} fonts={s.fonts} suggested={s.suggested} disabled={s.disabled} size={s.size} /></GlassField>)
export const LS = live((s, put) => <div className="flex gap-3"><GlassLanguageSwitcher languages={s.languages ?? ['en', 'de', 'ar', 'ja', 'pt-BR', 'pt-PT']} value={s.value} onValueChange={(value) => put({ value })} open={s.open} onOpenChange={(open) => put({ open })} display={s.display} variant={s.variant} size={s.size} disabled={s.disabled} side={s.side} align={s.align} /><GlassButton size={s.size}>Save</GlassButton></div>)
const T = Date.parse('2026-06-10T10:00:00Z')
const P = ['Ana Beridze', 'Kwame Mensah', 'Yuki Ono', 'Priya Raman', 'Jonas Weber'].map((name) => ({ name }))
const E = (i: number, x: S = {}) => ({ id: `e${i}`, people: [P[Math.abs(i) % 5]], action: `opened gate ${i}`, time: T - i * 5 * 36e5, ...x })
const FEED: S = { a: [E(1, { unread: true, tone: 'blue', icon: <b>i</b> }), E(2, { group: 'g', people: [P[0]] }), E(3, { group: 'g', people: [P[1]] }), E(4, { group: 'g', people: [P[2]] }), E(5, { group: 'g', people: [P[3]] }), E(6, { body: 'Said that it is late.' })], none: [] }
FEED.b = [E(-2), E(-1), ...FEED.a, E(20)]; FEED.back = [...FEED.a].reverse()
export const AF = live((s) => <GlassCard className="w-96 p-5"><GlassActivityFeed items={FEED[s.data ?? 'a']} hold={s.hold} groupByDay={s.days} size={s.size} locale={s.locale} onLoadMore={s.more ? () => new Promise(() => {}) : undefined} /></GlassCard>)
export const HS = live((s, put) => <GlassHotspots aria-label="Bay" className={s.cls ?? 'w-96'}><img src={s.pic ? pic(800, 500, '#204080', '#e8c050') : pic(800, 500, '#f6b38b', '#2f6f8f')} width={800} height={500} alt="" className="w-full" /><GlassHotspot x={s.x ?? 42} y={s.y ?? 40} label="Sail" side={s.side} align={s.align} mark={s.mark} disabled={s.disabled} pulse={false} open={s.open} onOpenChange={(open) => put({ open })} cardClassName={s.card}><GlassPopoverTitle>Sail</GlassPopoverTitle><GlassPopoverDescription>{s.long ? 'Cotton, sewn by hand in Batumi, by two sisters who had the shop from their father and gave it up last year. '.repeat(3) : 'Cotton, sewn by hand in Batumi.'}</GlassPopoverDescription></GlassHotspot><GlassHotspot x={100} y={100} label="Corner" pulse={false}>x</GlassHotspot></GlassHotspots>)
const tile = ({ z, x, y, dark }: any) => pic(256, 256, ['#a9d3ec', '#cfe6c3', '#fbd98a'][(x + y + z) % 3], dark ? '#26282c' : '#f3f1ec')
const PL: S = { a: [{ label: 'Café', lat: 38.18, lng: -33.0, detail: 'Open until 20:00.' }, { label: 'Library', lat: 38.21, lng: -33.02, color: '#8e4ec6' }, { label: 'Hotel', lat: 38.2, lng: -32.98 }, { label: 'Hotel 2', lat: 38.2001, lng: -32.9801 }], b: [{ label: 'Pier', lat: 38.3, lng: -33.1 }, { label: 'Library', id: '1', lat: 38.25, lng: -33.02, color: '#168529' }], none: [] }
const SH: S = { a: [{ points: [[38.18, -33], [38.21, -33.02], [38.2, -32.98]], width: 6 }] }
export const MP = live((s, put) => <GlassMap aria-label="Town" tiles={s.plain ? undefined : tile} places={PL[s.data ?? 'a']} shapes={SH[s.shapes]} value={s.value} onValueChange={(v) => { (window as any).view = v }} selected={s.selected} onSelectedChange={(selected) => put({ selected })} minZoom={s.min ?? 9} maxZoom={s.max ?? 18} cluster={s.cluster} controls={s.controls} fixed={s.fixed} attribution={s.attr} className={s.cls ?? 'h-72'} />)
export const TC = live((s) => <GlassTiltCard tilt={s.tilt} variant={s.variant} className={s.cls ?? 'w-64 p-5'}><GlassTiltLayer depth={s.depth ?? 30}><b>Porto</b></GlassTiltLayer><p>{s.text ?? 'Three nights, two trains.'}</p><GlassButton size="sm">Go</GlassButton></GlassTiltCard>)
export const FC = live((s, put) => <div className="flex gap-4"><GlassFlipCard aria-label="Porto" className={s.cls ?? 'h-56 w-64 p-5'} variant={s.variant} controls={s.controls} flipped={s.flipped} onFlippedChange={(flipped) => put({ flipped })} front={s.variant === 'bare' ? <img alt="" src={pic(400, 300, '#f6b38b', '#2f6f8f')} className="h-full w-full object-cover" /> : <div><h3>Porto</h3><GlassButton size="sm">Go</GlassButton></div>} back={<div><p>{s.back ?? 'Three nights, two trains.'}</p><Switch label="On" checked onChange={() => {}} /><GlassSoftButton>More</GlassSoftButton></div>} /></div>)
