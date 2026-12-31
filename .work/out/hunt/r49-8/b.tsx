'use client'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { Activity, useEffect, useState } from 'react'
const w = globalThis as any; w.L = []; const say = (s: string) => () => void w.L.push(s)
const Numbers = () => { const [n, set] = useState(41); useEffect(() => { const t = setInterval(() => set((x) => x + 1), 400); return () => clearInterval(t) }, []); const [q, setQ] = useState<number | null>(12); return <div className="flex flex-col items-start gap-4">
  <button data-k="plain" onClick={say('plain')} className="p-3 text-3xl"><GlassCounter value={n} /></button>
  <GlassTooltip><GlassTooltipTrigger asChild><button data-k="tip" onClick={say('tip')} className="p-3 text-3xl"><GlassCounter value={n} /></button></GlassTooltipTrigger><GlassTooltipContent>People here now</GlassTooltipContent></GlassTooltip>
  <span data-k="span" onClick={say('span')}><GlassCounter value={n} className="text-3xl" /></span>
  <GlassContextMenu><GlassContextMenuTrigger data-k="ctx" className="text-3xl"><GlassCounter value={n} /></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={say('ctx')}>Copy the number</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>
  <GlassMenu><GlassMenuTrigger asChild><GlassButton><GlassCounter value={n} /> people</GlassButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={say('menu')}>All of them</GlassMenuItem></GlassMenuContent></GlassMenu>
  <span onClick={say('ticker')} data-k="ticker"><GlassNumberTicker value={12480} className="text-3xl" /></span>
  <GlassStat label="Orders" value={n} onClick={say('stat')} data-k="stat" />
  <GlassNumberInput aria-label="Guests" value={q} onValueChange={(v: any) => { setQ(v); w.q = v }} />
</div> }
export const Num = () => <main className="p-4"><Numbers /></main>
export const NumSheet = () => <main><GlassSheet defaultOpen onOpenChange={(o) => w.L.push('sheet' + o)}><GlassSheetContent><GlassSheetTitle>Numbers</GlassSheetTitle><Numbers /></GlassSheetContent></GlassSheet></main>
const Bar = ({ set }: any) => <GlassActionBar count={2} onClear={() => set(false)}><GlassToolbarButton label="Delete" icon={<b>D</b>} onSelect={say('del')} /></GlassActionBar>
const FootOf = (kind: string) => () => { const [on, set] = useState(false); const [tab, setTab] = useState('photos'); w.set = set; w.tab = setTab; const page = <><p style={{ height: 2400 }}>Photos</p>{on && <Bar set={set} />}</>
  return <><main>{kind === 'hidden' ? <div hidden={tab !== 'photos'}>{page}</div> : kind === 'activity' ? <Activity mode={tab === 'photos' ? 'visible' : 'hidden'}>{page}</Activity> : kind === 'gone' ? tab === 'photos' && page : <div className="h-60 overflow-auto">{page}</div>}{tab !== 'photos' && <p style={{ height: 2400 }}>Albums</p>}<p style={{ height: 2400 }}>x</p></main><GlassFloatingActionButton label="Add" onClick={say('add')} /><GlassBackToTop className="bottom-24" onClick={say('top')} /></> }
export const Hidden = FootOf('hidden'); export const Act = FootOf('activity'); export const Gone = FootOf('gone'); export const Box = FootOf('box')
export const Top = () => <><main>{Array.from({ length: 300 }, (_, i) => <p key={i} className="h-10">Row {i}</p>)}</main><GlassBackToTop onClick={say('top')} /></>
export const InDialog = () => { const [on, set] = useState(false); w.set = set; return <><main className="p-4" style={{ height: 2000 }}>Page</main><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Choose</GlassDialogTitle><div className="h-60 overflow-auto"><p style={{ height: 900 }}>x</p>{on && <Bar set={set} />}</div></GlassDialogContent></GlassDialog><GlassFloatingActionButton label="Add" onClick={say('add')} /></> }
export const Slide = () => <main className="p-10"><RangeSlider label="Volume" defaultValue={40} showValue /></main>
// for Tailwind, which reads the source and not the patch:
const tw = 'max-md:in-[body:has([data-glass-foot]:not([hidden]_*,[style*="display:_none"],[style*="display:_none"]_*))]:invisible max-md:in-[body:has([data-glass-foot]:not([hidden]_*,[style*="display:_none"],[style*="display:_none"]_*))]:opacity-0'; void tw
