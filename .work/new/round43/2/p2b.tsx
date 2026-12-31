import { useState } from 'react'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
const w = globalThis as any; w.heard = []; const say = (k: string) => (...a: any[]) => { w.heard.push([k, a[0], a[1]?.reason]) }
const spaces = [{ value: 'a', name: 'Harbour', detail: '24' }, { value: 'b', name: 'Personal' }, { value: 'c', name: 'Third' }]
export function Prom() { const [v, set] = useState<string | null>('a'); return <><GlassWorkspaceSwitcher workspaces={spaces} value={v} defaultOpen onOpenChange={say('open')} onValueChange={async (n) => { say('ws')(n); await new Promise((r) => setTimeout(r, 900)); if (n === 'c') throw 1; set(n) }} />
 <GlassWorkspaceSwitcher label="Own" workspaces={spaces} onValueChange={(n) => new Promise((r, j) => setTimeout(n === 'c' ? j : r, 900))} /></> }
export function Open() { const [o, set] = useState(false); w.set = set; return <GlassWorkspaceSwitcher workspaces={spaces} open={o} onOpenChange={(n, d) => { say('open')(n, d); set(n) }} trigger={<button className="p-2" aria-label="Mine">row</button>}><GlassMenuItem>Leave</GlassMenuItem></GlassWorkspaceSwitcher> }
export const Tilt = () => <GlassTiltCard tilt={20} className="m-10 w-80 p-5"><GlassTiltLayer><GlassSelect aria-label="Pick" defaultValue="x" options={[{ value: "x", label: "Ex" }, { value: "y", label: "Why" }]} /></GlassTiltLayer><p className="h-40">x</p></GlassTiltCard>
