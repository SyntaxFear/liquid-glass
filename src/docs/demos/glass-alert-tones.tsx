import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'

// The five tones, each with its own mark: the colour is never all there is to tell them apart by. A
// single line keeps its button at its end, and lets it down under the words where there is no room.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <GlassAlert title="Quiet hours are from 23:00 to 7:00" />
      <GlassAlert tone="blue" title="A new version is ready" actions={<GlassAlertAction>Reload</GlassAlertAction>} />
      <GlassAlert tone="green" title="Your booking is confirmed">
        Four nights at Pine Lodge, 12 to 16 March.
      </GlassAlert>
      <GlassAlert tone="orange">Two of the guests have not sent their passports yet.</GlassAlert>
      <GlassAlert
        tone="red"
        title="The payment did not go through"
        actions={
          <>
            <GlassAlertAction>Try again</GlassAlertAction>
            <GlassAlertAction>Use another card</GlassAlertAction>
          </>
        }
      >
        The bank turned down the card that ends in 4821. Nothing was taken.
      </GlassAlert>
    </div>
  )
}
