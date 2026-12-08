import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CompassIcon, PlusSignIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTour, type GlassTourStep } from '@/components/liquid-glass/glass-tour'

const trips = [
  { id: 'kazbek', name: 'Kazbek on foot', guide: 'Ana Beridze', when: '9 Jun' },
  { id: 'kakheti', name: 'Wine in Kakheti', guide: 'Mateo Silva', when: '12 Jun' },
  { id: 'batumi', name: 'Tbilisi to Batumi', guide: 'Yuki Tanaka', when: '20 Jun' },
  { id: 'svaneti', name: 'Svaneti towers', guide: 'Kwame Mensah', when: '1 Jul' },
  { id: 'gudauri', name: 'Ski in Gudauri', guide: 'Ingrid Dahl', when: '14 Dec' },
]

const steps: GlassTourStep[] = [
  { title: 'This is your season', content: 'Every trip you lead, in one place. Four things are worth knowing.' },
  { target: '#tour-filters', title: 'Narrow it down', content: 'Press one or more, and only those trips stay in the list.' },
  { target: '#tour-gudauri', title: 'The far ones are below', content: 'The list is in the order of the days. It goes on for as long as you have trips.', side: 'top', padding: 0 },
  { target: '#tour-new', title: 'Plan another', content: 'A name and a day are enough to begin with. The rest can wait.', align: 'end' },
]

// Press "Show me around": the page dims, a card of glass says hello in the middle, and the dim closes
// in. Next, and a window opens over the filters; it travels from thing to thing with the card beside
// it, and scrolls the list on the way to the last trip. ← and → go back and on, Escape ends it.
export default function Demo() {
  const [touring, setTouring] = useState(false)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <GlassPanel className="w-full p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="ps-1 text-[17px] leading-6 font-semibold">Trips</h3>
          <GlassSoftButton id="tour-new">
            <HugeiconsIcon icon={PlusSignIcon} />
            New trip
          </GlassSoftButton>
        </div>
        <GlassChipGroup id="tour-filters" aria-label="Filters" className="mt-3 w-fit">
          <GlassChip defaultPressed>Mine</GlassChip>
          <GlassChip defaultPressed={false}>On foot</GlassChip>
          <GlassChip defaultPressed={false}>Full</GlassChip>
        </GlassChipGroup>
        <GlassScrollArea aria-label="Trips" className="-mx-3 mt-3 h-44">
          <GlassItemGroup variant="bare" aria-label="Trips">
            {trips.map(({ id, name, guide, when }) => (
              <GlassItem key={id} id={`tour-${id}`} size="sm" className="rounded-[14px]" media={<GlassAvatar aria-hidden name={guide} />} title={name} description={guide} meta={when} />
            ))}
          </GlassItemGroup>
        </GlassScrollArea>
      </GlassPanel>
      <GlassButton size="lg" icon={<HugeiconsIcon icon={CompassIcon} />} iconPosition="start" onClick={() => setTouring(true)}>
        Show me around
      </GlassButton>
      <GlassTour steps={steps} open={touring} onOpenChange={setTouring} />
    </div>
  )
}
