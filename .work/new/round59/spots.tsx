import { useEffect, useState } from 'react'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
const Pic = ({ open, set, text }: any) => <GlassHotspots aria-label="Room"><div style={{ background: '#9ab', width: 340, height: 300 }} /><GlassHotspot x={40} y={50} label="Lamp" open={open} onOpenChange={set}>A lamp {text}</GlassHotspot></GlassHotspots>
export function Auto() { const [o, set] = useState(false); useEffect(() => { const t = setInterval(() => set((n) => !n), 1500); return () => clearInterval(t) }, []); return <div><Pic open={o} set={set} /><div style={{ height: 3000 }}>Read on</div></div> }
export function List() { const [o, set] = useState(false); return <div><div style={{ height: 1500 }}>Before</div><Pic open={o} set={set} /><div style={{ height: 1500 }} /><button onClick={() => set(true)}>Show the lamp</button></div> }
export function First() { const [o, set] = useState(true); return <div><div style={{ height: 1800 }}>Before</div><Pic open={o} set={set} /></div> }
