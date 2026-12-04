import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'

// What a page shows before there is anything on it: what will stand here, and the button that puts the
// first one there. The disc of glass floats, three px in six seconds: enough to say the page is alive.
export default function Demo() {
  return (
    <GlassEmptyState
      title="No trips yet"
      actions={
        <>
          <GlassEmptyStateAction>Plan a trip</GlassEmptyStateAction>
          <GlassEmptyStateAction variant="quiet">Import a booking</GlassEmptyStateAction>
        </>
      }
    >
      The ones you plan stand here, the next one first, with their tickets and the people who come along.
    </GlassEmptyState>
  )
}
