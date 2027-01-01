'use client'
import { useState } from 'react'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
const M = ({ children }: any) => { const [o, set] = useState(false); return <main className="p-6"><GlassContextMenu><GlassContextMenuTrigger {...(children ? {} : { tabIndex: 0, role: 'group', 'aria-label': 'Pane' })} className="h-60 w-72">{children ?? 'Pane'}</GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={() => set(true)}>Rename</GlassMenuItem><GlassMenuItem>Nothing</GlassMenuItem></GlassContextMenuContent></GlassContextMenu><a href="#x">After</a><GlassDialog open={o} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>Rename</GlassDialogTitle><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></main> }
export const Tree = () => <M><GlassTreeView aria-label="T" items={[{ value: 'a', label: 'Aa' }, { value: 'b', label: 'Bb' }]} /></M>
export const Buttons = () => <M><button>One</button><button>Two</button></M>
export const Pane = () => <M />
