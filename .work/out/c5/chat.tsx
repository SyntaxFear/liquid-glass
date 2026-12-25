import { useState, useEffect } from 'react'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassReadMore, GlassCollapsible } from '@/components/liquid-glass/glass-collapsible'
import { GlassTrace } from '@/components/liquid-glass/glass-trace'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
const W: any = typeof window === 'undefined' ? {} : window
const long = 'One reads this line of the letter, and it goes on for a while. '
const T = (i: number) => `Message ${i}` + (i % 3 ? '' : ' with more to say, so that it takes two lines or three where the column is narrow, as people write')
const kinds: any = {
  text: (m: any) => m.text ?? T(m.id),
  tall: (m: any) => <div>{Array.from({ length: m.n ?? 14 }, (_, i) => <p key={i} data-p={i}>{i} {long}</p>)}</div>,
  more: () => <GlassReadMore lines={3}>{Array.from({ length: 24 }, (_, i) => <p key={i} data-p={i}>{i} {long}</p>)}</GlassReadMore>,
  trace: (m: any) => <><GlassTrace running={m.running} steps={Array.from({ length: 9 }, (_, i) => ({ id: String(i), title: 'Step ' + i, status: m.running && i === 8 ? 'running' : 'done', children: <p>{long}</p> })) as any} /><p>And the answer.</p></>,
  answer: (m: any) => <><GlassTrace running={m.streaming} steps={Array.from({ length: 9 }, (_, i) => ({ id: String(i), title: 'Step ' + i, status: m.streaming && i === 8 ? 'running' : 'done', children: <p>{long}</p> })) as any} />{Array.from({ length: 7 }, (_, i) => <p key={i} data-p={i}>{i} {long}</p>)}</>,
  code: () => <GlassCodeBlock lang="ts" maxLines={6} code={Array.from({ length: 40 }, (_, i) => `const a${i} = ${i}`).join('\n')} />,
  img: (m: any) => <img src={W.pic} style={{ height: m.h ?? 0, width: 200, display: 'block' }} alt="" />,
  gimg: (m: any) => <GlassImage src={m.src} alt="x" className="w-60" />,
}
function Chat({ n = 60, className = 'h-96 w-full max-w-md', days = true, older = false }: any) {
  const [ms, set] = useState<any[]>(() => Array.from({ length: n }, (_, i) => ({ id: i })))
  const [cls, setCls] = useState(className)
  const [left, setLeft] = useState(older ? 60 : 0)
  W.set = set; W.cls = setCls
  const load = () => new Promise<void>((ok) => setTimeout(() => { set((a) => [...Array.from({ length: 20 }, (_, i) => ({ id: a[0].id - 20 + i })), ...a]); setLeft((l) => l - 20); ok() }, W.slow ?? 500))
  return <GlassMessageScroller aria-label="Chat" className={cls} onReachStart={left > 0 ? load : undefined}>
    {ms.flatMap((m) => [days && m.id % 12 === 0 && <GlassMarker key={'d' + m.id} sticky>Day {m.id / 12}</GlassMarker>,
      <GlassMessage key={m.id} data-id={m.id} variant={m.plain ? 'plain' : 'bubble'} streaming={m.streaming} from={m.from ?? (m.id % 5 < 3 || m.kind || m.streaming ? 'them' : 'me')} name={m.id % 5 < 3 ? 'Ana' : undefined} avatar={m.id % 5 < 3 && <GlassAvatar name="Ana B" aria-hidden />} attachments={m.att}>{kinds[m.kind ?? 'text'](m)}</GlassMessage>])}
  </GlassMessageScroller>
}
const all: any = { few: () => <Chat n={9} older />, few3: () => <Chat n={3} older />,
  chat: () => <Chat />, bare: () => <Chat days={false} />, older: () => <Chat older />, thousand: () => <Chat n={1000} />,
}
export default all
