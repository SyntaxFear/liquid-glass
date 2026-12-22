import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassTrace, type GlassSource, type GlassTraceStep } from '@/components/liquid-glass/glass-trace'

const sources: GlassSource[] = [
  { title: 'State of the Georgian Military Road', url: 'https://example.com/georoad', site: 'georoad.ge' },
  { title: 'Forecast for Gudauri and Stepantsminda', url: 'https://example.com/meteo', site: 'meteo.gov.ge' },
  { title: 'Kazbek in October, a week by week guide', url: 'https://example.com/caucasus', site: 'caucasus-trekking.com' },
]
const thoughts = 'They want to drive up on Friday. That is late in October, so the pass may already be icy in the morning. I should look at the road first, then at the weather, and only then say when to leave.'

/** What happens, and when it is over (ms after the question). Yours comes from the model. */
const script: { from: number; to: number; running: string; step: GlassTraceStep }[] = [
  { from: 0, to: 3600, running: 'Thinking about the pass', step: { id: 'think', kind: 'think', title: 'Thought about the pass', detail: thoughts } },
  { from: 3600, to: 6000, running: 'Looking for the state of the road', step: { id: 'road', kind: 'search', title: 'Looked for the state of the road', sources } },
  { from: 6000, to: 8000, running: 'Reading 3 pages', step: { id: 'read', kind: 'read', title: 'Read 3 pages' } },
]
const END = 8000

// It runs once by itself: the thoughts are written, the pages are found, and when the answer comes it all
// folds into one line. Press that line, or a step in it, to look again. Touch it while it runs, and it stays
// open at the end. "Ask again" plays it anew.
export default function Demo() {
  const [turn, setTurn] = useState(0)
  const [at, setAt] = useState(0)
  useEffect(() => {
    const from = performance.now()
    const timer = setInterval(() => {
      const now = performance.now() - from
      setAt(now)
      if (now > END) clearInterval(timer)
    }, 100)
    return () => clearInterval(timer)
  }, [turn])
  const steps = script
    .filter(({ from }) => at >= from)
    .map(({ from, to, running, step }): GlassTraceStep => {
      if (at >= to) return step
      const words = thoughts.split(' ')
      return { ...step, title: running, status: 'running', sources: undefined, detail: step.detail && words.slice(0, Math.ceil((words.length * (at - from)) / (to - from - 600))).join(' ') }
    })
  return (
    <div className="flex min-h-[24rem] w-full max-w-md flex-col items-start gap-4 text-[15px] leading-6 text-neutral-900 dark:text-white">
      <GlassMessage from="me" className="w-full">
        Can we drive to Kazbek on Friday?
      </GlassMessage>
      <GlassTrace key={turn} running={at < END} steps={steps} />
      {at >= END && (
        <div className="flex flex-col items-start gap-5 transition-opacity duration-200 starting:opacity-0">
          <p>Yes, but not early. The road is open, and the pass is below zero until nine. Leave Tbilisi at eight and you cross it in the sun.</p>
          <GlassButton
            size="sm"
            onClick={() => {
              setAt(0)
              setTurn(turn + 1)
            }}
          >
            Ask again
          </GlassButton>
        </div>
      )}
    </div>
  )
}
