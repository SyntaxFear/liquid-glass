'use client'
// What the last rounds changed, where one puts it: a toolbar, a table's row, a dialog on a phone.
import { useState } from 'react'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassToolbar, GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
const w = globalThis as any; w.L = []; const say = (s: string) => () => w.L.push(s)
const I = () => <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7" /></svg>
const Tip = ({ n }: { n: string }) => <GlassTooltip><GlassTooltipTrigger asChild><GlassSoftButton iconOnly aria-label={'Star ' + n} onClick={say('star ' + n)}><I /></GlassSoftButton></GlassTooltipTrigger><GlassTooltipContent>Star {n}</GlassTooltipContent></GlassTooltip>
const Name = ({ first, late }: { first: string; late?: boolean }) => { const [v, set] = useState(first); return <GlassEditableText label="Name" value={v} onSave={(t) => { say('save ' + t)(); if (!late) return set(t); return new Promise<void>((r, no) => setTimeout(() => (t === 'bad' ? no(Error('x')) : (set(t), r())), 200)) }} /> }
export const Row = () => <main className="p-4"><GlassTable><GlassTableHeader><GlassTableRow><GlassTableHead>File</GlassTableHead><GlassTableHead>Do</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{['One', 'Two', 'Three'].map((n) => <GlassContextMenu key={n}><GlassContextMenuTrigger asChild><GlassTableRow onClick={(e) => { if (!e.defaultPrevented) say('row ' + n)() }}><GlassTableCell><Name first={n} late /></GlassTableCell><GlassTableCell><Tip n={n} /></GlassTableCell></GlassTableRow></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={say('open ' + n)}>Open</GlassMenuItem><GlassMenuItem onSelect={say('share ' + n)}>Share</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>)}</GlassTableBody></GlassTable></main>
export const Bar = () => <main className="p-4"><div className="flex items-center gap-4"><Name first="Plan.txt" /><GlassToolbar aria-label="Tools"><GlassToolbarButton label="Bold" icon={<I />} onSelect={say('bold')} /><GlassToolbarButton label="Link" icon={<I />} onSelect={say('link')} /></GlassToolbar><Tip n="it" /></div><p className="mt-80">Below</p></main>
const Items = () => { const [ids, set] = useState(['Ana', 'Bo', 'Cy', 'Di']); return <><GlassItemGroup aria-label="Letters">{ids.map((n) => <GlassItem key={n} title={n} description="A line" onClick={say('open ' + n)} swipeActions={[{ label: 'Archive', icon: <I />, removes: true, onSelect: () => { say('archive ' + n)(); set((a) => a.filter((x) => x !== n)) } }, { label: 'Read', icon: <I />, onSelect: say('read ' + n) }]} />)}</GlassItemGroup><button onClick={() => set(['Ana', 'Bo', 'Cy', 'Di'])}>Undo</button></> }
const All = () => <div className="flex flex-col gap-3"><Name first="Plan.txt" late /><div className="flex gap-2"><Tip n="it" /><Tip n="that" /></div><Items /></div>
export const InDialog = () => <main className="p-4"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Letters</GlassDialogTitle><All /></GlassDialogContent></GlassDialog></main>
export const InSheet = () => <main className="p-4"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Letters</GlassSheetTitle><All /></GlassSheetContent></GlassSheet></main>
export const Foot = () => { const [n, set] = useState(0); return <main className="p-4"><div style={{ height: 3000 }}>Page {n}</div><GlassFloatingActionButton label="Add" actions={['Photo', 'Note', 'Place'].map((label) => ({ label, icon: <I />, onSelect: () => { say(label)(); set(n + 1) } }))} /><GlassBackToTop className="bottom-24" onClick={say('top')} /></main> }
