// A water company that looks into its pipes with small robots: drive one (stick, lamp pad, battery), who is on shift, the length of a shift, the log.
import { useEffect, useRef, useState } from 'react'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).heard ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = () => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="7" /></svg>
const CREW: GlassOrgItem[] = [{ value: 'ines', label: 'Ines Duarte', description: 'Head of shift', children: [
  { value: 'north', label: 'North', description: 'Team', icon: <Glyph name="file" />, children: [{ value: 'tom', label: 'Tom Achterberg', description: 'Driver' }, { value: 'li', label: 'Li Wei', description: 'Driver' }] },
  { value: 'south', label: 'South', description: 'Team', icon: <Glyph name="file" />, children: [{ value: 'sara', label: 'Sara Haddad', description: 'Driver' }, { value: 'olu', label: 'Olu Adeyemi', description: 'Repairs', disabled: true }] }] }]
const HOURS = Array.from({ length: 13 }, (_, i) => i), MIN = [0, 15, 30, 45]
type Bot = { name: string; charge: number | null; charging: boolean; x: number; y: number }
export function App() {
  const [tab, setTab] = useState<'drive' | 'crew' | 'shift' | 'log'>('drive'), [bots, setBots] = useState<Record<string, Bot>>({ mole: { name: 'Mole', charge: 23, charging: false, x: 60, y: 60 }, eel: { name: 'Eel', charge: 81, charging: false, x: 160, y: 40 }, newt: { name: 'Newt', charge: null, charging: false, x: 200, y: 90 } })
  const [bot, setBot] = useState('mole'), [lamp, setLamp] = useState({ x: 0, y: 0 }), [fine, setFine] = useState(false), [push, setPush] = useState({ x: 0, y: 0 }), [ask, setAsk] = useState(false)
  const [who, setWho] = useState<string | null>(null), [crew, setCrew] = useState<GlassOrgItem[]>([]), [open, setOpen] = useState<string[]>(['ines', 'north']), [watch, setWatch] = useState<string[]>([])
  const [h, setH] = useState(8), [m, setM] = useState(0), [saved, setSaved] = useState('8:00'), [log, setLog] = useState<GlassActivityEntry[]>([]), n = useRef(0), b = bots[bot]!
  const note = (action: string, name = 'You', group?: string) => setLog((l) => [{ id: 'l' + n.current++, people: [{ name }], action, group, time: Date.now() }, ...l])
  useEffect(() => { const t = setTimeout(() => setCrew(CREW), 600); return () => clearTimeout(t) }, [])
  useEffect(() => { const t = setInterval(() => setBots((a) => { const c = { ...a }; for (const k in c) if (c[k]!.charging) c[k] = { ...c[k]!, charge: Math.min(100, (c[k]!.charge ?? 0) + 1) }; return c }), 300); return () => clearInterval(t) }, [])
  const hold = (v: { x: number; y: number }, s: number) => setBots((a) => { const o = a[bot]!; if (!o.charge) return a; return { ...a, [bot]: { ...o, charge: Math.max(0, o.charge - s * 3), x: Math.max(10, Math.min(270, o.x + v.x * 120 * s)), y: Math.max(10, Math.min(110, o.y - v.y * 120 * s)) } } })
  const low = b.charge !== null && b.charge < 20 && !b.charging, told = useRef(false)
  useEffect(() => { if (low && !told.current) { told.current = true; setAsk(true); note('ran Mole low') } if (!low) told.current = false }, [low])
  const all = [CREW[0]!, ...CREW[0]!.children!.flatMap((t) => [t, ...t.children!])], p = all.find((i) => i.value === who)
  ;(window as any).other = () => note('opened the sluice', 'Li Wei', 'sluice')
  return (
    <div className="min-h-dvh pb-28 text-neutral-900 dark:text-white">
      <header className="mx-auto flex max-w-3xl items-center gap-3 p-4"><h1 className="min-w-0 flex-1 truncate text-xl font-semibold">Pipes</h1><GlassBattery value={b.charge} charging={b.charging} aria-label={`${b.name}, battery`} /><GlassSoftButton onClick={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Dark</GlassSoftButton></header>
      <GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} items={[{ value: 'drive', label: 'Drive', icon: <I /> }, { value: 'crew', label: 'Crew', icon: <I /> }, { value: 'shift', label: 'Shift', icon: <I /> }, { value: 'log', label: 'Log', icon: <I /> }]} className="fixed bottom-6 left-1/2 z-10 -translate-x-1/2">
        <GlassTabBarPanel value="drive" className="mx-auto grid max-w-3xl gap-4 px-4 md:grid-cols-2">
          <GlassPanel className="flex flex-col gap-4 p-4">
            <svg viewBox="0 0 280 120" className="w-full rounded-2xl bg-current/5" role="img" aria-label="Pipe"><path d="M0 60h280" stroke="currentColor" strokeWidth="1" /><circle cx={b.x} cy={b.y} r="8" fill="#ff9500" /><path d={`M${b.x} ${b.y}l${lamp.x / 3} ${-lamp.y / 3}`} stroke="#ffcc00" strokeWidth="5" /></svg>
            <GlassSelect label="Robot" value={bot} onValueChange={(v) => v && setBot(v)} options={Object.entries(bots).map(([value, o]) => ({ value, label: o.name }))} />
            <div className="flex items-center justify-between gap-3"><GlassBattery size="lg" value={b.charge} charging={b.charging} label={b.name} /><GlassSoftButton onClick={() => { setBots((a) => ({ ...a, [bot]: { ...b, charging: !b.charging } })); note(`${b.charging ? 'unplugged' : 'plugged in'} ${b.name}`) }} disabled={b.charge === null}>{b.charging ? 'Unplug' : 'Charge'}</GlassSoftButton></div>
          </GlassPanel>
          <GlassPanel className="flex flex-col items-center gap-5 p-4">
            <GlassJoystick label={fine ? 'Drive, slowly' : 'Drive'} disabled={!b.charge || b.charging} directions={fine ? 4 : undefined} size="lg" onValueChange={(v) => { setPush(v); if (!v.x && !v.y) say('let go') }} onHold={hold} />
            <p className="text-sm tabular-nums">{Math.round(push.x * 100)}, {Math.round(push.y * 100)}</p>
            <Switch label="Four ways" checked={fine} onChange={setFine} />
            <GlassXYPad aria-label="Lamp" className="w-full" x={{ label: 'Left and right', min: -90, max: 90 }} y={{ label: 'Up', min: -45, max: 45 }} value={lamp} onValueChange={setLamp} onValueCommit={(v) => say('lamp ' + v.x + ',' + v.y)} disabled={!b.charge} />
          </GlassPanel>
        </GlassTabBarPanel>
        <GlassTabBarPanel value="crew" className="mx-auto max-w-3xl px-4">
          <GlassOrgChart aria-label="Crew" items={crew} empty="Coming" value={who} onValueChange={(v) => { setWho(v); say('who ' + v) }} expanded={open} onExpandedChange={(e) => { setOpen(e); say('open ' + e) }} />
          {p && <GlassPanel className="mt-5 p-2"><GlassItem title={p.label} description={`${p.description}${watch.includes(p.value) ? ', you hear of them' : ''}`} actions={<GlassFollowButton variant="soft" label="Watch" pressedLabel="Watching" undoLabel="Stop" aria-label={`Watch ${p.label}`} pressed={watch.includes(p.value)} onPressedChange={async (on) => { await wait(400); if (p.value === 'sara') throw new Error('no'); setWatch((w) => (on ? [...w, p.value] : w.filter((x) => x !== p.value))); note(`${on ? 'watches' : 'leaves'} ${p.label}`) }} onPressError={() => toast.error('Sara is off')} />} /></GlassPanel>}
          <GlassButton className="mt-5" onClick={() => { const was = crew; setCrew([{ ...CREW[0]!, children: [CREW[0]!.children![0]!] }]); toast('South sent home', { action: { label: 'Undo', onAction: () => setCrew(was) } }) }}>Send South home</GlassButton>
        </GlassTabBarPanel>
        <GlassTabBarPanel value="shift" className="mx-auto grid max-w-3xl gap-4 px-4 md:grid-cols-2">
          <GlassPanel className="flex flex-col items-center gap-4 p-5"><GlassFlipClock seconds label="Control room" className="w-full" /><div className="flex gap-4"><GlassFlipClock size="sm" label="Plant, Perth" timeZone="Australia/Perth" hour12={false} /></div><p className="text-sm">Shift of {saved}</p></GlassPanel>
          <GlassPanel className="p-5"><GlassForm onSubmit={async (v) => { say('sent ' + JSON.stringify(v)); await wait(500); if (h === 0 && m === 0) return 'A shift has to last.'; if (h > 10) return { hours: 'Ten hours at most.' }; setSaved(`${h}:${String(m).padStart(2, '0')}`); note(`set the shift to ${h} h ${m}`) }} className="flex flex-col gap-4">
            <GlassField name="length"><GlassFieldLabel>Length of the shift</GlassFieldLabel><GlassWheelPicker><GlassWheel aria-label="Hours" name="hours" unit="h" options={HOURS} value={h} onValueChange={(v) => { setH(v as number); say('h ' + v) }} /><GlassWheel aria-label="Minutes" name="minutes" unit="min" loop options={MIN} value={m} onValueChange={(v) => { setM(v as number); say('m ' + v) }} /></GlassWheelPicker></GlassField>
            <GlassFormMessage sent="Everybody knows." /><GlassFormSubmit>Set it</GlassFormSubmit></GlassForm></GlassPanel>
        </GlassTabBarPanel>
        <GlassTabBarPanel value="log" className="mx-auto max-w-xl px-4"><GlassPanel className="p-5"><GlassActivityFeed aria-label="Log" size="sm" hold items={log} labels={{ empty: 'A quiet shift.' }} /></GlassPanel><GlassItemGroup aria-label="Robots" className="mt-4">{Object.values(bots).map((o) => <GlassItem key={o.name} title={o.name} actions={<GlassBattery size="md" {...{ value: o.charge, charging: o.charging }} aria-label={`${o.name}, battery`} />} />)}</GlassItemGroup></GlassTabBarPanel>
      </GlassTabBar>
      <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>{b.name} is running low</GlassDialogTitle><GlassDialogDescription>Plug it in, or it stays down there.</GlassDialogDescription><div className="grid place-items-center py-3"><GlassBattery size="lg" value={b.charge} charging={b.charging} aria-label="Left" /></div><GlassDialogFooter><GlassDialogClose>Go on</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setBots((a) => ({ ...a, [bot]: { ...a[bot]!, charging: true } })); note('plugged in ' + b.name) }}>Charge</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </div>)
}
