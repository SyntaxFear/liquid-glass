import { useEffect, useState } from 'react'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const words = Array.from({ length: 30 }, (_, i) => <p key={i} className="pb-4">{i + 1}. A station warns once when the wind goes over its number and once when it is under it again.</p>)
const Rules = () => { const [on, set] = useState(false); useEffect(() => { const t = setTimeout(() => set(true), 1000); return () => clearTimeout(t) }, []); return <div>{on ? words : <p>Loading</p>}</div> }
const LateForm = () => { const [on, set] = useState(false); useEffect(() => { const t = setTimeout(() => set(true), 1000); return () => clearTimeout(t) }, []); return <div>{on ? <>{words}<GlassField><GlassFieldLabel>Your name</GlassFieldLabel><GlassInput /></GlassField></> : words.slice(0, 20)}</div> }
const Off = () => { const [off, set] = useState(false); return <div>{words}<GlassButton disabled={off} onClick={() => set(true)}>Last</GlassButton></div> }
const mk = (C: any, side?: any, foot = true) => () => <><GlassSheet side={side}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Rules</GlassSheetTitle><GlassSheetBody><C /></GlassSheetBody>{foot && <GlassSheetFooter><GlassSheetClose>No</GlassSheetClose></GlassSheetFooter>}</GlassSheetContent></GlassSheet></>
export const Side = mk(Rules, 'right'), Bottom = mk(Rules), SideForm = mk(LateForm, 'right'), LastOff = mk(Off, 'right'), Plain = mk(() => <div>{words}</div>)
export const Nested = () => <GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Outer</GlassSheetTitle><GlassSheetBody>{words}<GlassSheet side="right"><GlassSheetTrigger>More</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Inner</GlassSheetTitle><GlassSheetBody>{words}</GlassSheetBody></GlassSheetContent></GlassSheet></GlassSheetBody></GlassSheetContent></GlassSheet>
const long = Array(90).fill('A station warns once when the wind goes over its number.').join(' ')
export const SheetDesc = () => <GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Rules</GlassSheetTitle><GlassSheetDescription>{long}{long}</GlassSheetDescription><GlassField><GlassFieldLabel>Your name</GlassFieldLabel><GlassInput /></GlassField></GlassSheetContent></GlassSheet>
export const Talk = () => <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Rules</GlassDialogTitle><GlassDialogDescription>{long}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
export const Pop = () => <GlassPopconfirm title="Sure?" confirmLabel="Yes" description={long} onConfirm={async () => { throw new Error(long) }}>Open</GlassPopconfirm>
