import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CompassIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass'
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
      <section className="flex h-44 w-full flex-col gap-3 rounded-[24px] border border-black/10 bg-white p-4 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
        <h3 className="ps-1 text-lg font-semibold tracking-tight">Wine in Kakheti</h3>
        <div id="tour-day" role="group" aria-label="Day" className="flex gap-2 rounded-2xl">
          {days.map(({ id, name, date }) => (
            <button
              key={id}
              type="button"
              aria-pressed={day === id}
              onClick={() => {
                setDay(id)
                if (touring && step === 0) setStep(1)
              }}
              className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-black/5 text-sm outline-none hover:bg-black/8 focus-visible:outline-2 focus-visible:outline-[#3291FF] aria-pressed:bg-[#1e6ef4] aria-pressed:text-white dark:bg-white/8 dark:hover:bg-white/12 dark:aria-pressed:bg-[#1e6ef4]"
            >
              {name} <b className="tabular-nums">{date}</b>
            </button>
          ))}
        </div>
        {seats && (
          <p id="tour-seats" className="w-fit rounded-lg px-1 text-sm text-neutral-600 dark:text-neutral-400">
            {seats} seats left, $140 each
          </p>
        )}
      </section>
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
