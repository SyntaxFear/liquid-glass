import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarHeader, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogClose, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (...a: any[]) => ((window as any).heard ??= []).push(a.join(' '))
const APPS = [['mail', 'Mail', '#1e6ef4'], ['docs', 'Docs', '#168529'], ['plan', 'Plan', '#7c3aed'], ['draw', 'Draw', '#b45309'], ['count', 'Count', '#df2530']].map(([value, label, color]) => ({ value, label, color }))
/** A suite: apps, workspaces and the person in a sidebar (a drawer on a phone); each app has its own workspaces; a new one is made in a dialog, one with work begun asks first. */
export function Suite() {
  const [app, setApp] = useState('mail'), [all, setAll] = useState([{ value: 'harbour', name: 'Harbour', detail: '24 members' }, { value: 'studio', name: 'North Studio', detail: '6 members' }, { value: 'home', name: 'Personal', detail: 'Just you' }])
  const [ws, setWs] = useState('harbour'), [make, setMake] = useState(false), [name, setName] = useState(''), [draft, setDraft] = useState(''), [ask, setAsk] = useState<null | ((yes: boolean) => void)>(null)
  const go = async (v: string) => { say('ask', v); if (draft && !(await new Promise<boolean>((done) => setAsk(() => done)))) return; setDraft(''); await new Promise((r) => setTimeout(r, 500)); say('in', v); setWs(v) }
  const answer = (yes: boolean) => { ask?.(yes); setAsk(null) }
  return <GlassSidebarProvider storageKey="suite" className="h-[40rem] w-full overflow-hidden">
    <GlassSidebar className="w-64"><GlassSidebarHeader><div className="flex items-center gap-2"><GlassAppSwitcher variant="plain" align="start" apps={APPS} value={app} onValueChange={(v) => { say('app', v); setApp(v) }} /><GlassWorkspaceSwitcher variant="plain" className="min-w-0 flex-1" workspaces={all} value={ws} onValueChange={go} onAdd={() => setMake(true)} /></div></GlassSidebarHeader>
      <GlassSidebarContent aria-label="Suite"><GlassSidebarMenu>{['Inbox', 'Sent'].map((n) => <GlassSidebarMenuItem key={n}><GlassSidebarMenuButton current={n === 'Inbox'}>{n}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent>
      <GlassSidebarFooter><GlassUserMenu user={{ name: 'Ines Duarte', email: 'ines@harbour.example' }} details variant="plain"><GlassMenuItem onSelect={() => { setAll((a) => a.filter((w) => w.value !== ws)); setWs('home') }}>Leave this workspace</GlassMenuItem></GlassUserMenu></GlassSidebarFooter></GlassSidebar>
    <GlassSidebarInset><div className="flex flex-col gap-4 p-4"><GlassSidebarTrigger /><h1 data-at>{app} of {ws}</h1><GlassInput aria-label="Draft" value={draft} onChange={(e: any) => setDraft(e.target.value)} />
      <GlassContextMenu><GlassContextMenuTrigger><div className="h-20 bg-black/5">Right click</div></GlassContextMenuTrigger><GlassContextMenuContent>{APPS.map((a) => <GlassMenuItem key={a.value} onSelect={() => setApp(a.value)}>{a.label}</GlassMenuItem>)}</GlassContextMenuContent></GlassContextMenu></div></GlassSidebarInset>
    <GlassDialog open={make} onOpenChange={setMake}><GlassDialogContent><GlassDialogTitle>New workspace</GlassDialogTitle><form onSubmit={(e) => { e.preventDefault(); const v = name.toLowerCase(); setAll((a) => [...a, { value: v, name, detail: 'Just you' }]); setWs(v); setName(''); setMake(false) }}><GlassInput aria-label="Name" value={name} onChange={(e: any) => setName(e.target.value)} /><GlassButton type="submit">Make</GlassButton></form></GlassDialogContent></GlassDialog>
    <GlassDialog alert open={!!ask} onOpenChange={(o: boolean) => !o && answer(false)}><GlassDialogContent><GlassDialogTitle>Leave the draft?</GlassDialogTitle><GlassDialogDescription>It is not saved.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Stay</GlassDialogClose><GlassButton onClick={() => answer(true)}>Leave it</GlassButton></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </GlassSidebarProvider>
}
/** A till that locks: by hand, or while a sheet, a dialog, a popover or an app grid is open; toasts and music go on; a wrong code, then right; twice. */
export function Till() {
  const [locked, setLocked] = useState(false), [name, setName] = useState('')
  const later = () => setTimeout(() => setLocked(true), 900)
  return <div className="flex flex-col items-start gap-4"><GlassToaster /><div className="flex gap-3"><GlassAppSwitcher apps={APPS} defaultValue="mail"><GlassButton size="sm" onClick={later}>Lock from apps</GlassButton></GlassAppSwitcher><GlassPopover><GlassPopoverTrigger>Note</GlassPopoverTrigger><GlassPopoverContent><GlassInput aria-label="Note" value={name} onChange={(e: any) => setName(e.target.value)} /><GlassButton onClick={later}>Lock from the note</GlassButton></GlassPopoverContent></GlassPopover>
    <GlassSheet><GlassSheetTrigger>Order</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Order</GlassSheetTitle><GlassSheetBody><GlassInput aria-label="Table" defaultValue="4" /><GlassButton onClick={later}>Lock from the order</GlassButton></GlassSheetBody></GlassSheetContent></GlassSheet><GlassButton onClick={() => setLocked(true)}>Lock</GlassButton></div>
    <GlassLockScreen locked={locked} onLockedChange={(l) => { say('locked', l); setLocked(l) }} check={(c) => new Promise((r) => setTimeout(() => r(c === '1234'), 300))} wallpaper={<div className="size-full bg-[#1e3a8a]" />}><GlassNotificationCenter variant="glass" defaultItems={[{ id: '1', title: 'Table 4 calls', time: Date.now() }, { id: '2', title: 'Kitchen: ready', time: Date.now() }]} /></GlassLockScreen></div>
}
