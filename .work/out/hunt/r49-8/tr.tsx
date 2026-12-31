'use client'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassTreeView, moveTreeItem, renameTreeItem } from '@/components/liquid-glass/glass-tree-view'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { useState } from 'react'
const w = globalThis as any; w.L = []
const M = ({ children, on }: any) => <GlassContextMenu><GlassContextMenuTrigger data-k="t">{children}</GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={on}>Rename</GlassMenuItem><GlassMenuItem>New folder</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>
export const Tree = () => { const [items, set] = useState<any>([{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }, { value: 'd', label: 'Delta' }]); const [v, setV] = useState<any>('b'); const [r, setR] = useState<any>(null)
  return <main className="p-4"><M on={() => setR(v)}><GlassTreeView aria-label="Files" items={items} value={v} onValueChange={setV} onMove={(x, to) => { w.L.push('move:' + x); set(moveTreeItem(items, x, to)) }} onRename={(x, l) => set(renameTreeItem(items, x, l))} renaming={r} onRenamingChange={setR} /></M><div className="h-[1200px]" /></main> }
export const InSheet = () => <main><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Files</GlassSheetTitle><Tree /></GlassSheetContent></GlassSheet></main>
export const Cal = () => { const [e, set] = useState<any>([{ value: 'k', label: 'Kick-off', start: '2026-10-14T10:00', end: '2026-10-14T11:30' }]); return <main className="p-2"><M><GlassEventCalendar events={e} onEventsChange={(x: any) => { w.L.push('move:' + x[0].start); set(x) }} now="2026-10-14T10:24" hourCycle={24} /></M></main> }
