import { useState } from 'react'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const D: Record<string, string> = { sun: 'M12 4v2M12 18v2M4 12h2M18 12h2M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0', star: 'M12 4l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z', home: 'M4 11l8-7 8 7v9H4z', flag: 'M6 21V4h12l-3 4 3 4H6', clock: 'M12 7v5l3 2M4 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0', song: 'M9 18V6l10-2v12M6 18a3 3 0 1 0 6 0' }
const P = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d={d} /></svg>
const ICONS = Array.from({ length: 60 }, (_, i) => { const k = Object.keys(D)[i % 6]; return { name: i < 6 ? k : `${k}-${i}`, icon: <P d={D[k]} />, group: ['Places', 'Weather', 'Work'][Math.floor(i / 20)], keywords: i === 7 ? ['harbour'] : undefined } })
export function People() {
  const [f, setF] = useState<string[]>(['Mina Sato']), [n, setN] = useState(0)
  return (
    <main className="mx-auto max-w-lg space-y-4 text-neutral-900 dark:text-white">
      <div className="relative rounded-[28px] bg-[#8ecae6] p-6 dark:bg-[#12384a]"><GlassFollowButton className="absolute top-4 right-4" aria-label="Follow the harbour" /><h1 className="pr-40 text-2xl font-semibold">The harbour</h1><p className="mt-8">Boats, slowly.</p></div>
      <GlassPanel className="p-2"><ul className="divide-y divide-current/10 [&>li]:p-3">
        {['Ana Beridze', 'Mina Sato', 'Tomás Rivera de la Cruz y Mendoza', 'Jo'].map((name) => <li key={name} className="flex items-center gap-3"><GlassAvatar name={name} size="sm" /><p className="min-w-0 flex-1 truncate text-sm font-semibold">{name}</p><GlassFollowButton variant="soft" className="w-24" icon={null} aria-label={`Follow ${name}`} pressed={f.includes(name)} onPressedChange={(on) => { setN((x) => x + 1); setF((was) => (on ? [...was, name] : was.filter((o) => o !== name))) }} /></li>)}
      </ul></GlassPanel>
      <div className="flex items-center gap-2 max-sm:flex-col max-sm:items-stretch"><GlassFollowButton size="lg" className="max-sm:w-full" label="Join" pressedLabel="Joined" undoLabel="Leave" tone="green" onPressedChange={() => new Promise((_, no) => setTimeout(() => no(new Error('offline')), 300))} onPressError={() => setN((x) => x + 100)} /><GlassFollowButton iconOnly variant="soft" aria-label="Follow all" /></div>
      <p data-out="">{n} {f.join(',')}</p>
    </main>
  )
}
export function Oven() {
  const [h, setH] = useState<any>(0), [m, setM] = useState<any>(45), [z, setZ] = useState<any>('Medium'), [on, setOn] = useState(true)
  return (
    <main className="mx-auto max-w-lg space-y-6 text-neutral-900 dark:text-white">
      <GlassPanel className="p-5"><h1 className="text-[17px] font-semibold">Cook for</h1><GlassWheelPicker aria-label="Cook for" className="mt-3 w-full"><GlassWheel aria-label="Hours" unit="hours" options={Array.from({ length: 24 }, (_, i) => i)} value={h} onValueChange={setH} /><GlassWheel aria-label="Minutes" unit="min" loop options={Array.from({ length: 60 }, (_, i) => i)} value={m} onValueChange={setM} /></GlassWheelPicker></GlassPanel>
      <div className="flex flex-wrap items-center justify-center gap-6">{on && <GlassWheelPicker aria-label="Size" options={['Small', 'Medium', 'Large']} value={z} onValueChange={setZ} className="rounded-2xl bg-white p-4 dark:bg-white/10" />}<GlassButton onClick={() => { setM(5); setZ('Large') }}>Five minutes</GlassButton><GlassButton onClick={() => setOn(!on)}>Hide</GlassButton></div>
      <p data-out="">{`${h} ${m} ${z}`}</p>
    </main>
  )
}
export function Ship() {
  const [c, setC] = useState<string | null>('GE'), [z, setZ] = useState<string | null>(null)
  return (
    <main className="mx-auto max-w-lg space-y-4 text-neutral-900 dark:text-white">
      <h1 className="text-2xl font-semibold">Where to</h1>
      <GlassField name="land"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker size="lg" value={c} onValueChange={setC} suggested={['GE', 'TR', 'AM']} className="w-full" /></GlassField>
      <div className="flex gap-3"><GlassInput aria-label="Town" placeholder="Town" className="flex-1" /><GlassCountryPicker aria-label="Few" countries={['DE', 'FR', 'IT']} clearable={false} className="flex-1" /></div>
      <GlassField name="zone"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker value={z} onValueChange={setZ} className="w-full" /></GlassField>
      <p data-out="">{`${c} ${z}`}</p>
    </main>
  )
}
export function Board() {
  const [i, setI] = useState<string | null>('sun'), [name, setName] = useState('Harbour garden'), [n, setN] = useState(0)
  const set = (v: string | null) => { setI(v); setN((x) => x + 1) }
  return (
    <main className="mx-auto max-w-lg space-y-6 text-neutral-900 dark:text-white">
      <GlassPanel className="flex items-center gap-3 p-4"><GlassIconPicker aria-label="Icon of the project" icons={ICONS} value={i} onValueChange={set} size="lg" /><GlassInput aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} className="flex-1" /></GlassPanel>
      <p data-out="">{`${i} ${n}`}</p>
      <GlassIconPanel icons={ICONS} value={i} onValueChange={set} className="mx-auto w-full max-w-md" />
    </main>
  )
}
export function Live() {
  const [t, setT] = useState(true), [s, setS] = useState(false), [sec, setSec] = useState(272), [e, setE] = useState<string | null>(null), [n, setN] = useState(0)
  const a: GlassActivity[] = []
  if (t) a.push({ id: 'timer', label: 'Pasta timer', leading: <P d={D.clock} />, trailing: `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`, content: <div><p className="font-semibold">Pasta</p><p className="text-sm opacity-70">Eight minutes for spaghetti, nine for the thick ones.</p><GlassButton size="sm" className="mt-3" onClick={() => { setT(false) }}>Stop</GlassButton></div> })
  if (s) a.push({ id: 'song', label: 'Now playing', leading: <P d={D.song} />, trailing: 'Side B', content: <p>Third song</p> })
  return (
    <main className="min-h-[1400px] text-neutral-900 dark:text-white">
      <GlassDynamicIsland className="fixed inset-x-0 top-4 z-40" activities={a} expanded={e} onExpandedChange={(v) => { setE(v); setN((x) => x + 1) }} />
      <h1 className="mt-20 text-2xl font-semibold">Kitchen</h1><p data-out="">{`${e} ${n}`}</p>
      <div className="flex flex-wrap gap-2 py-4"><GlassButton onClick={() => setS(!s)}>Song</GlassButton><GlassButton onClick={() => setT(!t)}>Timer</GlassButton><GlassButton onClick={() => setSec(sec - 1)}>Tick</GlassButton></div>
      <div className="grid gap-4 md:grid-cols-3">{['#ffb703', '#8ecae6', '#4fa97f', '#ff7a59', '#bfe3d0', '#c9b6f2'].map((c) => <div key={c} className="h-52 rounded-3xl p-5" style={{ background: c }}>A dish of the day, and what goes into it</div>)}</div>
    </main>
  )
}
import { GlassEmojiPanel, GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
export function Emoji() { return <main className="flex flex-col gap-4"><GlassEmojiPicker aria-label="Mood" /><GlassEmojiPanel className="w-full max-w-md" /><GlassEmojiPanel /></main> }
