import { useState } from 'react'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassField, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
export const PIC = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="900" height="600" fill="#7ab"/><circle cx="300" cy="300" r="160" fill="#f63"/><rect x="600" y="100" width="200" height="300" fill="#262"/></svg>')
export const log = (n: string) => (...a: any[]) => { ((window as any).told ??= []).push([n, ...a.map((x) => (x?.nativeEvent ? 'event' : x))]) }
const text = (w: string) => `data:text/plain,${encodeURIComponent(w)}`
export const files: GlassQuickLookFile[] = [
  { name: 'The bay, in the evening.svg', size: 2_480_000, src: PIC, thumbnail: PIC },
  { name: 'Four days.txt', size: 312, src: text('Batumi, four days\n\nFriday   The night train, second carriage. Coffee at the station.\nSaturday The botanical garden before noon, it is hot after that.') },
  { name: 'days.ts', size: 178, src: text('/** The days of a trip. */\nexport function daysOf(notes: string) {\n  return notes.split("\\n")\n}\n') },
  { name: 'Old photos.zip', size: 48_200_000, src: 'data:application/zip;base64,UEsFBgAAAAAAAAAAAAAAAAAAAAAAAA==' },
]
export const tile = ({ z, x, y, dark }: any) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="${dark ? '#223' : (x + y) % 2 ? '#cfe6c3' : '#f3f1ec'}"/><path d="M0 128H256M128 0V256" stroke="#fbd98a" stroke-width="8"/><text x="20" y="40" font-size="20">${z}/${x}/${y}</text></svg>`)
export const places = [{ id: 'cafe', label: 'Harbour Café', lat: 38.1832, lng: -33.0034, detail: 'Open until 20:00. Tables by the water.' }, { id: 'lib', label: 'Old Library', lat: 38.2088, lng: -33.0172, detail: 'Open until 18:00.' }, { id: 'hotel', label: 'Lantern Hotel', lat: 38.2027, lng: -32.982, detail: 'Rooms from €84 a night.' }]
const N = 1767100000000
export const comments = [
  { id: 'a', author: 'Ana Beridze', time: N - 5 * 36e5, body: 'The bridge at Zemo is closed until May. The bus goes round by the lake, which takes longer.', likes: 12, liked: true, replies: [
    { id: 'b', author: 'Kwame Mensah', href: '#k', time: N - 4 * 36e5, body: 'How much longer is that?', likes: 1, replies: [{ id: 'c', author: 'Ana Beridze', time: N - 3 * 36e5, body: 'Forty minutes, but you see the lake.', badge: <GlassChip size="sm">Guide</GlassChip> }] },
    { id: 'd', author: 'Mina Sato', time: N - 2 * 36e5, body: 'Then I will bring breakfast.', mine: true, edited: true }] },
  { id: 'e', author: 'Tomás Oliveira', time: N - 26 * 36e5, body: 'Is there a place for bicycles?' },
]
const tracks = [{ id: 't', title: 'Night Tram', artist: 'Loma & Co', src: '', duration: 192, cover: <img src={PIC} alt="" /> }, { id: 'r', title: 'Rain on Rustaveli', artist: 'Loma & Co', src: '', duration: 205 }, { id: 'l', title: 'The Long Way Home Along the River', artist: 'Loma', src: '', duration: 65 }]
const Ic = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="8" /></svg>
export const acts = [
  { id: '1', people: [{ name: 'Ana Beridze', href: '#a' }, { name: 'Kwame Mensah' }, { name: 'Yuki Ono' }, { name: 'Jonas Weber' }], action: <>liked <a href="#x">Harbour plan</a></>, time: N - 36e5, icon: <Ic />, tone: 'red' as const, unread: true },
  { id: '2', people: [{ name: 'Priya Raman' }], action: 'commented', time: N - 2 * 36e5, body: 'The second pier needs a light at its end, or nobody finds it.' },
  { id: '3', people: [{ name: 'Yuki Ono' }], action: 'opened the north gate', time: N - 30 * 36e5 }]
const rows = ['A', 'B', 'C'].map((label) => ({ label, seats: [1, 2, null, 3, 4, 5].map((n) => (n ? `${label}${n}` : null)) }))
const apps = ['Mail', 'Calendar', 'Calls', 'Notes', 'People', 'Billing'].map((label, i) => ({ value: label.toLowerCase(), label, icon: <Ic />, color: i % 2 ? '#1e6ef4' : undefined, href: '#' + label }))
export const PARTS: Record<string, any> = {
  quick: <GlassQuickLook files={files}><div className="flex max-w-lg flex-wrap gap-2">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook>,
  thread: <GlassCommentThread aria-label="Comments" comments={comments} onSend={log('send')} onLike={log('like')} onEdit={log('edit')} onRemove={log('remove')} />,
  sankey: <GlassSankeyChart aria-label="Month" height={200} data={[{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Garden flat', to: 'Budget', value: 900 }, { from: 'Budget', to: 'Home', value: 1750 }, { from: 'Budget', to: 'Food and drink', value: 780 }, { from: 'Budget', to: 'Savings', value: 1150 }]} defaultActive="Budget" onActiveChange={log('active')} />,
  map: <GlassMap aria-label="Town" tiles={tile} places={places} attribution={<>© <a href="#o">OpenStreetMap</a></>} defaultSelected="cafe" className="h-72" onSelectedChange={log('sel')} onValueCommit={log('commit')} />,
  playlist: <GlassPlaylist tracks={tracks} title="Harbour Evenings" className="w-full" trackActions={() => [{ label: 'Remove', onSelect: log('rm') }]} onValueChange={log('song')} />,
  feed: <GlassActivityFeed aria-label="Feed" items={acts} />,
  cloud: <GlassWordCloud aria-label="Words" height={180} data={[['breakfast', 42], ['quiet', 31], ['garden', 27], ['view', 24], ['kind', 18], ['open windows', 12], ['lighthouse', 9]].map(([label, value]) => ({ label: label as string, value: value as number }))} />,
  flow: <GlassFlowDiagram aria-label="Booking" nodes={[{ id: 'ask', label: 'A guest asks', description: 'By letter or on the site.' }, { id: 'free', label: 'Room free?', description: 'The calendar knows.' }, { id: 'offer', label: 'Send an offer' }, { id: 'other', label: 'Offer other nights' }]} data={[{ from: 'ask', to: 'free' }, { from: 'free', to: 'offer', label: 'Yes' }, { from: 'free', to: 'other', label: 'No' }, { from: 'other', to: 'free', label: 'Try these' }]} defaultActive="free" />,
  seats: <GlassSeatPicker aria-label="Seats" rows={rows} taken={['A3']} defaultValue={['B3']} tiers={[{ id: 's', label: 'Stalls', price: '$84', tone: 'orange' }]} onValueChange={log('v')} />,
  funnel: <GlassFunnelChart aria-label="Party" data={[{ label: 'Invited', value: 860 }, { label: 'Opened the letter', value: 512 }, { label: 'Came', value: 131 }]} defaultActive={1} />,
  mask: <GlassField name="plate" className="w-full"><GlassFieldLabel>Number plate</GlassFieldLabel><GlassMaskedInput mask="@@-###-@@" uppercase defaultValue="AB12" className="w-full" onValueChange={log('v')} /><GlassFieldHint>As on the car</GlassFieldHint></GlassField>,
  month: <GlassMonthPicker aria-label="Month" today="2026-10-16" defaultValue="2026-09" onValueChange={log('v')} />,
  apps: <GlassAppSwitcher apps={apps} defaultValue="mail" onValueChange={log('v')} />,
  theme: <div className="flex flex-wrap items-center gap-3"><GlassThemeSwitcher target="#none" storageKey={null} showLabel /><GlassThemeSwitcher target="#none" storageKey={null} /><GlassThemeSwitcher compact target="#none" storageKey={null} /></div>,
}
const q = () => new URLSearchParams(location.search)
export const WRAPS: [string, any][] = [['plain', ''], ['right', 'text-right'], ['justify', 'text-justify'], ['italic', 'italic'], ['underline', 'underline'], ['wide', 'tracking-widest'], ['breakall', 'break-all'], ['loose', 'leading-loose'], ['3xl', 'text-3xl'], ['pre', 'whitespace-pre'], ['select', 'select-none'], ['pointer', 'pointer-events-none [&>*]:pointer-events-auto'], ['cursor', 'cursor-pointer'], ['opacity', 'opacity-80'], ['scale', 'scale-95 rotate-1'], ['transform', 'will-change-transform'], ['clip', 'overflow-hidden rounded-3xl'], ['mono', 'font-mono font-light uppercase tracking-wide'], ['indent', 'indent-8 [word-spacing:0.5em]'], ['sum', 'text-right italic tracking-widest leading-loose text-3xl']]
export function Many() { const k = q().get('k')!, w = q().get('ws')?.split(','); return <div className="grid grid-cols-4 gap-6 p-3">{WRAPS.filter(([n]) => !w || w.includes(n)).map(([n, c]) => <section key={n} data-w={n} className="min-w-0"><b className="block text-xs text-red-600">{n}</b><div className={c}>{PARTS[k]}</div></section>)}</div> }
export function One() { if (q().get("css")) document.head.append(Object.assign(document.createElement("style"), { textContent: BASE })); const k = q().get('k')!, w = q().get('w') ?? ''; return <div className={w}><p className="mb-2">Words of the page</p>{PARTS[k]}</div> }
export const BASE = `@layer base{p{margin:0 0 1em;line-height:1.7}ul,ol{list-style:disc;padding-inline-start:1.6em;margin:0 0 1em}li{margin-bottom:.5em}a{color:#c026d3;text-decoration:underline}img{max-width:100%;height:auto;margin:1em 0;border-radius:12px}svg{max-width:100%;display:inline-block;vertical-align:middle}h1,h2,h3{margin:1.5em 0 .5em;font-size:1.6em}table{width:100%;margin:1em 0}td,th{padding:.5em;border:1px solid #999}button{font:inherit;padding:.4em 1em;border:1px solid #888;border-radius:6px;background:#eee;color:#c00;line-height:1.7}input,textarea{border:1px solid #888;padding:.5em;background:#ffd;border-radius:4px}label{display:block;margin-bottom:.5em}figure{margin:1em 40px}span{}}`
