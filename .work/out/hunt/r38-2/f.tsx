import { live } from './live'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
const o = (v: string, votes: number, label = v) => ({ value: v, label, votes })
const poll = { question: 'Where to next?', className: 'w-80', options: [o('Lisbon', 12), o('Oslo', 7), o('Rome', 20)], value: 'Oslo' as any }
export const Poll = live({ a: poll, none: { ...poll, value: null }, ended: { ...poll, ended: true, note: 'Over' }, more: { ...poll, options: [o('Paris', 90), ...poll.options, o('Kyoto', 1)].reverse(), results: 'always' }, multi: { ...poll, multiple: true, value: ['Oslo', 'Rome'], voters: 30 }, off: { ...poll, disabled: true, locale: 'ar-EG' }, empty: { ...poll, options: [] } }, (p) => <GlassPoll {...p} />)
const times = (d: string, h: number[]) => h.map((x) => `${d}T${String(x).padStart(2, '0')}:00`)
const slots = [...times('2026-10-16', [9, 10, 11, 14, 18]), ...times('2026-10-17', [9, 12]), ...times('2026-11-03', [10, 13, 15, 17, 19, 20])]
const book = { slots, value: null as any, today: '2026-10-15', locale: 'en-US' }
export const Book = live({ a: book, chosen: { ...book, value: '2026-10-16T14:00' }, nov: { ...book, value: '2026-11-03T19:00' }, none: { ...book, slots: [] }, load: { ...book, slots: [], loading: true }, plain: { ...book, variant: 'plain' }, off: { ...book, value: '2026-10-16T14:00', disabled: true, locale: 'de', hourCycle: 'h23' } }, (p) => <GlassBookingSlots {...p} />)
const songs = ['Harbour', 'Night Train', 'Pines', 'Salt'].map((title, i) => ({ id: title, title, artist: 'Wayfare', src: '', duration: 60 + i * 70 }))
const pl = { tracks: songs, value: 'Pines', className: 'w-80' }
export const List = live({ a: pl, none: { ...pl, tracks: [], value: null }, many: { ...pl, tracks: Array.from({ length: 70 }, (_, i) => ({ ...songs[i % 4], id: 's' + i, title: 'Song ' + i })), value: 's40' }, order: { ...pl, tracks: [...songs].reverse(), value: 'Salt', tone: 'green', shuffle: true, repeat: 'one' }, tall: { ...pl, className: 'w-96 h-[440px]', speeds: [1, 2], title: 'Album' }, gone: { ...pl, tracks: songs.slice(0, 2), value: 'Night Train' } }, (p) => <GlassPlaylist {...p} />)
const data = { user: { name: 'Ana', roles: ['admin', 'dev'] }, count: 3, on: true, note: null }
const js = { data, title: 'order.json', search: 'Find', expanded: ['/user', '/user/roles'] }
export const Json = live({ a: js, shut: { ...js, expanded: [] }, none: { ...js, data: {} }, many: { ...js, data: Object.fromEntries(Array.from({ length: 300 }, (_, i) => ['key' + i, i])) }, lg: { ...js, size: 'lg', copy: false }, bare: { ...js, variant: 'bare', size: 'sm', search: undefined }, list: { ...js, data: [data, data, 1, 'x'], expanded: ['/0', '/1'] } }, (p) => <GlassJsonViewer {...p} />)
const lk = { count: 1283, pressed: false }
export const Like = live({ a: lk, on: { ...lk, pressed: true, count: 1284 }, big: { ...lk, size: 'lg', showLabel: true, count: 9, tone: 'yellow', pressed: true }, none: { pressed: true }, soft: { ...lk, variant: 'soft', count: 0 }, off: { ...lk, disabled: true, locale: 'ar-EG', pressed: true } }, (p) => <GlassLikeButton {...p} />)
const dl = { href: '/x.pdf' }
export const Down = live({ a: dl, big: { ...dl, size: 'lg', label: 'Download the report' }, icon: { ...dl, iconOnly: true }, soft: { ...dl, variant: 'soft', size: 'sm' }, tint: { ...dl, material: 'tinted', tint: '#0088ff' }, off: { ...dl, disabled: true } }, (p) => <GlassDownloadButton {...p} />)
