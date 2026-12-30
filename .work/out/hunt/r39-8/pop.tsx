import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const Late = () => { const [n, set] = useState(1); useEffect(() => { const t = setTimeout(() => set(6), 120); return () => clearTimeout(t) }, []); return <ul id="late">{Array.from({ length: n }, (_, i) => <li key={i} className="h-8">Row {i + 1}</li>)}</ul> }
const Pop = (p: any) => <GlassPopover {...p}><GlassPopoverTrigger>People</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>People here</GlassPopoverTitle><Late /></GlassPopoverContent></GlassPopover>
export const Shut = () => <div className="flex h-[600px] justify-center gap-4 bg-[linear-gradient(120deg,#2f6f8f,#e8b020)] p-10"><Pop /><GlassDropdownMenu><GlassDropdownMenuTrigger>More</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>Copy</GlassDropdownMenuItem><GlassDropdownMenuItem>Paste</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu><GlassSelect aria-label="Size" options={['S', 'M', 'L'].map((x) => ({ value: x, label: x }))} defaultValue="M" /></div>
export const Open = () => <div className="flex h-[600px] justify-center bg-[linear-gradient(120deg,#2f6f8f,#e8b020)] p-10"><Pop defaultOpen /></div>
export const Sides = () => <div className="flex gap-2 p-4">{(['left', 'right', 'start', 'end', 'top', 'bottom'] as const).map((s) => <GlassSheet key={s} side={s}><GlassSheetTrigger>{s}</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Pane {s}</GlassSheetTitle><GlassButton>In</GlassButton></GlassSheetContent></GlassSheet>)}</div>
