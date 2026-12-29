import { useRef } from 'react'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassResultPage } from '@/components/liquid-glass/glass-result-page'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
const c = { id: 'mine', className: 'm-1', style: { marginTop: 3 }, 'data-x': '1' } as const
export function Right() {
  const d = useRef<HTMLDivElement>(null), b = useRef<HTMLButtonElement>(null), m = useRef<GlassMapHandle>(null), s = useRef<HTMLElement>(null)
  return <>
    <div data-n="font"><GlassFontPicker {...c} aria-label="n" fonts={['Inter', { family: 'Lora', category: 'Serif' }] as const} value={null} /></div>
    <div data-n="rec"><GlassShortcutRecorder {...c} ref={b} aria-label="n" /></div>
    <div data-n="watch"><GlassStopwatch {...c} ref={d} aria-label="n" /></div>
    <div data-n="seat"><GlassSeatPicker {...c} ref={d} aria-label="n" rows={[{ label: 'A', seats: ['A1', null] }]} /></div>
    <div data-n="candle"><GlassCandlestickChart {...c} aria-label="n" x="day" data={[{ day: '2026-10-01', open: 1, high: 3, low: 0, close: 2 }]} /></div>
    <div data-n="words"><GlassWordCloud {...c} aria-label="n" data={[{ label: 'a', value: 1 }]} /></div>
    <div data-n="user"><GlassUserMenu {...c} ref={b} aria-label="n" user={{ name: 'A' }} /></div>
    <div data-n="follow"><GlassFollowButton {...c} ref={b} aria-label="n" /></div>
    <div data-n="spot"><GlassSpotlightCard {...c} ref={d} aria-label="n" /></div>
    <div data-n="ticket"><GlassTicket {...c} aria-label="n" title="t" /></div>
    <div data-n="result"><GlassResultPage {...c} ref={s} aria-label="n" title="t" /></div>
    <div data-n="feed"><GlassActivityFeed {...c} aria-label="n" items={[]} /></div>
    <div data-n="map"><GlassMap {...c} ref={m} aria-label="n" /></div>
    <div data-n="lock" className="relative h-96"><GlassLockScreen {...c} ref={d} inline aria-label="n" /></div>
  </>
}
export const Wrong = () => <>
  {/* @ts-expect-error */}
  <GlassFontPicker value={3} />
  {/* @ts-expect-error */}
  <GlassShortcutRecorder size="xl" />
  {/* @ts-expect-error */}
  <GlassStopwatch precision={3} />
  {/* @ts-expect-error */}
  <GlassSeatPicker rows={[{ seats: [1] }]} />
  {/* @ts-expect-error */}
  <GlassCandlestickChart x="nope" data={[{ day: 'a', open: 1, high: 1, low: 1, close: 1 }]} />
  {/* @ts-expect-error */}
  <GlassWordCloud data={[{ label: 'a', value: '3' }]} />
  {/* @ts-expect-error */}
  <GlassUserMenu user={{ name: 3 }} />
  {/* @ts-expect-error */}
  <GlassFollowButton pressed="yes" />
  {/* @ts-expect-error */}
  <GlassSpotlightCard variant="soft" />
  {/* @ts-expect-error */}
  <GlassTicket title="a" status="refunded" />
  {/* @ts-expect-error */}
  <GlassLockScreen check={(n: number) => n > 3} />
  {/* @ts-expect-error */}
  <GlassResultPage title="a" kind="success" />
  {/* @ts-expect-error */}
  <GlassActivityFeed items={[{ people: [], action: 'x' }]} />
  {/* @ts-expect-error */}
  <GlassMap places={[{ label: 'a', lat: '41', lng: 44 }]} />
</>
