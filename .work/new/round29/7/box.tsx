// A chart in a box that scrolls: read with the pointer, it makes the box go sideways.
import { useState } from 'react'
import { GlassChart } from '@/components/liquid-glass/glass-chart'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const PLAN = [{ value: 'plan', label: 'Drawings', start: '2026-10-05', end: '2026-10-09' }, { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-21' }, { value: 'walls', label: 'Walls', start: '2026-10-26', end: '2026-11-04' }]
const Gantt = () => { const [t, set] = useState(PLAN); return <GlassGanttChart aria-label="Plan" now="2026-10-16" tasks={t} onTasksChange={set as any} /> }
const Org = () => <GlassOrgChart aria-label="House" items={[{ value: 'ana', label: 'Ana', children: [{ value: 'bo', label: 'Bo' }, { value: 'cy', label: 'Cy' }] }]} />
const Chart = () => <GlassChart aria-label="Sales" data={[{ m: 'Jan', a: 3 }, { m: 'Feb', a: 5 }, { m: 'Mar', a: 4 }, { m: 'Apr', a: 8 }]} x="m" series={[{ key: 'a', label: 'Sold' }]} />
const C: any = { gantt: Gantt, org: Org, chart: Chart }, c = new URLSearchParams(location.search).get("c")!, One = C[c]
const All = () => <div className="space-y-6"><div data-c={c}><One /></div><p className="h-[700px]">More</p></div>
export const Shell = () => <div className="flex h-dvh"><nav className="w-52 shrink-0 p-4">Menu</nav><main data-box="" className="min-w-0 flex-1 overflow-y-auto p-4"><All /></main></div>
export const Boxed = () => <main className="p-10"><div data-box="" className="h-[600px] overflow-y-auto rounded-3xl p-4"><All /></div></main>
export const Area = () => <main className="p-10"><GlassPanel><GlassScrollArea aria-label="Box" className="h-[600px]" contentClassName="p-4"><All /></GlassScrollArea></GlassPanel></main>
export const Sheet = () => <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Plan</GlassSheetTitle><GlassSheetBody><All /></GlassSheetBody></GlassSheetContent></GlassSheet>
export const Side = () => <GlassSheet defaultOpen side="right"><GlassSheetContent><GlassSheetTitle>Plan</GlassSheetTitle><GlassSheetBody><All /></GlassSheetBody></GlassSheetContent></GlassSheet>
export const Table = () => <main className="p-10"><GlassTable aria-label="Rows"><GlassTableBody><GlassTableRow><GlassTableCell>Plan</GlassTableCell><GlassTableCell className="w-full"><All /></GlassTableCell></GlassTableRow></GlassTableBody></GlassTable></main>
