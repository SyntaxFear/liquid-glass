// @ts-nocheck
import { useState } from 'react'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
const items = <><GlassMenuItem>Edit</GlassMenuItem><GlassMenuItem>Copy</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem destructive>Delete</GlassMenuItem></>
const M = ({ name, children, D }) => D ? <GlassDropdownMenu><GlassDropdownMenuTrigger asChild>{children}</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>Edit</GlassDropdownMenuItem><GlassDropdownMenuItem>Delete</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu> : <GlassMenu><GlassMenuTrigger asChild>{children}</GlassMenuTrigger><GlassMenuContent align="end">{items}</GlassMenuContent></GlassMenu>
export function Rows() {
  return <div className="min-h-screen bg-white p-10 text-neutral-900 dark:bg-neutral-950 dark:text-white"><div className="grid grid-cols-4 justify-items-center gap-40">
    <GlassPanel className="p-4"><M><GlassSoftButton id="soft" variant="bare" iconOnly aria-label="x">···</GlassSoftButton></M></GlassPanel>
    <M><button id="plain">Plain</button></M><M><GlassButton id="glass">Glass</GlassButton></M>
    <GlassMenu><GlassButtonGroup><GlassButtonGroupItem>One</GlassButtonGroupItem><GlassMenuTrigger asChild><GlassButtonGroupItem id="group">···</GlassButtonGroupItem></GlassMenuTrigger></GlassButtonGroup><GlassMenuContent align="end">{items}</GlassMenuContent></GlassMenu>
    <M D><button id="ddplain">Drop plain</button></M><M D><GlassSoftButton id="ddsoft">Drop soft</GlassSoftButton></M>
    <GlassMenu><GlassMenuTrigger id="own">Own</GlassMenuTrigger><GlassMenuContent>{items}</GlassMenuContent></GlassMenu>
    <div className="w-60"><GlassItemGroup><GlassItem title="Row" swipeActions={[{ label: 'Mute', onSelect: () => {} }]} /></GlassItemGroup></div>
  </div></div>
}
