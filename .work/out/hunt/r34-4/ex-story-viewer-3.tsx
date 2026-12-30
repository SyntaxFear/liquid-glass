'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'

/** A flat picture where you would have a photo. */
const picture = (shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160">${shapes}</svg>`)}`

const people = [
  {
    id: 'mateo',
    name: 'Mateo',
    stories: [
      {
        id: 'tent',
        alt: 'A yellow tent under the stars',
        caption: 'Who is coming next week?',
        when: '3h',
        src: picture('<path fill="#1c2447" d="M0 0h90v160H0z"/><path fill="#fff" d="M14 22h2v2h-2zM40 12h2v2h-2zM70 30h2v2h-2zM56 48h2v2h-2zM24 56h2v2h-2zM80 62h2v2h-2z"/><path fill="#27493c" d="M0 112h90v48H0z"/><path fill="#f2b93b" d="m45 72 32 52H13z"/><path fill="#a86d12" d="m45 86 12 38H33z"/>'),
      },
    ],
  },
]

// Without the row, opened from a button of your own. While you write, the story waits for you.
export default function Demo() {
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)
  return (
    <>
      <GlassButton size="lg" onClick={() => setOpen(true)}>
        {sent ? 'You answered Mateo' : 'See Mateo’s story'}
      </GlassButton>
      <GlassStoryViewer
        people={people}
        row={false}
        open={open}
        onOpenChange={setOpen}
        actions={(person) => (
          <form
            className="w-full"
            onSubmit={(event) => {
              event.preventDefault()
              setSent(true)
              setOpen(false)
            }}
          >
            <GlassInput size="lg" required aria-label={`Answer ${person.name}`} placeholder={`Answer ${person.name}`} enterKeyHint="send" className="w-full" />
          </form>
        )}
      />
    </>
  )
}
