import { HugeiconsIcon } from '@hugeicons/react'
import { Call02Icon, CallEnd01Icon, Mic01Icon, MicOff01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

/** Where you would have the other side's `<video>`: Amina, in flat shapes. */
function Face() {
  return (
    <svg viewBox="0 0 160 100" role="img" aria-label="Amina" className="block w-full">
      <path fill="#7fb7be" d="M0 0h160v100H0z" />
      <path fill="#d3f3ee" d="M104 10h44v48h-44z" />
      <path fill="#7fb7be" d="M124 10h4v48h-4zm-20 22h44v4h-44z" />
      <path fill="#dacc3e" d="M34 100c0-20 14-30 34-30s34 10 34 30z" />
      <path fill="#3b2a26" d="M44 48c0-18 10-28 24-28s24 10 24 28v22c0 6-48 6-48 0z" />
      <path fill="#b9785a" d="M61 60h14v14c0 6-14 6-14 0z" />
      <path fill="#cf8d6c" d="M54 44c0-10 5-14 14-14s14 4 14 14c0 14-5 23-14 23s-14-9-14-23z" />
      <path fill="#3b2a26" d="M52 44c0-12 6-18 16-18s16 6 16 18c-6-2-12-6-15-11-3 5-10 9-17 11z" />
      <path fill="none" stroke="#7d4a35" strokeWidth="1.6" strokeLinecap="round" d="M63 56c3 3 7 3 10 0" />
    </svg>
  )
}

const time = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

// Start the call: its window stands over the page, in the corner it was left in the last time, and the
// page stays in use. Throw it: with `snap` it goes to the nearest corner. Fold it, and the pill says how
// long the call has been. On a phone it stands at the foot.
export default function Demo() {
  const [open, setOpen] = useState(false)
  const [muted, setMuted] = useState(false)
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    if (!open) return setSeconds(0)
    const timer = setInterval(() => setSeconds((was) => was + 1), 1000)
    return () => clearInterval(timer)
  }, [open])
  return (
    <div className="flex h-40 items-center justify-center">
      <GlassButton size="lg" icon={<HugeiconsIcon icon={Call02Icon} />} iconPosition="start" disabled={open} onClick={() => setOpen(true)}>
        Call Amina
      </GlassButton>
      <GlassFloatingWindow
        open={open}
        onOpenChange={setOpen}
        title={
          <>
            Amina <span className="ms-1 font-normal tabular-nums opacity-70">{time(seconds)}</span>
          </>
        }
        snap
        resizable={false}
        width={280}
        storageKey="call-window"
        closeLabel="Hang up"
        bodyClassName="p-0"
      >
        <Face />
        <div className="flex justify-center gap-3 py-3">
          <button
            type="button"
            aria-label="Microphone"
            aria-pressed={!muted}
            onClick={() => setMuted(!muted)}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-current/10 hover:bg-current/15 [&_svg]:size-5"
          >
            <HugeiconsIcon icon={muted ? MicOff01Icon : Mic01Icon} />
          </button>
          <button type="button" aria-label="End call" onClick={() => setOpen(false)} className="grid size-11 cursor-pointer place-items-center rounded-full bg-[#e0202a] text-white hover:brightness-95 [&_svg]:size-5">
            <HugeiconsIcon icon={CallEnd01Icon} />
          </button>
        </div>
      </GlassFloatingWindow>
    </div>
  )
}
