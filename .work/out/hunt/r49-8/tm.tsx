'use client'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassTreeView, moveTreeItem } from '@/components/liquid-glass/glass-tree-view'
import { useState } from 'react'
const w = globalThis as any; w.L = []
const T = () => { const [items, set] = useState<any>([{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'f', label: 'Folder', children: [{ value: 'x', label: 'Inner' }] }, { value: 'd', label: 'Delta' }]); const [v, setV] = useState<string[]>([]); w.v = v
  return <GlassTreeView multiple aria-label="Files" items={items} value={v} onValueChange={setV} onMove={(x, to) => { w.L.push('move:' + x); set(moveTreeItem(items, x, to)) }} /> }
export const Bare = () => <main className="p-4"><T /></main>
export const Under = () => <main className="p-4"><GlassContextMenu><GlassContextMenuTrigger><T /></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem>New folder</GlassMenuItem></GlassContextMenuContent></GlassContextMenu></main>
