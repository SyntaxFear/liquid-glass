import { useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const items = Array.from({ length: 5000 }, (_, i) => ({ id: i, name: `Log ${i + 1}`, text: i % 3 ? undefined : 'Two walkers have asked for a guide on Sunday, with one rope between them, and would like to be back before dark.' }))
const Make = (text: boolean) => function Log() {
  const [list] = useState(createVirtualListController)
  return <div className="flex w-96 flex-col gap-4"><div className="relative"><GlassVirtualList aria-label="Log" controller={list} items={items} itemKey={(r) => r.id} className="h-96">{(r) => <GlassItem title={r.name} description={text ? r.text : undefined} />}</GlassVirtualList><GlassBackToTop className="absolute" /></div><GlassButton onClick={() => list.scrollTo(2500, { align: 'center' })}>To 2500</GlassButton></div>
}
export const Same = Make(false)
export const Mixed = Make(true)
