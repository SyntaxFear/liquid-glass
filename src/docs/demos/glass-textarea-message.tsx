import { useState } from 'react'

import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassTextarea, createInputController } from '@/components/liquid-glass/glass-textarea'

// One line until there is more to say. Enter sends, Shift+Enter starts a new line, and past five
// lines the text scrolls. The messages are GlassMessage's: flat, with no glass of their own.
export default function Demo() {
  const [field] = useState(createInputController)
  const [messages, setMessages] = useState(['Are we still on for Friday?'])
  const send = (value: string) => {
    if (!value.trim()) return
    setMessages((before) => [...before, value.trim()].slice(-3))
    field.clear()
  }
  return (
    <div className="flex min-h-[18rem] w-80 max-w-full flex-col justify-end gap-3">
      <div aria-live="polite">
        {messages.map((message, i) => (
          <GlassMessage key={`${i}-${message}`} from="me">
            {message}
          </GlassMessage>
        ))}
      </div>
      <GlassTextarea controller={field} rows={1} maxRows={5} submitShortcut="enter" onSubmit={send} aria-label="Message" placeholder="Message" className="w-full" />
    </div>
  )
}
