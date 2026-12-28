import { useEffect, useState, type ComponentProps } from 'react'

import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
import { GlassThemeScript, GlassThemeSwitcher, type GlassTheme } from '@/components/liquid-glass/glass-theme-switcher'

const w = globalThis as unknown as Record<string, unknown> & { said: string[] }
const say = (what: string) => void (w.said = [...(w.said ?? []), what])
const Said = (props: ComponentProps<typeof GlassThemeSwitcher>) => <GlassThemeSwitcher onValueChange={(v) => say(v)} {...props} />

export const Basic = () => <div className="w-full"><Said /></div>
export const Many = () => <div className="flex w-full flex-wrap gap-3"><Said /><Said compact /><Said showLabel /></div>
export const Empty = () => <div className="w-full"><Said options={[]} /></div>
export const Long = () => <div className="w-full"><Said showLabel labels={{ system: 'Wie das System es gerade eingestellt hat', light: 'Hell am Tag', dark: 'Dunkel in der Nacht' }} /></div>
export const Compact = () => <Said compact />
export const Two = () => <Said compact options={['light', 'dark']} />
export const Looks = () => (
  <div className="flex w-full flex-col items-start gap-4">
    {(['sm', 'md', 'lg'] as const).map((size) => <div key={size} className="flex flex-wrap items-center gap-3"><Said size={size} label={size} /><Said size={size} showLabel /><Said compact size={size} id={size} /></div>)}
    <GlassNavbar><GlassNavbarBrand href="#">Studio</GlassNavbarBrand><GlassNavbarActions><Said variant="plain" /><Said variant="plain" compact id="plain" /></GlassNavbarActions></GlassNavbar>
    <Said disabled label="off" /><Said compact disabled id="off" />
    <Said label="own" id="own" className="w-60" ref={(el) => { if (el) w.refs = ((w.refs as number) ?? 0) + 1; w.el = el }} />
  </div>
)
export function Held() {
  const [value, set] = useState<GlassTheme | undefined>()
  Object.assign(w, { set })
  return <><Said value={value} onValueChange={(v) => { say(v); if (w.how !== 'no') setTimeout(() => set(v), (w.how as number) ?? 0) }} /><Said compact value={value} onValueChange={(v) => { say(v); set(v) }} /></>
}
export function Part() {
  const [on, setOn] = useState(true)
  w.there = setOn
  return <><p id="out">Out</p>{on && <div id="part" className="rounded-3xl bg-white p-6 text-neutral-900 dark:bg-neutral-900 dark:text-white"><Said target="#part" storageKey={null} defaultValue="dark" /></div>}</>
}
export const Swept = () => <Said compact turn={(change, control) => { if (!sweepPage({ ...sweepFrom(control, 'center'), work: Promise.resolve(), change })) change() }} />
export const Scripted = () => <><GlassThemeScript storageKey="look" defaultValue="dark" /><Said storageKey="look" defaultValue="dark" /></>
export const InForm = () => <form onSubmit={(event) => { event.preventDefault(); say('sent') }}><Said /><Said compact /></form>
export function Going() {
  const [on, setOn] = useState(true)
  useEffect(() => { w.there = setOn })
  return on ? <Said /> : null
}
