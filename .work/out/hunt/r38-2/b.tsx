import { useState } from 'react'
import { live } from './live'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const x = { label: 'Pan', min: -50, max: 50 }, y = { label: 'Depth', min: 0, max: 1, step: 0.01, format: { style: 'percent' } as const }
const pad = { value: { x: 20, y: 0.7 }, x, y }
export const Pad = live({ a: pad, moved: { ...pad, value: { x: -50, y: 0 } }, axes: { value: { x: 20, y: 0.7 }, x: { min: 0, max: 40, label: 'Left to right' }, y: { min: -1, max: 1, step: 0.1 } }, off: { ...pad, disabled: true, color: '#ff3b30' }, bare: { ...pad, showValue: false, className: 'w-96 h-40' }, small: { ...pad, className: 'w-48 aspect-square', color: '#30d158' } }, (p) => <GlassXYPad {...p} />)
export const PadIn = live({ a: { ...pad, G: 0 }, card: { ...pad, G: 1 }, moved: { ...pad, G: 0, value: { x: 0, y: 1 } } }, ({ G, ...p }) => G ? <GlassCard className="w-fit p-5"><GlassXYPad {...p} /></GlassCard> : <GlassPanel className="w-fit p-5"><GlassXYPad {...p} /></GlassPanel>)
const c = (z: string, name?: string) => ({ timeZone: z, name })
const at = '2026-10-16T09:00Z', cities = [c('Asia/Tokyo'), c('Europe/London'), c('America/New_York')]
const wc = { cities, at, home: 'Europe/London', className: 'w-80' }
export const Clock = live({ a: wc, none: { ...wc, cities: [] }, more: { ...wc, cities: [c('Asia/Kolkata'), ...cities, c('Asia/Kathmandu'), c('Asia/Tokyo', 'Office')] }, order: { ...wc, cities: [...cities].reverse(), at: '2026-10-16T23:30Z', home: 'Asia/Tokyo' }, sec: { ...wc, seconds: true, hour12: false }, lg: { ...wc, size: 'lg', onRemove() {} }, bare: { ...wc, variant: 'bare', size: 'sm', locale: 'ar-EG' } }, (p) => <GlassWorldClock {...p} />)
const day = (i: number) => new Date(Date.UTC(2026, 8, 1 + i)).toISOString().slice(0, 10)
const rows = (n: number, k = 1, from = 0) => Array.from({ length: n }, (_, i) => { const j = i + from, o = (100 + 10 * Math.sin(j / 3)) * k, c = o + 4 * Math.cos(j * 1.7) * k; return { day: day(j), open: o, close: c, high: Math.max(o, c) + 2 * k, low: Math.min(o, c) - 2 * k } })
const k = { data: rows(24), x: 'day', format: { style: 'currency', currency: 'USD' } }
export const Candle = live({ a: k, empty: { ...k, data: [] }, many: { ...k, data: rows(90) }, big: { ...k, data: rows(12, 90, 5), height: 180 }, tones: { ...k, upTone: 'blue', downTone: 'orange', min: 0, max: 200 }, de: { ...k, locale: 'de', active: 5 }, act: { ...k, active: 20 }, off: { ...k, active: null }, short: { ...k, data: rows(6), active: 20 } }, (p) => <GlassCandlestickChart {...p} />)
