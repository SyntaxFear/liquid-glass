import { GlassStepper } from '@/components/liquid-glass/glass-stepper'

// Nothing to press: with a `value` and no `onValueChange` it only shows how far a thing has come. A
// step with an `error` asks to be looked at again.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-12">
      <GlassStepper
        aria-label="Order 4118"
        value="way"
        color="#34a853"
        steps={[
          { value: 'packed', label: 'Packed', description: 'Mon 9:12' },
          { value: 'way', label: 'On its way', description: 'With Kwame' },
          { value: 'home', label: 'At the door', description: 'Today by 6' },
        ]}
      />
      <GlassStepper
        aria-label="Order 4121"
        size="sm"
        value="customs"
        steps={[
          { value: 'packed', label: 'Packed' },
          { value: 'customs', label: 'Customs', description: 'A form is missing', error: true },
          { value: 'way', label: 'On its way' },
          { value: 'home', label: 'At the door' },
        ]}
      />
    </div>
  )
}
