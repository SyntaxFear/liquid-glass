import { useState } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const svg = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400"><rect width="800" height="400" fill="${a}"/><circle cx="450" cy="150" r="130" fill="${b}"/></svg>`)}`
export const Old = () => { const [n, set] = useState(0); (window as any).next = () => set((n) => n + 1)
  return <div className="relative isolate flex h-96 w-[760px] items-center justify-center gap-6 overflow-hidden rounded-3xl"><img alt="" src={n % 2 ? svg('#f59e0b', '#dc2626') : svg('#1e3a8a', '#93c5fd')} className="absolute inset-0 -z-10 size-full object-cover" /><GlassCard className="p-5">A card</GlassCard><GlassButton>Button</GlassButton></div> }
