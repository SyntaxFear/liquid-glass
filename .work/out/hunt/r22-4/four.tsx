import { useState } from 'react'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
const w = globalThis as any
const say = (x: string) => (w.said = [...(w.said ?? []), x])
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export function HoldDialog() {
  const [open, setOpen] = useState(false)
  return <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Delete project</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Delete it?</GlassDialogTitle><GlassHoldButton variant="soft" duration={500} onConfirm={() => { say('deleted'); setOpen(false) }}>Hold to delete</GlassHoldButton></GlassDialogContent></GlassDialog>
}
export function HoldSheet() {
  const [open, setOpen] = useState(false)
  return <GlassSheet open={open} onOpenChange={setOpen}><GlassSheetTrigger>Delete project</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Delete it?</GlassSheetTitle><GlassHoldButton variant="soft" duration={500} onConfirm={async () => { say('deleted'); await wait(200); setOpen(false) }}>Hold to delete</GlassHoldButton></GlassSheetContent></GlassSheet>
}
export function HoldPopover() {
  const [open, setOpen] = useState(false)
  return <GlassPopover open={open} onOpenChange={setOpen}><GlassPopoverTrigger>Delete project</GlassPopoverTrigger><GlassPopoverContent><GlassHoldButton variant="soft" duration={500} onConfirm={() => { say('deleted'); setOpen(false) }}>Hold to delete</GlassHoldButton></GlassPopoverContent></GlassPopover>
}
/** Holding turns one button into another. */
export function HoldSwap() {
  const [on, setOn] = useState(true)
  return on ? <GlassHoldButton duration={400} onConfirm={() => { say('stopped'); setOn(false) }}>Hold to stop</GlassHoldButton> : <button onClick={() => { say('started'); setOn(true) }} className="h-10">Start</button>
}
export function Posts() {
  const [posts, setPosts] = useState([{ id: 1, likes: 9, liked: false }, { id: 2, likes: 1283, liked: true }])
  return <div className="flex flex-col gap-2">{posts.map((p) => <div key={p.id} className="flex gap-2"><GlassLikeButton label={'Like ' + p.id} count={p.likes} pressed={p.liked} onPressedChange={async (liked) => { await wait(80); setPosts((all) => all.map((x) => (x.id === p.id ? { ...x, liked, likes: x.likes + (liked ? 1 : -1) } : x))) }} />
    <GlassLikeButton label={'Own ' + p.id} count={p.likes} defaultPressed={p.liked} onPressedChange={async () => { await wait(300); if (p.id === 2) throw new Error('expected') }} />
    <GlassFollowButton aria-label={'Follow ' + p.id} onPressedChange={async () => { await wait(300); if (p.id === 2) throw new Error('expected') }} /></div>)}</div>
}
export function Themes() { return <div className="flex flex-wrap gap-2"><GlassThemeSwitcher /><GlassThemeSwitcher compact /><GlassThemeSwitcher options={['light', 'dark']} showLabel /><p className="dark:text-white">Words</p></div> }
export function Files() {
  return <div className="flex flex-wrap gap-2"><GlassDownloadButton href="/files/map.pdf" /><GlassDownloadButton label="Get missing" href="/files/none.pdf" /><GlassDownloadButton label="Make" filename="Film.txt" onDownload={async ({ signal, progress }) => { for (let i = 0; i <= 10; i++) { await wait(100); signal.throwIfAborted(); progress(i / 10) } return new Blob(['x']) }} /></div>
}
export function Tips() {
  const list = [['like', <GlassLikeButton />], ['follow', <GlassFollowButton iconOnly />], ['hold', <GlassHoldButton iconOnly icon="x" onConfirm={() => {}}>Hold to delete</GlassHoldButton>], ['down', <GlassDownloadButton iconOnly />], ['theme', <GlassThemeSwitcher compact />], ['bell', <GlassNotificationBell />], ['apps', <GlassAppSwitcher apps={[]} />], ['user', <GlassUserMenu user={null} />], ['radial', <GlassRadialMenu label="r" items={[]} />]] as const
  return <div className="flex gap-3 pt-20">{list.map(([n, el]) => <span key={n} data-t={n}><GlassTooltip><GlassTooltipTrigger asChild>{el}</GlassTooltipTrigger><GlassTooltipContent>{'tip ' + n}</GlassTooltipContent></GlassTooltip></span>)}</div>
}
export function Long() {
  const [n, setN] = useState(60); w.setN = setN
  return <><main><a href="#a">first</a>{Array.from({ length: n }, (_, i) => <p key={i} className="h-16">Line {i}</p>)}</main><GlassBackToTop showProgress /></>
}
