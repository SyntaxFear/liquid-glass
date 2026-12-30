import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassNotificationCenter, GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
const W = ({ children }: any) => <main className="flex flex-col items-start gap-4 p-4">{children}</main>
const NOW = 1798600000000
const NEWS = [{ id: 'a', group: 'Mail', title: 'Inès Moreau', description: 'The contract is signed.', time: NOW - 120000 }, { id: 'b', group: 'Mail', title: 'Hollis Grant', time: NOW - 9e8, read: true }, { id: 'b2', group: 'Mail', title: 'Third one', time: NOW - 9e8, read: true }, { id: 'c', group: 'Calendar', title: 'Design review', href: '#x' }]
const CITIES = [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal', children: [{ value: 'lis', label: 'Lisbon' }] }] }]
export const Address = () => <W><GlassAddressInput legend="Shipping" name="s" required defaultValue={{ country: 'US', line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' }} loadOptions={async () => []} regions={{ US: [{ value: 'CA', label: 'California' }] }} /><GlassAddressInput legend="Two" countries={['CA']} defaultValue={{ city: 'Halifax' }} /></W>
export const Cascader = () => <W><GlassField name="p"><GlassFieldLabel>Where</GlassFieldLabel><GlassCascader options={CITIES} defaultValue={['eu', 'pt', 'lis']} /></GlassField><GlassCascader aria-label="None" options={CITIES} placeholder="Choose a place" /></W>
export const Tilt = () => <W><GlassTiltCard className="w-72 p-5"><GlassTiltLayer depth={40}><h3>Night at the opera</h3></GlassTiltLayer><p>Row 4</p></GlassTiltCard><GlassTiltCard variant="bare" className="h-40 w-56 overflow-hidden bg-sky-300"><GlassTiltLayer depth={-30} className="absolute inset-0 bg-red-300" />Bare</GlassTiltCard></W>
export const Receipt = () => <W><GlassReceipt title="North" details={[{ label: 'Order', value: 'NP-20417', copy: true }]} items={[{ id: 'mug', title: 'Enamel mug', price: 1240.5, quantity: 2 }]} payments={[{ label: 'Visa', amount: 2481 }]} code="https://x.example/1">Thanks</GlassReceipt></W>
export const Like = () => <W><GlassLikeButton count={1283} defaultPressed /><GlassLikeButton count={43} label="Helpful" showLabel /><GlassLikeButton variant="soft" count={12} defaultPressed /><GlassLikeButton /></W>
export const Battery = () => <W><GlassBattery value={12} label="Phone" /><GlassBattery size="md" value={64} charging label="Ears" /><GlassBattery size="lg" value={64} charging label="Laptop" /><GlassBattery value={null} label="None" /></W>
export const Month = () => <W><GlassField name="m"><GlassFieldLabel>Billing</GlassFieldLabel><GlassMonthPicker defaultValue="2026-09" /></GlassField><GlassMonthPicker aria-label="None" /></W>
export const Flip = () => <W><GlassFlipClock seconds label="Tokyo" timeZone="Asia/Tokyo" at="2026-10-16T09:00Z" /><GlassFlipClock seconds aria-label="Local" /><GlassFlipClock className="w-full" at={NOW} timeZone="Europe/Lisbon" hour12={false} /></W>
export const Island = () => <W><GlassDynamicIsland activities={[{ id: 't', label: 'Pasta timer', leading: '🍝', trailing: '4:32', content: <p>Ready.</p> }, { id: 's', label: 'Now playing', leading: '🎵', content: <p>Side B</p> }]} /></W>
export const Json = () => <W><GlassJsonViewer className="w-full" title="order.json" data={{ id: 4120, status: 'paid', items: [{ sku: 'LAMP-02', price: 48.5 }], at: new Date(NOW) }} /><GlassJsonViewer aria-label="Many" search="Search" data={Array.from({ length: 900 }, (_, i) => ({ id: i }))} className="h-80 w-full" /></W>
export const News = () => <W><GlassNotificationCenter defaultItems={NEWS} maxVisible={2} /><GlassNotificationBell defaultItems={NEWS} /></W>
export const Scanner = () => <W><GlassBarcodeScanner detector={{ detect: async () => [] }} onScan={() => {}} /></W>
export const Cookie = () => <W><p>Page</p><GlassCookieConsent categories={[{ id: 'n', label: 'Necessary', required: true }, { id: 's', label: 'Statistics', description: 'x' }]} /></W>
export const Apps = () => <W><GlassAppSwitcher apps={[{ value: 'a', label: 'Mail' }]} defaultValue="a" /></W>
export const Call = () => <W><GlassCallControls startedAt={NOW}><GlassCallControl kind="microphone" shortcut="mod+d" /><GlassCallControl kind="camera" defaultPressed /><GlassCallAction kind="leave" /></GlassCallControls><GlassCallControls status="Is calling" showLabels size="xl"><GlassCallAction kind="decline" /><GlassCallAction kind="answer" /></GlassCallControls></W>
const X = ({ children }: any) => <main className="p-4"><div className="text-center text-xs leading-none font-bold whitespace-nowrap uppercase">{children}</div></main>
export const XCascader = () => <X><Cascader /></X>
export const XMonth = () => <X><Month /></X>
export const XIsland = () => <X><Island /></X>
export const XNews = () => <X><News /></X>
export const XApps = () => <X><Apps /></X>
export const XAddress = () => <X><Address /></X>
export const Cols = () => <main className="columns-2 gap-4 p-4 *:mb-4"><GlassLikeButton count={3} /><GlassBattery size="lg" value={50} label="Phone" /><GlassReceipt title="North" items={[{ id: 'a', title: 'Mug', price: 3 }]} className="w-full" /><GlassMonthPicker aria-label="M" defaultValue="2026-09" /><GlassCascader aria-label="C" options={CITIES} defaultValue={['eu', 'pt', 'lis']} /><GlassFlipClock at={NOW} timeZone="UTC" className="w-full" /><GlassJsonViewer title="o" data={{ a: 1, b: [1, 2, 3] }} /><GlassNotificationCenter defaultItems={NEWS} className="w-full" /><GlassTiltCard className="p-5">Tilt</GlassTiltCard><GlassBarcodeScanner onScan={() => {}} detector={{ detect: async () => [] }} /><GlassCallControls showLabels><GlassCallControl kind="camera" /><GlassCallAction /></GlassCallControls></main>
