import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
const make = (names: string[], much: string, first = 'Projects') => <GlassPricingTable onChoose={() => {}} plans={names.map((title, i) => ({ value: `p${i}`, title, price: i * 10 }))} compare={[{ label: first, values: { p0: 1, p1: much, p2: much } }, { label: 'SSO', values: { p2: true } }]} />
export const English = () => make(['Starter', 'Professional', 'Enterprise'], 'Unlimited', 'Two-factor authentication')
export const German = () => make(['Kostenlos', 'Professionell', 'Geschäftskunden'], 'unbegrenzt', 'Benutzerverwaltung')
export const Endless = () => make(['Solo', 'Donaudampfschifffahrtskapitaensmuetzengeschaeft', 'Team'], 'https://example.com/a/very/long/address/without/end', 'Donaudampfschifffahrtskapitaensmuetzengeschaeft')
