import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassControlCenter, GlassControlGroup, GlassControlToggle, GlassControlSlider, GlassControlButton } from '@/components/liquid-glass/glass-control-center'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassItem } from '@/components/liquid-glass/glass-item'
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8" /></svg>
const steps = [{ label: 'Opened the page', value: 12400 }, { label: 'Picked dates', value: 5180 }, { label: 'Paid', value: 1240 }]
const houses = Array.from({ length: 14 }, (_, i) => ({ km: ((i * 7) % 10) + 0.4, price: 60 + ((i * 37) % 150), name: `House ${i}`, place: i % 2 ? 'Town' : 'Water' }))
const orders = Array.from({ length: 300 }, (_, i) => ({ id: i, name: `Order ${i + 1}` }))
const foot = <><GlassFooterBrand href="#" description="Slow travel.">Wayfare</GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Company"><GlassFooterLink href="#">About</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Trips"><GlassFooterLink href="#">Lofoten</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026 Wayfare <GlassFooterLink href="#">Terms</GlassFooterLink></GlassFooterEnd></>
type P = { className?: string }
/** fills its place */
export const wide: Record<string, (p: P) => any> = {
  div: (p) => <div {...p}><div className="h-20 bg-current/10">plain words</div></div>,
  funnel: (p) => <GlassFunnelChart aria-label="Funnel" data={steps} {...p} />,
  scatter: (p) => <GlassScatterPlot aria-label="Plot" data={houses} x="km" y="price" label="name" group="place" {...p} />,
  coupon: (p) => <GlassCoupon offer="20% off" title="Your first order" code="HELLO20" expires="2099-01-31" onApply={() => {}} {...p} />,
  couponGlass: (p) => <GlassCoupon variant="glass" offer="20% off" title="Your first order" code="HELLO20" {...p} />,
  ticket: (p) => <GlassTicket title="Night of the Tides" details={[{ label: 'Date', value: '14 Feb' }, { label: 'Seat', value: 'C 12' }]} code="https://a.example/1" number="NT-4" {...p} />,
  ticketGlass: (p) => <GlassTicket variant="glass" title="Night of the Tides" number="NT-4" {...p} />,
  said: (p) => <GlassTestimonial name="Ana Beridze" description="Bakery owner" rating={5} {...p}>We were open again by noon.</GlassTestimonial>,
  saidPlate: (p) => <GlassTestimonial variant="plate" name="Ana Beridze" {...p}>We were open again by noon.</GlassTestimonial>,
  saidGlass: (p) => <GlassTestimonial variant="glass" name="Ana Beridze" {...p}>We were open again by noon.</GlassTestimonial>,
  footer: (p) => <GlassFooter {...p}>{foot}</GlassFooter>,
  footerGlass: (p) => <GlassFooter variant="glass" {...p}>{foot}</GlassFooter>,
  transfer: (p) => <GlassTransferList aria-label="Columns" options={['Name', 'City', 'Total'].map((v) => ({ value: v, label: v }))} defaultValue={['City']} {...p} />,
  vlist: (p) => <GlassVirtualList aria-label="Orders" items={orders} {...p}>{(o) => <GlassItem title={o.name} />}</GlassVirtualList>,
  vlistBare: (p) => <GlassVirtualList variant="bare" aria-label="Orders" items={orders} {...p}>{(o) => <GlassItem title={o.name} />}</GlassVirtualList>,
  stack: (p) => <GlassCardStack aria-label="Tips" {...p}>{['A', 'B', 'C'].map((t) => <article key={t}>Tip {t}</article>)}</GlassCardStack>,
}
/** has a width of its own, or that of its words */
export const own: Record<string, (p: P) => any> = {
  btn: (p) => <button {...p}>plain words here</button>,
  recorder: (p) => <GlassShortcutRecorder aria-label="Search" defaultValue="mod+k" {...p} />,
  font: (p) => <GlassFontPicker aria-label="Font" {...p} />,
  lang: (p) => <GlassLanguageSwitcher languages={[{ value: 'en', label: 'English' }, { value: 'ka', label: 'ქართული' }] as any} {...p} />,
  hold: (p) => <GlassHoldButton onConfirm={() => {}} {...p}>Hold to delete</GlassHoldButton>,
  holdSoft: (p) => <GlassHoldButton variant="soft" onConfirm={() => {}} {...p}>Hold to delete</GlassHoldButton>,
  control: (p) => <GlassControlCenter aria-label="Controls" {...p}><GlassControlGroup label="Net"><GlassControlToggle label="Wi-Fi" icon={<I />} /></GlassControlGroup><GlassControlSlider label="Light" icon={<I />} defaultValue={50} /><GlassControlButton label="Torch" icon={<I />} /></GlassControlCenter>,
  controlGlass: (p) => <GlassControlCenter variant="glass" aria-label="Controls" {...p}><GlassControlToggle columns={2} label="Wi-Fi" icon={<I />} /></GlassControlCenter>,
  controlBare: (p) => <GlassControlCenter variant="bare" aria-label="Controls" {...p}><GlassControlToggle columns={2} label="Wi-Fi" icon={<I />} /></GlassControlCenter>,
}
