import { useEffect, useRef, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassJoystick, type GlassJoystickValue } from '@/components/liquid-glass/glass-joystick'

type W = Window & { said?: string[]; held?: { x: number; y: number; s: number }[]; use?: (o: object) => void; gone?: (on: boolean) => void; ref?: HTMLElement | null; sent?: number; theirs?: string[] }
const w = () => window as W
const say = (who: string) => (value: GlassJoystickValue) => void (w().said ??= []).push(`${who}${value.x},${value.y}`)

export const Basic = () => <GlassJoystick label="Camera" />
export const Many = () => (
  <div className="flex flex-wrap gap-3">
    {(['sm', 'md', 'lg'] as const).map((size) => (
      <GlassJoystick key={size} size={size} label={size} />
    ))}
    <GlassJoystick axis="x" aria-label="Sideways" />
    <GlassJoystick axis="y" aria-label="Up" disabled />
  </div>
)
export const Long = () => <GlassJoystick label="Donaudampfschifffahrtsgesellschaftskapitän steers the ship through the narrow passage" />

/** Everything can be changed from the outside, and what it says is written down. */
export function Driven() {
  const [more, use] = useState<object>({})
  const [on, gone] = useState(true)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    Object.assign(w(), { use, gone, said: [], held: [], theirs: [] })
    w().ref = ref.current
  }, [])
  return (
    <form onSubmit={(event) => (event.preventDefault(), (w().sent = (w().sent ?? 0) + 1))}>
      <input aria-label="before" className="w-20" />
      {on && (
        <GlassJoystick
          ref={ref}
          id="mine"
          data-mine=""
          style={{ marginTop: 7 }}
          className="self-start"
          size="lg"
          aria-label="Move"
          onValueChange={say('')}
          onHold={({ x, y }, s) => void w().held!.push({ x, y, s })}
          onPointerDown={() => w().theirs!.push('down')}
          onKeyDown={() => w().theirs!.push('key')}
          {...more}
        />
      )}
      <input aria-label="after" className="w-20" />
    </form>
  )
}
export const Two = () => (
  <div className="flex gap-6">
    <GlassJoystick aria-label="Left" onValueChange={say('L')} />
    <GlassJoystick aria-label="Right" onValueChange={say('R')} />
  </div>
)
export const Fields = () => (
  <div className="flex flex-col gap-4">
    <GlassField>
      <GlassFieldLabel>Crane</GlassFieldLabel>
      <GlassJoystick onValueChange={say('F')} />
      <GlassFieldHint>Slowly</GlassFieldHint>
    </GlassField>
    <GlassField disabled>
      <GlassFieldLabel>Off by its field</GlassFieldLabel>
      <GlassJoystick onValueChange={say('F')} />
    </GlassField>
    <fieldset id="set">
      <GlassJoystick label="In a set" onValueChange={say('S')} />
    </fieldset>
    <GlassField disabled>
      <GlassJoystick label="Its own" onValueChange={say('O')} />
    </GlassField>
  </div>
)
export const InDialog = () => (
  <GlassDialog defaultOpen>
    <GlassDialogContent>
      <GlassDialogTitle>Crane</GlassDialogTitle>
      <GlassJoystick aria-label="Crane" onValueChange={say('D')} />
    </GlassDialogContent>
  </GlassDialog>
)
export const OnCards = () => (
  <div className="grid grid-cols-2">
    {['#0a8f43', '#d0212b', '#ffffff', '#000000'].map((background) => (
      <div key={background} style={{ background }} className="p-6">
        <GlassCard className="p-6">
          <GlassJoystick aria-label={background} axis="x" />
        </GlassCard>
      </div>
    ))}
  </div>
)
export const InPage = () => (
  <div>
    <GlassJoystick aria-label="Move" onValueChange={say('')} />
    <div className="h-[2000px]" />
  </div>
)
