import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassControlCenter, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
const icon = <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /></svg>
/** A card with a heart in its corner. */
export const Corner = () => (
  <div className="flex flex-col gap-4 p-6">
    <GlassCard className="relative w-72 p-5" data-card="">
      <h3 className="text-lg font-semibold">Harbour walk</h3>
      <p>Two hours along the water, with a stop for coffee.</p>
      <GlassLikeButton variant="soft" size="sm" label="Like the walk" className="absolute top-4 right-4" />
    </GlassCard>
    <GlassCard className="relative w-72 p-5" data-card="">
      <h3 className="text-lg font-semibold">Ana Beridze</h3>
      <p>Walks and photographs.</p>
      <GlassFollowButton variant="soft" size="sm" className="absolute top-4 right-4" />
    </GlassCard>
  </div>
)
/** A page without padding of its own, whose parts keep 16 px from its sides. */
export const Page = () => (
  <div data-page="" className="-m-4 flex flex-col gap-4 py-4">
    <GlassPoll className="mx-4" question="Where shall we meet?" options={[{ value: 'a', label: 'At the lake', votes: 20 }, { value: 'b', label: 'In the park', votes: 13 }]} />
    <GlassCardInput className="mx-4" aria-label="Card" />
    <GlassTimeZonePicker className="mx-4 max-w-md" aria-label="Zone" />
    <GlassStorageMeter className="mx-4" label="Disk" max={128e9} data={[{ label: 'Photos', value: 41e9 }]} />
    <GlassCandlestickChart className="mx-4" data={[{ day: '2026-10-01', open: 1, high: 3, low: 0, close: 2 }, { day: '2026-10-02', open: 2, high: 4, low: 1, close: 3 }]} x="day" aria-label="Price" />
    <GlassControlCenter className="mx-4" aria-label="Controls"><GlassControlToggle columns={2} label="Wi-Fi" icon={icon} /></GlassControlCenter>
  </div>
)
/** A poll that stands at the foot of a phone. */
export const Foot = () => <GlassPoll className="fixed inset-x-4 bottom-4" question="Where shall we meet?" options={[{ value: 'a', label: 'At the lake', votes: 20 }]} />
