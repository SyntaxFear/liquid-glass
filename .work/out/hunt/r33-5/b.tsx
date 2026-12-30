import { useEffect, useState } from 'react'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log = []
const say = (n: string) => (...x: any[]) => { w.log.push(n + ':' + JSON.stringify(x[0])) }
const use = () => { const [s, set] = useState<any>({}); useEffect(() => { w.put = (o: any) => set((x: any) => ({ ...x, ...o })) }, []); return s }
/** A lock screen: right, and it is gone; wrong, and it is off while the server looks */
export function Pin() { const s = use(); const [gone, go] = useState(false), [off, setOff] = useState(false), [v, set] = useState('')
  return <main style={{ height: 2000 }}><button id="out">out</button>{gone ? <p>Welcome</p> : <form><GlassNumberKeypad name="pin" maxLength={4} value={v} onValueChange={set} disabled={off || s.off} onComplete={(x) => { say('complete')(x); if (x === '2580') go(true); else { setOff(true); setTimeout(() => { setOff(false); set('') }, 700) } }} /></form>}</main> }
export function Calc() { const s = use(); const [v, set] = useState<number | null>(null)
  return <main style={{ height: 2000 }}><button id="out">out</button><p id="v">{String(v)}</p><GlassPopover open={s.open ?? false} onOpenChange={(open) => w.put({ open })}><GlassPopoverTrigger>Sum</GlassPopoverTrigger><GlassPopoverContent><GlassCalculator disabled={s.off} onResult={(x) => { say('result')(x); set(x); w.put({ open: false }) }} /></GlassPopoverContent></GlassPopover></main> }
export function Picks() { const s = use()
  return <main style={{ height: 2000 }}><button id="out">out</button><form style={{ display: 'grid', gap: 12 }}><GlassCountryPicker aria-label="Country" name="country" defaultValue="PT" disabled={s.off} onValueChange={say('country')} /><GlassTimeZonePicker aria-label="Zone" name="zone" defaultValue="Europe/Lisbon" disabled={s.off} onValueChange={say('zone')} /><GlassCardInput name="card" disabled={s.off} onValueChange={say('card')} /><button type="reset" id="rs">reset</button></form></main> }
export function Grad() { const s = use(); const [open, set] = useState(false)
  return <main style={{ height: 2000 }}><button id="out">out</button>{!s.gone && <GlassGradientPicker disabled={s.off} open={open} onOpenChange={(o) => { say('open')(o); set(o) }} onValueCommit={say('commit')} />}<p id="o">{String(open)}</p></main> }
export function Work() { const s = use(); const all = ['Acme', 'Beta', 'Corp'].filter((n) => !s.without?.includes(n)).map((n) => ({ value: n, name: n }))
  const p = () => new Promise((y, n) => { w.yes = y; w.no = () => n(new DOMException('x', 'AbortError')) })
  return <main style={{ height: 2000 }}><button id="out">out</button>{!s.gone && <><GlassWorkspaceSwitcher id="a" workspaces={all} disabled={s.off} onValueChange={(v) => { say('to')(v); return p() }} /></>}</main> }
export function Radar() { const s = use(); const n = s.n ?? 5
  return <main style={{ height: 2000, width: 420 }}><GlassRadarChart aria-label="r" x="k" data={Array.from({ length: n }, (_, i) => ({ k: 'Name ' + i, a: (i * 7) % 10 + 1, b: 5 }))} series={(s.one ? [{ key: 'a' }] : [{ key: 'a' }, { key: 'b' }]) as any} onActiveChange={say('active')} /><button id="out">out</button></main> }
