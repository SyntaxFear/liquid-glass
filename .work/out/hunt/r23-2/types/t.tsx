import { createRef } from 'react'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassNotificationCenter, GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassTiltCard } from '@/components/liquid-glass/glass-tilt-card'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
const d = createRef<HTMLDivElement>(), b = createRef<HTMLButtonElement>()
const c = { className: 'w-60', style: { margin: 1 }, id: 'x', 'data-x': '1', 'aria-label': 'l' }
export const good = [
  <GlassTimeZonePicker {...c} />, <GlassCalculator {...c} ref={d} />, <GlassBookingSlots {...c} ref={d} slots={[]} />, <GlassEqualizer {...c} ref={d} />, <GlassFunnelChart {...c} data={[]} />,
  <GlassGanttChart {...c} tasks={[{ value: 'a', label: 'A', start: '2026-01-01', owner: 'me' }]} onTasksChange={(t) => t[0]?.owner} />, <GlassNotificationCenter {...c} ref={d} />, <GlassNotificationBell {...c} ref={b} />, <GlassLikeButton {...c} ref={b} />, <GlassTiltCard {...c} ref={d} />,
  <GlassReceipt {...c} title="a" items={[]} />, <GlassQuickLook files={[]}><GlassQuickLookItem {...c} ref={b} index={0} /></GlassQuickLook>, <GlassSignInButtons {...c} ref={d}><GlassSignInButton {...c} ref={b} value="a" /></GlassSignInButtons>, <GlassCommentThread {...c} comments={[]} />, <GlassViewer360 {...c} ref={d} images={[]} alt="" />,
]
export const bad = [
  // @ts-expect-error
  <GlassTimeZonePicker value={3} />,
  // @ts-expect-error
  <GlassCalculator value="3" />,
  // @ts-expect-error
  <GlassBookingSlots slots={[new Date()]} />,
  // @ts-expect-error
  <GlassEqualizer value={['1']} />,
  // @ts-expect-error
  <GlassFunnelChart data={[{ label: 'a', value: '1' }]} />,
  // @ts-expect-error
  <GlassGanttChart tasks={[{ value: 1, label: 'A', start: '2026' }]} />,
  // @ts-expect-error
  <GlassNotificationCenter items={[{ id: 1, title: 'a' }]} />,
  // @ts-expect-error
  <GlassLikeButton count="1" />,
  // @ts-expect-error
  <GlassTiltCard tilt="1" />,
  // @ts-expect-error
  <GlassReceipt title="a" items={[{ id: 'a', title: 'a', price: '1' }]} />,
  // @ts-expect-error
  <GlassQuickLook files={[{ src: 'a' }]} />,
  // @ts-expect-error
  <GlassSignInButton />,
  // @ts-expect-error
  <GlassCommentThread comments={[{ id: 1, author: 'a' }]} />,
  // @ts-expect-error
  <GlassViewer360 images={['a']} />,
]
