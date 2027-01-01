'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
const W = globalThis as any, log = (s: string) => (W.L ??= []).push(s)
type Row = { id: number; name: string; note: string; n: number }
const ROWS: Row[] = Array.from({ length: 800 }, (_, i) => ({ id: i, name: `Runner ${i + 1}`, note: '', n: 0 }))
/** Tabs that keep their pages: a list with a popover, a dialog and a menu in its rows, a sketch, a long text with its own way up. */
export const Keep = () => {
  const [rows, setRows] = useState(ROWS), [tab, setTab] = useState<string | null>('list')
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([{ value: 'list', label: 'Runners' }, { value: 'map', label: 'Route' }, { value: 'text', label: 'Rules' }, { value: 'sum', label: 'Sum' }])
  useEffect(() => { const t = setInterval(() => setRows((all) => all.map((r, i) => (i % 7 === 0 ? { ...r, n: r.n + 1 } : r))), 500); return () => clearInterval(t) }, [])
  const set = (id: number, p: Partial<Row>) => setRows((all) => all.map((r) => (r.id === id ? { ...r, ...p } : r)))
  return <GlassBrowserTabs aria-label="Pages" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab}>
    <GlassBrowserTabsPanel value="list" keepMounted className="pt-4"><GlassVirtualList aria-label="Runners" items={rows} itemKey={(r) => r.id} className="h-96">{(r) => <GlassItem title={r.name} description={r.note || `${r.n} laps`} actions={<>
      <GlassPopover><GlassPopoverTrigger className="h-8 px-3">Note</GlassPopoverTrigger><GlassPopoverContent aria-label="Note"><GlassInput aria-label="A note" value={r.note} onChange={(e: any) => set(r.id, { note: e.target.value })} /></GlassPopoverContent></GlassPopover>
      <GlassDialog><GlassDialogTrigger render={<GlassSoftButton size="sm" />}>Out</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{r.name} is out?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="destructive" onClick={() => setRows((all) => all.filter((x) => x.id !== r.id))}>Out</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></>} />}</GlassVirtualList></GlassBrowserTabsPanel>
    <GlassBrowserTabsPanel value="map" keepMounted className="pt-4"><GlassDrawingCanvas aria-label="Route" onValueChange={(d) => log('draw ' + (d?.strokes.length ?? null))} /></GlassBrowserTabsPanel>
    <GlassBrowserTabsPanel value="text" keepMounted className="pt-4"><div className="relative h-80"><div data-text="" className="h-full space-y-4 overflow-auto">{Array.from({ length: 30 }, (_, i) => <p key={i}>Rule {i + 1}. Keep to the left of the path.</p>)}</div><GlassBackToTop className="absolute" after={100} showProgress /></div></GlassBrowserTabsPanel>
    <GlassBrowserTabsPanel value="sum" keepMounted className="pt-4"><GlassCalculator /></GlassBrowserTabsPanel>
  </GlassBrowserTabs>
}
/** A bento board whose tiles are what one works with. */
export const Board = () => {
  const [v, setV] = useState('a')
  const [plate, setPlate] = useState(''), [total, setTotal] = useState<number | null>(0)
  return <GlassBentoGrid columns={4}>
    <GlassBentoTile across={2} down={2} title={<h3>Sketch</h3>}><GlassDrawingCanvas aria-label="Sketch" /></GlassBentoTile>
    <GlassBentoTile across={1} down={2}><GlassCalculator className="w-full" value={total} onValueChange={setTotal} /></GlassBentoTile>
    <GlassBentoTile title={<h3>Plate</h3>}><GlassMaskedInput aria-label="Plate" className="w-full" mask="@@-###-@@" uppercase value={plate} onValueChange={(x, d) => { log(`${x}|${d.text}|${d.complete}`); setPlate(x) }} /></GlassBentoTile>
    <GlassBentoTile title={<h3>Lane</h3>}><GlassTabs aria-label="Lane" value={v} onValueChange={setV} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} /></GlassBentoTile>
    <GlassBentoTile across={4}><GlassVirtualList variant="bare" aria-label="Lengths" items={ROWS} className="h-60">{(r) => <GlassItem title={r.name} />}</GlassVirtualList></GlassBentoTile>
  </GlassBentoGrid>
}
