import { createContext, useContext, useState } from 'react'
import { Select as RS, DropdownMenu as RM, Popover as RP } from 'radix-ui'
import RSel from 'react-select'
import { Toaster, toast } from 'sonner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const W: any = window
const Ground = ({ children }: any) => <div className="relative isolate min-h-screen bg-[#cfe6f5] p-6 dark:bg-[#12324a]"><span aria-hidden className="absolute top-10 left-40 -z-10 size-72 rounded-full bg-[#3f8f7a]" />{children}</div>
const o = [{ value: 'a', label: 'Viewer' }, { value: 'b', label: 'Editor' }, { value: 'c', label: 'Admin' }]
const pane = 'z-50 min-w-40 overflow-hidden rounded-xl border bg-white p-1 text-neutral-900 shadow-lg'
/** shadcn's own select.tsx, shortened */
const Pick = ({ container }: any) => <RS.Root onValueChange={(v) => { W.role = v }}><RS.Trigger aria-label="Role" className="flex h-9 w-full items-center justify-between rounded-md border border-current/20 px-3 text-sm"><RS.Value placeholder="Select a role" /></RS.Trigger><RS.Portal container={container}><RS.Content position="popper" className={pane}><RS.Viewport>{o.map((x) => <RS.Item key={x.value} value={x.value} className="rounded px-2 py-1 data-highlighted:bg-neutral-100"><RS.ItemText>{x.label}</RS.ItemText></RS.Item>)}</RS.Viewport></RS.Content></RS.Portal></RS.Root>
const Drop = ({ container }: any) => <RM.Root><RM.Trigger className="mt-3 rounded-md border border-current/20 px-3 py-1 text-sm">More</RM.Trigger><RM.Portal container={container}><RM.Content className={pane}><RM.Item onSelect={() => { W.did = 1 }}>Copy link</RM.Item></RM.Content></RM.Portal></RM.Root>
const Rs = ({ container }: any) => <div className="mt-3 text-neutral-900"><RSel aria-label="rsel" options={o} onChange={(x: any) => { W.rs = x.value }} menuPortalTarget={container ?? document.body} /></div>
const Inside = ({ c }: any) => <><Pick container={c} /><Drop container={c} /><Rs container={c} /><GlassButton className="mt-3" onClick={() => toast('Link copied')}>Copy</GlassButton></>
export function Plain() { return <Ground><Toaster /><GlassDialog><GlassDialogTrigger>Invite</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Invite a teammate</GlassDialogTitle><GlassDialogDescription>They get an email.</GlassDialogDescription><Inside /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></Ground> }
export function PlainSheet() { return <Ground><Toaster /><GlassSheet><GlassSheetTrigger>Invite</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Invite a teammate</GlassSheetTitle><Inside /></GlassSheetContent></GlassSheet></Ground> }
/** the repair: the portal goes into the dialog's own content */
export function Into() { const [el, setEl] = useState<any>(null); return <Ground><GlassDialog><GlassDialogTrigger>Invite</GlassDialogTrigger><GlassDialogContent ref={setEl}><GlassDialogTitle>Invite a teammate</GlassDialogTitle><GlassDialogDescription>They get an email.</GlassDialogDescription><Inside c={el} /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></Ground> }
export function IntoSheet() { const [el, setEl] = useState<any>(null); return <Ground><GlassSheet><GlassSheetTrigger>Invite</GlassSheetTrigger><GlassSheetContent ref={setEl}><GlassSheetTitle>Invite a teammate</GlassSheetTitle><Inside c={el} /></GlassSheetContent></GlassSheet></Ground> }
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
export function PlainPopover() { return <Ground><GlassPopover><GlassPopoverTrigger>Invite</GlassPopoverTrigger><GlassPopoverContent aria-label="Invite"><Pick /></GlassPopoverContent></GlassPopover></Ground> }
export function IntoPopover() { const [el, setEl] = useState<any>(null); return <Ground><GlassPopover><GlassPopoverTrigger>Invite</GlassPopoverTrigger><GlassPopoverContent aria-label="Invite"><div ref={setEl} /><Pick container={el} /></GlassPopoverContent></GlassPopover></Ground> }
