import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassChart } from '@/components/liquid-glass/glass-chart'
const places = [{ id: 'a', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' }, { id: 'b', label: 'Main Station', lat: 41.7215, lng: 44.7985 }]
const cities = [{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }]
const Set = ({ c }: { c: string }) => <><div data-plain="" className={`bg-black/10 ${c}`}>A plain div with the same classes</div><GlassMap aria-label="Our shops" places={places} className={`h-64 ${c}`} /><GlassWorldClock aria-label="Offices" cities={cities} className={c} /><GlassBarcodeScanner onScan={() => {}} className={c} /><GlassHeatmap aria-label="Guests" rows={['Mon', 'Tue']} columns={['9', '10', '11']} data={[[4, 12, 30], [0, 9, 22]]} className={c} /><GlassActivityFeed aria-label="Activity" items={[{ id: '1', people: [{ name: 'Ana' }], action: 'liked it' }]} className={c} /></>
export const Bleed = () => <div data-set="" className="flex flex-col gap-4"><Set c="-mx-4 md:mx-0" /></div>
export const Block = () => <div data-set="" className="space-y-4"><Set c="-mx-4 md:mx-0" /></div>
export const Later = () => <div data-set="" className="space-y-4"><Set c="md:mx-6" /></div>
export const Foot = () => <div data-set=""><Set c="max-md:fixed max-md:inset-x-4 max-md:bottom-4" /></div>
export const Fit = () => <div><GlassEqualizer aria-label="Sound" className="w-fit" /></div>
export const Shop = () => <div className="mx-auto max-w-2xl"><h1 className="text-2xl font-semibold">Our shops</h1><p className="mt-2 mb-4 text-[15px] leading-6">Two in the old town and one at the station. Come by, or have it sent.</p><GlassMap aria-label="Our shops" places={places} className="-mx-4 h-64 rounded-none sm:mx-0 sm:rounded-[20px]" /><p className="mt-4 text-[15px] leading-6">Open every day but Sunday.</p></div>
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel, GlassFieldset } from '@/components/liquid-glass/glass-field'
export const Form = () => <form className="mx-auto max-w-md space-y-6"><fieldset data-plain=""><legend>A plain fieldset</legend>words</fieldset><GlassFieldset legend="You"><GlassField><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /></GlassField></GlassFieldset><GlassAddressInput legend="Shipping address" defaultValue={{ country: 'US' }} /><GlassButton type="submit">Continue</GlassButton></form>
