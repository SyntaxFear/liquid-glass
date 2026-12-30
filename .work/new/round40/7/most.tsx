import { useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassFooter, GlassFooterBrand, GlassFooterLinks, GlassFooterGroup, GlassFooterLink, GlassFooterEnd, GlassFooterActions } from '@/components/liquid-glass/glass-footer'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassHotspots, GlassHotspot } from '@/components/liquid-glass/glass-hotspot'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
const I = <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7" /></svg>
export const ICONS = 'sun,moon,cloud,rain,house,star,heart,flag,bell,book,cart,car,bus,tree,leaf,fish,bird,cat,dog,key,lock,mail,map,pen'.split(',').map((name, i) => ({ name, icon: I, group: i < 12 ? 'One' : 'Two' }))
const items = [{ id: 'a', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2 }, { id: 'b', title: 'Linen apron', price: 48 }]
export const all: any = {
  footer: (c: string) => <GlassFooter className={c}><GlassFooterBrand href="/" description="Slow travel, since 2014.">Wayfare</GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Trips"><GlassFooterLink href="/a">Svaneti</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Company"><GlassFooterLink href="/b">About</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026 Wayfare <GlassFooterLink href="/t">Terms</GlassFooterLink><GlassFooterActions>English</GlassFooterActions></GlassFooterEnd></GlassFooter>,
  footerglass: (c: string) => <GlassFooter variant="glass" className={c}><GlassFooterBrand href="/">Wayfare</GlassFooterBrand><GlassFooterEnd>© 2026 Wayfare</GlassFooterEnd></GlassFooter>,
  hold: (c: string) => <GlassHoldButton className={c} onConfirm={() => {}}>Hold to delete</GlassHoldButton>,
  holdsoft: (c: string) => <GlassHoldButton variant="soft" className={c} onConfirm={() => {}}>Hold to delete</GlassHoldButton>,
  holdicon: (c: string) => <GlassHoldButton iconOnly icon={I} className={c} onConfirm={() => {}}>Hold to delete</GlassHoldButton>,
  stack: (c: string) => <GlassCardStack aria-label="Tips" className={c}><p>First card with some words</p><p>Second</p><p>Third</p></GlassCardStack>,
  joystick: (c: string) => <GlassJoystick label="Camera" className={c} />,
  keypad: (c: string) => <GlassNumberKeypad className={c} />,
  iconpicker: (c: string) => <GlassIconPicker aria-label="Icon" icons={ICONS} className={c} />,
  iconpanel: (c: string) => <GlassIconPanel icons={ICONS} className={c} />,
  month: (c: string) => <GlassMonthPicker aria-label="Month" className={c} />,
  gauge: (c: string) => <GlassGauge label="Humidity" value={46} showRange className={c} />,
  hotspots: (c: string) => <GlassHotspots className={c}><div style={{ height: 160, background: '#8ab' }} /><GlassHotspot x={50} y={50} label="Lamp">Hi</GlassHotspot></GlassHotspots>,
  testimonial: (c: string) => <GlassTestimonial name="Ana Lee" description="Designer, Oslo" className={c}>It does what it says and nothing more than that.</GlassTestimonial>,
  plate: (c: string) => <GlassTestimonial variant="plate" name="Ana Lee" className={c}>It does what it says and nothing more than that.</GlassTestimonial>,
  tglass: (c: string) => <GlassTestimonial variant="glass" name="Ana Lee" className={c}>It does what it says and nothing more than that.</GlassTestimonial>,
  masked: (c: string) => <GlassMaskedInput aria-label="Plate" mask="@@-###" className={c} />,
  cart: (c: string) => <GlassShoppingCart items={items} onQuantityChange={() => {}} onRemove={() => {}} onCheckout={() => {}} className={c} />,
  cartbare: (c: string) => <GlassShoppingCart variant="bare" items={items} onQuantityChange={() => {}} onRemove={() => {}} className={c} />,
  island: (c: string) => <GlassDynamicIsland className={c} activities={[{ id: 't', label: 'Timer', leading: I, trailing: '4:32', content: 'x' }, { id: 's', label: 'Song', leading: I, content: 'y' }]} />,
}
const PLACES: any = { block: '', row: 'flex gap-3', grid: 'grid grid-cols-2 gap-3', grid3: 'grid gap-3 sm:grid-cols-3', col: 'flex flex-col gap-3', colstart: 'flex flex-col items-center gap-3' }
export const One = () => {
  const [s, set] = useState({ c: '', at: 'block' }); (window as any).put = (c: string, at: string) => flushSync(() => set({ c, at }))
  return <div>{Object.entries(all).map(([k, f]: any) => <section key={k} data-k={k} className={`relative mb-6 ${PLACES[s.at]}`}>{f(s.c)}<span data-beside="" className={s.at === 'row' ? 'shrink-0' : ''}>beside</span></section>)}
    <section data-k="ref" className={`relative mb-6 ${PLACES[s.at]}`}><div data-ref="" className={s.c}>ref</div></section></div>
}
