import { useState } from 'react'
import { GlassControlCenter, GlassControlSlider } from '@/components/liquid-glass/glass-control-center'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
const w = globalThis as any; w.heard = []; const say = (k: string) => (a: any) => { w.heard.push([k, a]) }
export function R() { const [p, set] = useState<any>({}); w.use = (n: any) => set((o: any) => ({ ...o, ...n })); return <form id="ff" onChange={(e) => say('react')((e.target as any).value)} ref={(f) => { for (const k of ['input', 'change']) f?.addEventListener(k, (e: any) => say(k)(e.target.value)) }}><GlassControlCenter><GlassControlSlider id="s" label="L" name="l" onValueChange={say('v')} onValueCommit={say('c')} {...p} /></GlassControlCenter><div id="k"><GlassEqualizer aria-label="K" name="k" bands={['K']} /></div><button type="reset">Reset</button></form> }
