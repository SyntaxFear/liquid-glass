// @ts-nocheck
import * as React from 'react'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const O = [{ value: 'a', label: 'Lisbon' }, { value: 'b', label: 'Oslo' }]
const Body = () => <div className="flex flex-col gap-4"><GlassField><GlassFieldLabel>Name</GlassFieldLabel><GlassInput placeholder="you@example.com" /></GlassField><GlassSelect aria-label="C" options={O} placeholder="Choose a city" /><GlassField><GlassFieldLabel>Company</GlassFieldLabel><GlassInput placeholder="Tide" /></GlassField><GlassButton>Save</GlassButton></div>
const Text = () => <div className="absolute inset-0 -z-10 p-8 text-lg leading-8">{Array.from({ length: 18 }, (_, i) => <p key={i} className={i % 5 ? '' : 'font-bold text-blue-600'}>The ferry leaves at nine from the old pier, and comes back at six. Bring water and a coat.</p>)}</div>
const P = () => <GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>Settings</GlassPopoverTitle><Body /></GlassPopoverContent></GlassPopover>
const S = () => <GlassSheet side="right"><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Settings</GlassSheetTitle><Body /></GlassSheetContent></GlassSheet>
const D = () => <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><Body /></GlassDialogContent></GlassDialog>
export function Stale() { const [w, g] = new URLSearchParams(location.search).get('at').split(':'); const W = { P, S, D }[w]; return <main className="relative isolate min-h-screen bg-white p-8 text-neutral-900 dark:bg-neutral-950 dark:text-white">{g === 'text' && <Text />}<div className="flex justify-center pt-24"><W /></div></main> }
