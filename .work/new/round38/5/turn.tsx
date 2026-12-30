import { useEffect, useState } from 'react'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassShareSheet, GlassShareSheetTrigger, GlassShareSheetContent, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetActions, GlassShareSheetAction, GlassShareSheetCopy } from '@/components/liquid-glass/glass-share-sheet'
const Lock = ({ h = 600, ...p }: any) => <div className="relative w-[340px] overflow-hidden rounded-[36px] bg-white" style={{ height: h }}><p className="p-6 text-neutral-900">What is in the phone</p><GlassLockScreen inline {...p} /></div>
const Share = ({ people = 3, open, side, ...p }: any) => <GlassShareSheet open={open} {...(side ? { side } : {})}><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title="Harbour walk" url="https://example.com/walks/harbour" {...p}>{people > 0 && <GlassShareSheetRow label="People">{['Ana', 'Jo', 'Mariam', 'Luka', 'Nino', 'Tom', 'Ines', 'Omar', 'Yuki'].slice(0, people).map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" />)}</GlassShareSheetRow>}<GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction label="Print" /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
const A: any = { lock: Lock, duration: GlassDurationPicker, calc: GlassCalculator, card: GlassCardInput, lyrics: GlassLyrics, cookie: GlassCookieConsent, share: Share, mag: GlassMagnifier, radar: GlassRadarChart, gauge: GlassGauge, sankey: GlassSankeyChart, org: GlassOrgChart, clock: GlassAnalogClock, battery: GlassBattery }
const marks = [{ of: 'Quiet', a: 8, b: 3 }, { of: 'Kitchen', a: 4, b: 9 }, { of: 'Beds', a: 9, b: 2 }, { of: 'Garden', a: 6, b: 6 }, { of: 'Way there', a: 5, b: 7 }]
const two = [{ key: 'a', label: 'Lake' }, { key: 'b', label: 'Hill' }]
const flows = [{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Side work', to: 'Budget', value: 400 }, { from: 'Budget', to: 'Rent', value: 1400 }, { from: 'Budget', to: 'Food', value: 620 }, { from: 'Budget', to: 'Savings', value: 900 }]
const people = [{ value: 'ana', label: 'Ana Duarte', description: 'Owner', children: [{ value: 'mateo', label: 'Mateo', description: 'Kitchen', children: [{ value: 'yuki', label: 'Yuki' }, { value: 'omar', label: 'Omar' }] }, { value: 'lena', label: 'Lena', description: 'Rooms', children: [{ value: 'ines', label: 'Ines' }] }, { value: 'tom', label: 'Tom' }] }]
const zones = [{ from: 0, label: 'Normal' }, { from: 60, label: 'Warm', tone: 'orange' }, { from: 85, label: 'Hot', tone: 'red' }]
const SVG = (c: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#eee"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 600}" cy="${(i * 61) % 400}" r="${8 + (i % 5) * 6}" fill="${i % 3 ? c : '#222'}"/>`).join('')}</svg>`)
const PIC = (c: string) => <img src={SVG(c)} alt="" />
const WORDS = Array.from({ length: 14 }, (_, i) => ({ time: i * 5, text: i % 5 === 3 ? '' : ['The boats went out before the light', 'and nobody was there to see them go, but for the two of us', 'We stayed', 'until the lamps were out along the pier'][i % 4] }))
const CATS = [{ id: 'needed', label: 'Needed', required: true, description: 'Your stay in the basket.' }, { id: 'stats', label: 'Statistics', description: 'How many read a page.' }]
// each: base props, and groups of values one prop goes through
export const C: any = {
  radar: { base: { 'aria-label': 'Marks', data: marks, x: 'of', series: two, max: 10 }, ways: {
    data: [marks, [], marks.slice(0, 3), [...marks].reverse(), [...marks, ...marks.map((m) => ({ ...m, of: m.of + ' 2' }))], marks.map((m) => ({ ...m, a: 10 - m.a })), marks.map((m, i) => (i === 1 ? { ...m, a: null } : m))],
    series: [two, [two[0]], [two[1], two[0]], [two[0], { ...two[1], tone: 'red' }]], max: [10, 100, undefined], height: [280, 200, 360], active: [null, 1, 3, 0], format: [undefined, { style: 'percent' }, { minimumFractionDigits: 1 }], legend: [undefined, false] } },
  sankey: { base: { 'aria-label': 'Money', data: flows }, ways: {
    data: [flows, [], flows.slice(0, 3), [...flows].reverse(), [...flows, { from: 'Savings', to: 'House', value: 500 }, { from: 'Savings', to: 'Car', value: 400 }], flows.map((f) => ({ ...f, value: f.value / 2 + 300 })), flows.map((f, i) => (i === 3 ? { ...f, value: null } : f))],
    active: [null, 'Budget', 2, 'Rent'], amounts: [true, false], height: [280, 180, 400], tone: ['blue', 'green'], format: [undefined, { style: 'currency', currency: 'EUR' }], nodes: [undefined, [{ id: 'Budget', label: 'All there is', tone: 'orange' }]] } },
  org: { base: { 'aria-label': 'House', items: people, value: null }, ways: {
    items: [people, [], [{ ...people[0], children: people[0].children.slice(0, 1) }], [{ ...people[0], children: [...people[0].children].reverse() }], [...people, { value: 'x', label: 'Guest', children: [{ value: 'y', label: 'Friend' }] }], [{ ...people[0], children: [...people[0].children, { value: 'new', label: 'A new one', description: 'With a longer line of what they do here' }] }], [{ ...people[0], children: people[0].children.map((c) => (c.value === 'lena' ? { ...c, label: 'Maud', description: 'Doors' } : c)) }], [{ ...people[0], children: people[0].children.map((c) => (c.value === 'lena' ? { ...c, disabled: true } : c)) }]],
    value: [null, 'yuki', 'ana', 'lena', 'tom'], expanded: [undefined, ['ana'], [], ['ana', 'lena', 'mateo']], disabled: [false, true] } },
  mag: { base: { className: 'aspect-[3/2] max-w-md' }, ways: { children: [PIC('#2255cc'), PIC('#cc5522'), <div className="h-full bg-white p-5 text-[11px] text-neutral-900">{'Small print that has to stay small, and is read with a lens. '.repeat(9)}</div>], rest: [{ x: 30, y: 40 }, { x: 75, y: 60 }, undefined], zoom: [2, 3, 1.5], size: ['md', 'sm', 'lg'], detail: [undefined, SVG('#118833')], live: [false, true], disabled: [false, true], className: ['aspect-[3/2] max-w-md', 'h-40 w-72', 'aspect-square max-w-xs rounded-none'] } },
  lock: { base: { time: new Date('2026-10-16T10:09:00Z'), timeZone: 'UTC' }, ways: { locked: [true, false], h: [600, 420, 700], wallpaper: [undefined, SVG('#118833'), <div style={{ background: 'linear-gradient(#ffb36e,#3b2d7d)' }} />], dim: [undefined, 0.1, 0.8], start: [undefined, <GlassButton size="lg" className="w-12 px-0!" aria-label="Torch">T</GlassButton>], end: [undefined, <GlassButton size="lg" className="w-12 px-0!" aria-label="Camera">C</GlassButton>], labels: [undefined, { slide: 'Zum Öffnen schieben' }], locale: [undefined, 'de', 'ar'], hour12: [undefined, true], timeZone: ['UTC', 'Asia/Tokyo'], children: [undefined, <GlassAlert title="Two new bookings" />, <div className="grid gap-2">{[1, 2, 3, 4, 5].map((i) => <GlassAlert key={i} title={`Booking ${i}`} />)}</div>] } },
  duration: { base: { 'aria-label': 'Time', intro: false }, ways: { value: [5400000, 0, 86340000, 900000, null, 1234567], units: [['hours', 'minutes'], ['minutes', 'seconds'], ['days', 'hours', 'minutes', 'seconds'], ['minutes']], step: [1, 5, 15], min: [undefined, 600000], max: [undefined, 7200000], disabled: [false, true], readOnly: [false, true], locale: [undefined, 'de', 'ar', 'ja'], className: ['', 'w-full'] } },
  calc: { base: {}, ways: { value: [0, 1234567.89, null, -0.5, 1e15], size: ['md', 'sm', 'lg'], locale: [undefined, 'de', 'ar'], disabled: [false, true], className: ['', 'w-full', 'h-[560px]'], labels: [undefined, { error: 'Geht nicht' }] } },
  card: { base: { }, ways: { value: [{ number: '4242424242424242', expiry: '12/34', cvc: '123' }, null, { number: '378282246310005', expiry: '01/20', cvc: '1' }, { number: '55' }, { number: '6011111111111117' }], size: ['md', 'sm', 'lg'], disabled: [false, true], readOnly: [false, true], surface: [undefined, 'liquid', 'frosted'], className: ['', 'w-full', 'w-64'], brands: [undefined, ['visa']], marks: [undefined, { visa: <b>V</b> }], labels: [undefined, { numberHint: 'Nummer' }] } },
  lyrics: { base: { lines: WORDS, value: 21 }, ways: { lines: [WORDS, WORDS.slice(0, 6), [], WORDS.map((l) => ({ text: l.text })), WORDS.map((l) => ({ ...l, translation: 'In other words, ' + l.text.slice(0, 20) })), WORDS.map((l, i) => ({ ...l, text: 'Another song line ' + i })), WORDS.map((l, i) => ({ text: 'A song that has no times, line ' + i }))], value: [21, 0, 44, 70, 9], size: ['md', 'sm', 'lg'], className: ['', 'h-48', 'w-72 h-96'], onValueChange: [undefined, () => {}] } },
  cookie: { base: { choice: null, categories: CATS }, ways: { categories: [CATS, CATS.slice(0, 1), [...CATS, { id: 'maps', label: 'Maps' }]], align: ['start', 'center', 'end'], className: ['', 'max-w-xs', 'w-96'], choice: [null, { needed: true, stats: true, maps: true }], policy: [undefined, <a href="#x">All of it</a>], children: [undefined, 'Short.', 'A longer line of what is kept here. '.repeat(5)], labels: [undefined, { accept: 'Alle akzeptieren', reject: 'Nur notwendige' }] } },
  share: { base: { open: true }, ways: { open: [true, false], people: [3, 0, 9], side: [undefined, 'right', 'top', 'left', 'start', 'end'], title: ['Harbour walk', 'A very long name of a walk that goes round the whole of the harbour and back again'], image: [undefined, SVG('#cc5522')], url: ['https://example.com/walks/harbour', undefined], description: [undefined, 'Five km, two hours'] } },
  gauge: { base: { 'aria-label': 'Core', label: 'Core', value: 46 }, ways: { value: [46, 0, 100, null, 72, 90, 130, -10], size: ['md', 'lg', 'sm'], zones: [undefined, zones], target: [undefined, 80, 20], showRange: [false, true], tube: [true, false], max: [100, 200], min: [0, -50], format: [undefined, { style: 'percent' }, { style: 'unit', unit: 'celsius' }], color: [undefined, '#ff00aa'], showValue: [true, false], label: ['Core', undefined, 'Longer name of it'] } },
  battery: { base: { 'aria-label': 'Left ear', label: 'Left ear', value: 70 }, ways: { value: [70, 0, 100, null, 12, 21], size: ['lg', 'md', 'sm'], charging: [false, true], tube: [true, false], max: [100, 200], low: [undefined, 0, 80], showValue: [true, false], color: [undefined, '#0088ff'], label: ['Left ear', undefined], format: [undefined, { style: 'unit', unit: 'minute' }] } },
  clock: { base: { at: '2026-10-16T10:09:30Z', timeZone: 'UTC', label: 'Batumi' }, ways: { at: ['2026-10-16T10:09:30Z', '2026-10-16T03:50:00Z', 'nothing'], timeZone: ['UTC', 'Asia/Tokyo'], seconds: [false, true], numerals: [undefined, true, false], size: ['lg', 'md', 'sm'], variant: ['panel', 'bare'], color: [undefined, '#ff3b30'], label: ['Batumi', undefined], className: ['', 'w-60'] } },
}
const w = window as any
const BG = 'linear-gradient(120deg,#ff8a5c,#ffd36e 22%,#57c9a5 44%,#3b7dff 66%,#a04cf0 84%,#ff5c8a)'
export const Lab = () => {
  const [s, set] = useState<any>(() => ({ c: 'radar', p: {}, k: 0, width: 620, above: 0, hidden: false, bg: true, dir: undefined, ...(w.S0 ?? {}) }))
  useEffect(() => { w.C = C; w.L = (n: any) => set((o: any) => (typeof n === 'function' ? n(o) : { ...o, ...n, p: n.c && n.c !== o.c ? (n.p ?? {}) : { ...o.p, ...n.p } })); w.ways = Object.fromEntries(Object.entries(C).map(([k, v]: any) => [k, Object.fromEntries(Object.entries(v.ways).map(([a, b]: any) => [a, b.length]))])) }, [])
  w.st = s
  const p = Object.fromEntries(Object.entries(s.p).map(([k, i]: any) => [k, C[s.c].ways[k][i]])), T = A[s.c]
  return <div className="min-h-[760px] p-6" style={s.bg ? { background: BG } : undefined}><div style={{ height: s.above }}>{s.above > 0 && 'above'}</div><div data-lab="" dir={s.dir} style={{ width: s.width, maxWidth: '100%', display: s.hidden ? 'none' : undefined }}><Born key={s.c + s.k} how={s.born}><T {...C[s.c].base} {...p} /></Born></div></div>
}

function Born({ how, children }: any) {
  const [on, set] = useState(!how)
  useEffect(() => { if (on) return; const t = setTimeout(() => set(true), 400); return () => clearTimeout(t) }, [])
  if (how === 'details') return <div><details open={on} className="[&>summary]:hidden"><summary>x</summary>{children}</details></div>
  const st: any = how === 'hidden' ? { display: on ? undefined : 'none' } : how === 'fade' ? { opacity: on ? 1 : 0, transition: 'opacity .4s' } : how === 'slide' ? { transform: on ? 'none' : 'translateY(60px)', transition: 'transform .5s' } : undefined
  return <div style={st}>{children}</div>
}
