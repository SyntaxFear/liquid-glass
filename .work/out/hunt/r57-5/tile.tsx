import { useState } from 'react'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
const data = [{ label: 'Bread', children: [{ label: 'Rye', value: 820 }, { label: 'Wheat', value: 640 }, { label: 'Spelt', value: 210 }] }, { label: 'Sweet', children: [{ label: 'Buns', value: 430 }, { label: 'Tart', value: 190 }] }, { label: 'Coffee', value: 260 }]
export function Plain() { const [on, set] = useState(false); return <div className="max-w-3xl"><button onClick={() => set(!on)}>show</button>{on && <GlassTreemap aria-label="Sold" data={data} height={280} />}</div> }
