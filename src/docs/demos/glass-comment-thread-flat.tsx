import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCommentThread, type GlassComment } from '@/components/liquid-glass/glass-comment-thread'

const DAY = 864e5
const now = Date.now()

const comments: GlassComment[] = [
  {
    id: 'a',
    author: 'Priya Raman',
    time: now - DAY,
    body: 'We stayed four nights in October. The room under the roof is small, and it has the view. In the evening the family cooks for everybody at one long table, and nobody asks when you will leave. Take a torch for the path from the bus: there is no light after the mill, and the dog at the last house only looks angry.',
    likes: 31,
    replies: [{ id: 'b', author: 'Jonas Weber', time: now - DAY / 2, body: 'His name is Bombora, and he wants bread.', likes: 58 }],
  },
  { id: 'c', author: 'Someone', removed: true, replies: [{ id: 'd', author: 'Amara Osei', time: now - DAY / 6, body: 'It opens at eight, also on Sunday.', likes: 3 }] },
]
const older: GlassComment[] = [{ id: 'e', author: 'Tomás Oliveira', time: now - 40 * DAY, body: 'The path was dry in August.' }]

// Only read, in a card: one flat list (`maxDepth={0}`), where an answer says to whom it is. A long one is cut after
// three lines, one that was deleted keeps its place, and older ones come at the press of the button.
export default function Demo() {
  const [all, setAll] = useState(false)
  return (
    <GlassCard className="w-full max-w-md p-6">
      <h3 className="mb-4 text-[17px] leading-6 font-semibold">Guest book</h3>
      <GlassCommentThread
        aria-label="Guest book"
        maxDepth={0}
        lines={3}
        comments={all ? [...comments, ...older] : comments}
        onLoadMore={
          all
            ? undefined
            : async () => {
                await new Promise((done) => setTimeout(done, 700))
                setAll(true)
              }
        }
      />
    </GlassCard>
  )
}
