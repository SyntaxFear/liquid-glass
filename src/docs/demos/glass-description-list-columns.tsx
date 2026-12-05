import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'

// Three columns where there is room for them, two in a narrower place, one on a phone: make the window
// smaller. In more than one column the names stand above. The note has a row for itself (`wide`).
export default function Demo() {
  return (
    <GlassDescriptionList columns={3} className="max-w-3xl">
      <GlassDescriptionItem label="Status">
        <GlassChip size="sm" tone="green" dot>
          Paid
        </GlassChip>
      </GlassDescriptionItem>
      <GlassDescriptionItem label="Total">$1,480.00</GlassDescriptionItem>
      <GlassDescriptionItem label="Paid with">Visa 4821</GlassDescriptionItem>
      <GlassDescriptionItem label="Guest">Mateo Silva</GlassDescriptionItem>
      <GlassDescriptionItem label="Email" copy>
        mateo@tide.app
      </GlassDescriptionItem>
      <GlassDescriptionItem label="Phone" />
      <GlassDescriptionItem label="Note" wide>
        Two of us eat no meat, and one is afraid of dogs. We come with the last ferry on Friday, so please leave the key with the neighbour.
      </GlassDescriptionItem>
    </GlassDescriptionList>
  )
}
