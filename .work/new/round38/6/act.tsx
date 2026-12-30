import { Activity, useState } from 'react'
import { GlassMap } from '@/components/liquid-glass/glass-map'
const places = [{ label: 'Café', lat: 38.18, lng: -33.0 }, { label: 'Library', lat: 38.21, lng: -33.02 }, { label: 'Hotel', lat: 38.2, lng: -32.98 }]
export const Kept = () => { const [on, set] = useState(true); return <div style={{ width: 480 }}><button onClick={() => set(!on)}>turn</button><Activity mode={on ? 'visible' : 'hidden'}><GlassMap aria-label="Town" places={places} className="h-72" /></Activity></div> }
export const Plain = () => <div style={{ width: 480 }}><GlassMap aria-label="Town" places={places} className="h-72" /></div>
