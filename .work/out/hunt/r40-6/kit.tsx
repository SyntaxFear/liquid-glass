import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassWheelPicker, GlassWheel } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
export const flat = (i: number, n = 12) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="hsl(${(i * 360) / n},60%,60%)"/><text x="40" y="50" text-anchor="middle" font-size="24">${i}</text></svg>`)}`
export const photos = Array.from({ length: 12 }, (_, i) => flat(i))
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
export const quiet = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
export const song = (id: string, s = 20, i = 0) => ({ id, title: `Song ${id}`, artist: 'Loma & Co', src: quiet(s, i), duration: s, peaks: [0.2, 0.8, 0.5, 1, 0.3] })
const P = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
export const acts = ['Photo', 'Note', 'Place', 'File'].map((label) => ({ label, icon: <P d="M4 12h16M12 4v16" />, onSelect: () => ((window as any).said ??= []).push(label) }))
export const people = [{ id: '1', author: 'Ana Beridze', time: '2026-12-30T08:00:00Z', body: 'The bridge is closed until May.', likes: 4, mine: true, replies: [{ id: '2', author: 'Kwame Mensah', body: 'Then we go round by the lake.', mine: true, replies: [{ id: '3', mine: true, author: 'Yuki Ono', body: 'That is two hours more.' }] }] }, { id: '4', author: 'Last Person', body: 'The last one here.', mine: true }]
export const skills = ['Speed', 'Reach', 'Power', 'Grace', 'Calm'].map((x, i) => ({ x, a: 3 + i, b: 9 - i }))
export const json = { id: 4120, user: { name: 'Ana Beridze', roles: ['admin', 'editor'] }, active: true }
export const days = Array.from({ length: 200 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, 1) + i * 864e5).toISOString().slice(0, 10), value: (i * 7) % 11 }))
export const hours = Array.from({ length: 12 }, (_, i) => ({ time: `2026-10-16T${String(i + 8).padStart(2, '0')}:00`, temperature: 12 + i, condition: 'rain' as const, rain: i / 20 }))
export const all: Record<string, [any, any, any?]> = {
  json: [GlassJsonViewer, { title: 'response.json', data: json, search: 'Search' }],
  user: [GlassUserMenu, { user: { name: 'Ana Beridze', email: 'ana@example.com' } }, <GlassMenuItem>Settings</GlassMenuItem>],
  userd: [GlassUserMenu, { details: true, user: { name: 'Ana Beridze', email: 'ana@example.com' } }, <GlassMenuItem>Settings</GlassMenuItem>],
  userp: [GlassUserMenu, { details: true, variant: 'plain', user: { name: 'Ana Beridze', email: 'ana@example.com' } }, <GlassMenuItem>Settings</GlassMenuItem>],
  apps: [GlassAppSwitcher, { value: 'a', apps: [{ value: 'a', label: 'Mail', color: '#0a6cff' }, { value: 'b', label: 'Docs' }] }],
  scan: [GlassBarcodeScanner, {}],
  radial: [GlassRadialMenu, { label: 'Insert', items: acts }],
  wheel: [GlassWheelPicker, { 'aria-label': 'Size', options: ['Small', 'Medium', 'Large'] }],
  wheels: [GlassWheelPicker, { 'aria-label': 'Cook for' }, <><GlassWheel aria-label="Hours" unit="hours" options={[0, 1, 2, 3]} /><GlassWheel aria-label="Minutes" unit="min" loop options={[0, 15, 30, 45]} /></>],
  talk: [GlassCommentThread, { comments: people, onSend: () => {}, onLike: () => {}, onEdit: () => {}, onRemove: () => {} }],
  radar: [GlassRadarChart, { data: skills, x: 'x', series: [{ key: 'a', label: 'One' }, { key: 'b', label: 'Two' }] }],
  weather: [GlassWeatherCard, { place: 'Lisbon', temperature: 16, condition: 'cloudy', high: 19, low: 12, hours, days: [{ date: '2026-10-17', condition: 'clear', high: 21, low: 13 }, { date: '2026-10-18', condition: 'rain', high: 18, low: 9 }] }],
  weatherg: [GlassWeatherCard, { variant: 'glass', place: 'Lisbon', temperature: 16, condition: 'cloudy', high: 19, low: 12 }],
  land: [GlassCountryPicker, { defaultValue: 'GE' }],
  heat: [GlassHeatmap, { rows: ['Mon', 'Tue', 'Wed'], columns: ['6', '9', '12', '15', '18'], data: [[1, 2, 3, 4, 5], [2, 3, 4, 5, 6], [0, 1, 0, 4, 9]] }],
  heatd: [GlassHeatmapDays, { data: days }],
  view: [GlassViewer360, { alt: 'A chair', images: photos }],
  list: [GlassPlaylist, { tracks: [song('a'), song('b'), song('c')] }],
  flip: [GlassFlipClock, { size: 'lg' }],
  flips: [GlassFlipClock, { size: 'sm', seconds: true, label: 'Oslo' }],
}
