import { useState } from 'react'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
const N = +(new URLSearchParams(location.search).get('n') ?? 200)
const mk = (i: number) => ({ id: 'm' + i, me: i % 3 === 0, text: 'Message ' + i + ' ' + 'and some more words of it '.repeat(1 + ((i * 7) % 5)) })
export default function S() {
  const [all, set] = useState(() => Array.from({ length: N }, (_, i) => mk(i + 1000)))
  ;(window as any).chat = set
  ;(window as any).mk = mk
  return (
    <div className="flex h-[600px] w-full flex-col">
      <GlassMessageScroller className="min-h-0 flex-1">
        {all.map((m) => <GlassMessage key={m.id} {...({ from: m.me ? 'me' : 'them', name: m.me ? undefined : 'Ana' } as any)}>{m.text}</GlassMessage>)}
      </GlassMessageScroller>
      <GlassPromptInput aria-label="Ask" onSend={() => {}} {...({} as any)} />
    </div>
  )
}
