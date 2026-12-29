import { useEffect, useState, type ReactNode } from 'react'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string) => (v: unknown) => void (w[n] = [...(w[n] ?? []), v])
/** The page around it draws anew ten times a second. */
const useTick = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((n) => n + 1), 100); return () => clearInterval(t) }, []); return n }
const Dot = () => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>
const Box = ({ n, children }: { n: number; children: ReactNode }) => <div data-n={n}><div id="it">{children}</div></div>
export const Country = () => { const n = useTick(); return <Box n={n}><GlassCountryPicker aria-label="Country" countries={['DE', 'FR', 'IT', 'ES', 'GE', 'GB', 'JP', 'US', 'PT', 'PL', 'SE', 'NO', 'FI', 'DK', 'AT', 'CH']} suggested={['GE', 'DE']} onValueChange={(v) => log('said')(v)} /></Box> }
export const Keyboard = () => { const n = useTick(); const [v, set] = useState(''); return <Box n={n}><GlassInput aria-label="Name" value={v} onValueChange={(x: string) => set(x)} /><GlassVirtualKeyboard layout={{ rows: ['abc', 'def', 'ghi'] }} extra={['@', '.com']} labels={{ space: 'gap' }} /></Box> }
export const Month = () => { const n = useTick(); return <Box n={n}><GlassMonthPicker aria-label="Month" today="2026-10-10" onValueChange={(v) => log('said')(v)} /></Box> }
export const Pad = () => { const n = useTick(); const [v, set] = useState({ x: 10, y: 20 }); return <Box n={n}><GlassXYPad value={{ ...v }} onValueChange={(v) => set(v)} onValueCommit={(v) => log('commit')(v)} x={{ label: 'Pan', format: (v: number) => `${v}` }} y={{ label: 'Tilt', format: { maximumFractionDigits: 0 } }} /></Box> }
export const Radar = () => { const n = useTick(); return <Box n={n}><GlassRadarChart aria-label="Skills" data={[{ k: 'Speed', a: 4, b: 5 }, { k: 'Power', a: 3, b: 7 }, { k: 'Range', a: 8, b: 2 }, { k: 'Agility', a: 6, b: 6 }]} x={(r) => r.k} series={[{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }]} format={(v: number) => `${v} pt`} /></Box> }
export const Org = () => { const n = useTick(); return <Box n={n}><GlassOrgChart aria-label="Team" onValueChange={(v) => log('said')(v)} items={[{ value: 'a', label: 'Ana', icon: undefined, children: [{ value: 'b', label: 'Bo', children: [{ value: 'c', label: 'Cy' }] }, { value: 'd', label: 'Di', icon: <Dot /> }] }]} /></Box> }
export const Control = () => { const n = useTick(); const [v, set] = useState(50), [on, turn] = useState(false); return <Box n={n}><GlassControlCenter aria-label="Controls"><GlassControlGroup label="G"><GlassControlToggle label="Wi-Fi" icon={<Dot />} pressed={on} onPressedChange={(p) => turn(p)} /><GlassControlToggle label="Blue" icon={<Dot />} /></GlassControlGroup><GlassControlSlider label="Volume" icon={<Dot />} value={v} onValueChange={(x) => set(x)} onValueCommit={(x) => log('commit')(x)} format={(x: number) => `${x}`} /><GlassControlToggle columns={2} label="Focus" description={<b>On</b>} icon={<Dot />} /><GlassControlButton label="Go" icon={<Dot />} onClick={() => log('go')(1)} /></GlassControlCenter></Box> }
export const Theme = () => { const n = useTick(); const [v, set] = useState('light'); return <Box n={n}><GlassThemeSwitcher value={v} onValueChange={(x) => set(x)} options={['light', 'dark', 'system']} labels={{ light: 'Hell' }} showLabel /><GlassThemeSwitcher compact value={v} onValueChange={(x) => set(x)} /></Box> }
export const Flip = () => { const n = useTick(); return <Box n={n}><GlassFlipCard aria-label="Card" className="h-40 w-60 p-5" front={<p>Front</p>} back={<p>Back</p>} onFlippedChange={(v) => log('said')(v)} /></Box> }
export const Coupon = () => { const n = useTick(); return <Box n={n}><GlassCoupon offer={<b>20%</b>} title={<i>First</i>} code="HELLO" expires="2099-01-31" expiresLabel={(d) => `Till ${d}`} onApply={() => new Promise((r) => setTimeout(() => r(true), 1000))} /></Box> }
export const Share = () => { const n = useTick(); return <Box n={n}><GlassShareSheet><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title="Walk" url="/walk" description={<b>6 km</b>}><GlassShareSheetRow label="People">{Array.from({ length: 12 }, (_, i) => <GlassShareSheetTarget key={i} label={`Person ${i}`} onSelect={() => new Promise((r) => setTimeout(r, 1200))} />)}</GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction label="Save" icon={<Dot />} onSelect={() => log('said')(1)} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet></Box> }
export const Scroll = () => { const n = useTick(); return <Box n={n}><GlassScrollProgress id="line" from={'article'} ref={(el) => { log('ref')(!!el) }} /><article style={{ height: 3000 }}>x</article></Box> }
export const Json = () => { const n = useTick(); return <Box n={n}><GlassJsonViewer aria-label="Data" search="Find" data={{ at: n, user: { name: 'Ana', roles: ['a', 'b'] }, list: Array.from({ length: 200 }, (_, i) => ({ i })) }} countLabel={(c) => `${c}`} /></Box> }
export const Magnify = () => { const n = useTick(); return <Box n={n}><GlassMagnifier rest={{ x: 30, y: 30 }} className="h-60 w-80" ref={(el) => { log('ref')(!!el) }}><div style={{ width: 320, height: 240, background: 'orange' }}>Words</div></GlassMagnifier></Box> }
