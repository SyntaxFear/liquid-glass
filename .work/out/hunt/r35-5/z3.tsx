import { useState } from 'react'
import { candles, steps, P } from './parts'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const log = (s: string) => ((window as any).log ??= []).push(s)
export const Charts = () => <main className="p-6"><div id="c"><GlassCandlestickChart aria-label="C" data={candles} x="day" onActiveChange={(a) => log('c' + a)}>{({ left, right, y }) => <line x1={left} x2={right} y1={y(3)} y2={y(3)} stroke="blue" />}</GlassCandlestickChart></div><div id="f" className="pt-8"><GlassFunnelChart aria-label="F" data={steps} onActiveChange={(a) => log('f' + a)} /></div>
  <GlassCandlestickChart aria-label="E" height={120} data={[]} empty={<GlassButton onClick={() => log('load')}>Load</GlassButton>} /><GlassFunnelChart aria-label="E" data={[]} empty={<a href="#x" onClick={() => log('link')}>Set it up</a>} /><GlassFunnelChart aria-label="E" data={[]} empty={null} />
  <GlassFunnelChart aria-label="L" data={[{ label: 'Donaudampfschifffahrtsgesellschaftskapitän', value: 9 }, { label: '', value: 4 }]} /></main>
export const Seats = () => { const [v, set] = useState<string[]>([]); return <main className="p-4"><div id="s"><GlassSeatPicker aria-label="S" rows={[{ label: 'A', seats: ['A1', 'A2', { id: 'A3', icon: <Glyph name="check" />, tier: 'x' }, null, 'A4'] }, { label: 'Balcony', seats: [{ id: 'b1', label: 'Donaudampf' }, { id: 'b2', label: '' }, 'B3', null, 'B4'] }]} tiers={[{ id: 'x', label: 'Donaudampfschifffahrtsgesellschaftsloge', price: '$40', tone: 'green' }]} value={v} onValueChange={(x) => { log(x.join('+') || '-'); set(x) }} stage="Donaudampfschifffahrtsgesellschaftsbühne im Hafen" /></div></main> }
export const Lang = () => <main className="flex gap-3 p-6"><GlassLanguageSwitcher languages={[{ value: 'en', href: '#en' }, { value: 'de', href: '#de' }, { value: 'fr', href: '#fr' }]} onValueChange={(v) => log(v)} /><GlassLanguageSwitcher aria-label="B" display="icon" icon={null} languages={['en', { value: 'x-y', label: 'Donaudampfschifffahrtsgesellschaftskapitänisch' }]} onValueChange={(v) => log(v)} /><GlassLanguageSwitcher aria-label="C" size="sm" variant="plain" display="code" languages={['en', 'de']} onValueChange={(v) => log(v)} /></main>
export const Mas = () => { const [n, set] = useState(3); return <main className="p-4"><GlassMasonryGrid>{null}{0}{'words'}{false}<a href="#a" onClick={() => log('a')} className="block rounded-xl bg-white p-4">A link that is a tile</a><GlassPanel className="p-4"><GlassButton onClick={() => { log('b'); set(n + 1) }}>More</GlassButton></GlassPanel><p>Donaudampfschifffahrtsgesellschaftskapitänswitwenrente</p>{Array.from({ length: n }, (_, i) => <GlassPanel key={i} className="p-4">{'Text '.repeat(9 * (i + 1))}</GlassPanel>)}</GlassMasonryGrid></main> }
