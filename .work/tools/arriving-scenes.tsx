// The answers arriving.cjs writes. window.mount({ kind }) puts an empty one there; window.say(text, streaming) writes it.
import { StrictMode, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import './lab.css'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassTrace } from '@/components/liquid-glass/glass-trace'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
const W = window as any
const S = ['The path goes up along the river and leaves it at the second bridge.', 'Take water there, since there is none until the pass.', 'In a dry autumn the first spring is empty by noon.', 'Ask at the last house, they know it day by day.', 'We were nine hours on the way, with a long rest.']
const code = Array.from({ length: 9 }, (_, i) => `const step${i} = await walk({ from: ${i}, to: ${i + 1}, load: 'light' })`).join('\n')
const table = '| Day | Way | Hours |\n| --- | --- | --- |\n' + Array.from({ length: 7 }, (_, i) => `| ${i + 1} | ${S[i % 5].slice(0, 30)} | ${i + 4} |`).join('\n')
W.PLAIN = Array.from({ length: 30 }, (_, i) => S.slice(i % 5).concat(S.slice(0, i % 5)).join(' ')).join('\n\n')
W.MARK = Array.from({ length: 4 }, () => ['## The way', S.join(' '), '- bread and cheese for three days\n- a rope of thirty metres\n- the map', '```\n' + code + '\n```', table, S.slice().reverse().join(' ')].join('\n\n')).join('\n\n')
/** Markdown enough: blocks, one after the other, each what it is as soon as its first letters are there. */
function Md({ text }: { text: string }) {
  const out: ReactNode[] = []
  const parts = text.split('```')
  parts.forEach((part, k) => {
    if (k % 2) return void out.push(<GlassCodeBlock key={k} title="walk.ts" lang="ts" code={part.replace(/^\n/, '')} />)
    part.split('\n\n').filter(Boolean).forEach((b, i) => {
      const key = `${k}-${i}`
      if (b.startsWith('## ')) out.push(<h3 key={key}>{b.slice(3)}</h3>)
      else if (b.startsWith('- ')) out.push(<ul key={key}>{b.split('\n').map((l, j) => <li key={j}>{l.slice(2)}</li>)}</ul>)
      else if (b.startsWith('|')) out.push(<table key={key}><tbody>{b.split('\n').filter((l) => !l.includes('---')).map((l, j) => <tr key={j}>{l.split('|').slice(1).map((c, n) => <td key={n}>{c}</td>)}</tr>)}</tbody></table>)
      else out.push(<p key={key}>{b}</p>)
    })
  })
  return <>{out}</>
}
function One({ kind }: { kind: string }) {
  const [{ text, on }, set] = useState({ text: '', on: true })
  W.say = (text: string, on = true) => flushSync(() => set({ text, on }))
  const steps = [{ id: 'a', title: 'Reading the map', kind: 'think', status: on ? 'running' : 'done', detail: <p>{text}</p> }] as any
  return (
    <GlassMessageScroller aria-label="Chat" className="h-[34rem] w-full max-w-xl rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
      <GlassMessage from="me">Which way is best?</GlassMessage>
      <GlassMessage variant={kind === 'bubble' ? 'bubble' : 'plain'} name="Guide" streaming={on}>
        {kind === 'trace' ? <GlassTrace running={on} steps={steps} /> : kind === 'markdown' ? <Md text={text} /> : text}
      </GlassMessage>
    </GlassMessageScroller>
  )
}
const root = createRoot(document.getElementById('root')!)
let at = 0
W.mount = ({ kind = 'plain' } = {}) => flushSync(() => root.render(<StrictMode><main className="mx-auto max-w-[860px] p-4"><section data-stage="chat" className="relative flex flex-col items-center rounded-2xl bg-stage px-4 py-6"><One key={++at} kind={kind} /></section></main></StrictMode>))
W.mount()
