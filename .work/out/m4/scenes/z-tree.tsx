import { useState } from 'react'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
export default function S() {
  const [items, set] = useState<any[]>([{ value: 'f', label: 'Folder', children: [{ value: 'x', label: 'Inside' }] }, ...['a', 'b', 'c', 'd'].map((v) => ({ value: v, label: 'Row ' + v }))])
  return <div className="p-6"><GlassTreeView aria-label="T" items={items} className="w-64" onMove={(m: string, to: any) => set((w) => { const it = w.find((o) => o.value === m); if (!it) return w; const rest = w.filter((o) => o !== it); return to.parent ? rest.map((o) => (o.value === to.parent ? { ...o, children: [...o.children, it] } : o)) : [...rest.slice(0, to.index), it, ...rest.slice(to.index)] })} /><p id="after">After</p></div>
}
