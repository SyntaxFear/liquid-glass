import { type ReactNode } from 'react'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'

const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 160"><path fill="${c}" d="M0 0h90v160H0z"/><circle cx="45" cy="60" r="20" fill="#fff"/></svg>`)}`
const Wrap = ({ children }: { children: ReactNode }) => {
  const w = (window as any).W ?? {}
  return <main className="p-6"><style>{w.css ?? ''}</style><div id="w" className={w.cls ?? ''}>{children}</div></main>
}
export const people = [
  { id: 'nino', name: 'Nino', stories: [{ id: 'a', alt: 'A boat', caption: 'Batumi, in the evening', when: '2h', src: pic('#2f6f8f') }, { id: 'b', alt: 'A lamp', caption: 'Rain again', when: '1h', src: pic('#24304f') }] },
  { id: 'mateo', name: 'Mateo', stories: [{ id: 'c', alt: 'A road', when: '5h', src: pic('#5f8f5a') }] },
]
export const Font = () => <Wrap><GlassFontPicker aria-label="Font" defaultValue="Georgia" className="w-64" /></Wrap>
export const Story = () => <Wrap><GlassStoryViewer people={people} /></Wrap>
export const Heat = () => <Wrap><GlassHeatmap aria-label="Guests" rows={['Mon', 'Tue', 'Wed']} columns={['9:00', '10:00', '11:00', '12:00', '13:00', '14:00']} data={[[1, 2, 3, 4, 5, 6], [2, 4, 6, 8, 10, 12], [3, null, 9, 1, 2, 7]]} emptyLabel="Closed" className="max-w-xl" /></Wrap>
export const HeatDays = () => <Wrap><GlassHeatmap aria-label="Runs" rows={[]} columns={[]} data={[]} className="max-w-xl" /></Wrap>
export const Gradient = () => <Wrap><GlassGradientPicker aria-label="Cover" size="lg" className="w-72" presets={['linear-gradient(90deg, #ff2d55, #6155f5)', 'radial-gradient(circle, #fdf3e1, #ff8d28)']} /></Wrap>
export const GradientPanel = () => <Wrap><GlassGradientPanel aria-label="Cover" presets={['linear-gradient(90deg, #ff2d55, #6155f5)', 'radial-gradient(circle, #fdf3e1, #ff8d28)']} /></Wrap>
const rows = [{ id: 't', name: 'Travel', planned: 2870, children: [{ id: 'f', name: 'Flights to Lisbon', planned: 2400 }, { id: 'x', name: 'Taxis', planned: 470 }] }, { id: 'g', name: 'Gifts', planned: 200 }]
export const Tree = () => <Wrap><GlassTreeTable<any> aria-label="Budget" selectable defaultExpanded={['t']} data={rows} columns={[{ accessor: 'name', header: 'Trip', sortable: true }, { accessor: 'planned', header: 'Planned', align: 'end', width: 92, sortable: true }]} className="max-w-md" /></Wrap>
export const Work = () => <Wrap><GlassWorkspaceSwitcher workspaces={[{ value: 'acme', name: 'Acme', detail: '12 members' }, { value: 'home', name: 'Home', detail: 'Just you' }]} onAdd={() => {}} /></Wrap>
export const Wheel = () => <Wrap><GlassWheelPicker aria-label="Cook for"><GlassWheel aria-label="Hours" unit="h" options={[0, 1, 2, 3, 4, 5]} defaultValue={1} /><GlassWheel aria-label="Minutes" unit="min" options={[0, 15, 30, 45]} defaultValue={15} /></GlassWheelPicker></Wrap>
export const Ticket = () => <Wrap><GlassTicket title="Night of the Tides" description="Harbour Hall, main floor" details={[{ label: 'Date', value: '14 Feb' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }]} code="https://harbourhall.example/t/48213" number="NT-48213" className="max-w-lg" /></Wrap>
export const Product = () => <Wrap><GlassProductCard title="Enamel mug" description="Sea blue, 350 ml" href="#enamel-mug" media={<GlassImage src={pic('#f3c9a5')} alt="mug" />} badge="New" price={24} originalPrice={32} currency="EUR" rating={4.6} ratingCount={128} onAdd={() => {}} className="max-w-64" /></Wrap>
export const Address = () => <Wrap><GlassAddressInput aria-label="Shipping address" defaultValue={{ country: 'US' }} className="max-w-120" /></Wrap>
export const Receipt = () => <Wrap><GlassReceipt title="North & Pine" description="12 Harbour Street" details={[{ label: 'Order', value: 'NP-20417', copy: true }, { label: 'Date', value: '28 Dec 2026, 14:05' }]} items={[{ id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2 }, { id: 'lamp', title: 'Reading lamp', price: 89.5 }]} adjustments={[{ label: 'Welcome, 10% off', amount: -13.75 }, { label: 'Delivery', amount: 'Free' }]} payments={[{ label: 'Visa ending 4242', amount: 123.75 }]} code="https://northandpine.example/r/20417">Thank you. Anything can come back within 30 days.</GlassReceipt></Wrap>
export const Flip = () => <Wrap><GlassFlipClock seconds aria-label="Local time" className="w-full max-w-md" /></Wrap>
export const Call = () => <Wrap><GlassCallControls startedAt={Date.now() - 724000}><GlassCallControl kind="microphone" /><GlassCallControl kind="camera" /><GlassCallControl kind="hand" /><GlassCallAction kind="leave" onAction={() => {}} /></GlassCallControls></Wrap>
export const Down = () => <Wrap><GlassDownloadButton filename="a.txt" onDownload={async () => new Blob(['x'])} /> <GlassDownloadButton iconOnly label="Tide table" filename="b.txt" onDownload={async () => new Blob(['x'])} /></Wrap>
