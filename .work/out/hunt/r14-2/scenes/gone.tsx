// @ts-nocheck
import { useState } from 'react'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger, GlassSheetFooter, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
const List = () => { const [l, set] = useState(['Tent', 'Stove', 'Rope', 'Lamp']); return <GlassItemGroup aria-label="Things">{l.map((x) => <GlassItem key={x} title={x} description="In the bag" swipeActions={[{ label: 'Remove', icon: <i />, tone: 'red', onSelect: () => { set((s) => s.filter((y) => y !== x)); toast('Removed ' + x, { action: { label: 'Undo', onAction: () => set((s) => [...s, x]) } }) } }]} />)}</GlassItemGroup> }
const Own = () => { const [l, set] = useState(['Tent', 'Stove', 'Rope', 'Lamp']); return <ul>{l.map((x) => <li key={x} className="flex items-center gap-4">{x}<GlassMenu><GlassMenuTrigger aria-label="More">···</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => { set((s) => s.filter((y) => y !== x)); toast('Removed ' + x, { action: { label: 'Undo', onAction: () => {} } }) }}>Remove</GlassMenuItem></GlassMenuContent></GlassMenu></li>)}</ul> }
const at = new URLSearchParams(location.search).get('at') ?? ''
export const Gone = () => { const In = at.includes('own') ? Own : List; return <div className="min-h-screen p-10"><GlassToaster />{at.includes('sheet') ? <GlassSheet side="left"><GlassSheetTrigger>Bag</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Bag</GlassSheetTitle><GlassSheetBody><In /></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet> : <div className="w-96"><In /></div>}</div> }
