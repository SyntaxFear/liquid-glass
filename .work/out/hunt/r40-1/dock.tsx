import { useState } from 'react'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
const ic = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg>
const c = () => new URLSearchParams(location.search).get('d')!.split('/')[2] ?? ''
const D = ({ n, ...p }: any) => <GlassDock aria-label="Apps" {...p}>{Array.from({ length: n }, (_, i) => <GlassDockItem key={i} label={`App ${i + 1}`} icon={ic} onSelect={() => void ((window as any).got = i + 1)} />)}</GlassDock>
export const Page = () => <main className="p-4"><D n={9} className={decodeURIComponent(c())} /></main>
export const Few = () => <main className="p-4"><D n={4} className={decodeURIComponent(c())} /></main>
export const Pinned = () => <main className="h-[1500px] p-4"><D n={9} className="fixed inset-x-0 bottom-4 mx-auto max-w-md" /></main>
export const Doc = () => <main className="h-[1500px] p-4"><D n={9} className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]" /></main>
export const Middle = () => <main className="flex justify-center p-4"><D n={9} className="max-w-md" /></main>
export const Ends = () => { const [n, set] = useState(3); (window as any).n = set; return <main className="flex h-60 items-center justify-center p-4"><D n={n} /></main> }
