import { useState } from 'react'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassControlCenter, GlassControlSlider } from '@/components/liquid-glass/glass-control-center'
const w = window as any
/** A page that refuses, at once, what goes past 60. */
export const Clamp = () => { const [v, set] = useState({ x: 40, y: 50 }), [s, ss] = useState(40); w.v = v; w.s = s; return <div><GlassXYPad value={v} onValueChange={(n) => { if (n.x <= 60) set(n) }} /><GlassControlCenter><GlassControlSlider label="Sound" value={s} onValueChange={(n) => { if (n <= 60) ss(n) }} /></GlassControlCenter></div> }
