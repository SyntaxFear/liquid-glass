import { useState } from 'react'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubTrigger, GlassMenuSubContent, GlassMenuCheckboxItem } from '@/components/liquid-glass/glass-menu'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const w = window as any
const tell = (k: string) => (...v: any) => { (w.told ??= []).push([k, ...v]) }
const A = [{ value: 'a', name: 'Harbour', detail: 'x' }, { value: 'b', name: 'North Studio' }, { value: 'c', name: 'Personal', disabled: true }]
export const Space = () => {
  const [list, setList] = useState(A); w.setList = setList
  const [there, setThere] = useState(true); w.setThere = setThere
  const [dlg, setDlg] = useState(false)
  return <main className="flex flex-col items-start gap-6 p-6">
    {there && <GlassWorkspaceSwitcher label="One" workspaces={list} onValueChange={(v) => { tell('one')(v); return new Promise((d, f) => setTimeout(w.fail ? f : d, 600)) }} heading={null} addLabel="Add one" onAdd={tell('add')}><GlassMenuItem onSelect={() => setDlg(true)}>In a dialog</GlassMenuItem></GlassWorkspaceSwitcher>}
    <GlassWorkspaceSwitcher label="Two" compact size="lg" workspaces={list} defaultValue="b" onValueChange={(v) => { tell('two')(v); return new Promise((d) => setTimeout(d, 600)) }} />
    <GlassWorkspaceSwitcher label="Three" variant="plain" size="sm" workspaces={list} value={null} placeholder="Pick one" onValueChange={tell('three')} side="right" align="center" />
    <GlassUserMenu user={null} label="User A" onOpenChange={tell('openA')}><GlassMenuItem onSelect={tell('in')}>Sign in</GlassMenuItem></GlassUserMenu>
    <GlassUserMenu user={{ name: 'Ana Beridze', email: 'ana@example.com', status: 'busy', statusLabel: 'In a call' }} details><GlassMenuSub><GlassMenuSubTrigger>Theme</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={tell('dark')}>Dark</GlassMenuItem></GlassMenuSubContent></GlassMenuSub><GlassMenuCheckboxItem defaultChecked onCheckedChange={tell('check')}>Sounds</GlassMenuCheckboxItem><GlassMenuSeparator /><GlassMenuItem disabled>Billing</GlassMenuItem></GlassUserMenu>
    <GlassUserMenu trigger={<GlassButton>Mine</GlassButton>} head={false} user={{ email: 'only@example.com' }}><GlassUserMenuAccounts label={null} accounts={[{ value: 'x' }, { value: 'y', email: 'y@example.com', status: 'offline' }]} value="x" onValueChange={tell('acc')} /></GlassUserMenu>
    <GlassDialog open={dlg} onOpenChange={setDlg}><GlassDialogContent><GlassDialogTitle>Deep</GlassDialogTitle><GlassWorkspaceSwitcher label="Four" workspaces={list} onValueChange={tell('four')} /></GlassDialogContent></GlassDialog>
  </main>
}
export const Tilt = () => { const [t, setT] = useState('a'); const [n, setN] = useState(0); const [tilt, setTilt] = useState(20); w.setTilt = setTilt; const [v, setV] = useState('m'); return <main className="flex flex-col gap-6 p-6"><GlassTabs aria-label="T" value={t} onValueChange={setT} options={[{ value: 'a', label: 'Card' }, { value: 'b', label: 'Other' }]} />
  {t === 'a' && <><GlassTiltCard tilt={tilt} data-testid="card" className="flex w-80 flex-col gap-3 p-5" onClick={tell('card')}><GlassTiltLayer depth={60}><p>Pass {n}</p></GlassTiltLayer><GlassInput aria-label="Name on it" /><GlassSelect aria-label="Size" value={v} onValueChange={(x: any) => setV(x)} options={[{ value: 's', label: 'Small' }, { value: 'm', label: 'Medium' }]} /><GlassTiltLayer depth={40}><GlassButton onClick={() => setN(n + 1)}>Add</GlassButton></GlassTiltLayer></GlassTiltCard>
  <a href="#go" className="w-fit"><GlassTiltCard variant="bare" data-testid="bare" className="h-40 w-60 bg-[#0a84ff] scale-90 rotate-3 translate-x-2" /></a></>}
  <div style={{ height: 1500 }} /></main> }
