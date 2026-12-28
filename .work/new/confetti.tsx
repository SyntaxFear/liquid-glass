import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassConfetti, throwConfetti, type GlassConfettiProps } from '@/components/liquid-glass/glass-confetti'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import Thrown from '@/docs/demos/glass-confetti-throw'

const W = () => window as Window & Record<string, unknown>

export function Basic() {
  const [active, set] = useState(false)
  return (
    <GlassConfetti active={active}>
      <GlassButton onClick={() => set(true)}>Finish</GlassButton>
    </GlassConfetti>
  )
}
export const Many = () => (
  <div className="flex flex-wrap gap-2">
    {Array.from({ length: 60 }, (_, i) => (
      <GlassConfetti key={i} active={i % 2 === 0} count={20}>
        <span>{i}</span>
      </GlassConfetti>
    ))}
  </div>
)
export const Empty = () => (
  <div>
    <GlassConfetti active={false} />
    <span>Nothing thrown</span>
  </div>
)
export const Long = () => (
  <GlassConfetti active={false}>
    <span>A sentence that goes on for as long as it takes to be wider than the place it stands in, and wraps there like any other sentence does.</span>
  </GlassConfetti>
)
/** Everything can be changed from the outside. */
export function Driven() {
  const [props, use] = useState<GlassConfettiProps>({ active: false })
  const [ended, end] = useState(0)
  const [here, stay] = useState(true)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    W().use = (more: GlassConfettiProps) => use((was) => ({ ...was, ...more }))
    W().ref = ref.current
    W().leave = () => stay(false)
    W().toss = throwConfetti
  }, [])
  useEffect(() => void (W().ended = ended), [ended])
  return (
    <div className="flex w-full flex-col items-center gap-4 pt-60">
      {here && (
        <GlassConfetti ref={ref} id="mine" data-mine="1" style={{ marginTop: 7 }} onEnd={() => end((n) => n + 1)} {...props}>
          <button onClick={() => (W().pressed = true)}>Target</button>
        </GlassConfetti>
      )}
    </div>
  )
}
export const FromStart = () => (
  <div>
    <GlassConfetti active count={40} onEnd={() => (W().ended = true)} />
  </div>
)
export function InDialog() {
  const [active, set] = useState(false)
  return (
    <GlassDialog>
      <GlassDialogTrigger>Open</GlassDialogTrigger>
      <GlassDialogContent>
        <GlassDialogTitle>Your first sale</GlassDialogTitle>
        <GlassConfetti active={active}>
          <GlassButton onClick={() => set(!active)}>Hooray</GlassButton>
        </GlassConfetti>
      </GlassDialogContent>
    </GlassDialog>
  )
}
/** The demo as it is, for who copies it. */
export const Demo = () => <Thrown />
