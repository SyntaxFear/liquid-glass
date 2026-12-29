import { useState } from 'react'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import R1 from '@/docs/demos/glass-radial-menu-basic'
import R2 from '@/docs/demos/glass-radial-menu-corner'
import E1 from '@/docs/demos/glass-equalizer-basic'
import E2 from '@/docs/demos/glass-equalizer-presets'
import E3 from '@/docs/demos/glass-equalizer-three'
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d={d} /></svg>
const icons = ['M4 12h16', 'M12 4v16', 'M5 5l14 14', 'M19 5L5 19', 'M4 8h16M4 16h16', 'M8 4v16M16 4v16']
export const Board = () => {
  const [notes, set] = useState([{ x: 90, y: 60, t: 'Call the printer' }, { x: 480, y: 150, t: 'Order paper' }]); const [edit, setEdit] = useState<number | null>(null); const [log, say] = useState('')
  const [text, setText] = useState('')
  return <div className="mx-auto flex max-w-2xl flex-col gap-5"><h1 className="text-2xl font-bold">Board</h1>
    <div className="relative h-80 overflow-hidden rounded-3xl bg-amber-100 dark:bg-amber-950">{notes.map((n, i) => <div key={i} className="absolute flex items-center gap-2 rounded-xl bg-white p-2 text-sm text-black" style={{ left: `min(${n.x}px, calc(100% - 180px))`, top: n.y }}>{n.t}<GlassRadialMenu label={`Note ${n.t}`} size="sm" items={[{ label: 'Edit', icon: <I d={icons[0]} />, onSelect: () => { setText(n.t); setEdit(i) } }, { label: 'Copy', icon: <I d={icons[1]} />, onSelect: () => { say('copy ' + n.t); set((a) => [...a, { ...n, y: n.y + 90 }]) } }, { label: 'Share', icon: <I d={icons[2]} />, disabled: true }, { label: 'Delete', icon: <I d={icons[3]} />, onSelect: () => { say('delete ' + n.t); set((a) => a.filter((x) => x !== n)) } }]} /></div>)}</div>
    <p id="log">{log}</p><GlassRadialMenu label="New" className="fixed! right-4 bottom-4" items={['Note', 'Photo', 'Line', 'Voice', 'File', 'Link'].map((label, i) => ({ label, icon: <I d={icons[i]} />, onSelect: () => say(label) }))} />
    <GlassDialog open={edit !== null} onOpenChange={(o) => !o && setEdit(null)}><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle><GlassInput aria-label="Text" value={text} onChange={(e: any) => setText(e.target?.value ?? e)} /><GlassDialogClose onClick={() => set((a) => a.map((x, i) => (i === edit ? { ...x, t: text } : x)))}>Done</GlassDialogClose></GlassDialogContent></GlassDialog><footer>Foot</footer></div>
}
export const Demos = () => <div className="flex flex-col gap-6"><R1 /><R2 /></div>
const P: Record<string, number[]> = { flat: [0, 0, 0, 0, 0], bass: [8, 5, 0, 0, 1], voice: [-4, 0, 5, 4, 0] }
export const Sound = () => {
  const [v, set] = useState<number[]>(() => JSON.parse(localStorage.getItem('eq') ?? '[0,0,0,0,0]')); const [n, tell] = useState(0); const [got, setGot] = useState('')
  const name = Object.keys(P).find((k) => String(P[k]) === String(v)) ?? 'own'
  return <form className="mx-auto flex max-w-xl flex-col gap-5" onSubmit={(e) => { e.preventDefault(); setGot(JSON.stringify([...new FormData(e.currentTarget).entries()])) }}><h1 className="text-2xl font-bold">Sound</h1>
    <GlassCard className="flex flex-col gap-4 p-5"><div className="flex gap-2">{Object.keys(P).map((k) => <GlassButton key={k} size="sm" onClick={() => { set(P[k]); localStorage.setItem('eq', JSON.stringify(P[k])) }}>{k}</GlassButton>)}</div><p id="name">{name}: {v.join(', ')} ({n})</p>
      <GlassEqualizer aria-label="Bands" name="eq" bands={['60 Hz', '230 Hz', '910 Hz', '4 kHz', '14 kHz']} value={v} onValueChange={set} onValueCommit={(x: number[]) => { localStorage.setItem('eq', JSON.stringify(x)); tell((c) => c + 1) }} /></GlassCard><div className="flex gap-3"><GlassButton type="submit">Save</GlassButton><GlassButton type="reset">Reset</GlassButton></div><p id="got">{got}</p><footer>Foot</footer></form>
}
export const EqDemos = () => <div className="flex flex-col items-center gap-6"><E1 /><E2 /><E3 /></div>
