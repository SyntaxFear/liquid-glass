import { useState } from 'react'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassFooter, GlassFooterBrand, GlassFooterLinks, GlassFooterGroup, GlassFooterLink, GlassFooterEnd, GlassFooterActions } from '@/components/liquid-glass/glass-footer'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'

const svg = (w: number, h: number, a: string, b: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="${a}"/><circle cx="60%" cy="45%" r="22%" fill="${b}"/><path d="M0 ${h} L${w * 0.4} ${h * 0.4} L${w} ${h}" fill="#14532d"/><text x="20" y="60" font-size="48" fill="#fff">Map 12</text></svg>`)
export const PIC = svg(900, 600, '#f97316', '#fde68a')
const PIC2 = svg(600, 900, '#0ea5e9', '#fff')
const files = [
  { name: 'Holiday in Svaneti.svg', type: 'image/svg+xml', size: 48210, src: PIC },
  { name: 'Notes.txt', size: 1200, src: new Blob(['First line\nSecond line\n'.repeat(60)], { type: 'text/plain' }) },
  { name: 'Budget 2026 final version.xlsx', size: 88210, src: '/budget.xlsx' },
]
const places = [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal', children: [{ value: 'lis', label: 'Lisbon' }, { value: 'opo', label: 'Porto' }] }, { value: 'ge', label: 'Georgia', children: [{ value: 'tbs', label: 'Tbilisi' }] }] }, { value: 'as', label: 'Asia', children: [{ value: 'jp', label: 'Japan', children: [{ value: 'tyo', label: 'Tokyo' }] }] }]
const Dot = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="8" /></svg>
const S = () => new URLSearchParams(location.search)
const size = () => (S().get('size') ?? 'md') as 'sm' | 'md' | 'lg'
const people = Array.from({ length: 400 }, (_, i) => ({ id: i, name: `Guest ${i}`, no: String(4000 + i) }))
function AskOnly() { const { choice, ask } = useCookieConsent(); return <div><GlassButton onClick={ask}>Cookies</GlassButton><p data-choice="">{JSON.stringify(choice)}</p></div> }
export function Cookies() {
  const { choice, ask } = useCookieConsent()
  return <div><GlassButton onClick={ask}>Cookies</GlassButton><p data-choice="">{JSON.stringify(choice)}</p><GlassCookieConsent categories={[{ id: 'necessary', label: 'Necessary', description: 'Your basket, and that you are signed in.', required: true }, { id: 'statistics', label: 'Statistics', description: 'Which pages are read, without your name.' }]} policy={<a href="#p">Privacy</a>} /></div>
}
function Clock() { const [c, set] = useState([{ timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Tokyo', name: 'Office' }, { timeZone: 'America/Argentina/Buenos_Aires' }, { timeZone: 'Asia/Kolkata' }]); return <GlassWorldClock size={size()} cities={c} seconds={!!S().get('sec')} onRemove={S().get('rm') ? (x) => set(c.filter((y) => y !== x)) : undefined} /> }
export const parts: Record<string, () => any> = {
  keypad: () => <GlassNumberKeypad size={size()} defaultValue="12" type="decimal" />,
  letters: () => <GlassNumberKeypad size={size()} letters type="phone" />,
  look: () => <GlassQuickLook files={files}><div className="flex flex-wrap gap-2">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook>,
  ask: () => <AskOnly />,
  cookies: () => <Cookies />,
  apps: () => <GlassAppSwitcher size={size()} defaultValue="mail" apps={['Mail', 'Docs', 'Payments', 'Calendar', 'Photos', 'Contacts', 'Notes'].map((l, i) => ({ value: l.toLowerCase(), label: l, icon: <Dot />, color: i % 2 ? '#0a6cff' : undefined, href: i > 3 ? '#' + l : undefined }))}><GlassSoftButton size="lg">All apps</GlassSoftButton></GlassAppSwitcher>,
  product: () => <GlassProductCard title="Enamel mug" description="Blue, 300 ml" href="#mug" media={<GlassImage src={PIC} alt="" />} price={24.5} originalPrice={32} currency="EUR" rating={4.5} ratingCount={1218} badge="New" onAdd={() => new Promise((r) => setTimeout(r, 500))} />,
  cascader: () => <GlassCascader size={size()} aria-label="Place" options={places} defaultValue={['eu', 'pt', 'lis']} search="Search" />,
  dock: () => <GlassDock size={size()} aria-label="Apps">{['Mail', 'Notes', 'Music', 'Maps', 'Photos'].map((l, i) => <GlassDockItem key={l} label={l} icon={<Dot />} badge={i === 0 ? 3 : undefined} running={i < 2} color={i === 3 ? '#16a34a' : undefined} />)}<GlassDockSeparator /><GlassDockItem label="Bin" icon={<Dot />} /></GlassDock>,
  lens: () => <GlassMagnifier size={size()} rest={{ x: 60, y: 45 }} className="aspect-[3/2]"><img src={PIC} alt="map" /></GlassMagnifier>,
  shortcut: () => <GlassShortcutRecorder size={size()} aria-label="Search" defaultValue="mod+shift+k" />,
  watch: () => <GlassStopwatch size={size()} defaultValue={135000} defaultLaps={[51420, 70900, 12000]} />,
  address: () => <GlassAddressInput size={size()} legend="Shipping address" required defaultValue={{ country: 'US', line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' }} regions={{ US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] }} loadOptions={async (q) => [{ value: '1', label: q + ' Street 1', description: 'Lyon', address: { city: 'Lyon' } }, { value: '2', label: q + ' Street 2' }]} />,
  clock: () => <Clock />,
  pricing: () => <GlassPricingTable onChoose={() => new Promise((r) => setTimeout(r, 500))} periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' }]} plans={[{ value: 'solo', title: 'Solo', price: { month: 10, year: 8 }, features: ['1 seat', { label: 'Priority support', included: false }] }, { value: 'team', title: 'Team', price: { month: 20, year: 16 }, originalPrice: { year: 20, month: null }, highlighted: true, badge: 'Most taken', features: ['10 seats', 'Unlimited projects'] }, { value: 'studio', title: 'Studio', price: null, priceLabel: "Let's talk", href: '#c', actionLabel: 'Write us' }]} compare={[{ label: 'Seats', values: { solo: 1, team: 10, studio: 'No limit' } }, { label: 'Support' }, { label: 'By phone', values: { team: true, studio: true } }]} />,
  footer: () => <GlassFooter variant={S().get('glass') ? 'glass' : 'plain'}><GlassFooterBrand href="#" description="Slow travel, since 2014."><Dot /> Wayfare</GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Company"><GlassFooterLink href="#a">About</GlassFooterLink><GlassFooterLink href="#j" current>Jobs</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Places" defaultOpen><GlassFooterLink href="#a">Tbilisi</GlassFooterLink><GlassFooterLink href="#j">Lofoten</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026 Wayfare<GlassFooterLink href="#t">Terms</GlassFooterLink><GlassFooterLink href="#p">Privacy</GlassFooterLink><GlassFooterActions><GlassSoftButton>English</GlassSoftButton></GlassFooterActions></GlassFooterEnd></GlassFooter>,
  list: () => <GlassVirtualList aria-label="Guests" items={people} itemKey={(p) => p.id} className="h-64">{(p) => <GlassItem title={p.name} meta={p.no} onClick={() => {}} />}</GlassVirtualList>,
}
export function None() { return <p>parts</p> }
