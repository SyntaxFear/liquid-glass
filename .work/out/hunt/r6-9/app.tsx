// A whole conversation as a developer writes it from the docs. window.mount(props); window.A is its hands.
import { Fragment, StrictMode, useEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import './lab.css'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassTrace } from '@/components/liquid-glass/glass-trace'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassCodeBlock, GlassInlineCode } from '@/components/liquid-glass/glass-code-block'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
const W = window as any
// classes the scripts use: h-[24rem] h-[16rem] h-[20rem]
const S = ['The path goes up along the river and leaves it at the second bridge.', 'Take water there, since there is none until the pass.', 'In a dry autumn the first spring is empty by noon.', 'Ask at the last house, they know it day by day.', 'We were nine hours on the way, with a long rest.']
const T = (n: number, i = Math.abs(n)) => (i % 7 === 3 ? S.join(' ') : i % 3 === 0 ? S[i % 5] + ' ' + S[(i + 2) % 5] : S[i % 5].slice(0, 12 + (i % 5) * 9))
const CODE = Array.from({ length: 14 }, (_, i) => `const step${i} = await walk({ from: ${i}, to: ${i + 1}, load: 'light' }) // and on, further than the line is wide`).join('\n')
export const LONG = ['## The way', S.join(' '), '- bread\n- cheese\n- a rope of thirty metres', 'Call `walk()` first.', '```\n' + CODE + '\n```', '![](late-a.svg)', S.slice().reverse().join(' '), '## And back', S.join(' ') + ' ' + S.join(' '), S.join(' ')].join('\n\n')
function Md({ children: text }: { children: string }) {
  return <>{text.split(/\n\n(?=(?:[^`]|`[^`]|``[^`])*(?:```[^]*?```(?:[^`]|`[^`]|``[^`])*)*$)/).map((b, i): ReactNode => {
    if (b.startsWith('```')) return <GlassCodeBlock key={i} title="walk.ts" lang="ts" code={b.slice(4).replace(/\n?`*$/, '')} />
    if (b.startsWith('## ')) return <h3 key={i}>{b.slice(3)}</h3>
    if (b.startsWith('- ')) return <ul key={i}>{b.split('\n').map((l, j) => <li key={j}>{l.slice(2)}</li>)}</ul>
    if (/^!\[\]\(.*\)/.test(b)) return <img key={i} alt="" src={b.slice(4, -1)} />
    return <p key={i}>{b.split('`').map((x, j) => (j % 2 ? <GlassInlineCode key={j}>{x}</GlassInlineCode> : x))}</p>
  })}</>
}
const steps = (on: boolean) => Array.from({ length: 6 }, (_, i) => ({ id: String(i), title: 'Step ' + i, status: on && i === 5 ? 'running' : 'done', detail: <p>{S[i % 5]}</p>, sources: i === 2 ? [{ title: 'Svaneti', url: 'https://example.com/a' }, { title: 'Passes', url: 'https://example.org/b' }] : undefined })) as any
type M = { id: any; from?: 'me' | 'them'; name?: string; text?: string; kind?: string; day?: string; [k: string]: any }
const make = (i: number): M => ({ id: i, from: i % 4 === 1 || i % 4 === 2 ? 'me' : 'them', text: T(i), day: 'Day ' + Math.floor(i / 15), ...(i % 23 === 7 ? { pic: `late-${i}.svg` } : {}) })
let uid = 5000
export function Chat({ n = 60, start = 0, older = 0, box = 'h-[30rem]', key_, composer = true, skel, onlyKey, plainBox, wait = 400, head, chatId, asPlainArray }: any) {
  const [ms, set] = useState<M[]>(() => Array.from({ length: n }, (_, i) => make(start + i)))
  const [left, setLeft] = useState(older)
  const [run, setRun] = useState(false)
  const [q, setQ] = useState('')
  const [edit, setEdit] = useState<any>(null)
  const [cls, setCls] = useState(box)
  const [width, setWidth] = useState('')
  const timer = useRef(0)
  const me: any = (W[key_ ?? 'A'] = { set, setLeft, setRun, setQ, setEdit, setCls, setWidth, make })
  me.loads ??= 0
  const upd = (id: any, f: any) => set((a) => a.map((m) => (m.id === id ? { ...m, ...f } : m)))
  me.upd = upd
  me.stop = () => { clearInterval(timer.current); setRun(false) }
  me.answer = (text = LONG, { every = 40, by = 14, trace = true, id = uid++, think = 400 }: any = {}) => new Promise<void>((ok) => {
    setRun(true)
    set((a) => [...a, { id, plain: true, name: 'Guide', kind: 'answer', trace, busy: trace, text: '', streaming: true, day: a.at(-1)?.day }])
    setTimeout(() => { let at = 0; upd(id, { busy: false }); timer.current = window.setInterval(() => { at += by; const done = at >= text.length; upd(id, { text: text.slice(0, at), streaming: !done }); if (done) { clearInterval(timer.current); setRun(false); ok() } }, every) }, think)
  })
  me.send = (text: string, how: any = {}) => { const id = how.id ?? 'tmp-' + uid++; set((a) => [...a, { id, from: 'me', text, status: 'sending', day: a.at(-1)?.day, ...how }]); return id }
  me.say = (text: string, f: any = {}) => set((a) => [...a, { id: uid++, from: 'them', name: 'Nino', text, day: a.at(-1)?.day, ...f }])
  const load = () => new Promise<void>((ok) => { me.loads++; setTimeout(() => { set((a) => [...Array.from({ length: 20 }, (_, i) => make(a[0].id - 20 + i)), ...a]); setLeft((l: number) => l - 20); ok() }, wait) })
  const shown = q ? ms.filter((m) => m.text?.includes(q)) : ms
  if (skel && !ms.length) return <GlassMessageScroller aria-label="Chat" className={`${cls} w-full rounded-[20px] bg-neutral-100 dark:bg-[#1c1d20]`}><div data-skel="" className="h-40 rounded-xl bg-black/10" /></GlassMessageScroller>
  return <div className="flex w-full max-w-xl flex-col gap-3" style={{ width: width || undefined }} data-chat={key_ ?? 'A'}>
    {head}
    <GlassMessageScroller aria-label="Chat" className={`${cls} rounded-[20px] border border-black/10 bg-neutral-100 dark:border-white/12 dark:bg-[#1c1d20]`} onReachStart={left > 0 && !q ? load : undefined}>
      {shown.map((m, i) => <Fragment key={m.id}>
        {m.day !== shown[i - 1]?.day && <GlassMarker sticky>{m.day}</GlassMarker>}
        <GlassMessage data-id={m.id} from={m.from} name={m.from === 'me' ? undefined : (m.name ?? 'Nino')} variant={m.plain ? 'plain' : 'bubble'} avatar={m.from !== 'me' && !m.plain && <GlassAvatar name={m.name ?? 'Nino'} aria-hidden />} time="9:41" status={m.status} streaming={m.streaming} reactions={m.r}
          onRetry={() => upd(m.id, { status: 'sending' })} onReact={(emoji) => upd(m.id, { r: m.r ? undefined : [{ emoji, mine: true }] })}
          attachments={m.files && <GlassAttachmentGroup>{m.files.map((f: any, j: number) => <GlassAttachment key={j} file={f} src={f.src} />)}</GlassAttachmentGroup>}
          actions={<><GlassMessageAction label="Copy" asChild><GlassCopyButton value={m.text ?? ''} variant="soft" size="sm" iconOnly /></GlassMessageAction><GlassMessageAction label="Edit" onClick={() => setEdit(m.id)}>E</GlassMessageAction><GlassMessageAction label="Delete" onClick={() => set((a) => a.filter((x) => x.id !== m.id))}>D</GlassMessageAction></>}>
          {m.quiz ? <GlassQuestionnaire questions={[{ id: 'a', title: 'When?', options: [{ value: '1', label: 'Friday' }, { value: '2', label: 'Saturday', description: 'With the bus' }] }, { id: 'b', title: 'How many days, and with whom?', options: Array.from({ length: 6 }, (_, k) => ({ value: '' + k, label: 'Choice ' + k })) }] as any} /> : null}
          {edit === m.id ? <textarea autoFocus defaultValue={m.text} className="field-sizing-content w-64 bg-transparent" onKeyDown={(e) => { if (e.key === 'Enter') { upd(m.id, { text: e.currentTarget.value }); setEdit(null) } }} />
            : m.plain ? <>{m.trace && <GlassTrace running={!!m.busy} steps={steps(!!m.busy)} />}<Md>{m.text ?? ''}</Md></>
            : <>{m.lazy && <img src={m.lazy} alt="" loading="lazy" className="mb-2 rounded-xl" />}{m.pic && <img src={m.pic} alt="" className="mb-2 rounded-xl" />}{m.text}</>}
        </GlassMessage>
      </Fragment>)}
    </GlassMessageScroller>
    {composer && <GlassPromptInput placeholder="Ask anything" accept="image/*,.pdf" running={run} onStop={me.stop} onSend={({ text, files }) => { me.send(text, files.length ? { files: files.map((f: any) => f.file) } : {}); if (!me.mute) setTimeout(() => me.answer(me.text), 300) }} />}
  </div>
}
function InDialog(p: any) { return <GlassDialog><GlassDialogTrigger>Open chat</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Chat</GlassDialogTitle><div className="px-4 pb-4"><Chat {...p} box="h-80" /></div></GlassDialogContent></GlassDialog> }
function InPanels(p: any) { return <GlassResizablePanels className="h-[34rem] w-full"><GlassResizablePanel defaultSize={50} minSize="200px"><Chat {...p} box="h-[30rem]" composer={false} /></GlassResizablePanel><GlassResizableHandle label="Resize" /><GlassResizablePanel minSize={20}><Chat n={30} key_="B" box="h-[30rem]" composer={false} /></GlassResizablePanel></GlassResizablePanels> }
function InTabs(p: any) { const [on, set] = useState(true); W.show = set; return <div className="w-full max-w-xl"><div hidden={!on}><Chat {...p} /></div>{!on && <p>Files</p>}</div> }
function Two(p: any) { return <div className="grid w-full grid-cols-2 gap-3"><Chat {...p} /><Chat n={40} key_="B" /></div> }
const root = createRoot(document.getElementById('root')!)
let at = 0
const where: any = { page: Chat, dialog: InDialog, panels: InPanels, tabs: InTabs, two: Two }
W.LONG = LONG
W.mount = ({ place = 'page', ...props }: any = {}) => { const C = where[place]; root.render(<StrictMode><main className="mx-auto max-w-[1100px] p-4"><section data-stage="chat" className="relative flex flex-col items-center rounded-2xl bg-stage p-4"><C key={++at} {...props} /></section></main></StrictMode>) }
W.mount({})
