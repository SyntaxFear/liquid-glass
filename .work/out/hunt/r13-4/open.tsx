// @ts-nocheck
import * as React from 'react'
import { flushSync } from 'react-dom'
import * as T from './things'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassLightbox } from '@/components/liquid-glass/glass-lightbox'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogClose, GlassDialogFooter } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent, GlassSheetTitle, GlassSheetClose, GlassSheetFooter } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem, GlassMenuSub, GlassMenuSubTrigger, GlassMenuSubContent } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuTrigger, GlassDropdownMenuContent, GlassDropdownMenuItem } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassContextMenu, GlassContextMenuTrigger, GlassContextMenuContent } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenubar, GlassMenubarMenu, GlassMenubarTrigger, GlassMenubarContent } from '@/components/liquid-glass/glass-menubar'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassHoverCard, GlassHoverCardTrigger, GlassHoverCardContent } from '@/components/liquid-glass/glass-hover-card'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const O = ['Lisbon', 'Porto', 'New'].map((x) => ({ value: x, label: x }))
const from = {
  Button: (go) => <GlassSoftButton id="o" onClick={go}>More</GlassSoftButton>,
  Menu: (go) => <GlassMenu><GlassMenuTrigger id="o">More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={go}>New</GlassMenuItem></GlassMenuContent></GlassMenu>,
  Sub: (go) => <GlassMenu><GlassMenuTrigger id="o">More</GlassMenuTrigger><GlassMenuContent><GlassMenuSub><GlassMenuSubTrigger>Sub</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={go}>New</GlassMenuItem></GlassMenuSubContent></GlassMenuSub></GlassMenuContent></GlassMenu>,
  Dropdown: (go) => <GlassDropdownMenu><GlassDropdownMenuTrigger id="o">More</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={go}>New</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>,
  Context: (go) => <GlassContextMenu><GlassContextMenuTrigger id="o" role="group" tabIndex={0} aria-label="Pic" className="h-12 w-full bg-sky-300">x</GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={go}>New</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>,
  Menubar: (go) => <GlassMenubar size="sm" aria-label="mb"><GlassMenubarMenu><GlassMenubarTrigger id="o">File</GlassMenubarTrigger><GlassMenubarContent><GlassMenuItem onSelect={go}>New</GlassMenuItem></GlassMenubarContent></GlassMenubarMenu></GlassMenubar>,
  Split: (go) => <span id="oo"><GlassSplitButton size="sm" aria-label="s" onAction={(v) => v === 'b' && go()} actions={[{ value: 'a', label: 'Publish' }, { value: 'b', label: 'New' }]} /></span>,
  Fab: (go) => <span id="oo"><GlassFloatingActionButton className="static!" label="Add" icon={<svg />} actions={[{ label: 'New', icon: <svg />, onSelect: go }, { label: 'Other', icon: <svg />, onSelect: () => {} }]} /></span>,
  Item: (go) => <GlassItemGroup aria-label="i"><GlassItem title="Row" menuActions={[{ label: 'New', onSelect: go }]} swipeActions={[{ label: 'New', onSelect: go }]} /></GlassItemGroup>,
  Select: (go) => <span id="oo"><GlassSelect label="Town" options={O} defaultValue="Porto" onValueChange={(v) => v === 'New' && go()} /></span>,
  Combobox: (go) => <GlassCombobox id="o" aria-label="c" options={O} onValueChange={(v) => v === 'New' && go()} />,
  Popover: (go) => <GlassPopover><GlassPopoverTrigger id="o">More</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Pop</GlassPopoverTitle><GlassSoftButton onClick={go}>New</GlassSoftButton></GlassPopoverContent></GlassPopover>,
  Popconfirm: (go) => <GlassPopconfirm id="o" size="sm" title="Sure?" confirmLabel="New" onConfirm={() => { go() }}>More</GlassPopconfirm>,
}
const to = {
  Dialog: (p) => <GlassDialog {...p}><GlassDialogContent id="z"><GlassDialogTitle>Target</GlassDialogTitle><GlassInput aria-label="Zed" /><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>,
  Alert: (p) => <GlassDialog alert {...p}><GlassDialogContent id="z"><GlassDialogTitle>Target</GlassDialogTitle><GlassDialogDescription>x</GlassDialogDescription><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>,
  Sheet: (p) => <GlassSheet {...p}><GlassSheetContent id="z"><GlassSheetTitle>Target</GlassSheetTitle><GlassSheetClose>Close</GlassSheetClose></GlassSheetContent></GlassSheet>,
  Side: (p) => <GlassSheet side="right" {...p}><GlassSheetContent id="z"><GlassSheetTitle>Target</GlassSheetTitle><GlassSheetClose>Close</GlassSheetClose></GlassSheetContent></GlassSheet>,
  Command: (p) => <GlassCommandDialog {...p} items={[{ value: 'a', label: 'Alpha' }]} />,
  Window: (p) => <GlassFloatingWindow title="Target" {...p}><button>w</button></GlassFloatingWindow>,
  Lightbox: (p) => <GlassLightbox items={[{ src: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="30" height="20"/>', alt: 'P', width: 30, height: 20 }]} {...p} />,
  Tour: (p) => <GlassTour steps={[{ title: 'Target', content: 'x' }]} {...p} />,
}
function Pair({ f, t }) { const [open, set] = React.useState(false); return <>{from[f](() => set(true))}{to[t]({ open, onOpenChange: (o) => set(o) })}</> }
export function Open() {
  const [at, set] = React.useState(null)
  React.useEffect(() => { window.show = (x) => flushSync(() => set(x)); window.F = Object.keys(from); window.T = Object.keys(to) }, [])
  return <main style={{ padding: 40 }}><button id="first">Page first</button>{at && <GlassSheet key={at.join()}><GlassSheetTrigger id="t1">Open sheet</GlassSheetTrigger><GlassSheetContent id="sheet"><GlassSheetTitle>The sheet</GlassSheetTitle>
    <GlassDialog><GlassDialogTrigger id="t2">Open dialog</GlassDialogTrigger><GlassDialogContent id="dlg"><GlassDialogTitle>The dialog</GlassDialogTitle><GlassSoftButton id="before">Before</GlassSoftButton><Pair f={at[0]} t={at[1]} /><GlassDialogFooter><GlassDialogClose id="after">Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></GlassSheetContent></GlassSheet>}</main>
}
