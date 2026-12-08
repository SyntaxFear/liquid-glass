import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'

// Names beside their values, a hairline between the rows. The booking and the address can be copied. The
// time of arrival is not known yet: a value that is not there is a dash, and is read out as one.
export default function Demo() {
  return (
    <GlassDescriptionList className="max-w-md">
      <GlassDescriptionItem label="Booking" copy>
        NX-4821
      </GlassDescriptionItem>
      <GlassDescriptionItem label="Guests">Ana Beridze, Kwame Mensah</GlassDescriptionItem>
      <GlassDescriptionItem label="Nights">3, from Friday 9 January</GlassDescriptionItem>
      <GlassDescriptionItem label="Arrives">{null}</GlassDescriptionItem>
      <GlassDescriptionItem label="Address" copy="Rua dos Remédios 42, 1100-441 Lisbon">
        Rua dos Remédios 42, Alfama
      </GlassDescriptionItem>
    </GlassDescriptionList>
  )
}
