import { useState } from 'react'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
const w = (typeof window === 'undefined' ? {} : window) as any
export function rig(C: any, base: any, cases: Record<string, any>) {
  return function Scene() {
    const names = Object.keys(cases)
    const [s, set] = useState({ n: names[0], k: 0 })
    w.H = { names, go: (n: string) => set((x) => ({ ...x, n })), fresh: (n: string) => set((x) => ({ n, k: x.k + 1 })) }
    const { wrap, ...props } = { ...base, ...cases[s.n] }
    return (
      <div data-ground="" className="relative min-h-[600px] p-6">
        <div className="absolute top-10 left-10 h-40 w-56 rounded-full bg-orange-400" /><div className="absolute top-52 left-48 h-56 w-40 bg-sky-500" />
        <div data-above="" className="shrink-0" />
        <div data-box="" className="relative"><C key={s.k} {...props} /></div>
      </div>
    )
  }
}
const noop = () => {}
const Dot = ({ r = 8 }: any) => <svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r={r} fill="none" stroke="currentColor" strokeWidth="2" /></svg>
const Sq = () => <svg viewBox="0 0 24 24" width="24" height="24"><path d="M5 5h14v14H5z" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
function CC({ on = true, v = 60, cols = 2, more = false, less = false, tone = 'blue', orient = 'vertical', off = false, group = true, ...p }: any) {
  return <GlassControlCenter aria-label="C" {...p}>
    {group && <GlassControlGroup label="Net"><GlassControlToggle label="Plane" tone="orange" icon={<Sq />} pressed={!on} /><GlassControlToggle label="Wifi" icon={<Dot />} pressed={on} /><GlassControlToggle label="Mob" tone="green" icon={<Dot r={5} />} pressed={on} />{!less && <GlassControlToggle label="Blue" icon={<Sq />} pressed={false} />}</GlassControlGroup>}
    <GlassControlSlider label="Bright" icon={<Dot />} value={v} orientation={orient} tone={tone} disabled={off} />
    <GlassControlSlider label="Vol" icon={<Sq />} value={100 - v} columns={2} rows={2} />
    <GlassControlToggle columns={cols} label="Focus" description={on ? 'Until 6 pm' : 'Off'} icon={<Dot />} pressedIcon={<Sq />} pressed={on} disabled={off} tone={tone} />
    <GlassControlButton columns={cols} rows={cols === 1 ? 1 : cols - 1} label="Camera" icon={<Sq />} />
    {more && <GlassControlTile label="Now">Playing</GlassControlTile>}
  </GlassControlCenter>
}
export const Center = rig(CC, {}, { a: {}, off1: { on: false }, v: { v: 5 }, cols1: { cols: 1 }, cols3: { cols: 3 }, more: { more: true }, less: { less: true, tone: 'green' }, horiz: { orient: 'horizontal' }, dis: { off: true }, glass: { variant: 'glass' }, bare: { variant: 'bare' }, wide: { className: 'w-[560px]' }, nogroup: { group: false } })
export const Hold = rig(GlassHoldButton, { children: 'Hold to delete', onConfirm: noop }, { a: {}, words: { children: 'Halten, um das Projekt zu löschen' }, icon: { icon: <Dot /> }, only: { icon: <Dot />, iconOnly: true }, soft: { variant: 'soft' }, sm: { size: 'sm' }, lg: { size: 'lg', tone: 'green' }, off: { disabled: true }, full: { className: 'w-full' }, frosted: { surface: 'frosted' } })
export const Joy = rig(GlassJoystick, { 'aria-label': 'J' }, { a: {}, sm: { size: 'sm' }, lg: { size: 'lg' }, x: { axis: 'x' }, y: { axis: 'y', color: '#f00' }, label: { label: 'Move' }, off: { disabled: true } })
const G = ['Home', 'Work', 'Play']; const I = (n: number, o = 0) => Array.from({ length: n }, (_, i) => ({ name: `icon-${i + o}`, group: G[(i + o) % 3], icon: (i + o) % 2 ? <Sq /> : <Dot r={3 + ((i + o) % 6)} /> }))
const [I60, I6, Iz, I30] = [I(60), I(6), [] as any[], I(40, 30)]
export const Panel = rig(GlassIconPanel, { icons: I60, value: 'icon-4' }, { a: {}, none: { value: null }, val: { value: 'icon-50' }, few: { icons: I6 }, empty: { icons: Iz }, other: { icons: I30, value: 'icon-33' }, sug: { suggested: ['icon-9', 'icon-3'] }, noclear: { clearable: false }, off: { disabled: true }, labels: { labels: { search: 'Suchen', hint: 'Wähle' } }, big: { className: 'w-full h-80' } })
export const Icon = rig(GlassIconPicker, { icons: I60, value: 'icon-4' }, { a: {}, none: { value: null }, val: { value: 'icon-5' }, sm: { size: 'sm' }, lg: { size: 'lg' }, off: { disabled: true }, frosted: { surface: 'frosted' }, open: { open: true }, })
export const Testi = rig(GlassTestimonial, { children: 'We were open again by noon, and nobody in the queue had noticed that anything was wrong, which is all one can ask of a thing like that on a Monday morning in March.', name: 'Ana Beridze', description: 'Runs a bakery', rating: 5 }, { a: {}, lg: { size: 'lg' }, glass: { variant: 'glass' }, plate: { variant: 'plate' }, lines: { lines: 2 }, rate: { rating: 3 }, norate: { rating: null }, href: { href: '#x', trailing: 'March' }, short: { children: 'Good.' }, linesglass: { lines: 2, variant: 'glass', size: 'lg' }, other: { name: 'Mateo Silva', description: undefined }, nomarks: { marks: false } })
export const Short = rig(GlassShortcutRecorder, { value: 'mod+k', onValueChange: noop, 'aria-label': 'S', className: 'w-56' }, { a: {}, none: { value: '' }, long: { value: 'mod+alt+shift+enter' }, sm: { size: 'sm' }, lg: { size: 'lg' }, off: { disabled: true }, thin: { className: 'w-32', value: 'mod+alt+shift+enter' }, wide: { className: 'w-full', value: 'mod+alt+shift+enter' }, frosted: { surface: 'frosted' } })
export const IconOpen = rig(GlassIconPicker, { icons: I60, value: 'icon-4', open: true }, { a: {}, empty: { icons: Iz }, few: { icons: I6 } })
