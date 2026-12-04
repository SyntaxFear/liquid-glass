import { useState } from 'react'

import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'

const steps = [
  { value: 'name', label: 'Name the team', description: 'It can be changed later' },
  { value: 'people', label: 'Invite people', description: 'They get an email' },
  { value: 'start', label: 'First project' },
]

// Each panel opens under its own step, and the tube beside it grows with it. Next waits for a name:
// its `onClick` returns `false` while there is none.
export default function Demo() {
  const [name, setName] = useState('')
  const [missing, setMissing] = useState(false)
  return (
    <div className="flex min-h-[23rem] w-full max-w-sm flex-col">
      <GlassStepper aria-label="New team" orientation="vertical" steps={steps.map((step) => ({ ...step, error: step.value === 'name' && missing }))}>
        <GlassStepperPanel value="name" className="flex flex-col items-start gap-4">
          <GlassInput
            aria-label="Team name"
            placeholder="Studio Amara"
            className="w-full"
            value={name}
            onValueChange={(next) => {
              setName(next)
              setMissing(false)
            }}
          />
          <GlassStepperNext
            size="sm"
            onClick={() => {
              setMissing(!name.trim())
              return !!name.trim()
            }}
          />
        </GlassStepperPanel>
        <GlassStepperPanel value="people" className="flex flex-col items-start gap-4">
          <GlassInput aria-label="Email" type="email" placeholder="yuki@example.com" className="w-full" />
          <div className="flex gap-2">
            <GlassStepperPrevious size="sm" />
            <GlassStepperNext size="sm">Invite</GlassStepperNext>
          </div>
        </GlassStepperPanel>
        <GlassStepperPanel value="start" className="flex flex-col items-start gap-4">
          <p className="text-sm leading-5 text-neutral-600 dark:text-neutral-400">{name.trim() || 'The team'} is ready. Start with an empty project, or bring one along.</p>
          <GlassStepperPrevious size="sm" />
        </GlassStepperPanel>
      </GlassStepper>
    </div>
  )
}
