import { useState } from 'react'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
const lines = Array.from({ length: 20 }, (_, i) => ({ time: i * 3, text: `Line ${i} the tram leaves` }))
const days = Array.from({ length: 12 }, (_, i) => ({ day: `2026-10-${String(i + 1).padStart(2, '0')}`, open: 200 + i, high: 212 + i, low: 195 + i, close: 206 - i }))
const pts = Array.from({ length: 12 }, (_, i) => ({ name: 'P' + i, km: i, price: 100 + i * 7 }))
const opts = ['Tea', 'Coffee', 'Water', 'Milk'].map((label) => ({ value: label, label }))
// max-w-md mx-auto w-full max-w-sm w-64 w-1/2 w-fit mt-4 mb-8 my-6 mx-4 p-6 rounded-xl shadow-none text-sm text-lg font-semibold text-neutral-500 bg-white flex-1 grow self-end col-span-2 absolute top-4 right-4 sticky hidden sm:flex sm:block sm:w-80 opacity-50 h-full h-96 min-h-96 border overflow-hidden fixed bottom-4 inset-x-4 items-center flex-row flex-col grid grid-cols-2 gap-3
export const all: any = {
  spot: [GlassSpotlightCard, { children: <p>A card with a few words in it</p> }], spotg: [GlassSpotlightCard, { variant: 'glass', children: <p>A card with a few words in it</p> }],
  card: [GlassCardInput, { 'aria-label': 'Card' }], scatter: [GlassScatterPlot, { data: pts, x: 'km', y: 'price', label: 'name', xLabel: 'Distance', yLabel: 'Price' }],
  storage: [GlassStorageMeter, { label: 'Disk', max: 128e9, data: [{ label: 'Photos', value: 41e9 }, { label: 'Apps', value: 22e9 }] }],
  zone: [GlassTimeZonePicker, { 'aria-label': 'Zone', defaultValue: 'Asia/Tbilisi' }],
  slots: [GlassBookingSlots, { 'aria-label': 'Visit', today: '2026-10-10', slots: ['2026-10-16T09:00', '2026-10-16T13:30'] }],
  lyrics: [GlassLyrics, { lines, value: 6, onValueChange: () => {} }], lyricsb: [GlassLyrics, { variant: 'bare', lines, value: 6 }],
  poll: [GlassPoll, { question: 'Where shall we meet?', options: [{ value: 'a', label: 'At the lake', votes: 20 }, { value: 'b', label: 'In the park', votes: 13 }], defaultValue: 'a' }],
  transfer: [GlassTransferList, { 'aria-label': 'Room', options: opts, defaultValue: ['Tea'] }],
  like: [GlassLikeButton, { count: 1283 }], likes: [GlassLikeButton, { variant: 'soft', count: 12 }], likei: [GlassLikeButton, {}],
  candle: [GlassCandlestickChart, { data: days, x: 'day', 'aria-label': 'Price' }],
  center: [GlassControlCenter, { 'aria-label': 'Controls', children: <><GlassControlToggle label="Wi-Fi" icon={<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /></svg>} columns={2} /><GlassControlSlider label="Light" defaultValue={50} /></> }],
  battery: [GlassBattery, { value: 64, size: 'md', label: 'Phone' }], batteryl: [GlassBattery, { value: 64, size: 'lg', label: 'Phone' }],
}
export const One = () => { const [[c, box], set] = useState(['', '']); (window as any).put = (c: string, box = '') => set([c, box]); return <div className="p-4">{Object.entries(all).map(([k, [C, p]]: any) => <div key={k + c + box} className={`relative mb-4 min-w-0 ${box}`} data-k={k}><C {...p} className={c} />{box && <span data-beside="">Beside</span>}</div>)}</div> }
