import type { ReactNode } from 'react'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { Glyph } from '@/components/liquid-glass/glass-parts'

export const boat = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 180 120"><path fill="#f9cba0" d="M0 0h180v120H0z"/><path fill="#2f6f8f" d="M0 74h180v46H0z"/></svg>')}`
export const candles = Array.from({ length: 20 }, (_, i) => ({ day: `2026-10-${String(i + 1).padStart(2, '0')}`, open: 3 + Math.round(30 * Math.sin(i)) / 100, high: 3.6 + i / 100, low: 2.5, close: 3 + Math.round(30 * Math.cos(i)) / 100 }))
const row = (r: string) => ({ label: r, seats: [`${r}1`, `${r}2`, null, `${r}3`, `${r}4`, `${r}5`, null, `${r}6`, `${r}7`] })
export const steps = [{ label: 'Opened the page', value: 12400 }, { label: 'Picked dates', value: 5180 }, { label: 'Booked', value: 1240 }]
export const nodes = [{ id: 'ask', label: 'A guest asks', description: 'By letter.' }, { id: 'free', label: 'Room free?' }]
export const ways = [{ from: 'ask', to: 'free' }, { from: 'free', to: 'Send an offer', label: 'Yes' }, { from: 'free', to: 'Offer other nights', label: 'No' }, { from: 'Offer other nights', to: 'free', label: 'Try these' }]
export const items = ['Photo', 'Note', 'Place', 'Date', 'Song'].map((label) => ({ label, icon: <Glyph name="check" /> }))
export const hours = Array.from({ length: 12 }, (_, i) => ({ time: `2026-10-16T${12 + i}:00`, temperature: 12 + i, condition: 'rain' as const, rain: 0.3 }))
export const days = [{ date: 'Today', condition: 'cloudy' as const, low: 12, high: 19 }, { date: '2026-10-17', condition: 'rain' as const, low: 11, high: 15, rain: 0.8 }]
export const P: Record<string, () => ReactNode> = {
  flow: () => <GlassFlowDiagram aria-label="How a room is booked" nodes={nodes} data={ways} />,
  flowh: () => <GlassFlowDiagram orientation="horizontal" aria-label="How a room is booked" nodes={nodes} data={ways} />,
  hold: () => <GlassHoldButton onConfirm={() => {}}>Hold to delete</GlassHoldButton>,
  holdsoft: () => <GlassHoldButton variant="soft" pendingLabel="Deleting" successLabel="Deleted" onConfirm={() => {}}>Hold to delete</GlassHoldButton>,
  testi: () => <GlassTestimonial name="Mateo Silva" description="Bike tours, Oaxaca" rating={5} lines={4} trailing="12 May">I changed the date twice and never had to call anyone. The second time was half past eleven at night, from a bus with one bar of signal, and the new booking was in my mail before the next stop. My guests never noticed that anything had moved.</GlassTestimonial>,
  testiglass: () => <GlassTestimonial variant="glass" name="Mateo Silva" description="Bike tours, Oaxaca" rating={5}>I changed the date twice and never had to call anyone.</GlassTestimonial>,
  testiplate: () => <GlassTestimonial variant="plate" name="Mateo Silva" description="Bike tours, Oaxaca" rating={5}>I changed the date twice and never had to call anyone.</GlassTestimonial>,
  world: () => <GlassWorldClock at="2026-10-16T09:00Z" home="Europe/Lisbon" aria-label="Offices" cities={[{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }, { timeZone: 'Asia/Tokyo' }]} onRemove={() => {}} />,
  candle: () => <GlassCandlestickChart aria-label="Coffee" data={candles} x="day" format={{ style: 'currency', currency: 'USD' }} />,
  seat: () => <GlassSeatPicker aria-label="Seats" rows={['A', 'B', 'C'].map(row)} taken={['A3']} max={4} defaultValue={['B2']} />,
  funnel: () => <GlassFunnelChart aria-label="Booking" data={steps} />,
  lang: () => <GlassLanguageSwitcher languages={['en', 'de', 'ka', 'pt-BR', 'pt-PT']} defaultValue="pt-BR" />,
  masonry: () => <GlassMasonryGrid aria-label="Letters">{['We came for two nights and stayed for six. Nobody asked why.', 'Quiet, clean.', 'The room looks onto the water. In the morning the fishermen come in, and from the balcony you can see what will be on the table.', 'It rained.', 'Go up to the roof.'].map((t) => <GlassPanel key={t} className="p-5"><p className="text-[15px] leading-6">{t}</p></GlassPanel>)}</GlassMasonryGrid>,
  hotspot: () => <GlassHotspots aria-label="Boat"><img src={boat} width={1200} height={800} alt="A boat" className="h-auto w-full rounded-3xl" /><GlassHotspot x={59} y={42} label="Sail"><GlassPopoverTitle>Sail</GlassPopoverTitle><GlassPopoverDescription>Cotton, sewn by hand in Batumi. It is taken down and dried after each trip.</GlassPopoverDescription></GlassHotspot><GlassHotspot x={100} y={100} label="Hull" mark="2"><GlassPopoverTitle>Hull</GlassPopoverTitle></GlassHotspot></GlassHotspots>,
  radial: () => <GlassRadialMenu label="Add" items={items} />,
  poll: () => <GlassPoll question="Where shall the summer party be?" results="always" options={[{ value: 'lake', label: 'At the lake', votes: 41 }, { value: 'garden', label: 'In the botanical garden', votes: 17 }]} note="2 days left" />,
  masked: () => <GlassMaskedInput aria-label="Plate" mask="@@-###-@@" defaultValue="AB12" start="No" />,
  weather: () => <GlassWeatherCard place="Lisbon" temperature={16} condition="cloudy" high={19} low={12} hours={hours} days={days} note="At 9:41" />,
}
