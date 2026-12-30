import { StrictMode, useEffect, useState, type ReactNode } from 'react'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassCallControls, GlassCallControl, GlassCallAction } from '@/components/liquid-glass/glass-call-controls'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassNotificationCenter, GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassShareSheet, GlassShareSheetTrigger, GlassShareSheetContent, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetActions, GlassShareSheetCopy } from '@/components/liquid-glass/glass-share-sheet'
const w = window as any
const T0 = Date.now() - 65_000
const names = ['Ana Beridze', 'Kwame Osei', 'Yuki Tanaka', 'Priya Raman', 'Jonas Weber', 'Mina Sato', 'Lena Vogt']
const news = [{ id: '1', group: 'Mail', title: 'Inès', description: 'Signed.', time: T0 }, { id: '2', group: 'Mail', title: 'Kwame', time: T0 }, { id: '5', group: 'Calendar', title: 'Review', type: 'info' as const, time: T0 }, { id: '6', group: 'Build', title: 'Passed', type: 'success' as const, time: T0 }]
const candles = (v: number) => Array.from({ length: 24 - v * 6 }, (_, i) => ({ day: `2026-10-${String(i + 1).padStart(2, '0')}`, open: 210 + (i % 5) + v * 30, high: 220 + (i % 3) + v * 30, low: 204 - (i % 4), close: 212 + ((i * 7) % 6) + v * 30 }))
const org = (v: number) => [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'k1', label: 'Kim Lee' }, { value: 'k2', label: 'Omar Haddad' }, ...(v ? [{ value: 'k3', label: 'Newcomer' }] : [])] }, { value: 'lena', label: 'Lena Vogt', description: 'Garden' }, ...(v ? [{ value: 'z', label: 'Zoe' }] : [])] }]
const all: Record<string, (v: number) => ReactNode> = {
  leaderboard: (v) => <GlassLeaderboard aria-label="Week" podium max={5} items={names.map((name, i) => ({ id: 'p' + i, name, score: v ? 300 + ((i * 377) % 900) : 1200 - i * 90, change: i - 3, me: i === 5, onSelect: () => {} }))} />,
  org_chart: (v) => <GlassOrgChart aria-label="House" items={org(v)} defaultValue="mateo" />,
  storage_meter: (v) => <GlassStorageMeter label="iPhone" max={128e9} data={[{ label: 'Photos', value: 41.2e9 + v * 2e10 }, { label: 'Apps', value: 22.8e9 }, ...(v ? [] : [{ label: 'Music', value: 6.1e9 }])]} />,
  weather_card: (v) => <GlassWeatherCard place="Lisbon" temperature={16 + v * 9} condition="cloudy" high={19} low={12} hours={Array.from({ length: 12 }, (_, i) => ({ time: `2026-10-16T${10 + i}:00`, temperature: 14 + i, condition: 'rain' as const, rain: 0.4 }))} days={[{ date: '2026-10-17', condition: 'clear', high: 21, low: 13 + v }]} />,
  hold_button: () => <GlassHoldButton pendingLabel="Deleting it now" onConfirm={() => {}}>Hold to delete</GlassHoldButton>,
  candlestick_chart: (v) => <GlassCandlestickChart aria-label="Coffee" data={candles(v)} x="day" />,
  funnel_chart: (v) => <GlassFunnelChart aria-label="Visits" data={[{ label: 'Opened', value: 12400 }, { label: 'Picked', value: 5180 + v * 3000 }, { label: 'Booked', value: 1240 }, ...(v ? [{ label: 'Paid', value: 300 }] : [])]} />,
  masonry_grid: (v) => <GlassMasonryGrid columnWidth={130}>{Array.from({ length: 9 - v * 2 }, (_, i) => <GlassPanel key={i} className="p-3"><div style={{ height: 40 + (((i + v * 3) * 53) % 130) }}>{i}</div></GlassPanel>)}</GlassMasonryGrid>,
  like_button: (v) => <GlassLikeButton count={1283 + v * 8000} />,
  call_controls: () => <GlassCallControls startedAt={T0} showLabels><GlassCallControl kind="microphone" level={0.4} /><GlassCallAction kind="leave" /></GlassCallControls>,
  tilt_card: () => <GlassTiltCard className="w-64 p-5"><GlassTiltLayer depth={40}>Up</GlassTiltLayer><p>Words</p></GlassTiltCard>,
  notification_center: (v) => <GlassNotificationCenter items={v ? news.slice(1) : news} />,
  month_picker: (v) => <GlassMonthPicker aria-label="Month" name="m" value={v ? '2027-01' : '2026-10'} />,
  bell: () => <GlassNotificationBell defaultItems={news} />,
  share_sheet: () => <GlassShareSheet><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title="Walk" url="/w"><GlassShareSheetRow label="People"><GlassShareSheetTarget label="Ana" onSelect={() => {}} /></GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>,
}
/** The left one is hidden, gets other data and another width meanwhile, and is shown again; the right one is new. */
export function Back() {
  const [s, setS] = useState(''), [v, setV] = useState(0), [hid, setHid] = useState(false), [fresh, setFresh] = useState(false), [wide, setWide] = useState(420)
  useEffect(() => { Object.assign(w, { setS, setV, setHid, setFresh, setWide }) }, [])
  const box = { width: wide, padding: 8 }
  return <div style={{ position: 'relative', height: 700 }}>{s && <>
    <div data-a="" key={s} style={{ ...box, position: 'absolute', left: 0, top: 0, display: hid ? 'none' : undefined }}>{all[s](v)}</div>
    {fresh && <div data-b="" style={{ ...box, position: 'absolute', left: 500, top: 0 }}>{all[s](v)}</div>}
  </>}</div>
}
export function Coupled() {
  const [a, setA] = useState<number | null>(null)
  return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, padding: 24 }}>
    <GlassCandlestickChart aria-label="Coffee" data={candles(0)} x="day" active={a} onActiveChange={setA} />
    <GlassCandlestickChart aria-label="Tea" data={candles(0)} x="day" active={a} onActiveChange={setA} />
    <button id="else">else</button><output id="a">{String(a)}</output>
  </div>
}
export function Nested() {
  return <div style={{ padding: 40, display: 'grid', gap: 30 }}>
    <GlassTiltCard data-outer="" className="w-120 p-8"><GlassTiltLayer depth={20}>outer</GlassTiltLayer><GlassTiltCard data-inner="" variant="bare" className="w-60 bg-blue-300 p-6"><GlassTiltLayer data-layer="" depth={40}>inner</GlassTiltLayer></GlassTiltCard></GlassTiltCard>
    <GlassMasonryGrid data-grid="" columnWidth={300}>
      <GlassPanel className="p-3"><GlassMasonryGrid data-in="" columnWidth={100}>{[60, 120, 40, 90].map((h, i) => <div key={i} style={{ height: h, background: '#ccd' }}>{i}</div>)}</GlassMasonryGrid></GlassPanel>
      <GlassTiltCard className="p-4">tilt <GlassMonthPicker aria-label="Month in tilt" /></GlassTiltCard>
      <GlassPanel className="p-3"><GlassHoldButton variant="soft" duration={400} onConfirm={() => { w.done = (w.done ?? 0) + 1 }}>Hold to delete</GlassHoldButton><GlassLikeButton variant="soft" count={3} /></GlassPanel>
    </GlassMasonryGrid>
  </div>
}
export function Pairs() { return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, padding: 20 }}>{Object.keys(all).flatMap((k) => [0, 1].map((i) => <div key={k + i} data-pair={k + i} style={{ minWidth: 0 }}>{all[k](0)}</div>))}</div> }
