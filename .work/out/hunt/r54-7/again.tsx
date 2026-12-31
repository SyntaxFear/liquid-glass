import { useRef, useState } from 'react'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
/** As the docs' "more" example, but the second page fails once: the line was away. */
const make = (PAGE: number, most: number, className: string, fails = 1) => function Scene() {
  const [rows, setRows] = useState(() => Array.from({ length: PAGE }, (_, i) => i + 1)), asked = useRef(0)
  const more = async () => { const n = ++asked.current; (window as any).asked = n; await new Promise((d) => setTimeout(d, 300)); if (n <= fails) throw new Error('offline'); setRows((all) => [...all, ...Array.from({ length: PAGE }, (_, i) => all.length + i + 1)]) }
  return <div className="p-6"><GlassVirtualList aria-label="Letters" items={rows} itemKey={(r) => r} onReachEnd={rows.length < most ? more : undefined} className={className}>{(r) => <GlassItem title={`Letter ${r}`} description="From the office" onClick={() => {}} />}</GlassVirtualList></div>
}
export const Ten = make(10, 40, 'h-96 max-w-sm')
export const Default = make(12, 48, 'max-w-sm')
export const Full = make(20, 60, 'h-[800px] max-w-xl')
export const Long = make(20, 60, 'h-96 max-w-sm')
export const Three = make(10, 40, 'h-96 max-w-sm', 3)
export const Well = make(10, 40, 'h-96 max-w-sm', 0)
