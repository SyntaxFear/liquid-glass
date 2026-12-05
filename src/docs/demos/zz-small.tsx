import { useState } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassDialog, GlassDialogContent, GlassDialogTrigger, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
export default function Demo() {
  const [n, setN] = useState(0)
  return (
    <div className="flex items-center gap-4">
      <GlassDialog>
        <GlassDialogTrigger asChild><GlassButton>Open</GlassButton></GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>Inside</GlassDialogTitle>
          <div className="flex flex-col gap-4 p-3">
            <GlassChoiceCardGroup aria-label="Way" defaultValue="a" className="grid-cols-2"><GlassChoiceCard value="a" title="Post" description="Two days" /><GlassChoiceCard value="b" title="Boat" description="A week" /></GlassChoiceCardGroup>
            <GlassChipGroup aria-label="Tags"><GlassChip defaultPressed>On</GlassChip><GlassChip defaultPressed={false}>Off</GlassChip><GlassChip tone="green" dot>Paid</GlassChip><GlassChip disabled defaultPressed={false}>Not now</GlassChip></GlassChipGroup>
            <div className="flex items-center gap-2"><GlassCopyButton variant="soft" value="x" /><GlassSoftButton>Soft</GlassSoftButton><GlassCopyButton variant="soft" disabled value="x" label="Off copy" /><GlassKbd keys="mod+k" /></div>
            <div className="flex items-center gap-4"><GlassAvatarGroup aria-label="Crew" max={2} onMoreClick={() => setN(n + 1)}>{['Ana B', 'Kofi M', 'Mei T', 'Omar H'].map((x) => <GlassAvatar key={x} name={x} />)}</GlassAvatarGroup><span data-n>{n}</span><GlassRating aria-label="Stars" defaultValue={2} /></div>
            <RadioGroup label="Plan" options={[{ value: 'x', label: 'Free', description: 'For one' }, { value: 'y', label: 'Pro' }]} />
          </div>
        </GlassDialogContent>
      </GlassDialog>
      <GlassFloatingActionButton label="Small" size="sm" className="static" />
      <GlassFloatingActionButton label="Go" size="sm" extended className="static" />
    </div>
  )
}
