import { useEffect, useState } from 'react'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetBody, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassControlCenter, GlassControlToggle, GlassControlSlider, GlassControlButton, GlassControlGroup, GlassControlTile } from '@/components/liquid-glass/glass-control-center'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent } from '@/components/liquid-glass/glass-popover'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const w = window as any
const say = (s: string) => (w.said ??= []).push(s)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const g = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
const SUN = g('M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10'), VOL = g('M4 9.5v5h3.5l5 4v-13l-5 4z'), WIFI = g('M3 9c5-5 13-5 18 0M7 13c3-3 7-3 10 0M12 17h.01')
export function Call() {
  const [at, setAt] = useState<number | null>(null), [phase, setPhase] = useState<'rings' | 'on' | 'over'>('rings')
  const [muted, setMuted] = useState(false), [cam, setCam] = useState(false), [share, setShare] = useState(false), [level, setLevel] = useState(0), [fails, setFails] = useState(1), [err, setErr] = useState('')
  const [bright, setBright] = useState<number | undefined>(undefined), [night, setNight] = useState(false), [vol, setVol] = useState(40)
  useEffect(() => { if (phase !== 'on') return; const t = setInterval(() => setLevel(Math.random()), 120); return () => clearInterval(t) }, [phase])
  useEffect(() => { const t = setTimeout(() => setBright(60), 900); return () => clearTimeout(t) }, [])
  w.st = { phase, muted, cam, share, err, bright, night, vol }; w.setMuted = setMuted; w.setPhase = setPhase
  return <main className="relative h-dvh overflow-hidden" style={{ background: 'linear-gradient(120deg,#0b6b57,#e6a03c 60%,#b4486e)' }}>
    <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3 text-white">
      <GlassBattery size="md" value={64} charging aria-label="Laptop" />
      <GlassPopover><GlassPopoverTrigger>Room</GlassPopoverTrigger><GlassPopoverContent className="p-3" aria-label="Room">
        <GlassControlCenter variant="bare" aria-label="Room">
          <GlassControlGroup label="Net"><GlassControlToggle label="Wi-Fi" icon={WIFI} defaultPressed /><GlassControlToggle label="Echo" icon={VOL} /></GlassControlGroup>
          <GlassControlSlider label="Light" icon={SUN} value={bright ?? 0} disabled={bright === undefined} onValueChange={setBright} onValueCommit={(v) => say('light ' + v)} />
          <GlassControlSlider label="Volume" icon={VOL} value={vol} onValueChange={setVol} onValueCommit={(v) => say('vol ' + v)} />
          <GlassControlToggle columns={2} label="Night" description={night ? 'On' : 'Off'} icon={SUN} pressed={night} onPressedChange={(v) => { say('night ' + v); setTimeout(() => setNight(v), 150) }} />
          <GlassControlButton columns={2} label="Leave the room" icon={VOL} onClick={() => say('leave room')} />
          <GlassControlTile label="Playing"><div className="p-3 text-sm">Nothing plays</div></GlassControlTile>
        </GlassControlCenter></GlassPopoverContent></GlassPopover>
    </div>
    {phase === 'rings' && <GlassCallControls size="xl" showLabels status={err || 'Ana calls…'} className="absolute inset-x-0 bottom-10">
      <GlassCallAction kind="decline" onAction={() => setPhase('over')} />
      <GlassCallAction kind="answer" onAction={async () => { await wait(500); if (fails) { setFails(0); throw new Error('no line') } setAt(Date.now()); setPhase('on') }} onActionError={(e: any) => setErr(e.message)} />
    </GlassCallControls>}
    {phase === 'on' && <GlassCallControls startedAt={at} className="absolute inset-x-0 bottom-6">
      <GlassCallControl kind="microphone" pressed={muted} onPressedChange={(v) => { say('mic ' + v); setMuted(v) }} level={level} shortcut="mod+d" />
      <GlassCallControl kind="camera" pressed={cam} onPressedChange={(v, d) => { if (w.noCam) d.cancel(); else setCam(v) }} />
      <GlassCallControl kind="screen" pressed={share} onPressedChange={async (v) => { await wait(200); setShare(v) }} className="max-sm:hidden" />
      <GlassSheet><GlassSheetTrigger asChild><GlassCallControl label="Notes" icon={VOL} pressed={false} /></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Notes</GlassSheetTitle><GlassSheetBody><GlassTextarea aria-label="Notes" /></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassCallAction kind="leave" onAction={() => setPhase('over')} />
    </GlassCallControls>}
    {phase === 'over' && <div className="grid h-full place-items-center"><GlassButton onClick={() => setPhase('rings')}>Again</GlassButton></div>}
  </main>
}
export const Labels = () => <div className="space-y-6"><GlassCallControls showLabels size="md">{(['microphone', 'camera', 'speaker', 'screen', 'hand', 'captions'] as const).map((k) => <GlassCallControl key={k} kind={k} className={k === 'hand' ? 'hidden sm:flex' : k === 'screen' ? 'max-md:hidden' : ''} />)}<GlassCallAction /></GlassCallControls>
  <GlassCallControls><GlassCallControl kind="microphone" className="sm:hidden" /><GlassCallControl kind="camera" className="hidden md:inline-flex" /><GlassCallControl kind="hand" tone="orange" defaultPressed /><GlassCallAction className="ms-6" /><GlassCallAction kind="answer" disabled className="w-24" /></GlassCallControls></div>
