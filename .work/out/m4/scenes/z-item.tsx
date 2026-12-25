import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
const w = window as any
w.asked = w.pinned = 0
export default function S() {
  return <div className="max-w-md p-6"><GlassItemGroup aria-label="I">{['a', 'b', 'c'].map((id) => <GlassItem key={id} title={'Item ' + id} swipeActions={[{ label: 'Pin', icon: <b>P</b>, onSelect: () => w.pinned++ }, { label: 'Delete', icon: <b>D</b>, tone: 'red', onSelect: () => w.asked++ }]} />)}</GlassItemGroup></div>
}
