import { useEffect, useRef, useState } from 'react'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger, GlassSheetClose, GlassSheetFooter } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
const H = Array.from({ length: 24 }, (_, i) => i), M = Array.from({ length: 12 }, (_, i) => ({ value: i * 5, label: String(i * 5).padStart(2, '0') }))
const Camera = ({ off }: { off?: boolean }) => {
  const at = useRef({ x: 0, y: 0 }), dot = useRef<HTMLSpanElement>(null), [v, setV] = useState({ x: 0, y: 0 })
  return <div className="flex flex-wrap items-center justify-around gap-4"><div className="relative h-32 w-52 overflow-hidden rounded-2xl bg-[#1f5f7d]"><span ref={dot} data-dot="" className="absolute top-14 left-24 size-4 rounded-full bg-white" /></div>
    <GlassJoystick label="Camera" disabled={off} onValueChange={setV} onHold={({ x, y }, s) => { at.current = { x: Math.max(-90, Math.min(90, at.current.x + x * 60 * s)), y: Math.max(-50, Math.min(50, at.current.y - y * 60 * s)) }; if (dot.current) dot.current.style.translate = `${at.current.x}px ${at.current.y}px` }} /><output data-v="">{v.x},{v.y}</output></div>
}
export const Home = () => {
  const [zone, setZone] = useState('Europe/Lisbon'), [h, setH] = useState<any>(7), [m, setM] = useState<any>(30), [alarms, setAlarms] = useState(['06:15']), [on, setOn] = useState(true), [h12, setH12] = useState(false), [left, setLeft] = useState(0)
  useEffect(() => { if (!left) return; const t = setTimeout(() => setLeft((l) => l - 1), 1000); return () => clearTimeout(t) }, [left])
  return <main className="mx-auto flex max-w-4xl flex-col gap-6 px-4 pb-24"><GlassPageHeader title="Flat 12" description="All quiet." actions={<GlassSoftButton size="lg">Lock</GlassSoftButton>} />
    <div className="relative grid place-items-center overflow-hidden rounded-[28px] bg-[#1e3a8a] p-6"><span aria-hidden className="absolute -right-10 -bottom-32 size-72 rounded-full bg-[#7e22ce]" /><GlassCard className="p-5"><GlassFlipClock id="clock" seconds timeZone={zone} hour12={h12} label={zone.split('/')[1].replace('_', ' ')} /></GlassCard></div>
    <GlassFlipClock id="wide" className="w-full max-w-xs" aria-label="Here" at="2026-10-16T09:59:59Z" timeZone="UTC" />
    <div className="flex flex-wrap items-center gap-4"><GlassTabs aria-label="City" value={zone} onValueChange={setZone} options={[{ value: 'Europe/Lisbon', label: 'Lisbon' }, { value: 'Asia/Kathmandu', label: 'Kathmandu' }]} /><Switch label="12 hours" checked={h12} onChange={setH12} /></div>
    <div className="grid gap-6 md:grid-cols-2"><GlassPanel className="flex flex-col gap-4 p-5"><h2>Door</h2><Camera off={!on} /><Switch label="Camera" checked={on} onChange={setOn} /></GlassPanel>
      <GlassPanel className="flex flex-col gap-3 p-5"><h2>Wake up</h2><ul id="alarms">{alarms.map((a) => <li key={a} className="flex justify-between">{a}<GlassSoftButton size="sm" onClick={() => setAlarms((l) => l.filter((x) => x !== a))}>Remove</GlassSoftButton></li>)}</ul>
        <GlassSheet><GlassSheetTrigger>New alarm</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>New alarm</GlassSheetTitle><GlassSheetBody><GlassWheelPicker aria-label="At" className="w-full"><GlassWheel aria-label="Hour" loop options={H} value={h} onValueChange={setH} /><GlassWheel aria-label="Minute" loop options={M} value={m} onValueChange={setM} /></GlassWheelPicker><GlassSelect label="Repeat" defaultValue="never" options={[{ value: 'never', label: 'Never' }, { value: 'day', label: 'Every day' }]} /></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassSheetClose variant="solid" onClick={() => setAlarms((l) => [...l, `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`])}>Add</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
        <GlassDialog><GlassDialogTrigger>Camera, large</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Door</GlassDialogTitle><Camera /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></GlassPanel></div>
  </main>
}
