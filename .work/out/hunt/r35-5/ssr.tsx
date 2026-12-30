import { P } from './parts'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { items, boat } from './parts'
const W = (k: string) => () => <main className="p-4"><div id="it">{P[k]()}</div><p id="after">after</p></main>
export const Flow = W('flow'), Flowh = W('flowh'), Hold = W('hold'), Holdsoft = W('holdsoft'), Testi = W('testi'), Testiglass = W('testiglass'), Testiplate = W('testiplate'), World = W('world'), Candle = W('candle'), Seat = W('seat'), Funnel = W('funnel'), Lang = W('lang'), Masonry = W('masonry'), Hotspot = W('hotspot'), Radial = W('radial'), Poll = W('poll'), Masked = W('masked'), Weather = W('weather')
const M = ({ children }: any) => <main className="p-4"><div id="it">{children}</div><p id="after">after</p></main>
export const Worldnow = () => <M><GlassWorldClock cities={[{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Tokyo' }]} /></M>
export const Langpage = () => <M><GlassLanguageSwitcher languages={['en', 'de', 'fr']} /></M>
export const Radialopen = () => <M><div className="flex h-72 items-center justify-center"><GlassRadialMenu label="Add" items={items} defaultOpen /></div></M>
export const Hotopen = () => <M><GlassHotspots><img src={boat} width={1200} height={800} alt="Boat" className="h-auto w-full" /><GlassHotspot x={50} y={30} label="Sail" defaultOpen><p>Cotton, sewn by hand.</p></GlassHotspot></GlassHotspots></M>
export const Pollvoted = () => <M><GlassPoll question="Where?" defaultValue="lake" options={[{ value: 'lake', label: 'At the lake', votes: 41 }, { value: 'garden', label: 'Garden', votes: 17 }]} /></M>
export const Pollended = () => <M><GlassPoll multiple ended voters={60} question="Where?" defaultValue={['lake']} options={[{ value: 'lake', label: 'At the lake', votes: 41 }, { value: 'garden', label: 'Garden', votes: 17 }]} /></M>
export const Maskempty = () => <M><GlassMaskedInput aria-label="x" mask="@@-###-@@" /><GlassMaskedInput aria-label="y" size="lg" mask={['##/##', '##/####']} placeholder="MM/YYYY" value="12/2" end="ok" onValueChange={() => {}} /></M>
