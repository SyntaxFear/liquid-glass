import { useEffect, useState, type ComponentProps } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassSidebar, GlassSidebarHeader, GlassSidebarMenuButton, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassWorkspaceSwitcher, type GlassWorkspace } from '@/components/liquid-glass/glass-workspace-switcher'

const w = globalThis as unknown as Record<string, unknown> & { said: string[] }
const say = (what: string) => void (w.said = [...(w.said ?? []), what])
const FOUR: GlassWorkspace[] = [
  { value: 'acme', name: 'Acme', detail: '12 members' },
  { value: 'home', name: 'Home', detail: 'Just you', color: '#168529' },
  { value: 'club', name: 'Chess club' },
  { value: 'old', name: 'Old one', detail: 'Closed', disabled: true },
]
const Said = (props: Partial<ComponentProps<typeof GlassWorkspaceSwitcher>>) => <GlassWorkspaceSwitcher workspaces={FOUR} onValueChange={(v) => say(v)} onAdd={() => say('add')} {...props} />

export const Basic = () => <Said />
export const Many = () => <Said workspaces={Array.from({ length: 60 }, (_, i) => ({ value: `w${i}`, name: `Team ${i}`, detail: `${i} members` }))} />
export const Empty = () => <GlassWorkspaceSwitcher workspaces={[]} onAdd={() => say('add')} />
export const Long = () => <Said workspaces={[{ value: 'x', name: 'Donaudampfschifffahrtsgesellschaftskapitaen und mehr davon', detail: 'And many more words than there is any room for here' }, { value: 'y', name: 'نادي المدينة' }, { value: 'z', name: '🌊 Waves' }]} />
export function Held() {
  const [value, set] = useState<string | null>('acme')
  const [all, put] = useState(FOUR)
  Object.assign(w, { put, four: FOUR, set })
  return <GlassWorkspaceSwitcher workspaces={all} value={value} onValueChange={(v) => { say(v); if (w.how !== 'no') setTimeout(() => set(v), (w.how as number) ?? 0) }} />
}
/** Takes a moment, and may fail: `window.end(ok)`. */
export const Slow = ({ compact = false }) => <Said compact={compact} onValueChange={(v) => { say(v); return new Promise<void>((yes, no) => { w.end = (ok: boolean) => (ok ? yes() : no(new Error('no way'))) }).catch((e) => { say('failed'); throw e }) }} />
export const SlowSmall = () => <Slow compact />
export const Looks = () => (
  <div className="flex flex-col gap-4">
    <div className="flex flex-wrap items-center gap-3">
      {(['sm', 'md', 'lg'] as const).map((size) => <GlassWorkspaceSwitcher key={size} label={size} size={size} workspaces={FOUR} />)}
      {(['sm', 'md', 'lg'] as const).map((size) => <GlassWorkspaceSwitcher key={size} compact label={`small ${size}`} size={size} workspaces={FOUR} />)}
      <GlassWorkspaceSwitcher workspaces={FOUR} defaultValue={null} />
      <GlassWorkspaceSwitcher label="off" disabled workspaces={FOUR} />
    </div>
    <GlassNavbar>
      <GlassNavbarBrand href="#">Studio</GlassNavbarBrand>
      <GlassNavbarActions>
        <GlassWorkspaceSwitcher variant="plain" label="plain" workspaces={FOUR} align="end" />
        <GlassWorkspaceSwitcher variant="plain" compact label="plain small" workspaces={FOUR} align="end" />
        <GlassNavbarAction>Share</GlassNavbarAction>
      </GlassNavbarActions>
    </GlassNavbar>
    <div className="w-60"><GlassWorkspaceSwitcher id="own" data-mine="yes" label="own" className="w-full" workspaces={FOUR} ref={(el) => { if (el) w.refs = ((w.refs as number) ?? 0) + 1 }}><GlassMenuItem>Settings</GlassMenuItem></GlassWorkspaceSwitcher></div>
  </div>
)
export const InSidebar = () => (
  <GlassSidebarProvider className="h-96"><GlassSidebar><GlassSidebarHeader>
    <Said trigger={<GlassSidebarMenuButton size="lg"><GlassAvatar aria-hidden shape="rounded" name="Acme" /><span>Acme</span></GlassSidebarMenuButton>} />
  </GlassSidebarHeader></GlassSidebar><GlassSidebarTrigger /></GlassSidebarProvider>
)
export const InForm = () => <form onSubmit={(event) => { event.preventDefault(); say('sent') }}><Said /><Said variant="plain" /></form>
export const InDialog = () => <GlassDialog defaultOpen onOpenChange={(o) => say(`dialog ${o}`)}><GlassDialogContent><GlassDialogTitle>Work</GlassDialogTitle><Said /></GlassDialogContent></GlassDialog>
export function Going() {
  const [on, setOn] = useState(true)
  useEffect(() => { w.there = setOn })
  return on ? <Said defaultOpen /> : null
}
export function Late() {
  const [all, put] = useState<GlassWorkspace[]>([])
  w.come = () => put(FOUR)
  w.front = () => put((was) => [{ value: 'new', name: 'New' }, ...was])
  return <Said workspaces={all} />
}
