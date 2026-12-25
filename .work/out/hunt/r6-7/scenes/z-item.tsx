import { useState } from 'react'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
const all = ['a','b','c','d','e','f']
export default function S() {
  const [rows, set] = useState(all); const W = window as any; W.rows = set; W.all = all
  const drop = (id: string) => set((w) => w.filter((o) => o !== id))
  const later = (id: string, ok: boolean) => new Promise<void>((r, j) => setTimeout(() => { if (ok) { drop(id); r() } else j(new Error('no')) }, 600))
  return <div className="w-full p-4"><div className="mx-auto max-w-md"><GlassItemGroup aria-label="I">{rows.map((id) => <GlassItem key={id} id={'r-'+id} title={'Item ' + id} description="A line about it" swipeActions={[{ label: 'Archive', icon: <b>A</b>, tone: 'blue', removes: true, onSelect: () => drop(id) }, { label: 'Server', icon: <b>S</b>, tone: 'orange', onSelect: () => { later(id, true) } }, { label: 'Fails', icon: <b>F</b>, tone: 'green', onSelect: () => { later(id, false).catch(() => {}) } }, { label: 'Delete', icon: <b>D</b>, tone: 'red', onSelect: () => drop(id) }] as any} />)}</GlassItemGroup></div><p id="after">After</p></div>
}
