'use client'
import { useState } from 'react'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
const I = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 8h16v12H4z" /></svg>
const Bar = ({ words, two }: any) => { const [n, set] = useState(0); return <main className="min-h-screen p-4"><button onClick={() => set(n + 1)}>Pick</button><div className="h-40" /><GlassActionBar count={n} onClear={() => set(0)}><GlassToolbarButton priority={1} label={words} icon={<I />} showLabel onSelect={() => {}} />{two && <GlassToolbarButton label="Delete" icon={<I />} destructive onSelect={() => {}} />}</GlassActionBar></main> }
export const Store = () => <Bar words="To the store" two />
export const Archive = () => <Bar words="Archive" two />
export const One = () => <Bar words="To the store" />
