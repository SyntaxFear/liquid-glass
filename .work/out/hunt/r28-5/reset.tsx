import { useState } from 'react'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
const P = { x: 62, y: 30 }, E = [5, 3, -1, -3, 1, 4], G = 'linear-gradient(90deg, #ff2d55 0%, #6155f5 100%)'
export const Both = () => { const [v, set] = useState(P), [e, setE] = useState(E), [g, setG] = useState(G), [n, setN] = useState(0); return <form onChange={() => setN((x) => x + 1)}><output>{JSON.stringify([v, e, g])}</output><i>{n}</i><button type="button" id="turn" onClick={() => { setV2(set); setE([0, 0, 0, 0, 0, 0]); setG('linear-gradient(90deg, #000000, #ffffff)') }}>Other</button><button type="reset">Reset</button><GlassXYPad aria-label="F" value={v} defaultValue={P} onValueChange={set} x={{ name: 'x' }} y={{ name: 'y' }} /><GlassEqualizer aria-label="E" value={e} defaultValue={E} onValueChange={setE} /><GlassGradientPanel value={g} defaultValue={G} onValueChange={setG} /></form> }
const setV2 = (set: any) => set({ x: 5, y: 5 })
export const Yours = () => { const [v, set] = useState(P); return <form><output>{JSON.stringify(v)}</output><button type="button" id="turn" onClick={() => setV2(set)}>Other</button><button type="reset">Reset</button><GlassXYPad aria-label="F" value={v} onValueChange={set} /></form> }
