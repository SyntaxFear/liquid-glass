import { useMemo, type ReactNode } from 'react'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNotificationCenter, GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
export const PIC = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 300 200"><path fill="#2b7a99" d="M0 0h300v200H0z"/><path fill="#f3c9a5" d="M0 120h300v80H0z"/><circle cx="220" cy="60" r="26" fill="#ffd60a"/><path stroke="#fff" stroke-width="3" d="M0 50h300M100 0v200M200 0v200"/></svg>')}`
export const plans = [{ value: 'solo', title: 'Solo', description: 'For one person.', price: { month: 10, year: 8 }, features: ['1 seat', '5 projects'] }, { value: 'team', title: 'Team', price: { month: 20, year: 16 }, highlighted: true, badge: 'Most taken', features: ['10 seats'] }, { value: 'studio', title: 'Studio', price: null, priceLabel: "Let's talk", href: '#contact', actionLabel: 'Write us' }]
export const periods = [{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a month, paid yearly' }]
export const people = [{ value: 'ada', label: 'Ada Moreno', description: 'Founder', children: [{ value: 'ben', label: 'Ben Okoye', description: 'Design', children: [{ value: 'cat', label: 'Cat Lindqvist' }] }, { value: 'dan', label: 'Dan Ito', description: 'Code' }] }]
export const news = [{ id: 'a', group: 'Mail', title: 'Inès Moreau', description: 'The contract is signed.', time: Date.now() - 120000 }, { id: 'b', group: 'Mail', title: 'Hollis Grant', description: 'Photos from Saturday', time: Date.now() - 1e7 }, { id: 'c', title: 'Build is ready', time: Date.now() - 2e7, read: true }]
export const lines = ['The last tram leaves at two', 'With nobody but you', '', 'Rain writes on every pane', 'The street, and then again the street', 'And I am on the hill', 'With one lamp burning still'].map((text, i) => ({ time: i * 4, text }))
const day = (n: number) => { const d = new Date(Date.now() + n * 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
export const slots = [1, 2, 3, 5, 6].flatMap((n) => ['09:00', '10:30', '13:00', '15:30'].map((t) => `${day(n)}T${t}`))
export const marks = [{ of: 'Quiet', house: 8.4 }, { of: 'Kitchen', house: 7.1 }, { of: 'Beds', house: 9.2 }, { of: 'Garden', house: 6.3 }, { of: 'Hosts', house: 9.6 }]
/** name: [nature, part]. fill = as a div; box = a block with its own width; line = inline-flex */
export const all: Record<string, ['fill' | 'box' | 'line', (p: any) => ReactNode]> = {
  product: ['fill', (p) => <GlassProductCard title="Enamel mug" description="Sea blue" href="#mug" media={<GlassImage src={PIC} alt="" />} price={24} originalPrice={32} onAdd={() => {}} {...p} />],
  productglass: ['fill', (p) => <GlassProductCard variant="glass" title="Enamel mug" price={24} onAdd={() => {}} {...p} />],
  magnifier: ['fill', (p) => <GlassMagnifier {...p}><img src={PIC} alt="x" /></GlassMagnifier>],
  center: ['box', (p) => <GlassNotificationCenter defaultItems={news} {...p} />],
  centerbare: ['fill', (p) => <GlassNotificationCenter variant="bare" defaultItems={news} {...p} />],
  bell: ['line', (p) => <GlassNotificationBell defaultItems={news} {...p} />],
  bellplain: ['line', (p) => <GlassNotificationBell variant="plain" defaultItems={news} {...p} />],
  calculator: ['box', (p) => <GlassCalculator defaultValue={248.5} {...p} />],
  slots: ['box', (p) => <GlassBookingSlots aria-label="Visit" slots={slots} {...p} />],
  slotsplain: ['box', (p) => <GlassBookingSlots variant="plain" aria-label="Visit" slots={slots} {...p} />],
  lyrics: ['fill', (p) => <GlassLyrics lines={lines} defaultValue={8} {...p} />],
  lyricsplain: ['fill', (p) => <GlassLyrics variant="bare" lines={lines} {...p} />],
  battery: ['line', (p) => <GlassBattery value={62} label="Phone" {...p} />],
  batterylg: ['line', (p) => <GlassBattery size="lg" value={62} label="Phone" {...p} />],
  pricing: ['fill', (p) => <GlassPricingTable plans={plans} periods={periods} onChoose={() => {}} {...p} />],
  org: ['fill', (p) => <GlassOrgChart aria-label="People" items={people} {...p} />],
  keyboard: ['box', (p) => <GlassVirtualKeyboard {...p} />],
  flip: ['fill', (p) => <GlassFlipCard front={<p className="pe-14">Front of it</p>} back={<p>Back of it, a little longer</p>} {...p} />],
  flipbare: ['fill', (p) => <GlassFlipCard variant="bare" front={<p className="rounded-[28px] bg-[#0a84ff] p-5 pe-14">Front</p>} back={<p className="rounded-[28px] bg-[#ff9f0a] p-5 pe-14">Back</p>} {...p} />],
  radar: ['fill', (p) => <GlassRadarChart aria-label="Marks" data={marks} x="of" series={[{ key: 'house', label: 'House' }]} max={10} {...p} />],
  joystick: ['line', (p) => <GlassJoystick aria-label="Steer" {...p} />],
  joysticklabel: ['line', (p) => <GlassJoystick label="Steer the boat" {...p} />],
  gauge: ['line', (p) => <GlassGauge label="Processor" value={62} {...p} />],
}
