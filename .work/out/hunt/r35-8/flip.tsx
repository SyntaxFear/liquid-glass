import { useState } from 'react'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { F } from './reset'
import { P } from './lay'
const w = (typeof window === 'undefined' ? {} : window) as any
const A: any = { ...F, ...P }
export const Rig = () => { const [k, set] = useState(''); w.show = set; w.keys = Object.keys(A).filter((x) => !/pdf|progressbar|^bar$/.test(x)); w.flips ??= 0
  return <main className="p-4">{k && <GlassFlipCard key={k} aria-label="Card" className="w-[480px] p-5" onFlippedChange={() => { w.flips++ }} front={<div id="it">{A[k]({ 'aria-label': 'It', name: 'v' })}</div>} back={<p>Back</p>} />}</main> }
