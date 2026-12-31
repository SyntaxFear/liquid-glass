import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
const say = (...a: any[]) => { ((window as any).heard ??= []).push(a.join(' ')) }
const tabs = ['Home', 'Search', 'Me'].map((l) => ({ value: l, label: l, icon: <b>{l[0]}</b> }))
const Foot = () => <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center"><GlassTabBar items={tabs as any} aria-label="App" onValueChange={(v: any) => say('tab', v)} /></div>
// The sheet is shut by the page as it is done; the finger is still on the button.
export function Sheet() { const [open, set] = useState(false); return <div><GlassSheet open={open} onOpenChange={(o) => { say('sheet', o); set(o) }}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Lamp</GlassSheetTitle><GlassHoldButton variant="soft" className="w-full" onConfirm={() => { say('del'); set(false) }}>Hold to delete</GlassHoldButton></GlassSheetContent></GlassSheet><Foot /></div> }
export function Dialog() { const [open, set] = useState(false); return <div className="-m-4 h-[760px]"><div className="absolute inset-0 grid grid-cols-1">{Array.from({ length: 12 }, (_, i) => <button key={i} className="border-b text-left" onClick={() => say('row', i)}>Row {i}</button>)}</div><div className="relative p-4"><GlassDialog open={open} onOpenChange={(o) => { say('dialog', o); set(o) }}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Lamp</GlassDialogTitle><GlassHoldButton variant="soft" className="w-full" onConfirm={() => { say('del'); set(false) }}>Hold to delete</GlassHoldButton></GlassDialogContent></GlassDialog></div></div> }
// A list whose row goes as its button is done: the next row comes under the finger.
export function Rows() { const [a, set] = useState(['Rug', 'Lamp', 'Vase', 'Cup']); return <GlassPanel className="p-2">{a.map((x) => <div key={x} className="flex h-14 items-center justify-between px-3"><span>{x}</span><GlassHoldButton variant="soft" size="sm" onConfirm={() => { say('del', x); set((b) => b.filter((y) => y !== x)) }}>Hold to delete</GlassHoldButton></div>)}<GlassButton onClick={() => say('all')}>Restore all</GlassButton></GlassPanel> }
// The last thing of a page: it is done, and another page is there.
export function Route() { const [there, set] = useState(false); return there ? <div className="grid gap-2">{Array.from({ length: 8 }, (_, i) => <GlassButton key={i} className="w-full" onClick={() => say('pressed', i)}>{`Project ${i}`}</GlassButton>)}</div> : <div className="grid gap-4"><p>Project 3</p><p>Text</p><GlassHoldButton className="w-full" onConfirm={() => { say('del'); set(true) }}>Hold to delete</GlassHoldButton></div> }
