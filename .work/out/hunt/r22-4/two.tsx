import { useEffect, useState } from 'react'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
const w = globalThis as any
const say = (x: string) => (w.said = [...(w.said ?? []), x])
export function Bell2() {
  const [news, setNews] = useToastNotifications()
  w.toast = toast
  return <header className="flex justify-end"><GlassNotificationBell items={news} onItemsChange={setNews} /><GlassToaster /></header>
}
export function Shell() {
  const [who, setWho] = useState('a'); const [out, setOut] = useState(false); const [ask, setAsk] = useState(false); const [ws, setWs] = useState('h'); const [list, setList] = useState([{ value: 'h', name: 'Harbour', detail: '24 members' }, { value: 'p', name: 'Personal', detail: 'Just you' }])
  const [name, setName] = useState(''); const [adding, setAdding] = useState(false); const [app, setApp] = useState<string | null>('mail')
  const accounts = [{ value: 'a', name: 'Ana Beridze', email: 'ana@example.com' }, { value: 'b', name: 'Bo', email: 'bo@example.com' }]
  w.setWho = setWho; w.setOut = setOut
  return (
    <div>
      <div className="flex items-center gap-2">
        <GlassAppSwitcher value={app} onValueChange={(v) => { say('app ' + v); setApp(v) }} apps={[{ value: 'mail', label: 'Mail', color: '#1e6ef4' }, { value: 'docs', label: 'Docs' }, { value: 'cal', label: 'Calendar', href: '#cal' }, { value: 'ext', label: 'Out', href: '#ext', target: '_blank' }, { value: 'off', label: 'Off', disabled: true }]}><a href="#all" className="px-2">All</a></GlassAppSwitcher>
        <GlassWorkspaceSwitcher workspaces={list} value={ws} onValueChange={async (v) => { await new Promise((r) => setTimeout(r, 900)); if (v === 'p' && w.fail) throw new Error('expected'); setWs(v) }} onAdd={() => setAdding(true)}><GlassMenuItem onSelect={() => say('manage')}>Manage</GlassMenuItem></GlassWorkspaceSwitcher>
        <span className="flex-1" />
        <GlassUserMenu user={out ? null : accounts.find((a) => a.value === who)!}>
          <GlassUserMenuAccounts accounts={accounts} value={who} onValueChange={setWho} />
          <GlassMenuSeparator />
          <GlassMenuSub><GlassMenuSubTrigger>Theme</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={() => say('dark')}>Dark</GlassMenuItem></GlassMenuSubContent></GlassMenuSub>
          <GlassMenuItem onSelect={() => setAsk(true)}>Settings</GlassMenuItem>
          <GlassMenuItem onSelect={() => setOut(true)}>Sign out</GlassMenuItem>
        </GlassUserMenu>
      </div>
      <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Settings pane</GlassDialogTitle><GlassInput aria-label="Nick" /></GlassDialogContent></GlassDialog>
      <GlassDialog open={adding} onOpenChange={setAdding}><GlassDialogContent><GlassDialogTitle>New one</GlassDialogTitle><GlassInput aria-label="WS" value={name} onValueChange={setName} /><GlassButton onClick={() => { setList([...list, { value: name, name, detail: '' }]); setWs(name); setAdding(false) }}>Create</GlassButton></GlassDialogContent></GlassDialog>
    </div>
  )
}
/** The shortest, uncontrolled, twice, data later. */
export function Late() {
  const [d, set] = useState<any[]>([])
  useEffect(() => { const t = setTimeout(() => set([{ value: 'x', name: 'Xylo' }, { value: 'y', name: 'Yoga with a very long name that does not end soon' }]), 500); return () => clearTimeout(t) }, [])
  w.set = set
  return <div className="flex w-full flex-wrap gap-2"><GlassWorkspaceSwitcher workspaces={d} /><GlassWorkspaceSwitcher workspaces={d} compact /><GlassWorkspaceSwitcher workspaces={d} variant="plain" /><GlassUserMenu details user={d.length ? { name: 'Ana Beridze', email: 'ana@example.com' } : null}><GlassMenuItem>One</GlassMenuItem></GlassUserMenu><GlassUserMenu variant="plain" details size="lg" user={{ email: 'averyveryverylongaddress.withdots@example.company.com' }} /><GlassAppSwitcher apps={d.map((x) => ({ value: x.value, label: x.name }))} columns={5} /></div>
}
export function Bar() {
  return <div className="h-[1400px]"><GlassNavbar><GlassNavbarBrand href="#top">Kit</GlassNavbarBrand><GlassNavbarActions><GlassAppSwitcher variant="plain" apps={[{ value: 'a', label: 'Mail' }, { value: 'b', label: 'Docs' }]} /><GlassUserMenu variant="plain" user={{ name: 'Ana Beridze' }}><GlassMenuItem>Settings</GlassMenuItem></GlassUserMenu></GlassNavbarActions></GlassNavbar></div>
}
