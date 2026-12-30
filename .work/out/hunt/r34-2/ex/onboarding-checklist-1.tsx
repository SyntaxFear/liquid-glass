'use client'

import { useState } from 'react'

import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

// One step is open, with a button that goes there. Here the button does it at once: the step is ticked,
// and the next one opens. A step can be ticked by hand as well.
export default function Demo() {
  const [done, setDone] = useState(['account'])
  const finish = (step: string) => setDone((was) => [...was, step])
  return (
    <GlassOnboardingChecklist
      title="Get ready to travel"
      doneTitle="You are ready to travel"
      value={done}
      onValueChange={setDone}
      steps={[
        { value: 'account', label: 'Make an account', description: 'Your trips are kept there.' },
        { value: 'home', label: 'Say where you start', description: 'So that we know your station.', action: <GlassSoftButton onClick={() => finish('home')}>Choose a station</GlassSoftButton> },
        { value: 'friends', label: 'Bring your friends', description: 'They see the plan and can add to it.', action: <GlassSoftButton onClick={() => finish('friends')}>Invite</GlassSoftButton> },
        { value: 'trip', label: 'Plan your first trip', description: 'Two days are enough to begin with.', action: <GlassSoftButton onClick={() => finish('trip')}>New trip</GlassSoftButton> },
      ]}
    />
  )
}
