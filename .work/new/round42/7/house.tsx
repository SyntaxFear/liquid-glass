import { useEffect, useRef, useState } from 'react'
import { GlassControlCenter, GlassControlToggle, GlassControlSlider, GlassControlButton, GlassControlGroup, GlassControlTile } from '@/components/liquid-glass/glass-control-center'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger, GlassSheetBody } from '@/components/liquid-glass/glass-sheet'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const w = window as any
const say = (s: string) => (w.said ??= []).push(s)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const g = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
const SUN = g('M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10'), HOT = g('M12 3v12M9 15a3 3 0 1 0 6 0')
type Room = { light: number; warm: number; on: boolean; lock: boolean }
/** One house, shown twice: on the page and in a sheet; the server answers late, and refuses the lock. */
export function House() {
  const [room, setRoom] = useState<Room | null>(null), [note, setNote] = useState(''), timer = useRef(0)
  useEffect(() => { const t = setTimeout(() => setRoom({ light: 40, warm: 21, on: true, lock: true }), 700); return () => clearTimeout(t) }, [])
  const r = room ?? { light: 0, warm: 16, on: false, lock: false }; w.room = room; w.setRoom = setRoom
  const set = (p: Partial<Room>) => setRoom((x) => ({ ...x!, ...p }))
  const all = (variant: 'panel' | 'bare', c = '') => <GlassControlCenter variant={variant} aria-label="Hall" className={c}>
    <GlassControlToggle columns={2} rows={2} label="Lamp" description={room ? (r.on ? `${r.light} %` : 'Off') : 'Asking…'} icon={SUN} tone="orange" disabled={!room} pressed={r.on} onPressedChange={(on) => set({ on, light: on ? r.light || 50 : r.light })} />
    <GlassControlSlider label="Light" icon={SUN} tone="orange" disabled={!room} value={r.on ? r.light : 0} onValueChange={(v) => set({ light: v, on: v > 0 })} onValueCommit={(v) => say('light ' + v)} />
    <GlassControlSlider label="Warmth" icon={HOT} min={16} max={26} step={0.5} format={(v) => `${v} degrees`} disabled={!room} value={r.warm} onValueChange={(v) => set({ warm: v })} onValueCommit={(v) => say('warm ' + v)} />
    <GlassControlToggle columns={2} label="Door" description={note || (r.lock ? 'Locked' : 'Open')} icon={HOT} disabled={!room} pressed={r.lock} onPressedChange={async (lock) => { set({ lock }); await wait(400); set({ lock: !lock }); setNote('No answer') }} />
    <GlassControlButton columns={2} label="Camera" icon={SUN} asChild><a href="#camera" /></GlassControlButton>
    <GlassControlSlider orientation="horizontal" label="Blinds" icon={SUN} defaultValue={30} onValueCommit={(v) => say('blinds ' + v)} />
    <GlassControlTile columns={4} label="Sensor"><div className="grid h-full place-items-center"><GlassBattery value={18} label="Sensor" /></div></GlassControlTile>
  </GlassControlCenter>
  return <div className="flex flex-col items-start gap-4">{all('panel', 'w-full max-w-3xl')}<GlassSheet><GlassSheetTrigger>In a sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Hall</GlassSheetTitle><GlassSheetBody>{all('bare')}</GlassSheetBody></GlassSheetContent></GlassSheet></div>
}
