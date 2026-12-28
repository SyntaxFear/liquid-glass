import { useEffect, useRef, useState } from 'react'

import { GlassPoll, type GlassPollProps } from '@/components/liquid-glass/glass-poll'

const W = () => window as Window & Record<string, unknown>
const OPTIONS = [
  { value: 'lake', label: 'At the lake', votes: 20 },
  { value: 'park', label: 'In the park', votes: 12 },
  { value: 'roof', label: 'On the roof', votes: 1 },
]
export const Basic = () => <GlassPoll question="Where shall we meet?" options={OPTIONS} note="2 days left" />
export const Many = () => <GlassPoll multiple results="always" voters={400} question="Which days suit you?" options={Array.from({ length: 40 }, (_, i) => ({ value: `${i}`, label: `Day ${i + 1}`, votes: (i * 37) % 300 }))} />
export const Empty = () => <GlassPoll question="Nothing to choose from" options={[]} />
const LONG = [{ value: 'a', label: 'Donaudampfschifffahrtselektrizitätenhauptbetriebswerkbauunterbeamtengesellschaft in the evening', votes: 3 }, ...OPTIONS]
export const Long = () => <GlassPoll question="Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch, or where else shall all of us meet this time?" options={LONG} defaultValue="a" note="It closes on the seventeenth of September at half past eleven" />
/** Everything can be changed from the outside. */
export function Driven() {
  const [{ answers, ...props }, use] = useState<Partial<GlassPollProps> & { answers?: 'refuse' | 'late' }>({ options: OPTIONS })
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    W().use = (more: object) => use((was) => ({ ...was, ...more }))
    W().ref = ref
    W().told = []
  }, [])
  return (
    <GlassPoll
      ref={ref}
      id="mine"
      data-mine="1"
      style={{ marginTop: 7 }}
      question="Where shall we meet?"
      options={OPTIONS}
      {...props}
      onValueChange={(value) => {
        ;(W().told as unknown[]).push(value)
        if (answers === 'late') setTimeout(() => use((was) => ({ ...was, value })), 300)
      }}
    />
  )
}
export const Several = () => <GlassPoll multiple question="Which days suit you?" options={OPTIONS} onValueChange={(value) => (W().told = value)} />
export const InForm = () => (
  <form
    onSubmit={(event) => {
      event.preventDefault()
      W().sent = [...new FormData(event.currentTarget)]
    }}
  >
    <GlassPoll name="place" required question="Where shall we meet?" options={OPTIONS} />
    <button type="submit">Send</button>
    <button type="reset">Back</button>
  </form>
)
export const Looks = () => (
  <div className="grid w-full grid-cols-3 items-start gap-4">
    <GlassPoll question="Not voted" options={OPTIONS} note="2 days left" />
    <GlassPoll question="Voted" options={OPTIONS} defaultValue="park" note="2 days left" />
    <GlassPoll question="It has ended" ended options={OPTIONS} defaultValue="park" note="Ended yesterday" />
    <GlassPoll multiple question="Several" options={OPTIONS} defaultValue={['lake', 'roof']} voters={25} />
    <GlassPoll disabled question="Off" options={OPTIONS} />
    <GlassPoll question="One is off" options={[...OPTIONS.slice(0, 2), { ...OPTIONS[2], disabled: true }]} defaultValue="lake" />
  </div>
)
