import { useState } from 'react'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
export function Signed() { const [n, set] = useState(0); (window as any).sign = () => set((x) => x + 1); return <GlassPlaylist tracks={['Tram', 'Rain', 'Salt'].map((t, i) => ({ id: t, title: t, src: quiet(20, 1 + i + n * 5), duration: 20 }))} /> }
export function Point() { return <div className="relative h-[600px] w-full"><GlassRadialMenu label="Here" className="absolute" style={{ left: 400, top: 300 }} items={['A', 'B', 'C'].map((label) => ({ label, icon: <b>{label}</b>, onSelect: () => {} }))} /></div> }
