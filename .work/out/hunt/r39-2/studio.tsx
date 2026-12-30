import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Camera01Icon, Location01Icon, MusicNote01Icon, Note01Icon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
const Q = JSON.parse(new URLSearchParams(location.search).get('s') ?? '{}')
const A = 'linear-gradient(150deg,#fecaca,#fde68a 40%,#a7f3d0)', B = 'linear-gradient(20deg,#312e81,#9d174d)'
const Ground = ({ ground, children }: any) => <main className="relative isolate min-h-screen p-4 sm:p-6" style={{ background: ground === 'a' ? A : B }}>{children}</main>
const SETS: Record<string, number[]> = { Flat: [0, 0, 0, 0, 0, 0], Rock: [5, 3, -1, -3, 1, 4], Voice: [-6, -2, 3, 5, 2, -1] }
export const Sound = () => {
  const [eq, setEq] = useState<number[]>(Q.eq ?? SETS.Flat!)
  const [saved, setSaved] = useState<number[] | null>(null)
  const [ground, setGround] = useState(Q.ground ?? 'a')
  const [note, setNote] = useState(Q.note ?? false)
  const [draw, setDraw] = useState<GlassDrawing | null>(null)
  const [steer, setSteer] = useState({ x: 0, y: 0 })
  const [on, setOn] = useState(true)
  const boat = useRef<HTMLSpanElement>(null), at = useRef({ x: 0, y: 0 })
  const name = Object.keys(SETS).find((k) => SETS[k]!.join() === eq.join()) ?? 'none'
  return (
    <Ground ground={ground}>
      {note && <p className="mb-4 rounded-xl bg-white p-4 text-black">Someone joined.</p>}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <GlassTabs aria-label="Preset" size="sm" value={name} onValueChange={(v) => SETS[v] && setEq(SETS[v]!)} options={Object.keys(SETS).map((v) => ({ value: v, label: v }))} />
        <GlassButton size="sm" onClick={() => setGround(ground === 'a' ? 'b' : 'a')}>Ground</GlassButton>
        <GlassButton size="sm" onClick={() => setNote(!note)}>Note</GlassButton>
        <GlassButton size="sm" onClick={() => setOn(!on)}>Power</GlassButton>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <GlassCard className="p-5"><h2 className="mb-3 font-semibold">Sound</h2><GlassEqualizer aria-label="Sound" value={eq} onValueChange={setEq} onValueCommit={setSaved} disabled={!on} /><p data-eq>{eq.join()} / {saved ? saved.join() : 'unsaved'}</p></GlassCard>
        <section><h2 className="mb-3 font-semibold">Boat</h2><div className="relative mb-4 grid h-32 place-items-center overflow-hidden rounded-[20px] bg-[#7cc7e8]"><span ref={boat} className="h-4 w-9 rounded bg-white" /></div>
          <div className="flex justify-center"><GlassJoystick aria-label="Steer" size="lg" disabled={!on} onValueChange={setSteer} onHold={({ x, y }, s) => { at.current = { x: Math.max(-100, Math.min(100, at.current.x + x * 180 * s)), y: Math.max(-50, Math.min(50, at.current.y - y * 180 * s)) }; boat.current!.style.translate = `${at.current.x}px ${at.current.y}px` }} /></div><p data-steer>{steer.x.toFixed(1)} {steer.y.toFixed(1)}</p></section>
        <section className="md:col-span-2"><h2 className="mb-3 font-semibold">Cover</h2><GlassDrawingCanvas aria-label="Cover" value={draw} onValueChange={setDraw} /><p data-draw>{draw ? draw.strokes.length : 0} lines</p></section>
      </div>
    </Ground>
  )
}
const ACTS = [['Photo', Camera01Icon], ['Note', Note01Icon], ['Place', Location01Icon], ['Song', MusicNote01Icon]] as const
export const Home = () => {
  const [done, setDone] = useState<string[]>(Q.done ?? ['account'])
  const [more, setMore] = useState<boolean>(Q.more ?? false)
  const [gone, setGone] = useState(false)
  const [cards, setCards] = useState<string[]>(Q.cards ?? [])
  const [n, setN] = useState(0)
  const [top, setTop] = useState(0)
  const [ground, setGround] = useState(Q.ground ?? 'a')
  useEffect(() => { if (Q.cards) return; const t = setTimeout(() => setCards(['Photo 1', 'Note 2']), 600); return () => clearTimeout(t) }, [])
  const add = (l: string) => { setCards((c) => [...c, `${l} ${c.length + 1}`]); setN((x) => x + 1) }
  const finish = (s: string) => setDone((d) => [...d, s])
  return (
    <Ground ground={ground}>
      <div className="mb-4 flex flex-wrap items-center gap-3"><h1 className="text-xl font-semibold">Good morning</h1><GlassButton size="sm" onClick={() => setGround(ground === 'a' ? 'b' : 'a')}>Ground</GlassButton><GlassButton size="sm" onClick={() => setMore(!more)}>Step</GlassButton><GlassButton size="sm" onClick={() => setDone([])}>Again</GlassButton><GlassButton size="sm" onClick={() => setCards((c) => c.slice(0, -1))}>Remove</GlassButton></div>
      {!gone && <GlassOnboardingChecklist variant="glass" className="mb-6 max-w-md" title="Get ready" doneTitle="All ready" value={done} onValueChange={setDone} onDismiss={() => setGone(true)} steps={[{ value: 'account', label: 'Make an account' }, { value: 'home', label: 'Say where you start', description: 'So that we know your station.', action: <GlassSoftButton onClick={() => finish('home')}>Choose</GlassSoftButton> }, { value: 'friends', label: 'Bring friends', description: 'They see the plan.', action: <GlassSoftButton onClick={() => finish('friends')}>Invite</GlassSoftButton> }, ...(more ? [{ value: 'trip', label: 'Plan a trip', description: 'Two days.', action: <GlassSoftButton onClick={() => finish('trip')}>New trip</GlassSoftButton> }] : [])]} />}
      <div className="grid gap-6 md:grid-cols-2">
        <GlassTiltCard className="flex h-48 w-full max-w-80 flex-col justify-between p-5"><p className="text-sm opacity-70">Tonight, 20:30</p><GlassTiltLayer depth={30}><p className="text-2xl font-semibold">Night at the opera</p><GlassButton size="sm" onClick={() => add('Ticket')}>Keep it</GlassButton></GlassTiltLayer></GlassTiltCard>
        <section><h2 className="mb-2 font-semibold">Yours</h2><GlassCardStack aria-label="Yours" className="max-w-72" empty={<p>Nothing yet</p>} onValueChange={setTop}>{cards.map((c) => <article key={c} className="h-20">{c}</article>)}</GlassCardStack><p data-cards>{cards.length} cards, top {top}</p></section>
      </div>
      <div className="mt-10 flex justify-center p-24"><GlassRadialMenu label="Add" items={ACTS.map(([label, icon]) => ({ label, icon: <HugeiconsIcon icon={icon} />, onSelect: () => add(label) }))} /></div>
      <p data-n>{n} added</p>
    </Ground>
  )
}
