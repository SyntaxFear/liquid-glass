import { lazy, startTransition, Suspense, use, useDeferredValue, useEffect, useRef, useState, type ReactNode } from 'react'
const w = window as any
const Q = new URLSearchParams(location.search)
const mode = Q.get('mode') ?? 'now'
const log = (name: string, v: unknown) => void (w[name] ??= []).push(v)
/** Work of the page that takes a while with each value. */
const Heavy = ({ of }: { of: unknown }) => { const ms = +(Q.get('heavy') ?? 0); const t = performance.now(); while (performance.now() - t < ms); return <i hidden data-heavy="">{JSON.stringify(of) ?? ''}</i> }
/** A value of the page's that is answered in the way of `mode`. */
function useLate<T>(first: T, name = 'said'): [T, (v: T) => void] {
  const [v, set] = useState(first)
  const d = useDeferredValue(v)
  w['set_' + name] = set
  const put = (next: T) => { log(name, next); if (mode === 'frame') requestAnimationFrame(() => set(next)); else if (mode === 'trans') startTransition(() => set(next)); else if (/^late/.test(mode)) setTimeout(() => set(next), +mode.slice(4)); else set(next) }
  w['now_' + name] = mode === 'defer' ? d : v
  return [mode === 'defer' ? d : v, put]
}
const wait = <T,>(ms: number, v: T) => new Promise<T>((r) => setTimeout(() => r(v), ms))
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassControlCenter, GlassControlButton, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'

export const Keys = () => {
  const [v, set] = useLate<string>('mod+a')
  return <form><GlassField name="k"><GlassFieldLabel>Keys</GlassFieldLabel><GlassShortcutRecorder value={v} onValueChange={set} onRecordingChange={(on) => log('on', on)} refuse={(k) => k === 'mod+j' && 'Used'} /></GlassField><Heavy of={v} /><button type="button">next</button></form>
}
export const Lang = () => {
  const [v, set] = useLate<string>('en')
  return <div><GlassLanguageSwitcher languages={['en', 'de', 'fr', 'tr', 'ka']} value={v} onValueChange={set} /><Heavy of={v} /></div>
}
// The page's language is the state, as an i18n library has it: words come later.
const dict: Record<string, Promise<string>> = {}
const Words = ({ of }: { of: string }) => <p id="words">{use((dict[of] ??= wait(700, 'words ' + of)))}</p>
export const LangApp = () => {
  const [v, set] = useState('en')
  useEffect(() => { document.documentElement.lang = v }, [v])
  return <Suspense fallback={<p>loading</p>}><GlassLanguageSwitcher languages={['en', 'de', 'fr', 'tr', 'ka']} onValueChange={(n) => { log('said', n); mode === 'trans' ? startTransition(() => set(n)) : set(n) }} /><Words of={v} /></Suspense>
}
const I = () => <svg viewBox="0 0 24 24" width="24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>
export const Center = () => {
  const [v, set] = useLate(40)
  const [h, seth] = useLate(20, 'h')
  const [on, setOn] = useLate(false, 'wifi')
  return <form><GlassControlCenter variant={(Q.get('v') as any) ?? 'panel'}>
    <GlassControlToggle columns={2} label="Wi-Fi" description={on ? 'Home' : 'Off'} icon={<I />} pressed={on} onPressedChange={(n) => setOn(n)} />
    <GlassControlToggle label="Own" icon={<I />} onPressedChange={(n) => log('own', n)} /><GlassControlButton label="Press" icon={<I />} onClick={() => log('press', 1)} />
    <GlassControlSlider label="Sound" icon={<I />} value={v} onValueChange={set} onValueCommit={(n) => log('commit', n)} name="s" />
    <GlassControlSlider label="Light" icon={<I />} defaultValue={50} onValueChange={(n) => log('light', n)} onValueCommit={(n) => log('lightc', n)} />
    <GlassControlSlider label="Heat" orientation="horizontal" columns={2} icon={<I />} value={h} onValueChange={seth} onValueCommit={(n) => log('hc', n)} />
  </GlassControlCenter><Heavy of={[v, h, on]} /></form>
}
export const Tilt = () => {
  const [on, set] = useState(true); const [, again] = useState(0); w.show = set; w.again = again
  return <div style={{ background: 'linear-gradient(90deg,#0a84ff 50%,#ff9f0a 50%)', padding: 40 }}><div className="flex gap-6">{on && <GlassTiltCard id="t" className="w-60 p-5">Tilt<GlassTiltLayer>Layer</GlassTiltLayer><button onClick={() => log('b', 1)}>press</button></GlassTiltCard>}<GlassTiltCard id="u" variant="bare" className="h-40 w-60 bg-emerald-600 p-5 text-white">Bare</GlassTiltCard></div></div>
}
export const Spot = () => {
  const [n, set] = useState(2); const [v, sv] = useState<'plain' | 'glass'>((Q.get('v') as any) ?? 'plain'); w.n = set; w.variant = sv
  return <GlassSpotlightGroup className="grid grid-cols-2 gap-4 p-6">{Array.from({ length: n }, (_, i) => <GlassSpotlightCard key={i} variant={v} data-i={i} className="h-32 p-4">Card {i}</GlassSpotlightCard>)}</GlassSpotlightGroup>
}
export const Hold = () => {
  const [on, set] = useState(true), [off, so] = useState(false), [dur, sd] = useState(600); w.show = set; w.off = so; w.dur = sd
  return <div className="flex gap-4">{on && <GlassHoldButton id="h" variant={(Q.get('v') as any) ?? 'glass'} disabled={off} duration={dur} pendingLabel="Working" successLabel="Done" errorLabel="Failed" resetAfter={1000} onConfirm={() => { log('ok', performance.now()); return new Promise<void>((r, x) => setTimeout(() => (w.fail ? x(new Error('no')) : r()), w.ms ?? 700)) }} onConfirmError={() => log('err', 1)}>Hold to delete</GlassHoldButton>}<button>x</button></div>
}
const LazyCenter = lazy(() => wait(500, { default: Center })), LazyKeys = lazy(() => wait(300, { default: Keys }))
export const Late = () => <Suspense fallback={<p>wait</p>}><LazyCenter /><LazyKeys /></Suspense>
