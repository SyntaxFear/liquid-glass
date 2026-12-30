import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
export const PIC = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="900" height="600" fill="#7ab"/><circle cx="300" cy="300" r="160" fill="#f63"/><rect x="600" y="100" width="200" height="300" fill="#262"/></svg>')
const log = (n: string) => (...a: any[]) => { ((window as any).told ??= []).push([n, ...a.map((x) => (x?.nativeEvent ? 'event' : x))]) }
export const PARTS: Record<string, any> = {
  equalizer: <GlassEqualizer aria-label="Equalizer" defaultValue={[4, 2, 0, -3, 1, 5]} onValueChange={log('v')} />,
  stopwatch: <GlassStopwatch aria-label="Run" defaultValue={65432} defaultLaps={[20000, 25000, 18000]} onLapsChange={log('laps')} onRunningChange={log('run')} onReset={log('reset')} />,
  magnifier: <GlassMagnifier className="aspect-[3/2]" rest={{ x: 40, y: 50 }}><img src={PIC} alt="Town" /></GlassMagnifier>,
  magprint: <GlassMagnifier><p className="p-4 text-xs">Contents: water, sugar, cocoa butter, milk powder, emulsifier. Store in a cool and dry place.</p></GlassMagnifier>,
  pricing: <GlassPricingTable periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' }]} plans={[{ value: 'solo', title: 'Solo', price: 0, unit: 'for good', features: ['1 seat'] }, { value: 'team', title: 'Team', price: { month: 15, year: 12 }, highlighted: true, features: ['10 seats', 'Shared pages'] }]} onChoose={log('choose')} />,
  compare: <GlassPricingTable plans={[{ value: 'solo', title: 'Solo', price: 0, features: ['1 seat'] }, { value: 'team', title: 'Team', price: 15, highlighted: true, features: ['10 seats', 'Shared pages'] }]} compare={[{ label: 'Work' }, { label: 'Pages', values: { solo: '10', team: 'As many as you like' } }, { label: 'History', values: { solo: false, team: true } }]} onChoose={log('choose')} />,
  footer: <GlassFooter><GlassFooterBrand href="#home" description="Slow travel, since 2014.">Wayfare</GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Company"><GlassFooterLink href="#about">About</GlassFooterLink><GlassFooterLink href="#jobs">Jobs</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Help"><GlassFooterLink href="#faq">Questions</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026 Wayfare <GlassFooterLink href="#terms">Terms</GlassFooterLink><GlassFooterActions><GlassButton size="sm">English</GlassButton></GlassFooterActions></GlassFooterEnd></GlassFooter>,
  radar: <GlassRadarChart aria-label="What guests say" data={[{ of: 'Quiet', lisbon: 8.4, porto: 6.9 }, { of: 'Kitchen', lisbon: 7.1, porto: 8.8 }, { of: 'Beds', lisbon: 9.2, porto: 7.5 }, { of: 'Garden', lisbon: 6.3, porto: null }]} x="of" series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]} max={10} onActiveChange={log('active')} />,
  wheel: <GlassWheelPicker intro={false} aria-label="Size" options={['Small', 'Medium', 'Large']} defaultValue="Medium" onValueChange={log('v')} />,
  wheels: <GlassWheelPicker intro={false} aria-label="Cook for"><GlassWheel aria-label="Hours" unit="hours" options={[0, 1, 2, 3]} defaultValue={1} onValueChange={log('h')} /><GlassWheel aria-label="Minutes" unit="min" loop options={[0, 10, 20, 30, 40, 50]} defaultValue={30} onValueChange={log('m')} /></GlassWheelPicker>,
  ticket: <GlassTicket title="Night of the Tides" description="Harbour Hall, main floor" details={[{ label: 'Date', value: '14 Feb' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }]} code="https://harbourhall.example/t/48213" number="NT-48213" />,
  bento: <GlassBentoGrid columns={4}><GlassBentoTile across={2} down={2} title={<h3>The house</h3>} media={<img src={PIC} alt="" />} /><GlassBentoTile title={<h3>Tonight</h3>}>Clear, 14°</GlassBentoTile><GlassBentoTile title={<h3>Rating</h3>}>4.9</GlassBentoTile><GlassBentoTile across={2} title={<h3>Bookings</h3>} description="This week">12</GlassBentoTile></GlassBentoGrid>,
  storage: <GlassStorageMeter label="iPhone" max={128e9} data={[{ label: 'Photos', value: 41.2e9 }, { label: 'Apps', value: 22.8e9 }, { label: 'Music', value: 6.1e9 }]} />,
  booking: <GlassBookingSlots aria-label="Visit" today="2026-10-14" slots={['2026-10-16T09:00', '2026-10-16T09:30', { value: '2026-10-16T10:00', disabled: true }, '2026-10-16T14:00', '2026-10-17T18:00']} defaultValue="2026-10-16T09:30" onValueChange={log('v')} >Tbilisi time</GlassBookingSlots>,
  transfer: <GlassTransferList aria-label="Columns" options={[{ value: 'name', label: 'Name' }, { value: 'city', label: 'City' }, { value: 'total', label: 'Total' }]} defaultValue={['city']} onValueChange={log('v')} />,
  calculator: <GlassCalculator defaultValue={1234.5} onResult={log('result')} onValueChange={log('v')} />,
  product: <GlassProductCard title="Enamel mug" description="Sea blue" href="#mug" media={<img src={PIC} alt="" />} price={24} originalPrice={32} currency="EUR" rating={4.5} ratingCount={120} onAdd={log('add')} />,
  lock: <div className="relative h-[480px] w-full rounded-3xl" data-box=""><GlassLockScreen inline time={new Date(2026, 9, 14, 9, 41)} wallpaper={PIC} onLockedChange={log('locked')}><GlassItemGroup><GlassItem title="Ana Beridze" description="The jeep leaves at six" meta="2 min" /></GlassItemGroup></GlassLockScreen></div>,
}
