'use client'
import { useEffect, useState } from 'react'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
const P = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
const ALL = Array.from({ length: 400 }, (_, i) => ({ name: `bread-${i}`, icon: P(`M4 ${4 + (i % 16)}h16`), group: ['Bread', 'Cake', 'Drinks', 'Tools'][Math.floor(i / 100)] }))
const S = ({ ms, pop }: { ms: number; pop?: boolean }) => { const [icons, set] = useState<any[]>(ms ? [] : ALL), [v, setV] = useState<string | null>('bread-333'); useEffect(() => { if (!ms) return; const t = setTimeout(() => set(ALL), ms); return () => clearTimeout(t) }, []); return pop ? <GlassIconPicker aria-label="Icon" defaultOpen icons={icons} value={v} onValueChange={setV} /> : <GlassIconPanel icons={icons} value={v} onValueChange={setV} /> }
export const Now = () => <S ms={0} />
export const Late = () => <S ms={900} />
export const LatePop = () => <S ms={1200} pop />
