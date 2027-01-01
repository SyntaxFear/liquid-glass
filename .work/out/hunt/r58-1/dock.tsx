import { useState } from 'react'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
export function D() { const [n, set] = useState(2); return <div className="p-20"><GlassDock aria-label="Apps"><GlassDockItem label="Mail" icon={<svg />} badge={n} onSelect={() => set(n === 3 ? 120 : n - 1)} /></GlassDock><button onClick={() => set(3)}>three</button><button onClick={() => set(1)}>one</button></div> }
