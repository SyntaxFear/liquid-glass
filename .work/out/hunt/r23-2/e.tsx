import { useState } from 'react'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'

const q = typeof location === 'undefined' ? '' : location.search
if (/big/.test(typeof window === 'undefined' ? '' : window.name)) document.documentElement.style.fontSize = '32px'
export const Fun = () => <GlassFunnelChart aria-label="S" data={[{ label: 'Visited', value: 12480 }, { label: 'Added', value: 3120 }]} />
export const Gan = () => <GlassGanttChart aria-label="G" defaultTasks={[{ value: 'a', label: 'Roof', start: '2026-10-12', end: '2026-10-16' }, { value: 'b', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'a' }]} />
export const Cal = () => <GlassCalendar aria-label="C" defaultValue="2026-10-16" />
export const Bk = () => <GlassBookingSlots aria-label="Visit" today="2026-10-10" slots={['2026-10-16T09:00', '2026-10-17T09:30']} />
void useState; void q
