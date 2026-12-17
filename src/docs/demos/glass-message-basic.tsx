import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowTurnBackwardIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassMessage, GlassMessageAction, type GlassMessageReaction } from '@/components/liquid-glass/glass-message'

const trip = [
  { id: 1, name: 'Nino Beridze', time: '9:41', text: 'The minibus leaves at seven, from platform 3.' },
  { id: 2, name: 'Nino Beridze', time: '9:41', text: 'By the bakery' },
  { id: 3, from: 'me', time: '9:43', text: 'I have the tickets.' },
  { id: 4, from: 'me', time: '9:43', text: 'And coffee for all of us' },
  { id: 5, name: 'Kwame Mensah', time: '9:44', text: 'Then I bring the bread.' },
] as const

const answers: Record<number, GlassMessageReaction[]> = { 2: [{ emoji: '🥐', count: 2, label: 'Kwame and Mei' }], 4: [{ emoji: '❤️', label: 'Nino' }] }

// Messages by one person join by themselves: one name, one picture, one time. Rest the pointer on one, or
// go to it with Tab, for what can be done with it; on a phone, tap it. The smile opens a bar of glass to
// answer with, and an answer that is there already is given or taken back with a press.
export default function Demo() {
  const [reactions, setReactions] = useState(answers)
  const react = (id: number, emoji: string) =>
    setReactions((all) => {
      const those = all[id] ?? []
      const one = those.find((other) => other.emoji === emoji)
      const count = (one?.count ?? (one ? 1 : 0)) + (one?.mine ? -1 : 1)
      const next = { ...one, emoji, count, mine: !one?.mine }
      return { ...all, [id]: (one ? those.map((other) => (other === one ? next : other)) : [...those, next]).filter((other) => other.count !== 0) }
    })
  return (
    <div className="w-full max-w-md">
      {trip.map(({ id, text, ...message }) => (
        <GlassMessage
          key={id}
          {...message}
          avatar={'name' in message && <GlassAvatar name={message.name} aria-hidden />}
          status={id === 4 ? 'read' : undefined}
          reactions={reactions[id]}
          onReact={(emoji) => react(id, emoji)}
          actions={
            <>
              <GlassMessageAction asChild label="Copy">
                <GlassCopyButton variant="soft" size="sm" iconOnly value={text} />
              </GlassMessageAction>
              <GlassMessageAction label="Reply">
                <HugeiconsIcon icon={ArrowTurnBackwardIcon} />
              </GlassMessageAction>
            </>
          }
        >
          {text}
        </GlassMessage>
      ))}
      <GlassMessage streaming joined={false} name="Mei Chen" avatar={<GlassAvatar name="Mei Chen" aria-hidden />} />
    </div>
  )
}
