import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CompassIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { QUIET } from '@/components/liquid-glass/glass-parts'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassTour, type GlassTourStep } from '@/components/liquid-glass/glass-tour'

const steps: GlassTourStep[] = [
  { target: '#tour-day', title: 'Choose a day', content: 'Press one: it works while it is shown.', interactive: true },
  { target: '#tour-seats', title: 'Seats on that day', content: 'They came with the day. Before it was chosen there was nothing here to show.' },
]
const days = [
  { id: 'fri', name: 'Fri', date: 9, seats: 6 },
  { id: 'sat', name: 'Sat', date: 10, seats: 2 },
  { id: 'sun', name: 'Sun', date: 11, seats: 9 },
]

// The step is kept here (`step`), so the tour can wait for the thing itself: with `interactive` the days
// can be pressed through the window, or reached with Tab, and a press on one goes on to its seats. They
// are not on the page until then, and a step about something that is not there is not counted: before a
// day is chosen the tour is one step long.
export default function Demo() {
  const [touring, setTouring] = useState(false)
  const [step, setStep] = useState(0)
  const [day, setDay] = useState<string | null>(null)
  const seats = days.find(({ id }) => id === day)?.seats
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-8 pb-20">
      <GlassPanel className="flex h-44 w-full flex-col items-start gap-4 p-4">
        <h3 className="ps-1 text-[17px] leading-6 font-semibold">Wine in Kakheti</h3>
        <GlassToggleGroup
          id="tour-day"
          aria-label="Day"
          deselectable={false}
          value={day}
          onValueChange={(next) => {
            setDay(next)
            if (touring && step === 0) setStep(1)
          }}
        >
          {days.map(({ id, name, date }) => (
            <GlassToggleGroupItem key={id} value={id}>
              {`${name} ${date}`}
            </GlassToggleGroupItem>
          ))}
        </GlassToggleGroup>
        {seats && (
          <p id="tour-seats" className={`rounded-full px-1 text-sm ${QUIET}`}>
            {seats} seats left, $140 each
          </p>
        )}
      </GlassPanel>
      <GlassButton
        size="lg"
        icon={<HugeiconsIcon icon={CompassIcon} />}
        iconPosition="start"
        onClick={() => {
          setDay(null)
          setTouring(true)
        }}
      >
        How do I book?
      </GlassButton>
      <GlassTour steps={steps} open={touring} onOpenChange={setTouring} step={step} onStepChange={setStep} />
    </div>
  )
}
