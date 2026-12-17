// @ts-nocheck
import * as React from 'react'
import { flushSync } from 'react-dom'
import { THINGS } from './things'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogClose, GlassDialogFooter } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent, GlassSheetTitle, GlassSheetClose, GlassSheetFooter } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle, GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
export function Nest() {
  const [at, set] = React.useState(null)
  React.useEffect(() => { window.show = (n) => flushSync(() => set(n)); window.names = THINGS.map((t) => t[0]) }, [])
  const el = THINGS.find((t) => t[0] === at)?.[1]
  return <main style={{ padding: 40 }}><button id="first">Page first</button>{at && <GlassSheet key={at}>
    <GlassSheetTrigger id="t1">Open sheet</GlassSheetTrigger>
    <GlassSheetContent id="sheet"><GlassSheetTitle>The sheet</GlassSheetTitle>
      <GlassDialog><GlassDialogTrigger id="t2">Open dialog</GlassDialogTrigger>
        <GlassDialogContent id="dlg"><GlassDialogTitle>The dialog</GlassDialogTitle><GlassDialogDescription>Some words.</GlassDialogDescription>
          <GlassSoftButton id="before">Before</GlassSoftButton>
          <div id="thing" className="relative w-full">{el}</div>
          <GlassDialogFooter><GlassDialogClose id="after">Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheetFooter><GlassSheetClose>Close</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>}</main>
}

const inner = {
  popover: (el) => <GlassPopover><GlassPopoverTrigger id="t2">Open dialog</GlassPopoverTrigger><GlassPopoverContent id="dlg" className="w-96"><GlassPopoverTitle>The popover</GlassPopoverTitle><GlassSoftButton id="before">Before</GlassSoftButton><div id="thing" className="relative w-full">{el}</div><GlassPopoverClose id="after">Cancel</GlassPopoverClose></GlassPopoverContent></GlassPopover>,
  side: (el) => <GlassSheet side="right"><GlassSheetTrigger id="t2">Open dialog</GlassSheetTrigger><GlassSheetContent id="dlg"><GlassSheetTitle>The side</GlassSheetTitle><GlassSoftButton id="before">Before</GlassSoftButton><div id="thing" className="relative w-full">{el}</div><GlassSheetClose id="after">Cancel</GlassSheetClose></GlassSheetContent></GlassSheet>,
}
export function Nest2() {
  const [at, set] = React.useState(null)
  React.useEffect(() => { window.show = (n) => flushSync(() => set(n)); window.names = THINGS.map((t) => t[0]) }, [])
  const el = THINGS.find((t) => t[0] === at)?.[1], box = new URLSearchParams(location.search).get('at')
  return <main style={{ padding: 40 }}><button id="first">Page first</button>{at && <GlassDialog key={at}><GlassDialogTrigger id="t1">Open sheet</GlassDialogTrigger><GlassDialogContent id="sheet"><GlassDialogTitle>Outer</GlassDialogTitle>{inner[box](el)}<GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>}</main>
}
