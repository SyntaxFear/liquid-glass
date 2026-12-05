import { useEffect, useRef, useState } from 'react'

import { GlassMessage, type GlassMessageProps } from '@/components/liquid-glass/glass-message'

const sent: { id: number; text: string; status: GlassMessageProps['status']; time?: string }[] = [
  { id: 1, text: 'Landed. The bags took an hour.', status: 'read', time: '18:20' },
  { id: 2, text: 'I am in the taxi now', status: 'sent', time: '18:34' },
  { id: 3, text: 'Is the key still under the blue pot?', status: 'failed' },
]

// The last one was not sent: try again, and the word under it goes from Sending to Sent to Read. What
// failed keeps its word wherever it stands in the run; the others are said once, under the last.
export default function Demo() {
  const [messages, setMessages] = useState(sent)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const send = (id: number) => {
    const set = (status: GlassMessageProps['status'], time?: string) => setMessages((all) => all.map((one) => (one.id === id ? { ...one, status, time } : one)))
    set('sending')
    timers.current = [window.setTimeout(set, 1200, 'sent', '18:41'), window.setTimeout(set, 2800, 'read', '18:42')]
  }
  return (
    <div className="w-full max-w-sm">
      {messages.map(({ id, text, ...message }) => (
        <GlassMessage key={id} from="me" {...message} onRetry={() => send(id)}>
          {text}
        </GlassMessage>
      ))}
    </div>
  )
}
