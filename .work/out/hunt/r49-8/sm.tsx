'use client'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { useState, type ReactNode } from 'react'
const w = globalThis as any; w.L = []; const say = (s: string) => () => void w.L.push(s)
const M = ({ children, id }: { children: ReactNode; id: string }) => <GlassContextMenu><GlassContextMenuTrigger data-k={id}>{children}</GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={say(id + ':dup')}>Duplicate</GlassMenuItem><GlassMenuItem onSelect={say(id + ':del')}>Delete</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>
const all = [1, 2, 3, 4].map((i) => ({ value: 'r' + i, label: 'Stop ' + i }))
export const Photos = () => { const [items, set] = useState(all); return <main className="p-4"><GlassSortableList layout="grid" aria-label="Photos" items={items} onItemsChange={(i: any) => { say('order:' + i.map((x: any) => x.value).join(''))(); set(i) }} renderItem={(p: any) => <M id={p.value}><div className="h-24 bg-sky-200 p-3">{p.label}</div></M>} /><div className="h-[1200px]" /></main> }
const start = [1, 2, 3, 4, 5].map((i) => ({ value: 'r' + i, label: 'Task ' + i, column: i < 4 ? 'todo' : 'done' }))
export const Board = () => { const [cards, set] = useState(start); return <main className="p-4"><GlassKanban aria-label="Tasks" defaultColumns={[{ value: 'todo', label: 'To do' }, { value: 'done', label: 'Done' }]} cards={cards} onCardsChange={(c: any) => { say('cards:' + c.map((x: any) => x.value + x.column).join())(); set(c) }} renderCard={(c: any) => <M id={c.value}><div className="p-3.5 text-sm">{c.label}</div></M>} className="h-[27rem]" /></main> }
export const InSheet = () => <main className="p-4"><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Stops</GlassSheetTitle><Photos /></GlassSheetContent></GlassSheet></main>
