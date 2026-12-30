import { useState } from 'react'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const w = () => window as any
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg>
const items = (k: string) => ['Mail', 'Call', 'Note', 'Pin'].map((label) => ({ label, icon: <I />, onSelect: () => (w().log ??= []).push(k + label) }))
export const Rows = () => { const [cls, set] = useState(''); if (typeof window !== 'undefined') w().set = set
  return <ul className={`w-[420px] space-y-3 p-10 text-right text-3xl tracking-widest uppercase italic ${cls}`}>{['Ann', 'Ben', 'Cat', 'Dan'].map((n) => <li key={n}><GlassCard className="flex items-center justify-between p-4 select-none"><span>{n}</span><GlassButton>Open</GlassButton><GlassRadialMenu label={n} items={items(n)} size="md" /></GlassCard></li>)}</ul> }
export const Plain = () => <ul className="w-[420px] space-y-3 p-10">{['Ann', 'Ben', 'Cat', 'Dan'].map((n) => <li key={n} className="relative z-0 flex items-center justify-between rounded-2xl bg-white p-4 dark:bg-neutral-900"><span>{n}</span><GlassRadialMenu label={n} items={items(n)} size="md" /></li>)}</ul>
