import { live } from './live'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
const items = [{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }, { id: 'tea', title: 'Tea towel', description: 'Linen', price: 9 }]
const r = { title: 'North & Pine', description: '12 Harbour Street', details: [{ label: 'Order', value: 'NP-20417', copy: true }], items, adjustments: [{ label: 'Delivery', amount: 4.5 }], payments: [{ label: 'Visa', amount: 61.5 }], code: 'https://a.example/1' }
export const Rec = live({ a: r, empty: { ...r, items: [], adjustments: [], payments: [] }, many: { ...r, items: [...items, ...items.map((i) => ({ ...i, id: i.id + 2 }))] }, order: { ...r, items: [...items].reverse(), currency: 'EUR', code: 'https://a.example/22222' }, bare: { ...r, variant: 'bare', className: 'w-80' }, noprint: { ...r, prints: false, code: undefined, locale: 'de' } }, (p) => <GlassReceipt {...p} />)
const F = ({ variant, groups = ['Trips', 'Places', 'Company'], n = 3, lang, brand = 'Wayfare' }: any) => (
  <GlassFooter variant={variant}>
    <GlassFooterBrand href="/" description="Slow travel, since 2014.">{brand}</GlassFooterBrand>
    <GlassFooterLinks>{groups.map((g: string) => <GlassFooterGroup key={g} title={g} defaultOpen={g === 'Trips'}>{Array.from({ length: n }, (_, i) => <GlassFooterLink key={i} href="/a" current={i === 1}>{g + ' ' + i}</GlassFooterLink>)}</GlassFooterGroup>)}</GlassFooterLinks>
    <GlassFooterEnd>© 2026 Wayfare <GlassFooterLink href="/t">Terms</GlassFooterLink><GlassFooterActions>{lang ? <GlassButton size="sm">Up</GlassButton> : null}</GlassFooterActions></GlassFooterEnd>
  </GlassFooter>)
export const Foot = live({ a: { variant: 'glass' }, none: { variant: 'glass', groups: [] }, more: { variant: 'glass', groups: ['Company', 'Trips', 'Places', 'Legal', 'Press'], n: 5, lang: true }, plain: { variant: 'plain' } }, (p) => <F {...p} />)
