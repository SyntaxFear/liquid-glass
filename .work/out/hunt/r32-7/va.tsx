import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassNotificationBell, GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassTiltCard } from '@/components/liquid-glass/glass-tilt-card'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { CART, NEWS, SEATS, TRACKS } from './st'
const TONES = ['blue', 'green', 'orange', 'red', 'neutral'] as const
const Kids = ({ n = 30 }) => <GlassHeatmap aria-label="x" tone="green" belowTone="red" rows={['A', 'B', 'C']} columns={['a', 'b', 'c', 'd', 'e', 'f']} data={[0, 1, 2].map((r) => [0, 1, 2, 3, 4, 5].map((c) => (r * 6 + c - 8) * n))} className="w-60" />
export const A = () => <main className="flex flex-wrap items-start gap-4 p-4">
  {(['sm', 'md', 'lg'] as const).map((s) => <GlassMonthPicker key={s} aria-label={s} size={s} />)}<GlassMonthPicker aria-label="o" readOnly defaultValue="2026-02" /><GlassMonthPicker aria-label="o" disabled defaultValue="2026-02" />
  {(['hybrid', 'liquid', 'frosted'] as const).map((s) => <GlassMonthPicker key={s} aria-label={s} surface={s} defaultValue="2026-09" />)}
  {(['sm', 'md', 'lg'] as const).map((s) => <GlassCountryPicker key={s} aria-label={s} size={s} defaultValue="JP" />)}{(['hybrid', 'liquid', 'frosted'] as const).map((s) => <GlassCountryPicker key={s} aria-label={s} surface={s} />)}<GlassCountryPicker aria-label="d" disabled defaultValue="JP" />
  {(['sm', 'md', 'lg'] as const).map((s) => <GlassDownloadButton key={s} href="/x" size={s} />)}{(['sm', 'md', 'lg'] as const).map((s) => <GlassDownloadButton key={s} href="/x" size={s} iconOnly />)}<GlassDownloadButton href="/x" material="tinted" tint="#7a4fff" /><GlassDownloadButton href="/x" material="frosted" /><GlassDownloadButton href="/x" disabled />
  <GlassPanel className="flex gap-3 p-3">{(['sm', 'md', 'lg'] as const).map((s) => <GlassDownloadButton key={s} href="/x" size={s} variant="soft" />)}<GlassDownloadButton href="/x" variant="soft" iconOnly />{(['sm', 'md', 'lg'] as const).map((s) => <GlassNotificationBell key={s} size={s} variant="plain" defaultItems={NEWS} />)}</GlassPanel>
  {(['sm', 'md', 'lg'] as const).map((s) => <GlassNotificationBell key={s} size={s} defaultItems={Array.from({ length: s === 'lg' ? 130 : 7 }, (_, i) => ({ id: `${i}`, title: `${i}` }))} />)}
  <Kids /><GlassHeatmap aria-label="x" rows={['A']} columns={['a', 'b']} data={[[4, 4]]} className="w-40" /><GlassHeatmap aria-label="x" rows={['A']} columns={['a', 'b']} data={[[null, null]]} className="w-60" />
  {TONES.map((t) => <GlassHeatmapDays key={t} tone={t as any} aria-label={t} data={[{ date: '2026-10-01', value: 3 }, { date: '2026-10-20', value: 9 }, { date: '2026-10-11', value: 6 }]} missing={0} className="w-40" />)}
  <GlassWheelPicker intro={false} aria-label="w" options={['One', 'Two', { value: 'x', label: 'Three', disabled: true }]} defaultValue={null} /><GlassWheelPicker intro={false} aria-label="w" disabled options={['One', 'Two', 'Three']} defaultValue="Two" /><GlassWheelPicker intro={false} aria-label="w"><GlassWheel aria-label="a" loop options={[1, 2, 3]} /><GlassWheel aria-label="b" unit="kg" disabled options={[1, 2, 3]} /><GlassWheel aria-label="c" unit="g" options={[100, 200, 300]} /></GlassWheelPicker>
</main>
export const B = () => <main className="flex flex-wrap items-start gap-4 p-4">
  <GlassNotificationCenter variant="glass" defaultItems={NEWS} className="w-72" /><GlassNotificationCenter variant="bare" defaultItems={NEWS} className="w-72" /><GlassNotificationCenter defaultItems={[]} className="w-60" />
  <GlassCard className="w-80 p-5"><GlassShoppingCart variant="bare" items={CART} onRemove={() => {}} onQuantityChange={() => {}} onCheckout={() => {}} /></GlassCard><GlassShoppingCart items={CART} title={null} aria-label="Order" className="w-72" /><GlassShoppingCart items={[]} className="w-60" />
  {TONES.map((t) => <GlassPlaylist key={t} tone={t} tracks={TRACKS.slice(0, 3).map((x, i) => ({ ...x, disabled: i === 1, cover: i ? <div className="bg-orange-400" /> : undefined }))} defaultValue="t2" defaultShuffle defaultRepeat="one" speeds={[1, 2]} className="w-60" />)}<GlassPlaylist tracks={[]} />
  <GlassPanel className="p-4"><GlassSeatPicker rows={SEATS} stage={false} size="sm" tiers={TONES.map((t) => ({ id: t, label: t, price: '$4', tone: t }))} taken={['B1']} /></GlassPanel><GlassSeatPicker rows={SEATS.map((r, i) => ({ ...r, gap: i === 2, seats: r.seats.map((s) => s && { id: s, tier: TONES[(i + (s.charCodeAt(1) % 2)) % 5], label: s === 'A1' ? 'Box' : undefined }) }))} defaultValue={['B1']} tiers={TONES.map((t) => ({ id: t, label: t, price: '$4', tone: t }))} disabled={false} /><GlassSeatPicker rows={SEATS} disabled defaultValue={['A1']} legend={false} />
  <GlassTiltCard variant="bare" className="h-24 w-40"><div className="h-full rounded-[28px] bg-rose-400" /></GlassTiltCard>
  {(['qwerty', 'azerty', 'qwertz'] as const).map((l) => <GlassVirtualKeyboard key={l} layout={l} extra={['@', '.com', '-', '_', '/']} className="w-96" />)}
</main>
