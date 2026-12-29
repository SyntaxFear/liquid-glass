import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
const items = Array.from({ length: 3000 }, (_, i) => 'Row ' + i)
const L = () => <GlassVirtualList aria-label="Rows" items={items} className="min-h-0 flex-1">{(x: string) => <GlassItem title={x} />}</GlassVirtualList>
export const Column = () => <div className="flex h-[720px] flex-col gap-3 p-4"><GlassInput aria-label="Find" /><L /><b>foot</b></div>
export const Row = () => <div className="flex gap-3 p-4"><L /><b>foot</b></div>
