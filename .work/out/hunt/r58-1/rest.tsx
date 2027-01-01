import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Mail01Icon, Note01Icon } from '@hugeicons/core-free-icons'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
const GlassSlider = ({ value, onValueChange, ...r }: any) => <input type="range" value={value} onChange={(e) => onValueChange(Number(e.target.value))} {...r} />
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a)
export function Shift() {
  const [t, setT] = useState<any[]>([{ value: 'a', label: 'Bus 12', start: '2026-10-12T06:00', end: '2026-10-12T14:00', tone: 'orange' }, { value: 'b', label: 'Bus 14', start: '2026-10-12T14:30', end: '2026-10-13T02:00', after: 'a' }, { value: 'c', label: 'Workshop', start: '2026-10-13T06:00', end: '2026-10-14T18:00', after: 'b', progress: 20 }]), [at, setAt] = useState(9), [who, setWho] = useState<any>(null), [v, setV] = useState('wash'), [n, setN] = useState(4), [ok, setOk] = useState(false), [pg, setPg] = useState<'a' | 'b'>('a')
  useEffect(() => { const k = setTimeout(() => setWho({ name: 'Ida Holm', email: 'ida@bus.example' }), 2600); return () => clearTimeout(k) }, [])
  return <div className="min-h-screen bg-[#eef0e6] p-4 pb-32 text-neutral-900 dark:bg-[#15170f] dark:text-white"><div className="mx-auto grid max-w-3xl grid-cols-1 gap-6">
    <div className="flex flex-wrap items-center gap-3"><GlassAppSwitcher value={v} onValueChange={(x) => { log('app', x); setV(x) }} columns={4} apps={Array.from({ length: 30 }, (_, i) => ({ value: i === 25 ? 'wash' : `a${i}`, label: i === 25 ? 'Car wash' : `App ${i + 1}`, color: '#168529' }))} /><GlassUserMenu details user={who}><GlassUserMenuAccounts accounts={who ? [{ value: 'i', ...who }] : []} value="i" /><GlassMenuItem onSelect={() => setWho(null)}>{who ? 'Sign out' : 'Sign in'}</GlassMenuItem></GlassUserMenu><GlassNotificationCenter items={Array.from({ length: n }, (_, i) => ({ id: String(i), title: `News ${i}`, time: '2026-10-12T08:00Z' }))} /><GlassButton onClick={() => { setN(n - 1); log('read') }}>Read one</GlassButton></div>
    <GlassPanel className="p-4"><GlassGanttChart aria-label="Shifts" now="2026-10-12T12:00" tasks={t} onTasksChange={(x) => { log('shift', x.map((y: any) => y.start.slice(8)).join(' ')); setT(x) }} /></GlassPanel>
    <div className="grid justify-items-center gap-3"><GlassFlipClock size="sm" hour12={false} timeZone="UTC" at={`2026-10-12T${String(at).padStart(2, '0')}:00Z`} label="Departure" /><GlassSlider aria-label="Hour" min={0} max={23} value={at} onValueChange={(x: any) => setAt(x)} /></div>
    <div className="flex flex-wrap gap-3"><GlassFollowButton label="Join" pressedLabel="Joined" undoLabel="Leave" aria-label="Join the strike list" onPressedChange={(on, d) => { log('join', on, ok); if (on && !ok) d.cancel() }} /><GlassButton onClick={() => setOk(true)}>I am a member</GlassButton><GlassDownloadButton href="./index.html" filename="plan.html" onDownloaded={() => log('file')} /></div>
    <GlassTabs aria-label="Sheet" value={pg} onValueChange={setPg} options={[{ value: 'a', label: 'Sketch' }, { value: 'b', label: 'Nothing' }]} /><div hidden={pg === 'b'}><GlassDrawingCanvas aria-label="Sketch" name="s" onValueChange={(d) => log('ink', d?.strokes.length ?? null, d?.strokes.at(-1)?.color)} /></div></div>
    <GlassDock aria-label="Tools" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">{Array.from({ length: 9 }, (_, i) => i === 7 ? <GlassDockItem key={i} label="Help" icon={<HugeiconsIcon icon={Note01Icon} />} asChild><a href="#help" /></GlassDockItem> : <GlassDockItem key={i} label={`Tool ${i + 1}`} icon={<HugeiconsIcon icon={i % 2 ? Calendar03Icon : Mail01Icon} />} running={i === at % 9} onSelect={() => log('tool', i + 1)} />)}</GlassDock></div>
}
