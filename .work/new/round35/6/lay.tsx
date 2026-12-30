import { useEffect, useState, type ReactNode } from 'react'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassNotificationCenter, GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const LONG = 'The harbour opens at six and the first boat leaves at seven, with room for forty people, their bicycles and whatever else they bring along for the day on the island.'
const Box = ({ n, children }: { n: string; children: ReactNode }) => <section data-box={n} className="mb-5 min-w-0"><p className="mb-1 font-mono text-[10px] opacity-50">{n}</p><div className="outline outline-1 outline-red-500/40">{children}</div></section>
function Later({ children }: { children: ReactNode }) { const [on, set] = useState(false); useEffect(() => { const t = setTimeout(set, 500, true); return () => clearTimeout(t) }, []); return <div style={{ display: on ? undefined : 'none' }}>{children}</div> }
const All = ({ of }: { of: () => ReactNode }) => {
  const one = (n: string) => <div data-one={n} className="contents">{of()}</div>
  return (
    <div className="gap-6 sm:columns-2">
      <Box n="plain">{one('plain')}</Box>
      <Box n="col"><div data-scrolls="" className="flex h-64 flex-col gap-4 overflow-y-auto">{one('col')}<p>{LONG}{LONG}{LONG}</p><p>{LONG}{LONG}</p></div></Box>
      <Box n="row"><div className="flex items-start gap-4">{one('row')}<p data-text="">{LONG}</p></div></Box>
      <Box n="between"><div className="flex items-center justify-between"><span>Name</span>{one('between')}</div></Box>
      <Box n="grid2"><div className="grid grid-cols-2 gap-3">{one('grid2')}<p>{LONG}</p></div></Box>
      <Box n="gridauto"><div className="grid grid-cols-[1fr_auto] gap-3"><p data-text="">{LONG}</p>{one('gridauto')}</div></Box>
      <Box n="cell"><table className="w-full text-sm"><tbody><tr><td className="p-2">Name of it</td><td className="p-2">{one('cell')}</td><td className="p-2">{LONG.slice(0, 60)}</td></tr></tbody></table></Box>
      <Box n="words"><div className="text-center text-xs leading-none font-bold whitespace-nowrap uppercase">{one('words')}</div></Box>
      <Box n="later"><Later>{one('later')}</Later></Box>
      <Box n="sticky"><div className="h-48 overflow-auto"><div className="sticky top-0">{one('sticky')}</div><div className="h-96">{LONG}</div></div></Box>
    </div>
  )
}
const CITIES = [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal', children: [{ value: 'lis', label: 'Lisbon' }, { value: 'opo', label: 'Porto' }] }, { value: 'ge', label: 'Georgia', children: [{ value: 'tb', label: 'Tbilisi' }] }] }, { value: 'as', label: 'Asia', children: [{ value: 'jp', label: 'Japan', children: [{ value: 'ky', label: 'Kyoto' }] }] }]
const NOW = 1798600000000
const NEWS = [
  { id: 'a', group: 'Mail', title: 'Inès Moreau', description: 'The contract is signed. Thank you both!', time: NOW - 120000 },
  { id: 'b', group: 'Mail', title: 'Hollis Grant', description: 'Photos from Saturday', time: NOW - 3000000, read: true },
  { id: 'c', group: 'Calendar', title: 'Design review', description: 'In ten minutes, Room 2', time: NOW - 400000 },
]
const APPS = ['Mail', 'Calendar', 'Calls', 'Notes', 'People'].map((label) => ({ value: label, label }))
export const Address = () => <All of={() => <GlassAddressInput legend="Shipping address" defaultValue={{ country: 'US', line1: '548 Market Street', city: 'San Francisco' }} loadOptions={async () => []} />} />
export const Cascader = () => <All of={() => <GlassCascader aria-label="Place" options={CITIES} defaultValue={['eu', 'pt', 'lis']} />} />
export const Tilt = () => <All of={() => <GlassTiltCard className="w-72 p-5"><GlassTiltLayer depth={40}><h3>Night at the opera</h3></GlassTiltLayer><p>Row 4, seat 12</p></GlassTiltCard>} />
export const TiltBare = () => <All of={() => <GlassTiltCard variant="bare" className="h-40 w-56 overflow-hidden bg-sky-300"><GlassTiltLayer depth={40}><h3>Night at the opera</h3></GlassTiltLayer></GlassTiltCard>} />
export const Receipt = () => <All of={() => <GlassReceipt title="North & Pine" description="12 Harbour Street" details={[{ label: 'Order', value: 'NP-20417', copy: true }]} items={[{ id: 'mug', title: 'Enamel mug with a longer name than usual', description: 'Sea blue', price: 24, quantity: 2 }, { id: 'lamp', title: 'Reading lamp', price: 89.5 }]} adjustments={[{ label: 'Delivery', amount: 4.5 }]} payments={[{ label: 'Visa ending 4242', amount: 142 }]}>Thank you. Anything can come back within 30 days.</GlassReceipt>} />
export const Like = () => <All of={() => <GlassLikeButton count={1283} label="Like" showLabel />} />
export const LikeSoft = () => <All of={() => <GlassLikeButton variant="soft" count={128} defaultPressed />} />
export const Battery = () => <All of={() => <GlassBattery size="lg" value={64} charging label="Phone" />} />
export const BatterySm = () => <All of={() => <GlassBattery value={12} label="Phone" />} />
export const BatteryMd = () => <All of={() => <GlassBattery size="md" value={80} label="Headphones of Nino" />} />
export const Month = () => <All of={() => <GlassMonthPicker aria-label="Month" today="2026-10-16" defaultValue="2026-09" />} />
export const Flip = () => <All of={() => <GlassFlipClock seconds label="Tokyo" timeZone="Asia/Tokyo" at="2026-10-16T09:00Z" />} />
export const FlipFull = () => <All of={() => <GlassFlipClock className="w-full" timeZone="Asia/Tokyo" at="2026-10-16T09:00Z" />} />
export const Island = () => <All of={() => <GlassDynamicIsland activities={[{ id: 't', label: 'Pasta timer', leading: '🍝', trailing: '4:32', content: <p>Ready in 4 minutes.</p> }, { id: 's', label: 'Now playing', leading: '🎵', content: <p>Side B</p> }]} />} />
export const Json = () => <All of={() => <GlassJsonViewer title="order.json" search="Search" data={{ id: 4120, status: 'paid', items: [{ sku: 'LAMP-02', price: 48.5 }], note: LONG }} />} />
export const News = () => <All of={() => <GlassNotificationCenter defaultItems={NEWS} maxVisible={2} />} />
export const Bell = () => <All of={() => <GlassNotificationBell defaultItems={NEWS} />} />
export const Scanner = () => <All of={() => <GlassBarcodeScanner detector={{ detect: async () => [] }} onScan={() => {}} />} />
export const Apps = () => <All of={() => <GlassAppSwitcher apps={APPS} defaultValue="Mail" />} />
export const Call = () => <All of={() => <GlassCallControls status="Is calling…" showLabels><GlassCallControl kind="microphone" /><GlassCallControl kind="camera" /><GlassCallControl kind="screen" /><GlassCallControl kind="hand" /><GlassCallAction kind="leave" /></GlassCallControls>} />
void GlassSoftButton
