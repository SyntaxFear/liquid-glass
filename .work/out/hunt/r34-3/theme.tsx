import { useState } from 'react'
import { GlassThemeSwitcher as S, GlassThemeScript } from '@/components/liquid-glass/glass-theme-switcher'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
export { default as Basic } from '@/docs/demos/glass-theme-switcher-basic'
export { default as Set } from '@/docs/demos/glass-theme-switcher-settings'
const w = globalThis as any
export const All = () => <div className="flex flex-wrap items-center gap-4">
  <S ref={(e) => { if (e) w.r = e }} id="one" className="mt-2" onValueChange={(v) => { (w.got ??= []).push(v) }} /><S showLabel label="Look" labels={{ dark: 'Night' }} /><span id="c1"><S compact ref={(e) => { if (e) w.c = e }} id="cc" labels={{ toDark: 'To night' }} /></span></div>
export const Sizes = () => <div id="z" className="flex flex-wrap items-center gap-4">{(['sm', 'md', 'lg'] as const).flatMap((s) => [<S key={s} size={s} />, <S key={s + 'c'} compact size={s} />, <S key={s + 'p'} size={s} variant="plain" />, <S key={s + 'q'} compact variant="plain" size={s} />])}</div>
export function Misc() { const [v, set] = useState<any>(undefined); return <div className="grid gap-4"><S label="Yours" value={v} onValueChange={(x) => { w.y = x; if (!w.hold) set(x) }} /><S label="Null" value={null} /><S label="Order" storageKey="k2" target="#part" defaultValue="light" options={['dark', 'light']} /><S label="Off" storageKey="k3" target="#p3" disabled /><S label="None" storageKey={null} target="#p4" /><div id="part">part</div><div id="p3" /><div id="p4" /></div> }
export const Turn = () => <div className="p-10"><S compact turn={(change, control) => { w.ctl = control.tagName; const played = sweepPage({ ...sweepFrom(control, 'center'), work: Promise.resolve(), change }); w.played = !!played; if (!played) change() }} /></div>
export const Script = () => <><GlassThemeScript storageKey="kk" defaultValue="dark" nonce="abc" /><S storageKey="kk" defaultValue="dark" /></>
