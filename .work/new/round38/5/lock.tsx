import { useEffect, useState } from 'react'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const w = window as any
export const App = () => { const q = new URLSearchParams(location.hash.slice(1)); const [s, set] = useState<any>({ locked: q.get('l') === '1', inline: q.get('i') !== '0', code: false, paper: 0, k: 0 }); w.put = (n: any) => set((o: any) => ({ ...o, ...n })); useEffect(() => { w.ready = 1 }, [])
  return <div className="p-6"><div className="relative h-[640px] w-[360px] max-w-full overflow-hidden rounded-[36px] p-6" style={{ background: 'linear-gradient(120deg,#ff8a5c,#ffd36e 30%,#57c9a5 60%,#3b7dff)' }}>
    <div className="grid gap-4"><GlassButton onClick={() => set((o: any) => ({ ...o, locked: true }))}>Lock</GlassButton><GlassCard className="p-5">{s.tall ? 'A card of the app, with a new line of what has come in while it was locked' : 'A card of the app'}</GlassCard><GlassTabs aria-label="As" defaultValue="a" options={[{ value: 'a', label: 'Day' }, { value: 'b', label: 'Week' }]} /><GlassGauge label="Heat" value={62} /></div>
    <GlassLockScreen key={s.k} inline={s.inline} locked={s.locked} onLockedChange={(locked) => set((o: any) => ({ ...o, locked }))} time={new Date('2026-10-16T10:09:00Z')} timeZone="UTC" check={s.code ? (c) => c === '1234' : undefined} wallpaper={s.paper ? <div style={{ background: s.paper === 1 ? 'linear-gradient(#ffb36e,#3b2d7d)' : 'linear-gradient(#0a6,#013)' }} /> : undefined} start={<GlassButton size="lg" className="w-12 px-0!" aria-label="Torch">T</GlassButton>}><GlassAlert title="Two new bookings" /></GlassLockScreen>
  </div></div> }
