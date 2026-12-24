// @ts-nocheck
import * as React from 'react'
import { useState } from 'react'
import { GlassButton, GlassTabs, GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass'
import { GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
const ask = createConfirm()
export function asks() {
  const [n, setN] = useState('')
  async function remove() { setN((await ask()) ? 'deleted' : 'kept') }
  return <div className="min-h-dvh bg-[#eef0f4] p-6 text-neutral-950"><div className="flex gap-3">
    <GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Rename the board</GlassMenuItem><GlassMenuItem destructive onSelect={remove}>Delete the board</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassDropdownMenu><GlassDropdownMenuTrigger>Dropdown</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>Rename the board</GlassDropdownMenuItem><GlassDropdownMenuItem destructive onSelect={remove}>Delete the board</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
    <output>{n}</output></div>
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Delete this board?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div>
}
export function row() {
  const c = 'h-10 w-10 px-0'
  return <div className="min-h-dvh bg-[#eef0f4] p-6 text-neutral-950"><div className="flex items-center gap-2">
    <GlassButton>Save</GlassButton>
    <GlassMenu><GlassMenuTrigger aria-label="a" className={c}>···</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassPopover><GlassPopoverTrigger aria-label="b" className="h-10">Remind</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>x</GlassPopoverTitle></GlassPopoverContent></GlassPopover>
    <GlassDropdownMenu><GlassDropdownMenuTrigger aria-label="c" className="h-8 w-8 px-0">···</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>One</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
    <GlassDropdownMenu><GlassDropdownMenuTrigger aria-label="d" className="h-12">Twelve</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>One</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
  </div></div>
}
export function column() {
  const [v, setV] = useState('a')
  return <div className="min-h-dvh bg-[#eef0f4] p-6 text-neutral-950 dark:bg-[#0c0d10] dark:text-white"><div className="flex w-[640px] flex-col gap-4">
    <GlassTabs aria-label="t" value={v} onValueChange={setV} options={[{ value: 'a', label: 'General' }, { value: 'b', label: 'Notifications' }]} />
    <GlassReactionBar />
    <GlassToggleGroup aria-label="g" defaultValue="a"><GlassToggleGroupItem value="a">Left</GlassToggleGroupItem><GlassToggleGroupItem value="b">Right</GlassToggleGroupItem></GlassToggleGroup>
    <GlassButtonGroup aria-label="b"><GlassButtonGroupItem>Archive</GlassButtonGroupItem><GlassButtonGroupItem>Report</GlassButtonGroupItem></GlassButtonGroup>
    <GlassSplitButton aria-label="s" actions={[{ value: 'a', label: 'Send' }, { value: 'b', label: 'Send later' }]} onAction={() => {}} />
    <RangeSlider label="Volume" value={40} /><Progress label="Upload" value={40} />
  </div></div>
}
