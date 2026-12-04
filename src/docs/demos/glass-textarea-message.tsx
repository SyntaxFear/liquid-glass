import { useRef, useState } from 'react'

import { GlassTextarea, createInputController } from '@/components/liquid-glass/glass-textarea'

// One line until there is more to say. Enter sends, Shift+Enter starts a new line, and past five
// lines the text scrolls. The messages are flat colour on the page's own.
export default function Demo() {
  const [field] = useState(createInputController)
  const [messages, setMessages] = useState(['Are we still on for Friday?'])
  const list = useRef<HTMLDivElement>(null)
  const send = (value: string) => {
    if (!value.trim()) return
    setMessages((before) => [...before, value.trim()].slice(-3))
    field.clear()
  }
  return (
    <div className="flex min-h-[18rem] w-80 max-w-full flex-col justify-end gap-3">
      <div ref={list} aria-live="polite" className="flex flex-col gap-2">
        {messages.map((message, i) => (
          <p key={`${i}-${message}`} className="max-w-[85%] self-end rounded-[18px] bg-[#0088ff] px-3.5 py-2 text-sm leading-5 whitespace-pre-wrap text-white">
            {message}
          </p>
        ))}
      </div>
      <GlassTextarea controller={field} rows={1} maxRows={5} submitShortcut="enter" onSubmit={send} aria-label="Message" placeholder="Message" className="w-full" />
    </div>
  )
}
