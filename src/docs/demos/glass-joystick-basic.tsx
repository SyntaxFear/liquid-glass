import { useRef } from 'react'

import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'

const SPEED = 180

// Push the stick and the boat sails that way, faster the further it is out; let go and both stand still.
// With the keyboard hold an arrow key, two for a slant, and Shift for half the speed.
// `onHold` runs on every frame while the stick is out of the middle, so the boat goes on under a still hand.
export default function Demo() {
  const lake = useRef<HTMLDivElement>(null)
  const boat = useRef<HTMLSpanElement>(null)
  const at = useRef({ x: 0, y: 0 })
  return (
    <div className="flex w-full max-w-xl flex-wrap items-center justify-center gap-x-10 gap-y-6">
      <div ref={lake} className="relative grid h-52 w-72 max-w-full place-items-center overflow-hidden rounded-[20px] bg-[#7cc7e8] dark:bg-[#1f5f7d]">
        <span className="absolute top-6 left-7 h-12 w-16 rounded-full bg-[#8fcf8a] dark:bg-[#3f7d4a]" />
        <span className="absolute right-8 bottom-7 h-9 w-20 rounded-full bg-[#8fcf8a] dark:bg-[#3f7d4a]" />
        <span ref={boat} className="relative h-4 w-9 rounded-[5px_8px_8px_5px] bg-[#f5f5f7]" />
      </div>
      <GlassJoystick
        size="lg"
        aria-label="Steer the boat"
        onHold={({ x, y }, seconds) => {
          if (!lake.current || !boat.current) return
          const { clientWidth, clientHeight } = lake.current
          const within = (n: number, most: number) => Math.min(most, Math.max(-most, n))
          at.current = { x: within(at.current.x + x * SPEED * seconds, clientWidth / 2 - 24), y: within(at.current.y - y * SPEED * seconds, clientHeight / 2 - 16) }
          boat.current.style.translate = `${at.current.x}px ${at.current.y}px`
          boat.current.style.rotate = `${Math.atan2(-y, x)}rad`
        }}
      />
    </div>
  )
}
