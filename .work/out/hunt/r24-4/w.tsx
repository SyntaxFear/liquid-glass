import { useState } from 'react'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const log = (x: any) => ((window as any).log ??= []).push(x)
const W = [{ value: 'a', name: 'Harbour', detail: '24 members' }, { value: 'b', name: 'North Studio' }, { value: 'c', name: 'Personal', detail: 'Just you' }]
export function App() {
  const [all, setAll] = useState(W), [now, setNow] = useState<string | null>('a'), [making, setMaking] = useState(false), [name, setName] = useState(''), [theme, setTheme] = useState('light')
  const change = async (v: string) => { log(v); await wait(400); if (v === 'b') { log('no'); throw new Error('no') } setNow(v) }
  return <div className="flex items-center justify-between"><GlassPanel className="flex w-full items-center gap-2 p-2">
    <GlassWorkspaceSwitcher variant="plain" workspaces={all} value={now} onValueChange={change} onAdd={() => setMaking(true)}><GlassMenuItem onSelect={() => { setAll((x) => x.filter((w) => w.value !== now)) }}>Leave</GlassMenuItem></GlassWorkspaceSwitcher>
    <output id="o">{now}</output><button id="dark" onClick={() => { const t = theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; setTheme(t) }}>dark</button></GlassPanel>
    <GlassDialog open={making} onOpenChange={setMaking}><GlassDialogContent><GlassDialogTitle>New workspace</GlassDialogTitle>
      <form onSubmit={(e) => { e.preventDefault(); const v = 'n' + all.length; setAll([...all, { value: v, name }]); setNow(v); setMaking(false); setName('') }}><GlassInput aria-label="Name" value={name} onValueChange={setName} /><GlassButton type="submit">Create</GlassButton></form></GlassDialogContent></GlassDialog></div>
}
export function Own() { return <GlassWorkspaceSwitcher workspaces={W} defaultValue="c" onValueChange={(v) => { log(v) }} className="w-60" /> }
export function None() { return <div className="flex gap-3"><GlassWorkspaceSwitcher workspaces={[]} onAdd={() => log('add')} /><GlassWorkspaceSwitcher disabled workspaces={W} label="Firma" heading="Firmen" /><GlassWorkspaceSwitcher compact size="lg" workspaces={W} /></div> }
