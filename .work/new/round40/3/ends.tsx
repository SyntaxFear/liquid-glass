import { useRef, useState } from 'react'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
const w = window as any
const tell = (k: string) => (v: any) => { (w.told ??= []).push([k, v]); w[k] = v }
export const Spot = () => { const [n, set] = useState(3); w.setN = set; return <GlassSpotlightGroup className="grid grid-cols-3 gap-3 w-[600px]">{Array.from({ length: n }, (_, i) => <GlassSpotlightCard key={i} className="h-32 p-5">Card {i}</GlassSpotlightCard>)}</GlassSpotlightGroup> }
export const Card = () => { const [v, set] = useState<any>(null); return <form data-f=""><GlassCardInput required className="w-full" aria-label="Card" onValueChange={(c, d) => { tell('card')(c); tell('cardd')(d) }} /><br /><GlassCardInput name="own" aria-label="Second" value={v} onValueChange={set} /><button type="reset">Reset</button></form> }
export const Charts = () => { const [n, set] = useState(1); const [a, setA] = useState<number | null>(null); w.setN = set; const pts = Array.from({ length: n }, (_, i) => ({ name: 'P' + i, km: i, price: 100 + i * 7 })), days = Array.from({ length: n }, (_, i) => ({ day: `2026-10-${String(i + 1).padStart(2, '0')}`, open: 200 + i, high: 212 + i, low: 195 + i, close: 206 - i })); return <div className="flex w-[600px] flex-col gap-6"><div data-c="scatter"><GlassScatterPlot aria-label="S" data={pts} x="km" y="price" label="name" onActiveChange={tell('s')} /></div><div data-c="candle"><GlassCandlestickChart aria-label="C" data={days} x="day" onActiveChange={(i) => { setA(i); tell('c')(i) }} active={a} /></div></div> }
export const Cookie = () => { const { choice, ask } = useCookieConsent(); const cls = decodeURIComponent(new URLSearchParams(location.search).get('d')!.split('/')[2] ?? ''); return <div><p>{JSON.stringify(choice)}</p><button data-ask="" onClick={ask}>Cookies</button><GlassCookieConsent className={cls} categories={[{ id: 'n', label: 'Necessary', description: 'Your basket.', required: true }, { id: 's', label: 'Statistics', description: 'Which pages are read, without your name.' }]} policy={<a href="#p">Privacy</a>} onConsent={tell('consent')} /></div> }
export const Storage = () => { const [d, set] = useState<any[]>([]); w.setD = set; return <div className="w-[400px]"><GlassStorageMeter label="Disk" max={100} format={(v) => `${v} GB`} data={d} tube={false} /></div> }
export const Zone = () => <div className="flex flex-col gap-4"><GlassTimeZonePicker aria-label="Zone" onValueChange={tell('zone')} /><GlassTimeZonePicker aria-label="One" zones={['Asia/Tbilisi']} onValueChange={tell('one')} /><GlassTimeZonePicker aria-label="None" zones={[]} suggested={[]} /></div>
const all = ['2026-10-01T00:00', '2026-10-01T09:00', '2026-10-15T09:00', '2026-10-31T09:00', '2026-10-31T13:30', '2026-10-31T23:59']
export const Slots = () => { const [s, set] = useState<string[]>(all); w.setS = set; const [v, setV] = useState<string | null>(null); return <GlassBookingSlots aria-label="Visit" today="2026-10-10" slots={s} value={v} onValueChange={(x) => { setV(x); tell('slot')(x) }} /> }
export const Many = () => { const s = Array.from({ length: 48 }, (_, i) => `2026-10-16T${String(i >> 1).padStart(2, '0')}:${i % 2 ? '30' : '00'}`); return <GlassBookingSlots aria-label="Visit" today="2026-10-10" slots={s} onValueChange={tell('slot')} /> }
