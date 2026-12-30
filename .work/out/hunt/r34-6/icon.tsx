import { useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassIconPanel, GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
export { default as Basic } from '@/docs/demos/glass-icon-picker-basic'
export { default as PanelDemo } from '@/docs/demos/glass-icon-picker-panel'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => void (w().said ??= []).push(x.join(' '))
const SunIcon = () => <svg viewBox="0 0 24 24" data-i="sun"><circle cx="12" cy="12" r="6" fill="currentColor" /></svg>
const CloudRainIcon = () => <svg viewBox="0 0 24 24" data-i="rain"><path d="M4 12h16v4H4z" fill="currentColor" /></svg>
const ICONS = [
  { name: 'sun', icon: <SunIcon />, group: 'Weather', keywords: ['day', 'bright'] },
  { name: 'cloud-rain', icon: <CloudRainIcon />, group: 'Weather' },
]
export const Usage = () => { const [icon, setIcon] = useState<string | null>('sun'); return <GlassIconPicker aria-label="Icon of the folder" icons={ICONS} value={icon} onValueChange={setIcon} /> }
const G = ['Weather', 'Food', 'Travel', 'Work']
const MANY: GlassIcon[] = Array.from({ length: 200 }, (_, i) => ({ name: `icon-${i}`, group: G[Math.floor(i / 50)], icon: i % 2 ? <SunIcon /> : <CloudRainIcon />, ...(i === 7 ? { label: 'Ömer’s lamp', keywords: ['torch light'] } : {}) }))
MANY.push({ name: 'CloudRainIcon', icon: <CloudRainIcon />, group: 'Food' })
export const Many = () => (
  <div className="flex flex-wrap gap-4 pt-96">
    <GlassIconPicker aria-label="A" id="a" icons={MANY} defaultValue="icon-120" suggested={['icon-9', 'nope', 'icon-120']} groupIcons={{ Food: <b data-food="">F</b>, Suggested: <b data-sug="">S</b> }} onValueChange={(v) => say('a', v)} onOpenChange={(o) => say('open', o)} closeOnSelect={false} side="top" size="sm" finalFocus="#end" />
    <GlassIconPicker aria-label="B" id="b" icons={MANY} clearable={false} defaultValue="icon-3" size="lg" tempo="quick" surface="liquid" className="rounded-xl">x</GlassIconPicker>
    <GlassIconPicker aria-label="C" id="c" icons={MANY} size="lg" labels={{ open: 'Symbol', search: 'Suchen', kinds: 'Arten', hint: 'Wähle', empty: 'Nichts', clear: 'Weg', suggested: 'Vorschläge', all: 'Alle', found: (n) => `${n} gefunden` }} suggested={['icon-9']}><i id="mine">?</i></GlassIconPicker>
    <GlassIconPicker aria-label="D" id="d" icons={MANY} defaultValue="icon-1" asChild><GlassButton>Choose…</GlassButton></GlassIconPicker>
    <GlassIconPicker aria-label="E" id="e" icons={MANY} disabled defaultValue="icon-1" />
    <button id="end">end</button>
  </div>
)
export const Form = () => (
  <><form id="f" onSubmit={(e) => { e.preventDefault(); say(JSON.stringify([...new FormData(e.currentTarget)])) }}>
    <GlassField name="icon"><GlassFieldLabel>Icon of the team</GlassFieldLabel><GlassIconPicker icons={MANY} required /></GlassField>
    <GlassIconPanel icons={MANY} name="panel" defaultValue="icon-60" suggested={['icon-9']} className="h-80 rounded-2xl" data-panel="" />
    <button>Send</button><button type="reset">Reset</button></form>
  <GlassIconPicker aria-label="Away" icons={MANY} name="away" form="f" defaultValue="icon-2" /></>
)
export const Fin = () => { const r = useRef<HTMLInputElement>(null), [o, s] = useState(false); return <><input ref={r} id="r" /><GlassIconPicker icons={ICONS} finalFocus={() => r.current!} open={o} onOpenChange={s} /><button id="b" onClick={() => s(true)}>open</button></> }
