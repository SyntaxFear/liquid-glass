import { useEffect, useMemo, useRef, useState } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport, simulateReadableStream, type UIMessage, type ChatTransport } from 'ai'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassPromptInput, GlassPromptModel } from '@/components/liquid-glass/glass-prompt-input'
import { GlassTrace } from '@/components/liquid-glass/glass-trace'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAttachment } from '@/components/liquid-glass/glass-attachment'
import { GlassProse } from '@/components/liquid-glass/glass-typography'

const W: any = window
const answer = 'Svaneti is high. The road from Zugdidi takes four hours, and in winter there may be snow on it.\n\nTake the morning bus, bring a warm coat and some cash. '.repeat(3)
let round = 0
/** The SDK's own chunks, as its docs' `streamText().toUIMessageStreamResponse()` sends them. */
const transport: ChatTransport<UIMessage> = {
  async sendMessages({ messages, abortSignal }) {
    W.sentMessages = messages; round++
    await new Promise((r) => setTimeout(r, 700))
    if (round === 3) throw new Error('Rate limited')
    const id = 'r' + round
    const chunks: any[] = [{ type: 'start', messageId: 'a' + round }, { type: 'start-step' }, { type: 'reasoning-start', id }, ...'Let me think about the road and the weather in Svaneti first.'.split(' ').map((delta) => ({ type: 'reasoning-delta', id, delta: delta + ' ' })), { type: 'reasoning-end', id },
      { type: 'tool-input-start', toolCallId: 'c' + round, toolName: 'weather' }, { type: 'tool-input-available', toolCallId: 'c' + round, toolName: 'weather', input: { city: 'Mestia' } }, { type: 'tool-output-available', toolCallId: 'c' + round, output: { t: -4 } }, { type: 'finish-step' }, { type: 'start-step' },
      { type: 'text-start', id: 't' + id }, ...answer.split(/(?<= )/).map((delta) => ({ type: 'text-delta', id: 't' + id, delta })), { type: 'text-end', id: 't' + id }, { type: 'finish-step' }, { type: 'finish' }]
    return simulateReadableStream({ chunks, chunkDelayInMs: 25, initialDelayInMs: 100 }).pipeThrough(new TransformStream({ start(c) { abortSignal?.addEventListener('abort', () => c.error(new DOMException('Aborted', 'AbortError'))) } }))
  },
  async reconnectToStream() { return null },
}
export function Chat() {
  const { messages, sendMessage, status, stop, error, regenerate } = useChat({ transport, messages: Array.from({ length: 8 }, (_, i) => ({ id: 'h' + i, role: i % 2 ? 'assistant' : 'user', parts: [{ type: 'text', text: i % 2 ? answer.slice(0, 120) : `Question ${i}` }] })) as UIMessage[] })
  const [model, setModel] = useState('fast'); W.chat = { status, n: messages.length, last: messages.at(-1), error: error?.message }
  return (
    <div className="mx-auto flex h-[600px] max-w-xl flex-col gap-3 p-4">
      <GlassMessageScroller aria-label="Chat" className="min-h-0 flex-1">
        {messages.map((m, i) => {
          const live = status === 'streaming' && i === messages.length - 1
          const text = m.parts.filter((p) => p.type === 'text').map((p) => p.text).join('')
          return (
            <GlassMessage key={m.id} from={m.role === 'user' ? 'me' : 'them'} variant={m.role === 'user' ? 'bubble' : 'plain'} streaming={live}
              actions={m.role === 'assistant' && !live ? <><GlassMessageAction asChild><GlassCopyButton value={text} variant="soft" size="sm" iconOnly /></GlassMessageAction><GlassMessageAction label="Regenerate" onClick={() => regenerate({ messageId: m.id })}>R</GlassMessageAction></> : undefined}>
              {m.parts.map((part, n) => {
                switch (part.type) {
                  case 'text': return <span key={n} className="whitespace-pre-wrap">{part.text}</span>
                  case 'reasoning': return <GlassTrace key={n} steps={[{ id: 'k', kind: 'think', title: 'Thinking', status: part.state === 'streaming' ? 'running' : 'done', detail: part.text }]} />
                  case 'tool-weather': return <GlassTrace key={n} steps={[{ id: 't', kind: 'tool', title: 'Weather', status: (part as any).state === 'output-available' ? 'done' : 'running', detail: JSON.stringify((part as any).output) }]} />
                  case 'file': return <GlassAttachment key={n} name={part.filename ?? 'file'} src={part.url} {...({} as any)} />
                  default: return null
                }
              })}
            </GlassMessage>
          )
        })}
        {status === 'submitted' && <GlassMessage from="them" variant="plain" streaming />}
        {error && <GlassAlert tone="red" title="Something went wrong" actions={<GlassButton size="sm" onClick={() => regenerate()}>Retry</GlassButton>} {...({} as any)} />}
      </GlassMessageScroller>
      <GlassPromptInput aria-label="Message" running={status === 'submitted' || status === 'streaming'} onStop={stop} onSend={({ text }) => { sendMessage({ text }, { body: { model } }) }} accept="image/*">
        <GlassPromptModel models={[{ value: 'fast', label: 'Fast' }, { value: 'deep', label: 'Deep' }]} value={model} onValueChange={setModel} />
      </GlassPromptInput>
    </div>
  )
}
