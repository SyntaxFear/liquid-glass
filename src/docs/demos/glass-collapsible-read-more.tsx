import { GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

const reviews = [
  {
    name: 'Tariq Aziz',
    stay: 'Stayed in May',
    text: 'We came for two nights and stayed for five. The rooms look over the harbour, and from six in the morning you can watch the boats come in with the night’s catch. Breakfast is on the roof when the wind allows it: bread from the corner, white cheese, and tomatoes that taste of something. The stairs are steep and there is no lift, so pack light or ask Ines at the desk, who will carry more than you can. If you sleep lightly, take a room at the back.',
  },
  { name: 'Mei Chen', stay: 'Stayed in April', text: 'Quiet, clean, and five minutes from the ferry. We would come back.' },
]

// The first review is cut after three lines, the last of them fading out; the button opens it to its
// whole length, and puts it away again. The second is short, so it has no button.
export default function Demo() {
  return (
    <ul className="flex w-full max-w-md flex-col gap-7 text-neutral-900 dark:text-white">
      {reviews.map(({ name, stay, text }) => (
        <li key={name} className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-sm leading-5">
            <GlassAvatar name={name} aria-hidden />
            <div>
              <p className="font-medium">{name}</p>
              <p className="text-neutral-600 dark:text-neutral-400">{stay}</p>
            </div>
          </div>
          <GlassReadMore lines={3} className="text-[15px] leading-6">
            {text}
          </GlassReadMore>
        </li>
      ))}
    </ul>
  )
}
