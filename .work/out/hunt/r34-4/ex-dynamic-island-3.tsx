'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Call02Icon, CallEnd01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

// Press the button: the call opens the island by itself (`expanded`), and the focus stays where it was.
// Answer, and it folds into the pill with the time running; press the pill to hang up.
// The screen behind is flat colour: the glass takes it up.
export default function Demo() {
  const [call, setCall] = useState<'none' | 'rings' | 'runs'>('none')
  const [seconds, setSeconds] = useState(0)
  const [expanded, setExpanded] = useState<string | null>(null)
  useEffect(() => {
    if (call !== 'runs') return
    const tick = setInterval(() => setSeconds((was) => was + 1), 1000)
    return () => clearInterval(tick)
  }, [call])
  const ring = () => {
    setSeconds(0)
    setCall('rings')
    setExpanded('call')
  }
  const answer = () => {
    setCall('runs')
    setExpanded(null)
  }
  const end = () => {
    setCall('none')
    setExpanded(null)
  }
  return (
    <div className="relative isolate flex h-[24rem] w-full max-w-sm flex-col items-center justify-between overflow-clip rounded-[28px] bg-[#bfe3d0] p-4 dark:bg-[#173a2c]">
      <div aria-hidden className="absolute -bottom-20 -left-20 -z-10 size-64 rounded-full bg-[#4fa97f]" />
      <div aria-hidden className="absolute -top-16 -right-12 -z-10 size-56 rounded-full bg-[#f3c969] dark:bg-[#9a7420]" />
      <GlassDynamicIsland
        size="lg"
        expanded={expanded}
        onExpandedChange={setExpanded}
        activities={
          call === 'none'
            ? []
            : [
                {
                  id: 'call',
                  label: call === 'rings' ? 'Mina Okafor is calling' : 'Call with Mina Okafor',
                  leading: <HugeiconsIcon icon={Call02Icon} />,
                  trailing: call === 'rings' ? 'Mina' : clock(seconds),
                  content: (
                    <div className="flex items-center gap-3">
                      <GlassAvatar name="Mina Okafor" size="lg" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">Mina Okafor</p>
                        <p className="text-sm tabular-nums opacity-70">{call === 'rings' ? 'Calling from work' : clock(seconds)}</p>
                      </div>
                      <GlassSoftButton iconOnly size="lg" variant="destructive" aria-label={call === 'rings' ? 'Decline' : 'Hang up'} onClick={end}>
                        <HugeiconsIcon icon={CallEnd01Icon} />
                      </GlassSoftButton>
                      {call === 'rings' && (
                        <GlassSoftButton iconOnly size="lg" variant="solid" aria-label="Answer" onClick={answer}>
                          <HugeiconsIcon icon={Call02Icon} />
                        </GlassSoftButton>
                      )}
                    </div>
                  ),
                },
              ]
        }
      />
      <GlassButton onClick={ring}>Let Mina call</GlassButton>
    </div>
  )
}
