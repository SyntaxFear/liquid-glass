import { useState } from 'react'
import { Dialog as RD, DropdownMenu as RM, Select as RS, Popover as RP, AlertDialog as RA, Tooltip as RT } from 'radix-ui'
import { Drawer } from 'vaul'
import { Dialog as HD, DialogPanel, DialogTitle, Listbox, ListboxButton, ListboxOptions, ListboxOption } from '@headlessui/react'
import Modal from 'react-modal'
import RSel from 'react-select'
import { DayPicker } from 'react-day-picker'
import { Command } from 'cmdk'
import { Toaster, toast } from 'sonner'
import { Dialog as BD } from '@base-ui/react/dialog'
import { Select as BS } from '@base-ui/react/select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

const W: any = window
const o = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }]
const Ground = ({ children }: any) => <div className="relative isolate min-h-[1400px] bg-[#cfe6f5] p-6 dark:bg-[#12324a]"><span aria-hidden className="absolute top-10 left-40 -z-10 size-72 rounded-full bg-[#3f8f7a]" /><div className="flex flex-wrap gap-3">{children}</div></div>
const box = 'fixed top-10 left-1/2 z-50 w-[420px] -translate-x-1/2 rounded-2xl bg-white p-6 text-neutral-900 dark:bg-neutral-900 dark:text-white'

/** Kit fields as they stand in somebody else's dialog. */
function Fields() {
  const [v, set] = useState<any>({ sel: 'a', combo: null, multi: [], date: null, time: null, phone: '', menu: null, drop: null, pop: 0 }); W.v = v
  const on = (k: string) => (x: any) => set((s: any) => ({ ...s, [k]: x }))
  return (
    <div className="flex flex-col gap-3">
      <GlassSelect label="sel" options={o} value={v.sel} onValueChange={on('sel')} />
      <GlassCombobox aria-label="combo" options={o} value={v.combo} onValueChange={on('combo')} />
      <GlassMultiSelect aria-label="multi" options={o} value={v.multi} onValueChange={on('multi')} />
      <GlassDatePicker aria-label="date" value={v.date} onValueChange={on('date')} />
      <GlassTimePicker aria-label="time" value={v.time} onValueChange={on('time')} />
      <GlassPhoneInput aria-label="phone" value={v.phone} onValueChange={on('phone')} />
      <GlassDropdownMenu><GlassDropdownMenuTrigger>drop</GlassDropdownMenuTrigger><GlassDropdownMenuContent>{o.map((x) => <GlassDropdownMenuItem key={x.value} onSelect={() => on('drop')(x.value)}>{x.label}</GlassDropdownMenuItem>)}</GlassDropdownMenuContent></GlassDropdownMenu>
      <GlassMenu><GlassMenuTrigger>menu</GlassMenuTrigger><GlassMenuContent>{o.map((x) => <GlassMenuItem key={x.value} onSelect={() => on('menu')(x.value)}>{x.label}</GlassMenuItem>)}</GlassMenuContent></GlassMenu>
      <GlassPopover><GlassPopoverTrigger>pop</GlassPopoverTrigger><GlassPopoverContent aria-label="p"><GlassInput aria-label="inpop" /><GlassButton onClick={() => on('pop')(1)}>In pop</GlassButton></GlassPopoverContent></GlassPopover>
    </div>
  )
}
export function KitInRadix() { return <Ground><RD.Root><RD.Trigger>open</RD.Trigger><RD.Portal><RD.Overlay className="fixed inset-0 z-50 bg-black/50" /><RD.Content data-host="" className={box}><RD.Title>Host</RD.Title><RD.Description>d</RD.Description><Fields /></RD.Content></RD.Portal></RD.Root></Ground> }
export function KitInVaul() { return <Ground><Drawer.Root><Drawer.Trigger>open</Drawer.Trigger><Drawer.Portal><Drawer.Overlay className="fixed inset-0 z-50 bg-black/50" /><Drawer.Content data-host="" className="fixed inset-x-0 bottom-0 z-50 bg-white p-6 text-neutral-900"><Drawer.Title>Host</Drawer.Title><Drawer.Description>d</Drawer.Description><Fields /></Drawer.Content></Drawer.Portal></Drawer.Root></Ground> }
export function KitInHeadless() { const [op, set] = useState(false); return <Ground><button onClick={() => set(true)}>open</button><HD open={op} onClose={() => set(false)} className="relative z-50"><div className="fixed inset-0 bg-black/50" /><DialogPanel data-host="" className={box}><DialogTitle>Host</DialogTitle><Fields /></DialogPanel></HD></Ground> }
export function KitInModal() { const [op, set] = useState(false); return <Ground><button onClick={() => set(true)}>open</button><Modal ariaHideApp={false} isOpen={op} onRequestClose={() => set(false)} style={{ overlay: { zIndex: 50 } }}><div data-host=""><Fields /></div></Modal></Ground> }
export function KitInBase() { return <Ground><BD.Root><BD.Trigger>open</BD.Trigger><BD.Portal><BD.Backdrop className="fixed inset-0 z-50 bg-black/50" /><BD.Popup data-host="" className={box}><BD.Title>Host</BD.Title><Fields /></BD.Popup></BD.Portal></BD.Root></Ground> }

/** Somebody else's fields in the kit's dialog, sheet, popover. z-index as shadcn's own files have it: z-50. */
function Others() {
  const [v, set] = useState<any>({}); W.o = v
  const on = (k: string) => (x: any) => set((s: any) => ({ ...s, [k]: x }))
  const pane = 'z-50 min-w-40 rounded-xl border bg-white p-1 text-neutral-900 shadow-lg'
  return (
    <div className="flex flex-col items-start gap-3">
      <RS.Root onValueChange={on('rs')}><RS.Trigger className="border px-2" aria-label="rs"><RS.Value placeholder="radix select" /></RS.Trigger><RS.Portal><RS.Content position="popper" className={pane}><RS.Viewport>{o.map((x) => <RS.Item key={x.value} value={x.value}><RS.ItemText>{x.label}</RS.ItemText></RS.Item>)}</RS.Viewport></RS.Content></RS.Portal></RS.Root>
      <RM.Root><RM.Trigger className="border px-2">rm</RM.Trigger><RM.Portal><RM.Content className={pane}>{o.map((x) => <RM.Item key={x.value} onSelect={() => on('rm')(x.value)}>{x.label}</RM.Item>)}</RM.Content></RM.Portal></RM.Root>
      <RP.Root><RP.Trigger className="border px-2">rp</RP.Trigger><RP.Portal><RP.Content className={pane}><Command><Command.Input placeholder="cmdk" /><Command.List>{o.map((x) => <Command.Item key={x.value} onSelect={on('cmdk')}>{x.label}</Command.Item>)}</Command.List></Command></RP.Content></RP.Portal></RP.Root>
      <RP.Root><RP.Trigger className="border px-2">rday</RP.Trigger><RP.Portal><RP.Content className={pane}><DayPicker mode="single" onSelect={(d: any) => on('day')(String(d))} /></RP.Content></RP.Portal></RP.Root>
      <div className="w-60 text-neutral-900"><RSel inputId="rsel" aria-label="rsel" options={o} onChange={(x: any) => on('rsel')(x.value)} menuPortalTarget={document.body} styles={{ menuPortal: (b) => ({ ...b, zIndex: 9999 }) }} /></div>
      <Listbox onChange={(x: any) => on('hl')(x)}><ListboxButton className="border px-2">hl</ListboxButton><ListboxOptions anchor="bottom start" className={pane}>{o.map((x) => <ListboxOption key={x.value} value={x.value}>{x.label}</ListboxOption>)}</ListboxOptions></Listbox>
      <BS.Root items={o as any} onValueChange={on('bs')}><BS.Trigger className="border px-2" aria-label="bs"><BS.Value /></BS.Trigger><BS.Portal><BS.Positioner className="z-50"><BS.Popup className={pane}>{o.map((x) => <BS.Item key={x.value} value={x.value}><BS.ItemText>{x.label}</BS.ItemText></BS.Item>)}</BS.Popup></BS.Positioner></BS.Portal></BS.Root>
      <RA.Root><RA.Trigger className="border px-2">ra</RA.Trigger><RA.Portal><RA.Overlay className="fixed inset-0 z-50 bg-black/50" /><RA.Content className={box}><RA.Title>Sure?</RA.Title><RA.Description>d</RA.Description><RA.Cancel>No</RA.Cancel><RA.Action onClick={() => on('ra')(1)}>Yes</RA.Action></RA.Content></RA.Portal></RA.Root>
      <button className="border px-2" onClick={() => toast('Saved', { action: { label: 'Undo', onClick: () => on('undo')(1) } })}>say</button>
    </div>
  )
}
export function InDialog() { return <Ground><GlassDialog><GlassDialogTrigger>open</GlassDialogTrigger><GlassDialogContent><div data-host="" /><GlassDialogTitle>Kit</GlassDialogTitle><Others /><GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog><Toaster /></Ground> }
export function InSheet() { return <Ground><GlassSheet><GlassSheetTrigger>open</GlassSheetTrigger><GlassSheetContent><div data-host="" /><GlassSheetTitle>Kit</GlassSheetTitle><Others /></GlassSheetContent></GlassSheet><Toaster /></Ground> }
export function InPopover() { return <Ground><GlassPopover><GlassPopoverTrigger>open</GlassPopoverTrigger><GlassPopoverContent aria-label="k"><div data-host="" /><Others /></GlassPopoverContent></GlassPopover><Toaster /></Ground> }
/** a menu row that opens the other's dialog */
export function MenuToRadix() {
  const [op, set] = useState(false), [kit, setKit] = useState(false)
  return <Ground>
    <GlassDropdownMenu><GlassDropdownMenuTrigger>drop</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={() => set(true)}>Edit</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
    <RM.Root><RM.Trigger>rm</RM.Trigger><RM.Portal><RM.Content className="z-50 bg-white p-2 text-neutral-900"><RM.Item onSelect={() => setKit(true)}>Edit kit</RM.Item></RM.Content></RM.Portal></RM.Root>
    <RT.Provider><RT.Root><RT.Trigger asChild><GlassButton onClick={() => { W.n = (W.n ?? 0) + 1 }}>tip</GlassButton></RT.Trigger><RT.Portal><RT.Content className="bg-black p-1 text-white">Hint</RT.Content></RT.Portal></RT.Root></RT.Provider>
    <RD.Root><RD.Trigger asChild><GlassButton>as trigger</GlassButton></RD.Trigger><RD.Portal><RD.Content className={box}><RD.Title>Trig</RD.Title><RD.Description>d</RD.Description><RD.Close asChild><GlassButton>shut</GlassButton></RD.Close></RD.Content></RD.Portal></RD.Root>
    <RD.Root open={op} onOpenChange={set}><RD.Portal><RD.Overlay className="fixed inset-0 z-50 bg-black/50" /><RD.Content className={box}><RD.Title>Host</RD.Title><RD.Description>d</RD.Description><GlassInput aria-label="name" defaultValue="Mina" /><RD.Close>shut</RD.Close></RD.Content></RD.Portal></RD.Root>
    <GlassDialog open={kit} onOpenChange={setKit}><GlassDialogContent><GlassDialogTitle>Kit</GlassDialogTitle><GlassInput aria-label="name" defaultValue="Mina" /><GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <button onClick={() => { W.m = (W.m ?? 0) + 1 }}>free</button>
  </Ground>
}
import { GlassToaster, toast as gtoast } from '@/components/liquid-glass/glass-toast'
export function ToastOverRadix() { return <Ground><GlassToaster /><RD.Root><RD.Trigger>open</RD.Trigger><RD.Portal><RD.Overlay className="fixed inset-0 z-50 bg-black/50" /><RD.Content data-host="" className={box}><RD.Title>Host</RD.Title><RD.Description>d</RD.Description><button onClick={() => gtoast('Archived', { action: { label: 'Undo', onAction: () => { W.undo = 1 } } } as any)}>say</button></RD.Content></RD.Portal></RD.Root></Ground> }
