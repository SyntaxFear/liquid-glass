import { useState } from 'react'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
const w = window as any
const Dot = () => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
const N = ['Mail', 'Music', 'Maps', 'Notes', 'Photos', 'Files', 'Chat', 'Shop']
export const D = () => { const [p, set] = useState<any>({}), [n, sn] = useState(N.slice(0, 5)); Object.assign(w, { set, sn, N })
  return <div className="flex min-h-[260px] flex-col items-center justify-end bg-gradient-to-r from-orange-300 to-sky-500 p-10"><GlassDock aria-label="Apps" {...p}>{n.map((x, i) => <GlassDockItem key={x} label={x} icon={<Dot />} color={i % 2 ? '#1763f5' : undefined} badge={i} running={i < 2} onSelect={() => new Promise((r) => { w.done = r })} />)}<GlassDockSeparator /><GlassDockItem label="Bin" icon={<Dot />} /></GlassDock></div> }
