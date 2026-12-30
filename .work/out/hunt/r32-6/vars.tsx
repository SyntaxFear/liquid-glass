import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassFooter, GlassFooterEnd, GlassFooterLink } from '@/components/liquid-glass/glass-footer'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { PIC } from './parts'
const rows = Array.from({ length: 60 }, (_, i) => ({ id: i }))
export function All() { return <div className="grid grid-cols-4 items-start gap-4" style={{ background: 'linear-gradient(90deg,transparent 50%,#60a5fa 50%)' }}>
  {(['fade', 'blur', 'line', 'none'] as const).map((e, i) => <GlassVirtualList key={e} edges={e} variant={i % 2 ? 'bare' : 'panel'} aria-label={e} items={rows} className="h-40">{(r) => <GlassItem title={`${e} ${r.id}`} />}</GlassVirtualList>)}
  <GlassWorldClock variant="bare" cities={[{ timeZone: 'Asia/Tokyo' }]} size="lg" /><GlassStopwatch variant="plain" size="sm" precision={1} /><GlassStopwatch size="lg" precision={0} defaultValue={3700000} /><GlassStopwatch lappable={false} disabled defaultValue={5000} />
  {(['plain', 'glass'] as const).map((v) => <GlassProductCard key={v} variant={v} title="Mug" soldOut price={null} media={<img src={PIC} alt="" />} onAdd={() => {}} ratio="4 / 3" />)}<GlassNumberKeypad corner={<GlassSoftButton variant="bare">Out</GlassSoftButton>} letters size="lg" /><GlassNumberKeypad disabled type="phone" />
  <div className="flex gap-2">{(['sm', 'md', 'lg'] as const).flatMap((s) => (['glass', 'plain'] as const).map((v) => <GlassAppSwitcher key={s + v} size={s} variant={v} apps={[]} />))}</div><GlassDock size="sm" aria-label="a"><GlassDockItem label="A" icon={<b>A</b>} badge="Beta" /><GlassDockItem label="B" icon={<b>B</b>} badge={120} running /><GlassDockItem label="C" disabled color="#c00"><img src={PIC} alt="" /></GlassDockItem></GlassDock><GlassCascader readOnly options={[]} value={['a']} /><GlassCascader disabled options={[]} size="lg" placeholder="Choose a place" />
  {(['sm', 'md', 'lg'] as const).map((s) => <GlassMagnifier key={s} size={s} rest={{ x: 30, y: 60 }} className="aspect-[3/2]"><img src={PIC} alt="" /></GlassMagnifier>)}<GlassPricingTable variant="glass" onChoose={() => {}} currentPlan="a" plans={[{ value: 'a', title: 'Solo', price: 1249000, features: ['One'] }]} currency="IDR" />
  <div className="col-span-4"><GlassFooter variant="glass"><GlassFooterEnd>© Wayfare <GlassFooterLink href="#">Terms</GlassFooterLink></GlassFooterEnd></GlassFooter></div></div> }
