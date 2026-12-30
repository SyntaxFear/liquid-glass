import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'

const spent = [
  { label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }] },
  { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Coffee', value: 64 }] },
]

export default function X() { return (<>
<GlassTreemap
  aria-label="Spent in October"
  data={spent}
  valueLabel="Spent"
  format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
/>

</>) }
