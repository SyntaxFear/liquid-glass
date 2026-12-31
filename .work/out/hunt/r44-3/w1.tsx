import { useEffect, useState } from 'react'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
const w = () => window as any
const L = ({ id, children }: any) => <div data-l={id} className="mb-6">{children}</div>
const n = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i)
export const Late = () => {
  const [o, set] = useState<number[]>([]), [v, put] = useState(12), [d, dur] = useState<number | null>(null), [max, setMax] = useState<number>()
  useEffect(() => { const a = setTimeout(() => set(n(10, 20)), 400), b = setTimeout(() => (set(n(0, 40)), dur(4500000), setMax(7200000)), 1500); return () => (clearTimeout(a), clearTimeout(b)) }, [])
  useEffect(() => void (w().is = { v, d }))
  return <><L id="a"><GlassWheelPicker aria-label="a" options={o} value={v} onValueChange={put} /></L><L id="b"><GlassWheelPicker aria-label="b" options={o} defaultValue={15} onValueChange={(x) => (w().own = x)} /></L><L id="c"><GlassDurationPicker aria-label="c" value={d} max={max} onValueChange={dur} /></L></>
}
