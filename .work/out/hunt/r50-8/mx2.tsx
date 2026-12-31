'use client'
import { useRef, useState } from 'react'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { createConfirm, createDialogController, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { createDrawerController, GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTooltip, GlassTooltipContent, GlassTooltipShortcut, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassSidebar, GlassSidebarContent, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarMenuSub, GlassSidebarMenuSubButton, GlassSidebarMenuSubItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
const w = globalThis as any; w.said = []; const say = (k: string) => (v?: any) => void w.said.push(k + ':' + JSON.stringify(v)); w.toast = toast
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export const Fields = () => { const [v, set] = useState<string | null>(null); const tries = useRef(0)
  return <main className="flex w-96 flex-col gap-5 p-6"><GlassButton onClick={async () => { say('go')(); await wait(500) }}>Send</GlassButton><GlassButton asChild><a href="#there">Read</a></GlassButton><GlassSoftButton disabled onClick={say('soft')}>Off</GlassSoftButton>
  <GlassInput aria-label="City name" onValueChange={(t: string, d: any) => { if (/\d/.test(t)) return d.cancel(); say('in')(t + '/' + d.reason) }} />
  <GlassSelect label="Fruit" search="Find fruit" value={v} onValueChange={(x) => { say('sel')(x); set(x) }} options={[{ value: 'a', label: 'Äpfel', group: 'Trees' }, { value: 'b', label: 'Birne', group: 'Trees' }, { value: 'c', label: 'Erdbeere', group: 'Ground' }]} empty="Nothing here" />
  <GlassCombobox aria-label="Server" onValueChange={say('srv')} loadOptions={async (q, s) => { await wait(200); if (tries.current++ < 1) throw new Error('x'); return ['Nino', 'Nika'].filter((n) => n.toLowerCase().includes(q.toLowerCase())).map((n) => ({ value: n, label: n })) }} />
  <GlassCombobox aria-label="Tag" allowCustom onValueChange={say('tag')} options={[{ value: 'red', label: 'Red' }]} />
  <Switch label="Refused" checked={false} onChange={say('sw')} /><Switch label="Own" /><Checkbox label="Own box" checked={false} />
  <RadioGroup ariaLabel="Way" onChange={say('rad')} value="x" options={[{ value: 'x', label: 'X' }, { value: 'y', label: 'Y', disabled: true }, { value: 'z', label: 'Z' }]} />
  <RangeSlider label="Vol" value={60} step={10} format={{ style: 'percent' }} />
  <GlassDatePicker aria-label="When" withTime min="2027-01-10" max="2027-01-20T18:00" unavailable={['2027-01-12']} onValueChange={say('date')} today="2027-01-11" /></main> }
const ask = createConfirm(); const dlg = createDialogController(); const drw = createDrawerController(); w.ask = ask; w.dlg = dlg; w.drw = drw
export const Over = () => <main className="flex flex-wrap gap-4 p-6"><GlassToaster gather={false} /><GlassMenu><GlassMenuTrigger aria-label="More">…</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => dlg.open().then(say('dlg') as any)}>Rename…</GlassMenuItem></GlassMenuContent></GlassMenu>
  <GlassDialog controller={dlg} onOpenChange={(o: boolean, d: any) => say('d')([o, d.reason, d.returnValue])}><GlassDialogContent><GlassDialogTitle>Rename</GlassDialogTitle><form method="dialog"><input name="n" required defaultValue="Board" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose type="submit" value="ok" variant="solid">Save</GlassDialogClose></GlassDialogFooter></form></GlassDialogContent></GlassDialog>
  <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Sure?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Yes</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  <GlassSheet snapPoints={[0.4, 0.9]} onSnapPointChange={(s: any) => say('snap')(s)} onOpenChange={(o: boolean, d: any) => say('sheet')([o, d.reason])}><GlassSheetTrigger>Filters</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Filters</GlassSheetTitle><GlassSheetBody>{Array.from({ length: 30 }, (_, i) => <p key={i} className="h-10">Row {i}</p>)}</GlassSheetBody><GlassSheetFooter><GlassSheetClose action={async () => { await wait(500) }}>Slow</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
  <GlassSheet controller={drw} side="right"><GlassSheetContent><GlassSheetTitle>Row</GlassSheetTitle></GlassSheetContent></GlassSheet>
  <GlassTooltip shortcut="mod+k" type="label"><GlassTooltipTrigger asChild><GlassButton aria-label="Search">S</GlassButton></GlassTooltipTrigger><GlassTooltipContent>Search <GlassTooltipShortcut /></GlassTooltipContent></GlassTooltip>
  <GlassTooltip toggleable><GlassTooltipTrigger asChild><GlassButton aria-label="Info">i</GlassButton></GlassTooltipTrigger><GlassTooltipContent>About this</GlassTooltipContent></GlassTooltip>
  <form data-f=""><GlassTabs aria-label="Range" name="range" value="week" onValueChange={say('tab')} options={['day', 'week', 'month'].map((x) => ({ value: x, label: x }))} /></form></main>
export const Site = () => { const [p, go] = useState('Stays'); return <><GlassNavbar><GlassNavbarBrand href="#home">Wayfare</GlassNavbarBrand><GlassNavbarLinks>{['Stays', 'Trips', 'Journal'].map((s) => <GlassNavbarLink key={s} href={'#' + s} current={p === s} onClick={() => go(s)}>{s}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction variant="solid" asChild><a href="#book">Book</a></GlassNavbarAction></GlassNavbarActions></GlassNavbar><main id="main" className="h-[2400px] p-4"><button>In page</button></main></> }
export const Side = () => { const [p, go] = useState('Bills'); return <GlassSidebarProvider><GlassSidebar><GlassSidebarContent aria-label="App"><GlassSidebarGroup collapsible><GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>{['Bills', 'Mail'].map((s) => <GlassSidebarMenuItem key={s}><GlassSidebarMenuButton href={'#' + s} current={p === s} onClick={() => go(s)}><svg width="20" height="20"><circle r="8" cx="10" cy="10" /></svg> {s}</GlassSidebarMenuButton><GlassSidebarMenuBadge>{3}</GlassSidebarMenuBadge></GlassSidebarMenuItem>)}<GlassSidebarMenuItem collapsible><GlassSidebarMenuButton><svg width="20" height="20" /> Team</GlassSidebarMenuButton><GlassSidebarMenuSub><GlassSidebarMenuSubItem><GlassSidebarMenuSubButton href="#people" onClick={() => go('People')} current={p === 'People'}>People</GlassSidebarMenuSubButton></GlassSidebarMenuSubItem></GlassSidebarMenuSub></GlassSidebarMenuItem></GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent><GlassSidebarRail /></GlassSidebar><GlassSidebarInset><GlassSidebarTrigger /><h1>{p}</h1></GlassSidebarInset></GlassSidebarProvider> }
