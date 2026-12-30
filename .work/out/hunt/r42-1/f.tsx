'use client'
import { useEffect, useState } from 'react'
import { GlassMap, type GlassMapPlace } from '@/components/liquid-glass/glass-map'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
const S: GlassMapPlace[] = Array.from({ length: 12 }, (_, i) => ({ id: `s${i}`, label: `Shop ${i}`, lat: 41.69 + i * 0.01, lng: 44.75 + (i % 4) * 0.03 }))
export function M() {
  return <div className="flex w-80 flex-col gap-3"><GlassMaskedInput aria-label="zip" mask="#####" /><GlassMaskedInput aria-label="zips" mask={['#####', '#####-####']} /><GlassMaskedInput aria-label="tax" mask="##-#######" /><GlassMaskedInput aria-label="phone" literals mask={['+1 ### ### ####', '+44 #### ######']} /><GlassMaskedInput aria-label="serial" mask="SN-####" /><GlassMaskedInput aria-label="year" mask="20##" /><GlassMaskedInput aria-label="plate" mask="@@-###-@@" uppercase /><GlassMaskedInput aria-label="def" mask="#####" defaultValue="94103" /></div>
}
function One({ late, name, shown }: { late: number; name: string; shown: boolean }) {
  const [p, setP] = useState<GlassMapPlace[]>(late ? [] : S)
  useEffect(() => { if (late) { const t = setTimeout(() => setP(S), late); return () => clearTimeout(t) } }, [late])
  return <div style={{ display: shown ? '' : 'none' }}><GlassMap aria-label={name} places={p} className="h-60" /></div>
}
export function Tab() {
  const [on, set] = useState(false)
  return <div className="flex flex-col gap-3"><button onClick={() => set(!on)}>Map</button><One name="there" late={0} shown={on} /><One name="late" late={400} shown={on} /><One name="late2" late={2600} shown={on} /></div>
}
