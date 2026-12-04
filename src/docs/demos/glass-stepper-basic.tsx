import { useState } from 'react'

import { GlassStepper, GlassStepperNext, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'

const names = ['Address', 'Delivery', 'Payment', 'Review']

// Press Next: the check draws itself, the tube fills, and the next step lights as the fill gets there.
// Press a step that is done to go back to it. On the last one Next places the order, which finishes
// it too (`done`). On a phone only the current step has its name.
export default function Demo() {
  const [step, setStep] = useState('Delivery')
  const [placed, setPlaced] = useState(false)
  const last = step === 'Review'
  return (
    <GlassStepper
      aria-label="Checkout"
      steps={names.map((name) => ({ value: name, label: name, done: placed || undefined }))}
      value={step}
      onValueChange={(next) => {
        setStep(next)
        setPlaced(false)
      }}
      className="max-w-xl"
    >
      <div className="mt-10 flex justify-center gap-3">
        <GlassStepperPrevious />
        <GlassStepperNext onClick={last ? () => setPlaced(true) : undefined}>{placed ? 'Order placed' : last ? 'Place order' : 'Next'}</GlassStepperNext>
      </div>
    </GlassStepper>
  )
}
