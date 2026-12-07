import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Archive02Icon, Delete02Icon, Mail01Icon, MailOpenIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

const all = [
  { id: 'ana', name: 'Ana Beridze', text: 'The jeep leaves at six', at: '9:41', unread: true },
  { id: 'kwame', name: 'Kwame Mensah', text: 'Two beds in the hut are ours', at: '8:12', unread: true },
  { id: 'yuki', name: 'Yuki Tanaka', text: 'I have the map and a torch', at: 'Tue', unread: false },
  { id: 'mateo', name: 'Mateo Silva', text: 'Who is bringing the stove?', at: 'Mon', unread: false },
]

// Press a row to read it. The three dots hold what can be done with it: delete one from there with the
// keyboard, and the next row has the focus. On a phone the dots are not there: draw a row aside for
// the same things as buttons, or all the way to archive it.
export default function Demo() {
  const [messages, setMessages] = useState(all)
  const [open, setOpen] = useState<string>()
  const mark = (id: string, unread: boolean) => setMessages((rows) => rows.map((row) => (row.id === id ? { ...row, unread } : row)))
  const take = (id: string) => setMessages((rows) => rows.filter((row) => row.id !== id))
  return (
    <div className="flex min-h-[19rem] w-full max-w-md items-center">
      {messages.length ? (
        <GlassItemGroup aria-label="Messages">
          {messages.map(({ id, name, text, at, unread }) => (
            <GlassItem
              key={id}
              media={<GlassAvatar name={name} size="lg" aria-hidden />}
              title={name}
              description={<span className="block truncate">{text}</span>}
              meta={
                <>
                  {unread && <GlassStatusDot tone="blue" label="Unread" showLabel={false} />}
                  {at}
                </>
              }
              selected={id === open}
              onClick={() => {
                setOpen(id)
                mark(id, false)
              }}
              swipeActions={[
                { label: 'Archive', icon: <HugeiconsIcon icon={Archive02Icon} />, tone: 'blue', removes: true, onSelect: () => take(id) },
                { label: 'Delete', icon: <HugeiconsIcon icon={Delete02Icon} />, tone: 'red', onSelect: () => take(id) },
                { label: unread ? 'Mark as read' : 'Mark as unread', icon: <HugeiconsIcon icon={unread ? MailOpenIcon : Mail01Icon} />, onSelect: () => mark(id, !unread) },
              ]}
            />
          ))}
        </GlassItemGroup>
      ) : (
        <GlassEmptyState size="sm" kind="done" title="All read" className="w-full text-neutral-900 dark:text-white" actions={<GlassEmptyStateAction onClick={() => setMessages(all)}>Bring them back</GlassEmptyStateAction>} />
      )}
    </div>
  )
}
