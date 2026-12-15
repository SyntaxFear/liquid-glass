// @ts-nocheck
import { useEffect, useState } from 'react'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
const pad = (n) => String(n).padStart(2, '0')
const ev = (n) => Array.from({ length: n }, (_, i) => ({ value: 'e' + i, label: 'Event ' + i, start: `2026-${pad(1 + (i % 12))}-${pad(1 + (i % 28))}T${pad(8 + (i % 10))}:00` }))
export const cal = () => { const [e, set] = useState([]); useEffect(() => { window.n = (k) => set(ev(k)) }, []); return <GlassEventCalendar events={e} onEventsChange={set} defaultDate="2026-10-14" today="2026-10-14" defaultView="month" /> }
export const lb = () => { const [n, set] = useState(0); useEffect(() => { window.n = set }, []); return <GlassListbox aria-label="l" className="max-h-80" options={Array.from({ length: n }, (_, i) => ({ value: 'o' + i, label: 'Option ' + i }))} empty="None" /> }
export const tv = () => { const [n, set] = useState(0); useEffect(() => { window.n = set }, []); return <GlassTreeView aria-label="l" className="max-h-80" items={Array.from({ length: n }, (_, i) => ({ value: 'o' + i, label: 'Option ' + i }))} empty="None" /> }
