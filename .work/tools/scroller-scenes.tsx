// The conversations scroller.cjs plays with. window.mount(props) puts a new one there; window.set changes its messages.
import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import './lab.css'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassReadMore, GlassCollapsible, GlassCollapsibleTrigger, GlassCollapsibleContent } from '@/components/liquid-glass/glass-collapsible'
import { GlassTrace } from '@/components/liquid-glass/glass-trace'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
const W = window as any
const long = 'One reads this line of the letter, and it goes on for a while. '
const T = (i: number) => `Message ${i}` + (i % 3 ? '' : ' with more to say, so that it takes two lines or three where the column is narrow, as people write')
const steps = (on: boolean) => Array.from({ length: 9 }, (_, i) => ({ id: String(i), title: 'Step ' + i, status: on && i === 8 ? 'running' : 'done', children: <p>{long}</p> })) as any
const jobs = (on: boolean) => Array.from({ length: 6 }, (_, i) => ({ id: String(i), title: 'Step ' + i, status: on && i === 5 ? 'running' : 'done', detail: <p>{long}</p> })) as any
const paras = (n: number) => Array.from({ length: n }, (_, i) => <p key={i} data-p={i}>{i} {long}</p>)
/** Grows by itself after it has come, as a picture without a size does. */
function Late({ to = 160 }: { to?: number }) {
  const [h, set] = useState(0)
  useEffect(() => { const t = [setTimeout(set, 120, to / 2), setTimeout(set, 320, to), setTimeout(set, 520, to / 3)]; return () => t.forEach(clearTimeout) }, [])
  return <div style={{ height: h }} className="w-40 bg-current/10" />
}
const kinds: any = {
  text: (m: any) => m.text ?? T(m.id),
  tall: (m: any) => <div>{paras(m.n ?? 14)}</div>,
  more: () => <GlassReadMore lines={3}>{paras(24)}</GlassReadMore>,
  more1: () => <GlassReadMore lines={6}><p data-p="0">{long.repeat(24)}</p></GlassReadMore>,
  one: () => <p data-one="">{long.repeat(60)}</p>,
  fold: () => <><p data-p="0">{long}</p><GlassCollapsible><GlassCollapsibleTrigger data-open-it="">More of it</GlassCollapsibleTrigger><GlassCollapsibleContent>{paras(9)}</GlassCollapsibleContent></GlassCollapsible></>,
  trace: (m: any) => <><GlassTrace running={m.running} steps={steps(m.running)} /><p>And the answer.</p></>,
  answer: (m: any) => <><GlassTrace running={m.streaming} steps={steps(m.streaming)} />{paras(m.n ?? 7)}</>,
  // (Its work is over before its words are: the Trace folds while they go on coming.)
  work: (m: any) => <><GlassTrace running={m.busy} steps={jobs(m.busy)} /><p>{m.text}</p></>,
  // (Markdown as a string of HTML: every element is new with every token.)
  html: (m: any) => <div dangerouslySetInnerHTML={{ __html: Array.from({ length: m.n ?? 14 }, (_, i) => `<p data-p="${i}">${i} ${long}</p>`).join('') }} />,
  img: (m: any) => <><div style={{ height: m.h ?? 0, width: 200 }} className="bg-red-600" />{m.cap && <p data-cap="">{long.repeat(4)}</p>}</>,
  late: (m: any) => <>{T(m.id)}<Late /></>,
}
const base = 'w-full max-w-md rounded-[20px] border border-black/10 bg-neutral-100 dark:border-white/12 dark:bg-[#1c1d20]'
function Chat({ n = 60, days = true, older = false, feed = false, line = false, lateOlder = false, hidden: startHidden = false }: any) {
  const [ms, set] = useState<any[]>(() => Array.from({ length: n }, (_, i) => ({ id: i, text: line ? 'Line ' + i : undefined })))
  const [cls, setCls] = useState('h-96')
  const [left, setLeft] = useState(older ? 60 : 0)
  const [hid, hide] = useState(startHidden)
  W.set = set; W.cls = setCls; W.hide = hide
  const load = () => new Promise<void>((ok) => setTimeout(() => { W.loads = (W.loads ?? 0) + 1; set((a) => [...Array.from({ length: 20 }, (_, i) => ({ id: a[0].id - 20 + i, kind: lateOlder && i % 4 === 1 ? 'late' : undefined })), ...a]); setLeft((l) => l - 20); ok() }, W.slow ?? 300))
  return <div hidden={hid} className="contents"><GlassMessageScroller aria-label="Chat" className={`${cls} ${base}`} onReachStart={left > 0 ? load : undefined}>
    {ms.flatMap((m) => [days && m.id % 12 === 0 && <GlassMarker key={'d' + m.id} sticky>{'Day ' + m.id / 12}</GlassMarker>,
      feed ? <div key={m.id} data-id={m.id} className="border-b py-2">{kinds[m.kind ?? 'text'](m)}</div>
      : <GlassMessage key={m.id} data-id={m.id} variant={m.plain ? 'plain' : 'bubble'} streaming={m.streaming} from={m.from ?? (m.id % 5 < 3 || m.kind || m.streaming ? 'them' : 'me')} name={m.id % 5 < 3 ? 'Ana' : undefined} avatar={m.id % 5 < 3 && <GlassAvatar name="Ana B" aria-hidden />} reactions={m.r} onReact={() => {}} actions={<GlassMessageAction label="Pin">P</GlassMessageAction>}>{kinds[m.kind ?? 'text'](m)}</GlassMessage>])}
  </GlassMessageScroller></div>
}
W.flushSync = flushSync
const root = createRoot(document.getElementById('root')!)
let at = 0
W.mount = (props: any) => root.render(<StrictMode><main className="mx-auto max-w-[860px] p-4"><section data-stage="chat" className="relative flex min-h-[440px] flex-col items-center justify-center rounded-2xl bg-stage px-4 py-6"><Chat key={++at} {...props} /></section></main></StrictMode>)
W.mount({})
