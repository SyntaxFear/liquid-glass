import { useState, type ReactNode, type CSSProperties } from 'react'
const w = (typeof window === 'undefined' ? {} : window) as any
w.S ??= { p: {}, e: {} }
/** Props and place are kept on the window, so that a part mounted anew stands in the same state at once. */
export function Stage({ part, base = {} }: { part: (p: any) => ReactNode; base?: any }) {
  const [, again] = useState(0)
  w.use = (p: any, e: any = {}) => { w.S = { p: { ...w.S.p, ...p }, e: { ...w.S.e, ...e } }; again((n) => n + 1) }
  const { e } = w.S, p = { ...base, ...w.S.p }
  for (const k in p) if (p[k] === '@undef') p[k] = undefined
  const bg: CSSProperties = e.bg === 'photo' ? { background: 'linear-gradient(135deg,#f2c14e,#c2185b 45%,#0a84ff)' } : e.bg ? { background: e.bg } : {}
  return (
    <div style={{ padding: 24, width: e.width ?? 480, display: e.hidden ? 'none' : undefined, animation: e.slide ? 'slidein .7s ease-out both' : undefined, ...bg }} data-stage="">
      <style>{'@keyframes slidein { from { opacity: 0; transform: translateY(60px) scale(.96) } }'}</style>
      <div style={{ height: e.above ?? 0 }} />
      {part(p)}
      <p style={{ marginTop: 12 }}>What comes after</p>
    </div>
  )
}
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
const side = (i: number, n: number, hue: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect x="${100 + 60 * Math.sin((i * 2 * Math.PI) / n)}" y="100" width="${120 + 60 * Math.cos((i * 4 * Math.PI) / n)}" height="200" fill="hsl(${hue} 60% 50%)"/><text x="200" y="210" font-size="50" text-anchor="middle">${i}</text></svg>`)}`
const set = (n: number, hue: number) => Array.from({ length: n }, (_, i) => side(i, n, hue))
const SETS: any = { oak: set(24, 30), blue: set(24, 210), few: set(8, 120), one: set(1, 300), none: [] }
export const Viewer = () => <Stage base={{ alt: 'A box', images: 'oak', defaultValue: 30, className: 'max-w-64' }} part={(p) => <GlassViewer360 {...p} images={SETS[p.images]} />} />
const mug = side(3, 24, 200)
export const Product = () => <Stage base={{ title: 'Enamel mug', description: 'Sea blue, 350 ml', href: '#m', price: 24, originalPrice: 32, currency: 'EUR', rating: 4.6, ratingCount: 128, badge: 'New', className: 'max-w-64', add: true, pic: true, ratio: 1.6 }} part={({ add, pic, act, ...p }) => <GlassProductCard {...p} media={pic ? <GlassImage src={mug} alt="A mug" /> : undefined} mediaAction={<GlassToggle size="sm" tone="red" icon={<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" /></svg>} aria-label="Keep" />} onAdd={add ? () => new Promise((r) => setTimeout(r, 400)) : undefined} actions={act ? <GlassSoftButton size="lg">Choose a size</GlassSoftButton> : undefined} />} />
const STEPS = [['account', 'Make an account', 'Your trips are kept there.'], ['home', 'Say where you start', 'So that we know your station.'], ['friends', 'Bring your friends', 'They see the plan.'], ['trip', 'Plan your first trip', 'Two days are enough.']].map(([value, label, description]) => ({ value, label, description, action: <GlassSoftButton>Go</GlassSoftButton> }))
export const Checklist = () => <Stage base={{ title: 'Get ready to travel', doneTitle: 'You are ready', value: ['account'], n: 4 }} part={({ n, turned, ...p }) => { const s = STEPS.slice(0, n); return <GlassOnboardingChecklist {...p} steps={turned ? s.reverse() : s} /> }} />
export const Address = () => <Stage base={{ legend: 'Shipping address', defaultValue: undefined, value: { country: 'US', line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' } }} part={({ choose, load, ...p }) => <GlassAddressInput {...p} regions={choose ? { US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] } : undefined} loadOptions={load ? async () => [] : undefined} />} />
export const Zone = () => <Stage base={{ value: 'Europe/Paris', 'aria-label': 'Time zone', className: 'w-72' }} part={(p) => <GlassTimeZonePicker {...p} />} />
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassNotificationBell, GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
export const Top = () => <Stage base={{ after: 120 }} part={({ at = 400, lines = 40, ...p }) => <div style={{ position: 'relative', height: 260, width: '100%', overflow: 'clip', background: 'rgba(120,160,220,.25)' }}><div key={lines + '-' + at} ref={(el) => void el?.scrollTo(0, at)} data-box="" style={{ height: 260, overflow: 'auto' }}>{Array.from({ length: lines }, (_, i) => <p key={i} style={{ padding: 6, margin: 0 }}>Line {i} of a log that goes on for a good while, <b>and on</b></p>)}</div><GlassBackToTop {...p} className="absolute" /></div>} />
const NAMES = ['Yuki Ono', 'Ana Beridze', 'Kwame Mensah', 'Priya Raman', 'Jonas Weber', 'Amara Osei', 'Tomás Oliveira', 'Mina Sato']
const people = (scores: number[]) => scores.map((score, i) => ({ id: NAMES[i], name: NAMES[i], score, change: i % 3 ? i - 3 : undefined, me: i === 7 }))
export const Leaders = () => <Stage base={{ scores: [1204, 1130, 1088, 1042, 996, 970, 811, 702], podium: true, max: 5, 'aria-label': 'Week' }} part={({ scores, ...p }) => <GlassLeaderboard {...p} items={people(scores)} />} />
const TREE = [{ id: 'travel', name: 'Travel', planned: 2870, children: [{ id: 'flights', name: 'Flights', planned: 2400, children: [{ id: 'out', name: 'Tbilisi to Lisbon', planned: 1240 }, { id: 'back', name: 'Lisbon to Tbilisi', planned: 1160 }] }, { id: 'trains', name: 'Trains', planned: 320 }] }, { id: 'stay', name: 'Stay', planned: 1270, children: [{ id: 'porto', name: 'Two nights in Porto', planned: 390 }] }, { id: 'gifts', name: 'Gifts', planned: 200 }]
const TREES: any = { all: TREE, turned: [...TREE].reverse(), none: [], few: TREE.slice(1), open: [{ id: 'void', name: 'Nothing in it', planned: 0, children: [] }, ...TREE] }
export const Tree = () => <Stage base={{ data: 'all', expanded: ['travel'], 'aria-label': 'Budget' }} part={({ money, ...p }) => <GlassTreeTable {...p} data={TREES[p.data]} columns={[{ accessor: 'name', header: 'Trip' }, { accessor: 'planned', header: 'Planned', align: 'end', width: 92, cell: (r: any) => (money ?? '$') + r.planned }] as any} />} />
const ago = (m: number) => Date.now() - m * 60000
const NEWS = [{ id: 'contract', group: 'Mail', title: 'Inès Moreau', description: 'The contract is signed.', type: 'success', time: ago(200) }, { id: 'photos', group: 'Mail', title: 'Hollis Grant', description: 'Photos from Saturday', time: ago(248) }, { id: 'invoice', group: 'Mail', title: 'Studio North', description: 'Invoice 214', time: ago(280), read: true }, { id: 'review', group: 'Calendar', title: 'Design review', description: 'Room 2', time: ago(3000) }, { id: 'build', group: 'Website', title: 'Preview is ready', time: ago(6260), read: true }]
const MANY = Array.from({ length: 12 }, (_, i) => ({ id: 'm' + i, group: i % 2 ? 'Mail' : 'Site', title: 'Message ' + i, time: ago(5000 + i), read: i > 4 }))
const LISTS: any = { all: NEWS, none: [], turned: [...NEWS].reverse(), read: NEWS.map((n) => ({ ...n, read: true })), few: NEWS.slice(3), many: MANY, plain: NEWS.map(({ group, ...n }) => n) }
export const News = () => <Stage base={{ items: 'all', maxVisible: 2 }} part={(p) => <GlassNotificationCenter {...p} items={LISTS[p.items]} />} />
export const Bell = () => <Stage base={{ items: 'all' }} part={(p) => <div style={{ display: 'flex', justifyContent: 'flex-end' }}><GlassNotificationBell {...p} items={LISTS[p.items]} /></div>} />
export const Funnel = () => <Stage base={{ values: [12400, 5180, 2960, 1240], 'aria-label': 'Visits' }} part={({ values, words, ...p }) => <GlassFunnelChart {...p} data={values.map((value: number, i: number) => ({ label: (words ?? ['Opened the page', 'Picked dates', 'Chose a room', 'Paid', 'Came', 'Came again'])[i], value }))} />} />
const WS = [{ value: 'harbour', name: 'Harbour', detail: '24 members' }, { value: 'studio', name: 'North Studio', detail: '6 members' }, { value: 'home', name: 'Personal' }]
export const Work = () => <Stage base={{ value: 'harbour' }} part={({ n = 3, ...p }) => <GlassWorkspaceSwitcher {...p} workspaces={WS.slice(0, n)} onAdd={() => {}} />} />
