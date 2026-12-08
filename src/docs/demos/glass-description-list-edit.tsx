import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassItemAction } from '@/components/liquid-glass/glass-item'

/** Stands in for a request to your server. */
const save = () => new Promise<void>((done) => setTimeout(done, 700))

// A profile on a card of glass. Press the name or the town: it becomes a field where it stands, and no
// row grows. The plan changes somewhere else, so it has a button at its end.
export default function Demo() {
  const [plan, setPlan] = useState('Solo')
  return (
    <div className="relative isolate flex h-[20rem] w-full max-w-xl items-center justify-center overflow-clip rounded-[28px] bg-[#f3d9c4] px-4 dark:bg-[#3a2a20]">
      <span aria-hidden className="absolute -top-16 -left-12 -z-10 size-64 rounded-full bg-[#e8836b] dark:bg-[#6a3529]" />
      <span aria-hidden className="absolute -right-10 -bottom-24 -z-10 size-72 rounded-full bg-[#6a8fd0] dark:bg-[#2f4677]" />
      <GlassCard className="w-full max-w-md px-5 py-1.5">
        <GlassDescriptionList variant="bare">
          <GlassDescriptionItem label="Name">
            <GlassEditableText label="Name" defaultValue="Yuki Tanaka" required onSave={save} />
          </GlassDescriptionItem>
          <GlassDescriptionItem label="Town">
            <GlassEditableText label="Town" placeholder="Add a town" onSave={save} />
          </GlassDescriptionItem>
          <GlassDescriptionItem label="Plan" action={<GlassItemAction onClick={() => setPlan(plan === 'Solo' ? 'Family' : 'Solo')}>Change</GlassItemAction>}>
            {plan}
          </GlassDescriptionItem>
          <GlassDescriptionItem label="With us since">March 2024</GlassDescriptionItem>
        </GlassDescriptionList>
      </GlassCard>
    </div>
  )
}
