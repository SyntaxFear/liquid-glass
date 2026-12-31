import { useState } from 'react'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
import { GlassThemeScript, GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import A from '@/docs/demos/glass-theme-switcher-basic'
import B from '@/docs/demos/glass-theme-switcher-settings'
const W = () => window as any
export const Demos = () => <div className="flex flex-col gap-8"><A /><B /></div>
export function All() {
  const [o, set] = useState<any>({}); W().set = (x: any) => set((a: any) => ({ ...a, ...x })); W().log ??= []
  return <div className="flex gap-4" id="r"><GlassThemeSwitcher id="t" ref={(e) => { W().el = e }} defaultValue="dark" storageKey="mine" onValueChange={(v) => W().log.push(v)} labels={{ system: 'Wie das System', toLight: 'Hell machen', toDark: 'Dunkel machen' }} label="Thema" {...o} /><GlassThemeSwitcher compact storageKey="mine" id="c" labels={{ toLight: 'Hell machen', toDark: 'Dunkel machen' }} /></div>
}
/** swept.tsx of the page. */
export const Swept = () => <GlassThemeSwitcher compact turn={(change, control) => { const played = sweepPage({ ...sweepFrom(control, 'center'), work: Promise.resolve(), change }); W().played = played; if (!played) change() }} />
/** next-themes.tsx of the page. */
export function Next() { const [theme, setTheme] = useState<string | undefined>(undefined); W().know = setTheme; return <><GlassThemeSwitcher value={theme} onValueChange={setTheme} /><GlassThemeSwitcher compact value={theme} onValueChange={setTheme} /></> }
export const Script = () => <><GlassThemeScript storageKey="k</script>" defaultValue="dark" nonce="abc" /><p>x</p></>
export const Var = () => <div className="flex flex-col items-start gap-6">{(['hybrid', 'liquid', 'frosted'] as const).map((s, i) => <div key={s} className="flex items-center gap-4 rounded-3xl bg-[#0f766e] p-5"><GlassThemeSwitcher surface={s} size={(['sm', 'md', 'lg'] as const)[i]} showLabel={i === 2} value={(['light', 'dark', 'system'] as const)[i]} /><GlassThemeSwitcher compact surface={s} size={(['sm', 'md', 'lg'] as const)[i]} value="dark" /></div>)}
  <GlassPanel className="flex flex-wrap items-center gap-3 p-4"><GlassThemeSwitcher variant="plain" size="lg" value="light" options={['dark', 'light']} /><GlassThemeSwitcher variant="plain" compact size="lg" value="light" /><GlassThemeSwitcher variant="plain" value={null} /><GlassThemeSwitcher disabled showLabel value="dark" size="sm" /></GlassPanel></div>
