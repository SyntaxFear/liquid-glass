import { useEffect, useState, type ReactNode } from 'react'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
const w = globalThis as any
const say = (x: unknown) => { (w.said ??= []).push(x) }
export const quiet = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000), f = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24], b = [82, 73, 70, 70, ...f(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...f(16), 1, 0, 1, 0, ...f(8000), ...f(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...f(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const Dot = ({ n = 0 }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx={12} cy={12} r={3 + (n % 7)} /></svg>
const tick = () => { const [n, set] = useState(0); useEffect(() => { const id = setInterval(() => set((x) => x + 1), 100); return () => clearInterval(id) }, []); return n }
const Say = ({ n }: { n: number }) => <i data-n={n} hidden />
const icons = () => Array.from({ length: 400 }, (_, i) => ({ name: `shape-${i}`, icon: <Dot n={i} />, group: `Group ${Math.floor(i / 40)}`, keywords: [`k${i}`] }))

export const Icon = () => { const n = tick(); const [v, set] = useState<string | null>('shape-250'); return <><Say n={n} /><GlassIconPicker aria-label="Icon of the folder" icons={icons()} value={v} onValueChange={(x) => { say(x); set(x) }} suggested={['shape-3']} /></> }
export const IconPanel = () => { const n = tick(); const [v, set] = useState<string | null>('shape-250'); return <><Say n={n} /><GlassIconPanel icons={icons()} value={v} onValueChange={(x) => { say(x); set(x) }} /></> }
const PANEL = icons()
export const IconHidden = () => { const [on, set] = useState(false); return <><button onClick={() => set(!on)}>show</button><div style={{ display: on ? undefined : 'none' }}><GlassIconPanel icons={PANEL} defaultValue="shape-250" /></div></> }
export const Code = () => { const n = tick(); const [text, set] = useState('{\n  "a": 1\n}'); return <><Say n={n} /><GlassCodeEditor title={<b>theme.json</b>} lang="json" value={text} onValueChange={(x) => { say(x); setTimeout(set, 80, x) }} problems={[{ line: 2, message: 'Too small' }]} labels={{ copy: 'Copy it' }} maxRows={6} /></> }
export const Clock = () => { const n = tick(); const [c, set] = useState([{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }]); return <><Say n={n} /><GlassWorldClock aria-label="Our offices" cities={c.map((x) => ({ ...x }))} seconds onRemove={(x) => { say(x.timeZone); set((all) => all.filter((y, i) => i !== all.findIndex((z) => z.timeZone === x.timeZone))) }} /></> }
export const Bat = () => { const n = tick(); return <><Say n={n} /><GlassBattery size="lg" value={50 + (n % 3)} charging={n % 20 < 10} label="Phone" /><GlassBattery value={12} aria-label="Phone, battery" format={(v) => `${v} %`} /></> }
export const Scatter = () => { const n = tick(); return <><Say n={n} /><GlassScatterPlot aria-label="Houses" data={Array.from({ length: 40 }, (_, i) => ({ km: (i * 7) % 40, price: 40 + ((i * 13) % 60), name: `House ${i}`, place: i % 2 ? 'Town' : 'Hills' }))} x={(r) => r.km} xLabel="Distance" y={(r) => r.price} yLabel="A night" label="name" group="place" groups={[{ key: 'Town' }, { key: 'Hills', color: 'teal' }]} onActiveChange={(x) => say(x)} /></> }
export const Leader = () => { const n = tick(); const [s, set] = useState(0); w.score = set; return <><Say n={n} /><GlassLeaderboard aria-label="This week" podium max={5} items={Array.from({ length: 9 }, (_, i) => ({ id: `p${i}`, name: `Person ${i}`, score: 1000 - i * 50 + (i === 4 ? s : 0), me: i === 7, onSelect: () => say(i), change: i - 2 }))} /></> }
export const Apps = () => { const n = tick(); const [v, set] = useState('a3'); return <><Say n={n} /><GlassAppSwitcher value={v} onValueChange={(x) => { say(x); set(x) }} apps={Array.from({ length: 12 }, (_, i) => ({ value: `a${i}`, label: `App ${i}`, icon: <Dot n={i} />, color: '#1e6ef4' }))}><GlassSoftButton>All</GlassSoftButton></GlassAppSwitcher></> }
export const Hold = () => { const n = tick(); return <><Say n={n} /><GlassHoldButton icon={<Dot />} duration={500} resetAfter={500} pendingLabel="Deleting" successLabel="Deleted" onConfirm={async () => { say('go'); await new Promise((r) => setTimeout(r, 300)) }}>{`Hold to delete ${n % 2}`}</GlassHoldButton></> }
export const Bento = () => { const n = tick(); return <><Say n={n} /><GlassBentoGrid columns={4}><GlassBentoTile across={2} down={2} title={<h3>The house</h3>} media={<img src="/x.svg" alt="" />} /><GlassBentoTile title={<h3>Tonight</h3>}><input aria-label="in" /></GlassBentoTile><GlassBentoTile title={<h3>Rating</h3>}>4</GlassBentoTile><GlassBentoTile across={2} title={<h3>Bookings</h3>}>9</GlassBentoTile></GlassBentoGrid></> }
export const Pricing = () => { const n = tick(); return <><Say n={n} /><GlassPricingTable periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: <>Yearly −20%</>, unit: 'a month, paid yearly' }]} plans={[{ value: 'solo', title: 'Solo', price: 0, unit: 'for good', features: ['1 seat'] }, { value: 'team', title: 'Team', price: { month: 15, year: 12 }, highlighted: true, features: ['10 seats', 'Shared pages'] }]} onChoose={async (plan, period) => { say(`${plan} ${period}`); await new Promise((r) => setTimeout(r, 600)) }} /></> }
export const Spot = () => { const n = tick(); return <><Say n={n} /><GlassHotspots aria-label="Parts of the boat"><svg viewBox="0 0 600 300" className="block w-full"><rect width="600" height="300" fill="#9cc" /></svg>{[1, 2].map((k) => <GlassHotspot key={k} x={30 * k} y={42} label={`Sail ${k}`} onOpenChange={(o) => say(o)}><GlassPopoverTitle>Sail</GlassPopoverTitle><GlassPopoverDescription>Cotton.</GlassPopoverDescription><input aria-label="note" /></GlassHotspot>)}</GlassHotspots></> }
export const Board = () => { const n = tick(); const [v, set] = useState<string[]>(['a']); return <><Say n={n} /><GlassOnboardingChecklist title="Get ready" value={[...v]} onValueChange={(x) => { say(x.join()); set(x) }} onDismiss={() => say('bye')} steps={['a', 'b', 'c'].map((value) => ({ value, label: `Step ${value}`, description: 'So that we know.', action: <GlassSoftButton onClick={() => set((o) => [...o, value])}>{`Go ${value}`}</GlassSoftButton> }))} /></> }
const songs = Array.from({ length: 30 }, (_, i) => ({ src: quiet(20, i), i }))
export const List = () => { const n = tick(); return <><Say n={n} /><GlassPlaylist title="Harbour" tracks={songs.map(({ src, i }) => ({ id: `s${i}`, title: `Song ${i}`, artist: 'Loma', src, duration: 20, cover: i % 2 ? <Dot n={i} /> : undefined }))} onValueChange={(x) => say(x)} trackActions={(t) => [{ label: 'Remove', icon: <Dot />, onSelect: () => say(t.id) }]} /></> }
export const All: () => ReactNode = () => <div className="flex flex-col gap-6"><Icon /><Code /><Clock /><Bat /><Scatter /><Leader /><Apps /><Hold /><Bento /><Pricing /><Spot /><Board /><List /></div>
