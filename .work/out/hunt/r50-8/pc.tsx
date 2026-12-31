'use client'
import { useState } from 'react'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassCarousel } from '@/components/liquid-glass/glass-carousel'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const w = globalThis as any; w.said = []
const all = Array.from({ length: 24 }, (_, i) => ({ value: 'r' + (i + 1), label: 'Stop ' + (i + 1) }))
const List = ({ n = 24 }) => { const [items, set] = useState(all.slice(0, n)); return <GlassContextMenu><GlassContextMenuTrigger><GlassSortableList handle={false} aria-label="Stops" items={items} onItemsChange={(i: any) => { w.said.push(i.map((x: any) => x.value).join()); set(i) }} /></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem>Copy</GlassMenuItem></GlassContextMenuContent></GlassContextMenu> }
export const Long = () => <main><GlassSheet defaultOpen onOpenChange={(o: boolean) => w.said.push('sheet ' + o)}><GlassSheetContent><GlassSheetTitle>Stops</GlassSheetTitle><GlassSheetBody><List /></GlassSheetBody><GlassHoldButton onConfirm={() => { w.said.push('held') }}>Hold to clear</GlassHoldButton></GlassSheetContent></GlassSheet></main>
export const Car = () => <main className="p-4"><GlassCarousel aria-label="Days">{[<div key="a" className="h-80 p-2"><List n={5} /></div>, <div key="b" className="h-80">Two</div>]}</GlassCarousel></main>
export const Pg = () => <main className="p-4"><List /><p className="h-[900px]" /></main>
