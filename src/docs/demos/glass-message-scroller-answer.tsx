import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'

const questions = [
  { asked: 'Which bread for a three-day walk?', answer: 'Take shotis puri for the first day only: it is hard by the evening.\n\nFor the days after, a dense rye keeps, and does not mind being sat on. Cut it before you leave. A loaf of 800 g is enough for two people, with cheese and walnuts beside it.\n\nWrap it in cloth and not in plastic, or the crust goes soft and the inside goes damp.' },
  { asked: 'And water, up on the pass?', answer: 'There are two springs on the way up, the last one an hour under the pass. After that there is none until the river on the other side, about four hours on.\n\nFill three litres each at the second spring. The river comes from the glacier and is grey with stone: let it stand for ten minutes, then filter it.\n\nIn a dry September the first spring may be gone. Ask at the last house in the village; they know that day by day.' },
]

// Ask: the question goes up, and the answer is kept in view as it is written, line by line, without a jump.
// Scroll up while it writes, and it writes on under you: nothing you read moves, and the button takes you
// back to the end.
export default function Demo() {
  const [asked, setAsked] = useState(1)
  const [length, setLength] = useState(Infinity)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const writes = length < questions[(asked - 1) % 2].answer.length
  const ask = () => {
    const { answer } = questions[asked % 2]
    setAsked(asked + 1)
    setLength(0)
    let at = 0
    const write = () => {
      at += 4 + Math.round(Math.random() * 8)
      setLength(at)
      if (at < answer.length) timer.current = window.setTimeout(write, 40)
    }
    timer.current = window.setTimeout(write, 1000)
  }
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      {/* A page, with a button of glass over it: flat, and no panel */}
      <GlassMessageScroller aria-label="Packing" className="h-96 w-full rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
        {Array.from({ length: asked }, (_, i) => {
          const { asked: question, answer } = questions[i % 2]
          const last = i === asked - 1
          return [
            <GlassMessage key={`${i}-asked`} from="me">
              {question}
            </GlassMessage>,
            <GlassMessage key={`${i}-answer`} variant="plain" name="Guide" streaming={last && writes}>
              {last ? answer.slice(0, length) : answer}
            </GlassMessage>,
          ]
        })}
      </GlassMessageScroller>
      <GlassButton size="sm" onClick={ask} disabled={writes}>
        Ask the next one
      </GlassButton>
    </div>
  )
}
