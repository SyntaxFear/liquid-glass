'use client'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const COMMENTS = [
  { name: 'Nino Kapanadze', text: 'We took the early ferry. The whole island to ourselves until ten.', likes: 24, liked: true, fails: false },
  { name: 'Tomás Rivera', text: 'Is the path along the cliffs open again?', likes: 3, liked: false, fails: false },
  { name: 'Aiko Mori', text: 'This one cannot be saved: press it, and see it taken back.', likes: 9, liked: false, fails: true },
]

/** A request of yours. The last comment's fails, as one does on a train. */
const save = (fails: boolean) => new Promise<void>((done, fail) => setTimeout(() => (fails ? fail(new Error('Offline')) : done()), 700))

// On a panel the button is `soft`. A press is shown at once, before the answer has come. Where the
// answer is no, as for the last one, the heart and the number go back and the button shakes.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-md p-2">
      <ul>
        {COMMENTS.map(({ name, text, likes, liked, fails }) => (
          <li key={name} className="flex gap-3 p-3">
            <GlassAvatar name={name} size="sm" />
            <div className="min-w-0 flex-1 text-sm leading-5">
              <p className="font-semibold">{name}</p>
              <p className="opacity-70">{text}</p>
            </div>
            <GlassLikeButton variant="soft" size="sm" label={`Like the comment by ${name}`} count={likes} defaultPressed={liked} onPressedChange={() => save(fails)} />
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
