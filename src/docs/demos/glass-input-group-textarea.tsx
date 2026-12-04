import { HugeiconsIcon } from '@hugeicons/react'
import { Attachment01Icon, SmileIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupSeparator, GlassInputGroupText, GlassInputGroupTextarea } from '@/components/liquid-glass/glass-input-group'

const MOST = 140

// Write a few lines: the glass grows with them and the bar goes down with its edge. What comes after
// the text stands in that bar, and `ms-auto` sends the rest of it to the end.
export default function Demo() {
  const [text, setText] = useState('')
  return (
    <GlassInputGroup className="w-96 max-w-full">
      <GlassInputGroupTextarea aria-label="Update for the team" placeholder="What changed today?" maxLength={MOST} value={text} onValueChange={setText} />
      <GlassInputGroupButton aria-label="Attach a file" className="px-0">
        <HugeiconsIcon icon={Attachment01Icon} />
      </GlassInputGroupButton>
      <GlassInputGroupButton aria-label="Add an emoji" className="px-0">
        <HugeiconsIcon icon={SmileIcon} />
      </GlassInputGroupButton>
      <GlassInputGroupText className="ms-auto">{MOST - text.length} left</GlassInputGroupText>
      <GlassInputGroupSeparator />
      <GlassInputGroupButton disabled={!text.trim()} onClick={() => setText('')}>
        Post
      </GlassInputGroupButton>
    </GlassInputGroup>
  )
}
