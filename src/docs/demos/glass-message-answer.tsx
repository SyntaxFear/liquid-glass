import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ThumbsDownIcon, ThumbsUpIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'

const answer = `## Two days in Kakheti

Stay in Sighnaghi and leave the car there. The wall is best before nine, when the buses have not come yet.

- Saturday: the wall, then lunch at the market in Bodbe
- Sunday: Gremi, and the cellar at Napareuli

Book the cellar today. It takes twelve people, and it was full on both of the last weekends.`

/** A few lines of Markdown, set as they come. (Yours is a library: react-markdown, marked…) */
function Markdown({ children }: { children: string }) {
  return children.split('\n\n').map((block, i) =>
    block.startsWith('## ') ? (
      <h2 key={i}>{block.slice(3)}</h2>
    ) : block.startsWith('-') ? (
      <ul key={i}>
        {block
          .split('\n')
          .map((line) => line.replace(/^- ?/, ''))
          .map((line, n) => line && <li key={n}>{line}</li>)}
      </ul>
    ) : (
      block && <p key={i}>{block}</p>
    ),
  )
}

// Ask again: three dots while it thinks, then the words come in out of nothing with a caret after the
// last. A line that is written never moves again. The buttons under it have their room from the start, and
// come once it is whole.
export default function Demo() {
  const [length, setLength] = useState(0)
  const [turn, setTurn] = useState(0)
  useEffect(() => {
    let at = 0
    let timer = setTimeout(function write() {
      at = Math.min(answer.length, at + 3 + Math.round(Math.random() * 9))
      setLength(at)
      if (at < answer.length) timer = setTimeout(write, 30 + Math.random() * 50)
    }, 1200)
    return () => clearTimeout(timer)
  }, [turn])
  const again = () => {
    setLength(0)
    setTurn((before) => before + 1)
  }
  return (
    <div className="flex min-h-[31rem] w-full max-w-lg flex-col">
      <GlassMessage from="me">Two days in Kakheti, with a car. What would you do?</GlassMessage>
      <GlassMessage
        variant="plain"
        streaming={length < answer.length}
        actions={
          <>
            <GlassMessageAction asChild label="Copy">
              <GlassCopyButton variant="soft" size="sm" iconOnly value={answer} />
            </GlassMessageAction>
            <GlassMessageAction label="Good answer">
              <HugeiconsIcon icon={ThumbsUpIcon} />
            </GlassMessageAction>
            <GlassMessageAction label="Bad answer">
              <HugeiconsIcon icon={ThumbsDownIcon} />
            </GlassMessageAction>
          </>
        }
      >
        {length > 0 && <Markdown>{answer.slice(0, length)}</Markdown>}
      </GlassMessage>
      <GlassButton size="sm" className="mt-auto self-center" onClick={again}>
        Ask again
      </GlassButton>
    </div>
  )
}
