import { useState } from 'react'
import * as Di from '@/components/liquid-glass/glass-dialog'
const w: any = typeof window === 'undefined' ? {} : window
const say = (k: string, v: any) => (w.log ??= []).push(k + ':' + JSON.stringify(v))
export default { 'ic-dialog': () => { const [o, s] = useState(false); const [i, si] = useState(false); w.set = s; return <Di.GlassDialog open={o} onOpenChange={(x: any) => { say('outer', x); s(x) }}><Di.GlassDialogContent><Di.GlassDialogTitle>Outer</Di.GlassDialogTitle><Di.GlassDialog open={i} onOpenChange={(x: any) => { say('in', x); si(x) }}><Di.GlassDialogTrigger data-t="">T</Di.GlassDialogTrigger><Di.GlassDialogContent><Di.GlassDialogTitle>D</Di.GlassDialogTitle></Di.GlassDialogContent></Di.GlassDialog></Di.GlassDialogContent></Di.GlassDialog> } } as Record<string, any>
