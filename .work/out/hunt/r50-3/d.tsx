import { useEffect, useState } from 'react'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>
const clock = <I d="M12 7v5l3 2M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18" />, music = <I d="M9 18V6l10-2v12M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM19 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
export const Island = () => {
  const [left, setLeft] = useState(272), [more, setMore] = useState<string[]>(['timer', 'song']), [open, setOpen] = useState<string | null>(null)
  useEffect(() => { const t = setInterval(() => setLeft((l) => l - 1), 1000); return () => clearInterval(t) }, [])
  Object.assign(w(), { setMore, setOpen, isOpen: open })
  const all: any = {
    timer: { id: 'timer', label: 'Pasta timer', leading: clock, trailing: `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`, content: <div><p>Pasta, {left} s</p><GlassButton onClick={() => setMore((m) => m.filter((x) => x !== 'timer'))}>Stop the timer</GlassButton></div> },
    song: { id: 'song', label: 'Now playing', leading: music, content: <div><p>Dolce</p><GlassInput aria-label="Search songs" /></div> },
    call: { id: 'call', label: 'Call from Mina', leading: clock, trailing: 'Mina', minimal: <b>M</b>, content: <GlassButton onClick={() => setOpen(null)}>Answer</GlassButton> },
    ride: { id: 'ride', label: 'Ride', trailing: '3 min', content: 'ride' },
  }
  return <div><GlassDynamicIsland className="fixed inset-x-0 top-4 z-40" expanded={open} onExpandedChange={(id) => (log('open', id), setOpen(id))} activities={more.map((m) => all[m])} /><button onClick={() => log('beside')} style={{ position: 'absolute', top: 10, left: 10, height: 40 }}>Behind</button><div className="pt-24"><GlassInput aria-label="Letter" /></div></div>
}
export const IslandUsage = () => <div className="h-[600px]" style={{ background: 'linear-gradient(120deg,#0a84ff,#30d158 60%,#ff9f0a)' }}><GlassDynamicIsland className="pt-6" defaultExpanded={null} activities={[{ id: 'timer', label: 'Pasta timer', leading: clock, trailing: '4:32', content: <p>Timer</p> }, { id: 'song', label: 'Now playing', leading: music, content: <p>Player</p> }]} /></div>
const items = ['Photo', 'Note', 'Place', 'Film', 'Voice'].map((label, i) => ({ label, icon: i % 2 ? clock : music, disabled: label === 'Film', onSelect: () => log('chose', label) }))
export const Radial = () => { const [open, set] = useState(false); w().setR = set; return <div className="relative h-[600px]"><div className="absolute top-60 left-60"><GlassRadialMenu label="Add" items={items} onOpenChange={(o) => log('open', o)} /></div><GlassRadialMenu label="Corner" className="absolute right-2 bottom-2" items={items.slice(0, 3)} icon={clock} open={open} onOpenChange={(o) => (log('corner', o), set(o))} /><GlassRadialMenu label="Side" className="absolute top-60 right-60" spread="end" size="md" radius={90} material="tinted" buttonClassName="bg-[#0088ff]" items={items} /><GlassRadialMenu label="Dis" className="absolute top-2 left-2" disabled items={items} /></div> }
export const RadialMany = () => <div className="relative h-[600px]"><GlassRadialMenu label="Many" className="absolute top-72 left-40" items={Array.from({ length: 14 }, (_, i) => ({ label: `A${i}`, icon: clock, onSelect: () => log('chose', i) }))} /></div>
