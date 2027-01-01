import { useEffect, useState } from 'react'
import { GlassControlCenter, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
const A = ({ ms }: { ms: number }) => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((x) => x + 1), ms); return () => clearInterval(t) }, [ms]); return <GlassControlCenter className="m-8" aria-label="x"><GlassControlToggle columns={2} defaultPressed tone="green" label="Load the car" description={`${n}% of it`} icon={<b>c</b>} /></GlassControlCenter> }
export const Fast = () => <A ms={150} />
export const Half = () => <A ms={500} />
export const Second = () => <A ms={1000} />
