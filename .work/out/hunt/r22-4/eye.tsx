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
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const G = <Glyph name="check" />
export function All() {
  return <div className="flex w-[860px] flex-col gap-4">
    <div className="flex items-center gap-2"><GlassButton>Button</GlassButton><GlassLikeButton count={1283} defaultPressed /><GlassLikeButton /><GlassFollowButton /><GlassFollowButton defaultPressed /><GlassHoldButton onConfirm={() => {}}>Hold to delete</GlassHoldButton><GlassDownloadButton /><GlassToggle>Mute</GlassToggle></div>
    <div className="flex items-center gap-2"><GlassAppSwitcher apps={[]} /><GlassWorkspaceSwitcher workspaces={[{ value: 'a', name: 'Harbour' }]} /><GlassUserMenu user={{ name: 'Ana Beridze', email: 'ana@example.com' }} details /><GlassUserMenu user={{ name: 'Ana Beridze' }} /><GlassNotificationBell defaultItems={[{ id: 'a', title: 'x' }]} /><GlassThemeSwitcher value="light" /><GlassThemeSwitcher value="light" compact /><GlassRadialMenu label="r" size="md" items={[{ label: 'a', icon: G }]} /></div>
    <GlassBrowserTabs aria-label="t" defaultItems={[{ value: 'a', label: 'Trip to Lisbon' }, { value: 'b', label: 'Map', unsaved: true }]} onAdd={() => {}} />
    <div className="flex gap-4"><GlassDock aria-label="d"><GlassDockItem label="a" icon={G} badge={3} running /><GlassDockItem label="b" icon={G} color="#0a84ff" /><GlassDockItem label="c" icon={G} /></GlassDock><GlassDynamicIsland className="w-72" activities={[{ id: 'a', label: 'a', leading: G, trailing: '4:32', content: 'x' }, { id: 'b', label: 'b', leading: G, content: 'x' }]} /></div>
    <div className="flex items-start gap-4"><GlassControlCenter aria-label="c"><GlassControlGroup label="g"><GlassControlToggle label="a" icon={G} defaultPressed /><GlassControlToggle label="b" icon={G} /></GlassControlGroup><GlassControlSlider label="s" icon={G} defaultValue={60} /><GlassControlButton label="b" icon={G} /><GlassControlToggle columns={2} label="Focus" description="Until 6 pm" icon={G} /></GlassControlCenter><GlassNotificationCenter defaultItems={[{ id: 'a', title: 'Inès Moreau', description: 'The contract is signed.', group: 'Mail', time: Date.now() }, { id: 'b', title: 'Build', type: 'success', read: true }]} /></div>
  </div>
}
