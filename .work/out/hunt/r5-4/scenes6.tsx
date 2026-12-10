// @ts-nocheck
import { useState } from 'react'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
const server = (ms = 500) => new Promise((r) => setTimeout(r, ms))
export const late = () => { const [rows, set] = useState(['Row 0', 'Row 1', 'Row 2', 'Row 3']); return <div className="w-96"><GlassItemGroup>{rows.map((r) => <GlassItem key={r} title={r} swipeActions={[{ label: 'Delete', tone: 'red', onSelect: async () => { await server(); set((o) => o.filter((x) => x !== r)) } }]} />)}</GlassItemGroup><p data-under>under</p></div> }
