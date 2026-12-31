'use client'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassCarousel } from '@/components/liquid-glass/glass-carousel'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { useState, type ReactNode } from 'react'
const w = globalThis as any; w.L = []; const say = (s: string) => () => void w.L.push(s)
const Menu = ({ children, id, asChild, extra }: { children: ReactNode; id: string; asChild?: boolean; extra?: ReactNode }) => (
  <GlassContextMenu><GlassContextMenuTrigger asChild={asChild} data-k={id}>{children}</GlassContextMenuTrigger><GlassContextMenuContent>
    <GlassMenuItem onSelect={say(id + ':open')}>Open</GlassMenuItem><GlassMenuItem onSelect={say(id + ':copy')}>Copy</GlassMenuItem>{extra}
    <GlassMenuSub><GlassMenuSubTrigger>Move to</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={say(id + ':work')}>Work</GlassMenuItem></GlassMenuSubContent></GlassMenuSub>
  </GlassContextMenuContent></GlassContextMenu>)
const Page = ({ children }: { children: ReactNode }) => <main className="flex flex-col gap-4 p-4">{children}<div className="h-[1200px]">More</div></main>
export const Kinds = () => { const [rows, set] = useState(['Ana', 'Kwame', 'Yuki', 'Mateo']); return <Page>
  <Menu id="link" asChild><a href="#gone" onClick={say('link:click')} className="block h-12 bg-sky-200">A link</a></Menu>
  <Menu id="pic" asChild><button onClick={say('pic:click')} className="h-24 w-40"><img alt="" className="size-full object-cover" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='60'%3E%3Crect width='100' height='60' fill='teal'/%3E%3C/svg%3E" /></button></Menu>
  <Menu id="text"><p>Selectable words of a note that one may want to copy, over two lines of the page.</p></Menu>
  <Menu id="in"><div className="flex h-14 items-center gap-3 bg-emerald-200 p-2">Card <GlassButton size="sm" onClick={say('in:button')}>Buy</GlassButton></div></Menu>
  <GlassItemGroup aria-label="Rows">{rows.map((n) => <Menu key={n} id={n} asChild extra={<GlassMenuItem onSelect={() => set((r) => r.filter((x) => x !== n))}>Remove</GlassMenuItem>}><GlassItem title={n} onClick={say(n + ':click')} swipeActions={[{ label: 'Archive', removes: true, onSelect: () => { say(n + ':archive')(); set((r) => r.filter((x) => x !== n)) } }]} /></Menu>)}</GlassItemGroup>
  </Page> }
export const More = () => { const [items, set] = useState([1, 2, 3, 4].map((i) => ({ value: 'r' + i, label: 'Stop ' + i }))); return <Page>
  <Menu id="sort"><GlassSortableList aria-label="Stops" items={items} onItemsChange={(i: any) => { say('order:' + i.map((x: any) => x.value).join(''))(); set(i) }} /></Menu>
  <Menu id="car"><div className="flex w-full snap-x gap-2 overflow-x-auto" data-strip="">{[1, 2, 3, 4, 5].map((i) => <div key={i} className="h-24 w-48 shrink-0 bg-amber-200">Card {i}</div>)}</div></Menu>
  <GlassTooltip><GlassContextMenu><GlassContextMenuTrigger asChild data-k="tip"><GlassTooltipTrigger asChild><GlassButton onClick={say('tip:click')}>Export</GlassButton></GlassTooltipTrigger></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={say('tip:pdf')}>As PDF</GlassMenuItem></GlassContextMenuContent></GlassContextMenu><GlassTooltipContent>Saves a file</GlassTooltipContent></GlassTooltip>
  </Page> }
const Two = () => { const [d, setD] = useState(false); const [sheet, setSheet] = useState(false); return <>
  <GlassContextMenu><GlassContextMenuTrigger data-k="two" className="h-24 bg-sky-200">Album<div className="mt-2 h-10 w-32 bg-white" /></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={() => setD(true)}>Rename</GlassMenuItem><GlassMenuItem onSelect={() => setSheet(true)}>Details</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>
  <GlassDialog open={d} onOpenChange={setD}><GlassDialogContent><GlassDialogTitle>Rename album</GlassDialogTitle><GlassInput aria-label="Name" defaultValue="Album" /><GlassButton onClick={() => { say('saved')(); setD(false) }}>Save</GlassButton></GlassDialogContent></GlassDialog>
  <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>Details of it</GlassSheetTitle><p>120 photos</p></GlassSheetContent></GlassSheet></> }
export const Opens = () => <Page><Two /></Page>
export const OpensInSheet = () => <Page><GlassSheet><GlassSheetTrigger>Go</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Albums</GlassSheetTitle><Two /></GlassSheetContent></GlassSheet></Page>
