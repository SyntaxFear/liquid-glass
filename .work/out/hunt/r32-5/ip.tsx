import { useState } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassEmojiPanel, GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassIconPanel, GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
const dot = (n: number) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r={3 + (n % 7)} /><path d={`M4 ${4 + (n % 9)}h16`} /></svg>
const ICONS: GlassIcon[] = Array.from({ length: 90 }, (_, i) => ({ name: `icon-${i}`, group: ['Places', 'Nature', 'Food'][Math.floor(i / 30)], icon: dot(i) }))
// a column of settings, 240 px wide, and the same on a phone of 360 px in a card
export const Side = () => { const [v, set] = useState<string | null>('icon-1'); return <div className="flex gap-6 p-4"><aside data-w="" className="w-60 shrink-0"><p data-v="">{v}</p><GlassIconPanel icons={ICONS} value={v} onValueChange={set} /></aside><aside className="w-60 shrink-0"><GlassEmojiPanel onEmojiSelect={() => {}} /></aside><div className="w-80 shrink-0"><GlassIconPanel icons={ICONS} defaultValue="icon-7" /></div></div> }
export const Phone = () => { const [v, set] = useState<string | null>('icon-1'); return <div className="p-4"><GlassCard className="w-full p-5"><p data-v="">{v}</p><GlassIconPanel icons={ICONS} value={v} onValueChange={set} /></GlassCard></div> }
export const Pickers = () => <div className="flex gap-40 p-4"><GlassIconPicker icons={ICONS} defaultValue="icon-7" /><GlassEmojiPicker onEmojiSelect={() => {}} /></div>
