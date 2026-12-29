import { useState } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { Checkbox as GlassCheckbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
/** A to-do of 500: tick, remove, add at the top, sort; in a card in a grid. */
export function Todo() {
  const [items, setItems] = useState(() => Array.from({ length: 500 }, (_, i) => ({ id: i, name: `Task ${i + 1}`, done: false })))
  const [tab, setTab] = useState('all')
  const [next, setNext] = useState(1000)
  const shown = items.filter((t) => tab === 'all' || t.done === (tab === 'done'))
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <GlassCard className="flex flex-col gap-3 p-4">
        <GlassTabs aria-label="Show" size="sm" value={tab} onValueChange={setTab} options={[{ value: 'all', label: 'All' }, { value: 'open', label: 'Open' }, { value: 'done', label: 'Done' }]} />
        <GlassVirtualList variant="bare" aria-label="Tasks" items={shown} itemKey={(t) => t.id} className="h-80">
          {(t) => (
            <div className="flex items-center gap-2 p-2">
              <GlassCheckbox label={t.name} checked={t.done} onChange={(done: any) => setItems((all) => all.map((x) => (x.id === t.id ? { ...x, done: !!done } : x)))} />
              <GlassSoftButton size="sm" aria-label={`Remove ${t.name}`} onClick={() => setItems((all) => all.filter((x) => x.id !== t.id))}>x</GlassSoftButton>
            </div>
          )}
        </GlassVirtualList>
        <GlassSoftButton onClick={() => { setItems((all) => [{ id: next, name: `Fresh ${next}`, done: false }, ...all]); setNext(next + 1) }}>New</GlassSoftButton>
        <GlassSoftButton onClick={() => setItems((all) => [...all].reverse())}>Turn</GlassSoftButton>
      </GlassCard>
      <GlassCard className="p-4">beside <output id="n">{items.length} {items.filter((t) => t.done).map((t) => t.name).join()}</output></GlassCard>
    </div>
  )
}
