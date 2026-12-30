import { useState } from 'react'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
const O = ['Day', 'Week', 'Month', 'Year'].map((l) => ({ value: l, label: l }))
export function Tabs() { const [t, set] = useState('Day'), [l, link] = useState('Trips'); (window as any).got = () => t; (window as any).setTab = set; (window as any).link = () => l
  return <main className="bg-gradient-to-br from-teal-200 to-orange-200 p-8" style={{ height: 420 }}><div id="box" className="flex w-[600px] flex-col gap-8"><GlassNavbar><GlassNavbarBrand href="#">W</GlassNavbarBrand><GlassNavbarLinks className="flex!">{['Trips', 'Places', 'Prices'].map((n) => <GlassNavbarLink key={n} href="#" current={n === l} onClick={(e) => { e.preventDefault(); link(n) }}>{n}</GlassNavbarLink>)}</GlassNavbarLinks></GlassNavbar><GlassTabs aria-label="Range" value={t} onValueChange={set} options={O} className="w-80" /></div></main> }
export function Names() { return <main className="flex flex-wrap gap-6 p-8">
  <GlassField><GlassFieldLabel>Size</GlassFieldLabel><GlassWheelPicker><GlassWheel options={['S', 'M']} /></GlassWheelPicker></GlassField>
  <GlassField><GlassFieldLabel>Day</GlassFieldLabel><GlassDatePicker /></GlassField>
  <GlassPopover><GlassPopoverTrigger>One</GlassPopoverTrigger><GlassPopoverContent aria-label="Filters"><GlassPopoverTitle>All filters</GlassPopoverTitle>a</GlassPopoverContent></GlassPopover>
  <GlassPopover><GlassPopoverTrigger>Two</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>All filters</GlassPopoverTitle>a</GlassPopoverContent></GlassPopover>
  <GlassPopover><GlassPopoverTrigger>Three</GlassPopoverTrigger><GlassPopoverContent>a</GlassPopoverContent></GlassPopover>
  <GlassMenu><GlassMenuTrigger>Four</GlassMenuTrigger><GlassMenuContent aria-label="Sorting"><GlassMenuItem>a</GlassMenuItem></GlassMenuContent></GlassMenu>
  <GlassDropdownMenu><GlassDropdownMenuTrigger>Five</GlassDropdownMenuTrigger><GlassDropdownMenuContent aria-label="Actions"><GlassDropdownMenuItem>a</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
</main> }
