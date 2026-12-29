import type { ReactNode } from 'react'
import Chart from '@/docs/demos/glass-chart-basic'
import Bars from '@/docs/demos/glass-chart-bars'
import Parts from '@/docs/demos/glass-chart-parts'
import Stat from '@/docs/demos/glass-stat-basic'
import Heat from '@/docs/demos/glass-heatmap-basic'
import Heat2 from '@/docs/demos/glass-heatmap-two-ways'
import Scatter from '@/docs/demos/glass-scatter-plot-basic'
import Bubbles from '@/docs/demos/glass-scatter-plot-bubbles'
import Radar from '@/docs/demos/glass-radar-chart-basic'
import Candle from '@/docs/demos/glass-candlestick-chart-basic'
import Funnel from '@/docs/demos/glass-funnel-chart-basic'
import Sankey from '@/docs/demos/glass-sankey-chart-basic'
import Treemap from '@/docs/demos/glass-treemap-basic'
import Cloud from '@/docs/demos/glass-word-cloud-basic'
import Gantt from '@/docs/demos/glass-gantt-chart-basic'
import Org from '@/docs/demos/glass-org-chart-basic'
import Flow from '@/docs/demos/glass-flow-diagram-basic'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
const C: Record<string, any> = { chart: Chart, bars: Bars, parts: Parts, stat: Stat, heat: Heat, heat2: Heat2, scatter: Scatter, bubbles: Bubbles, radar: Radar, candle: Candle, funnel: Funnel, sankey: Sankey, treemap: Treemap, cloud: Cloud, gantt: Gantt, org: Org, flow: Flow }
;(window as any).C = Object.keys(C)
const q = new URLSearchParams(location.search), One = C[q.get('c')!]
const It = () => <div data-c="" className="w-full min-w-0"><One /></div>
const F: Record<string, (c: ReactNode) => ReactNode> = {
  Page: (c) => <main className="p-10 max-sm:p-4">{c}</main>,
  Edge: (c) => <main className="py-6">{c}</main>,
  ClipCard: (c) => <main className="p-10 max-sm:p-4"><div className="overflow-hidden rounded-[20px] border bg-white p-4 dark:bg-black">{c}</div></main>,
  GridCards: (c) => <main className="grid gap-4 p-6 md:grid-cols-2"><div className="overflow-hidden rounded-[20px] border p-4">{c}</div><div className="overflow-hidden rounded-[20px] border p-4">Beside</div></main>,
  Grid: (c) => <main className="grid gap-4 p-6 md:grid-cols-2"><div className="min-w-0">Before</div><div className="min-w-0">{c}</div></main>,
  Panel: (c) => <main className="p-10 max-sm:p-4"><GlassPanel className="p-4">{c}</GlassPanel></main>,
  Card: (c) => <main className="bg-[#0a84ff] p-6"><GlassCard className="p-5">{c}</GlassCard></main>,
  ScrollY: (c) => <main className="p-10 max-sm:p-4"><div className="h-[620px] overflow-y-auto rounded-3xl bg-current/5 p-4">{c}<p className="h-[700px]">More</p></div></main>,
  ScrollX: (c) => <main className="p-10 max-sm:p-4"><div className="overflow-x-auto rounded-3xl bg-current/5 p-4"><div className="w-[900px]">{c}</div></div></main>,
  Area: (c) => <main className="p-10 max-sm:p-4"><GlassPanel><GlassScrollArea aria-label="Box" className="h-[620px]" contentClassName="p-4">{c}<p className="h-[700px]">More</p></GlassScrollArea></GlassPanel></main>,
  Sheet: (c) => <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Plan</GlassSheetTitle><GlassSheetBody>{c}<p className="h-[500px]">More</p></GlassSheetBody></GlassSheetContent></GlassSheet>,
  Dialog: (c) => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Plan</GlassDialogTitle>{c}</GlassDialogContent></GlassDialog>,
  Popover: (c) => <main className="p-10 max-sm:p-4"><GlassPopover defaultOpen><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-[26rem]"><GlassPopoverTitle>Plan</GlassPopoverTitle>{c}</GlassPopoverContent></GlassPopover></main>,
}
export const One_ = () => <>{F[q.get('f')!](<It />)}</>
