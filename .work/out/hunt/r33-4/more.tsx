import { useEffect, useState, type ReactNode } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const w = window as any
w.calls = []
const c = (name: string) => (...a: any[]) => { w.calls.push(name + ' ' + a.map((x) => { try { return JSON.stringify(x)?.slice(0, 60) } catch { return '?' } }).slice(0, 1).join()) ; return w.answer?.(name, ...a) }
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const x of b) s += String.fromCharCode(x); return `data:audio/wav;base64,${btoa(s)}` }
const songs = ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((id, i) => ({ id, title: `Song ${id}`, artist: 'Loma', src: quiet(20, i), duration: 20, peaks: i % 2 ? [0.2, 0.8, 0.5] : undefined }))
const icon = () => <svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z" /></svg>
const words = 'quiet breakfast garden view staff pool beds coffee stairs lift noise wifi'.split(' ')
type P = { dis?: boolean; me: string }
/** Each with new arrays, objects and functions on every render. */
export const things: Record<string, (p: P) => ReactNode> = {
  battery: () => <div className="flex gap-3"><GlassBattery size="lg" value={64} charging label="Phone" format={{ style: 'percent' }} /><GlassBattery value={10} label="Mouse" /><GlassBattery size="md" value={null} label="x" /></div>,
  'analog-clock': () => <div className="flex gap-3"><GlassAnalogClock label="Here" /><GlassAnalogClock seconds size="md" label="s" /><GlassAnalogClock at={new Date(1e12)} timeZone="UTC" size="sm" label="at" /></div>,
  'onboarding-checklist': ({ dis, me }) => <GlassOnboardingChecklist title="Get started" steps={['a', 'b', 'c'].map((value) => ({ value, label: `Step ${value}`, description: 'Why', action: <GlassSoftButton>Go {value}</GlassSoftButton>, disabled: dis }))} onValueChange={c(me + 'value')} onOpenChange={c(me + 'open')} onDismiss={c(me + 'dismiss')} />,
  'word-cloud': ({ me }) => <GlassWordCloud aria-label="Words" className="w-96" data={words.map((label, i) => ({ label, value: 60 - i * 4 }))} format={{ maximumFractionDigits: 0 }} onActiveChange={c(me + 'active')} />,
  'control-center': ({ dis, me }) => <GlassControlCenter aria-label="Controls"><GlassControlGroup label="Net"><GlassControlToggle label="Wi-Fi" icon={icon()} defaultPressed onPressedChange={c(me + 'wifi')} disabled={dis} /><GlassControlToggle label="Blue" icon={icon()} disabled={dis} /></GlassControlGroup><GlassControlSlider label="Light" icon={icon()} defaultValue={50} disabled={dis} onValueChange={c(me + 'light')} onValueCommit={c(me + 'left')} format={(n: number) => `${n}`} /><GlassControlToggle columns={2} label="Focus" description="Until 6" icon={icon()} disabled={dis} /><GlassControlButton label="Torch" icon={icon()} onClick={c(me + 'torch')} disabled={dis} /></GlassControlCenter>,
  gauge: () => <div className="flex gap-3"><GlassGauge size="lg" value={72} label="CPU" target={80} showRange zones={[{ from: 0, label: 'Ok' }, { from: 60, label: 'Warm', tone: 'orange' }]} format={(v) => `${v}°`} /><GlassGauge tube={false} value={null} label="none" /></div>,
  'follow-button': ({ dis, me }) => <div className="flex gap-3"><GlassFollowButton aria-label="Follow Ana" disabled={dis} onPressedChange={c(me + 'follow')} onPressError={c(me + 'error')} icon={icon()} /><GlassFollowButton variant="soft" defaultPressed disabled={dis} onPressedChange={c(me + 'soft')} /></div>,
  'sankey-chart': ({ me }) => <GlassSankeyChart aria-label="Money" className="w-[34rem]" data={[{ from: 'Pay', to: 'Home', value: 40 }, { from: 'Pay', to: 'Food', value: 20 }, { from: 'Home', to: 'Rent', value: 30 }, { from: 'Home', to: 'Power', value: 10 }]} nodes={[{ id: 'Pay', label: 'Pay' }, { id: 'Home', tone: 'green' }]} format={{ maximumFractionDigits: 0 }} onActiveChange={c(me + 'active')} />,
  'lock-screen': ({ me }) => <GlassLockScreen check={c(me + 'check') as any} onLockedChange={c(me + 'locked')} start={<button>Torch</button>}><p>News</p></GlassLockScreen>,
  'lock-inline': ({ me }) => <div className="relative h-[560px] w-80 overflow-clip rounded-3xl bg-white"><button id="under">Under</button><GlassLockScreen inline wallpaper={<div style={{ background: '#357' }} />} check={c(me + 'check') as any} onLockedChange={c(me + 'locked')} /></div>,
  'result-page': ({ me }) => <div><GlassResultPage title="Paid" autoFocus details={<p>Booking</p>} actions={<GlassResultPageAction onClick={c(me + 'go')}>Go</GlassResultPageAction>}>Tickets</GlassResultPage><GlassResultPage size="md" kind="error" title="No" /></div>,
  'result-pending': () => <GlassResultPage kind="pending" title="Waiting" />,
  'quick-look': ({ me }) => <GlassQuickLook files={[{ name: 'Words.txt', size: 9, src: 'data:text/plain,one two' }, { name: 'Code.ts', src: 'data:text/plain,const%20a%20=%201' }, { name: 'S.wav', src: songs[0].src }, { name: 'Red.svg', src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><path fill="red" d="M0 0h300v200H0z"/></svg>') }]} onOpenChange={c(me + 'open')} onIndexChange={c(me + 'index')}><div className="flex">{[0, 1, 2, 3].map((i) => <GlassQuickLookItem key={i} index={i} />)}</div></GlassQuickLook>,
  stopwatch: ({ dis, me }) => <GlassStopwatch disabled={dis} onLapsChange={c(me + 'laps')} onRunningChange={c(me + 'running')} onReset={c(me + 'reset')} lapName={(n) => `Lap ${n}`} />,
  'stopwatch-runs': ({ me }) => <GlassStopwatch defaultRunning onRunningChange={c(me + 'running')} onLapsChange={c(me + 'laps')} />,
  'world-clock': ({ me }) => <div className="w-80"><GlassWorldClock cities={[{ timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Tokyo' }]} onRemove={c(me + 'remove')} /><GlassWorldClock seconds cities={[{ timeZone: 'Asia/Tokyo' }]} /></div>,
  'shopping-cart': ({ me }) => <GlassShoppingCart className="w-96" items={[{ id: 'a', title: 'Mug', price: 12, quantity: 2, media: icon() }, { id: 'b', title: 'Pot', price: 30 }]} adjustments={[{ label: 'Delivery', amount: 4.5 }]} onQuantityChange={c(me + 'quantity')} onRemove={c(me + 'remove')} onCheckout={c(me + 'checkout')} />,
  playlist: ({ me }) => <GlassPlaylist tracks={songs.map((s) => ({ ...s }))} className="h-96" onValueChange={c(me + 'song')} onShuffleChange={c(me + 'shuffle')} onRepeatChange={c(me + 'repeat')} trackActions={() => [{ label: 'Remove', icon: icon(), onSelect: c(me + 'rm') }]} />,
}
type S = { t?: string; on?: boolean; n?: number; dis?: boolean; two?: boolean; far?: boolean; where?: string; many?: number }
/** Empty until `window.put({ t, on })`. */
export function Kit() {
  const [s, set] = useState<S>({})
  useEffect(() => { w.put = (more: S) => set((was) => ({ ...was, ...more })); let k: any; w.spin = (on: boolean) => { clearInterval(k); if (on) k = setInterval(() => set((was) => ({ ...was, n: (was.n ?? 0) + 1 })), 100) } }, [])
  const T = s.t ? things[s.t] : null
  const one = s.on && T ? <div data-one="">{T({ dis: s.dis, me: '' })}</div> : null
  return <><input id="field" aria-label="field" />{s.far && <div className="h-[2500px]" />}{one}{s.on && s.two && T && <div data-two="" className="mt-6">{T({ dis: s.dis, me: '2' })}</div>}{s.on && T && Array.from({ length: s.many ?? 0 }, (_, i) => <div key={i}>{T({ me: 'm' })}</div>)}<div className="h-[1500px]" /></>
}
export function InTabs() {
  const [s, set] = useState<S>({}); w.put = (m: S) => set((x) => ({ ...x, ...m }))
  const T = s.t ? things[s.t] : null
  return <><button id="flip" onClick={() => set((x) => ({ ...x, on: !x.on }))}>flip</button><div hidden={!s.on}>{T?.({ me: '' })}</div></>
}
export function InSheet() {
  const [s, set] = useState<S>({}); w.put = (m: S) => set((x) => ({ ...x, ...m }))
  const T = s.t ? things[s.t] : null
  return <><p>page</p><div className="h-[1500px]" /><GlassSheet open={!!s.on} onOpenChange={(on) => set((x) => ({ ...x, on }))}><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle>{T?.({ me: '' })}</GlassSheetContent></GlassSheet></>
}
void GlassTabs
import { GlassResultPage as R } from '@/components/liquid-glass/glass-result-page'
/** The page keeps the state and the component is on a route that goes and comes. */
export function Route() {
  const [on, set] = useState(true), [done, setDone] = useState<string[]>([]), [laps, setLaps] = useState<number[]>([]), [run, setRun] = useState(false), [ms, setMs] = useState(0), [song, setSong] = useState<string | null>('f'), [q, setQ] = useState(2), [items, setItems] = useState(['a', 'b'])
  w.route = set
  return <>{on ? <div data-one=""><GlassOnboardingChecklist title="Go" steps={['a', 'b', 'c'].map((value) => ({ value, label: `Step ${value}`, description: 'Why', action: <GlassSoftButton onClick={() => setDone((d) => [...d, value])}>Do {value}</GlassSoftButton> }))} value={done} onValueChange={setDone} />
    <GlassStopwatch defaultValue={ms} laps={laps} onLapsChange={setLaps} onRunningChange={(r, m) => { setRun(r); setMs(m) }} />
    <GlassPlaylist className="h-96" tracks={songs} value={song} onValueChange={setSong} />
    <GlassShoppingCart className="w-96" items={items.map((id) => ({ id, title: id, price: 5, quantity: id === 'a' ? q : 1 }))} onQuantityChange={(_, n) => setQ(n)} onRemove={(id) => new Promise<void>((y) => setTimeout(() => { setItems((l) => l.filter((x) => x !== id)); y() }, 500))} /></div> : <p>Elsewhere</p>}<i data-run={String(run)} /></>
}
/** 40 of them. */
export function Forty() { const [t, set] = useState(''); w.many = set; const T = things[t]; return <div className="flex flex-wrap gap-2">{T && Array.from({ length: 40 }, (_, i) => <div key={i}>{T({ me: '' })}</div>)}</div> }
void R
