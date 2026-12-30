'use client'

import { useState } from 'react'

import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

// Of glass, over the page: a press on its title folds it. With `readOnly` only the app says what
// is done, and `onDismiss` gives it a button that takes it away: here it comes back with the one below.
export default function Demo() {
  const [shown, setShown] = useState(true)
  return (
    <div className="relative isolate flex min-h-96 w-full max-w-xl items-end justify-center py-6">
      <span aria-hidden className="absolute top-0 left-[8%] -z-10 size-52 rounded-full bg-[#0a84ff]" />
      <span aria-hidden className="absolute right-[8%] bottom-0 -z-10 size-60 rounded-full bg-[#ff9f0a]" />
      {shown ? (
        <GlassOnboardingChecklist
          readOnly
          variant="glass"
          title="Set up your shop"
          value={['name', 'photo']}
          onDismiss={() => setShown(false)}
          steps={[
            { value: 'name', label: 'Give it a name' },
            { value: 'photo', label: 'Add a photo' },
            {
              value: 'bank',
              label: 'Say where the money goes',
              description: 'It is there two days after each sale.',
              action: (
                <GlassSoftButton asChild>
                  <a href="#bank">Add an account</a>
                </GlassSoftButton>
              ),
            },
            { value: 'open', label: 'Open the doors', description: 'From then on everybody can buy.', action: <GlassSoftButton>Open the shop</GlassSoftButton> },
          ]}
        />
      ) : (
        <GlassSoftButton onClick={() => setShown(true)}>Show the first steps</GlassSoftButton>
      )}
    </div>
  )
}
