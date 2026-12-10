// Two chats written from the docs alone. window.mount({ place:'ai'|'people', ... }); window.A its hands.
import { Fragment, StrictMode, memo, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import './lab.css'
import { GlassMessage, GlassMessageAction, type GlassMessageReaction } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassTrace, GlassCitation, GlassCitations, GlassTraceSources } from '@/components/liquid-glass/glass-trace'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassCodeBlock, GlassInlineCode } from '@/components/liquid-glass/glass-code-block'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
const W = window as any
const S = ['The path goes up along the river and leaves it at the second bridge.', 'Take water there, since there is none until the pass.', 'In a **dry autumn** the first spring is empty by noon.', 'Ask at the last house, see [the map](https://example.com/a-long-address/of-a-map), they know it day by day.', 'We were nine hours on the way, with `a long rest`.']
const code = Array.from({ length: 12 }, (_, i) => `const step${i} = await walk({ from: ${i}, to: ${i + 1}, load: 'light' })`).join('\n')
const table = '| Day | Way | Hours |\n| --- | --- | --- |\n' + Array.from({ length: 6 }, (_, i) => `| ${i + 1} | ${S[i % 2].slice(0, 30)} | ${i + 4} |`).join('\n')
const part = (k: number) => [`## Day ${k + 1}`, S.join(' '), '- bread and cheese\n- a rope of thirty metres\n- the map, **folded**', '```ts\n' + code + '\n```', table, S.slice().reverse().join(' '), '1. Go\n2. Look\n3. Come back', S.slice(0, 3).join(' ')].join('\n\n')
W.LONG = [0, 1, 2].map(part).join('\n\n'); W.SHORT = S.slice(0, 2).join(' '); W.PART = part(0)
// ── Markdown as a CommonMark library does it: what is unfinished is text, until it is not. ──
type B = { t: string; x: string; rows?: string[][]; items?: string[]; lang?: string }
function blocks(src: string): B[] {
  const out: B[] = []; const lines = src.split('\n')
  for (let i = 0; i < lines.length;) {
    const l = lines[i]
    if (!l.trim()) { i++; continue }
    if (l.startsWith('```')) { const a: string[] = []; const lang = l.slice(3); i++; while (i < lines.length && !/^```\s*$/.test(lines[i])) a.push(lines[i++]); i++; out.push({ t: 'code', x: a.join('\n'), lang }); continue }
    const h = /^(#{1,3}) (.*)/.exec(l); if (h) { out.push({ t: 'h', x: h[2] }); i++; continue }
    if (/^- /.test(l)) { const a: string[] = []; while (i < lines.length && lines[i].trim()) { const m = /^- (.*)/.exec(lines[i]); if (m) a.push(m[1]); else a[a.length - 1] += '\n' + lines[i]; i++ } out.push({ t: 'ul', x: '', items: a }); continue }
    if (/^\d+\. /.test(l)) { const a: string[] = []; while (i < lines.length && lines[i].trim()) { const m = /^\d+\. (.*)/.exec(lines[i]); if (m) a.push(m[1]); else a[a.length - 1] += '\n' + lines[i]; i++ } out.push({ t: 'ol', x: '', items: a }); continue }
    const cells = (s: string) => s.replace(/^\||\|\s*$/g, '').split('|').map((c) => c.trim())
    if (l.startsWith('|') && lines[i + 1] && /^\|?(\s*:?-+:?\s*\|)+(\s*:?-+:?\s*)?$/.test(lines[i + 1]) && cells(lines[i + 1]).length === cells(l).length) { const r = [cells(l)]; i += 2; while (i < lines.length && lines[i].trim()) r.push(cells(lines[i++])); out.push({ t: 'table', x: '', rows: r }); continue }
    const a = [l]; i++; let set = false
    while (i < lines.length && lines[i].trim() && !/^(```|#{1,3} |- |\|)/.test(lines[i])) { if (/^(-+|=+)\s*$/.test(lines[i])) { set = true; i++; break } a.push(lines[i++]) }
    while (!set && l.startsWith('|') && i < lines.length && lines[i].trim()) a.push(lines[i++])
    out.push({ t: set ? 'h' : 'p', x: a.join('\n') })
  }
  return out
}
const inline = (s: string) => s.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((x, i): ReactNode => x.startsWith('**') && x.endsWith('**') && x.length > 4 ? <strong key={i}>{x.slice(2, -2)}</strong> : /^`[^`]+`$/.test(x) ? <GlassInlineCode key={i}>{x.slice(1, -1)}</GlassInlineCode> : /^\[[^\]]+\]\(/.test(x) ? <a key={i} href="#x">{/^\[([^\]]+)/.exec(x)![1]}</a> : x)
/** react-markdown's way: elements by index and kind, the kit's parts for code and tables. */
const Md = memo(function Md({ children }: { children: string }) {
  return <>{blocks(children).map((b, i) => { const key = b.t + i
    if (b.t === 'code') return <GlassCodeBlock key={key} title="walk.ts" lang={b.lang || 'ts'} code={b.x} className="my-4" />
    if (b.t === 'h') return <h3 key={key}>{inline(b.x)}</h3>
    if (b.t === 'ul') return <ul key={key}>{b.items!.map((x, j) => <li key={j}>{inline(x)}</li>)}</ul>
    if (b.t === 'ol') return <ol key={key}>{b.items!.map((x, j) => <li key={j}>{inline(x)}</li>)}</ol>
    if (b.t === 'table') return W.plainTable ? <table key={key}><tbody>{b.rows!.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)}</tbody></table> : <GlassTable key={key}><GlassTableHeader><GlassTableRow>{b.rows![0].map((c, k) => <GlassTableHead key={k}>{c}</GlassTableHead>)}</GlassTableRow></GlassTableHeader><GlassTableBody>{b.rows!.slice(1).map((r, j) => <GlassTableRow key={j}>{r.map((c, k) => <GlassTableCell key={k}>{c}</GlassTableCell>)}</GlassTableRow>)}</GlassTableBody></GlassTable>
    return <p key={key}>{inline(b.x)}</p> })}</>
})
/** marked's way: one string of HTML, set anew with every token. */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const inl = (s: string) => esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\[([^\]]+)\]\([^)]+\)/g, '<a href="#x">$1</a>')
W.html = (s: string) => blocks(s).map((b) => b.t === 'code' ? `<pre><code>${esc(b.x)}</code></pre>` : b.t === 'h' ? `<h3>${inl(b.x)}</h3>` : b.t === 'ul' || b.t === 'ol' ? `<${b.t}>${b.items!.map((x) => `<li>${inl(x)}</li>`).join('')}</${b.t}>` : b.t === 'table' ? `<table>${b.rows!.map((r) => `<tr>${r.map((c) => `<td>${inl(c)}</td>`).join('')}</tr>`).join('')}</table>` : `<p>${inl(b.x)}</p>`).join('\n')
const Marked = ({ children }: { children: string }) => <div dangerouslySetInnerHTML={{ __html: W.html(children) }} />
const Text = ({ children }: { children: string }) => <>{children}</>
const HOW: any = { md: Md, marked: Marked, text: Text }
// ── The assistant ──
type M = { id: string; role: 'user' | 'assistant'; text: string; state?: 'thinking' | 'writing' | 'done' | 'failed' | 'stopped'; files?: File[]; trace?: boolean }
let uid = 0
const sources = [{ title: 'Svaneti', url: 'https://example.com/a', site: 'a.ge' }, { title: 'Mestia', url: 'https://example.com/b' }]
const Row = memo(function Row({ m, last, how, edit, onEdit, onSave, onRetry }: any) {
  const T = HOW[how]
  if (m.role === 'user') return <GlassMessage data-id={m.id} from="me" attachments={m.files?.length ? <GlassAttachmentGroup>{m.files.map((f: File) => <GlassAttachment key={f.name} file={f} />)}</GlassAttachmentGroup> : undefined}
    actions={<><GlassMessageAction asChild label="Copy"><GlassCopyButton variant="soft" size="sm" iconOnly value={m.text} /></GlassMessageAction><GlassMessageAction label="Edit" onClick={() => onEdit(m.id)}>E</GlassMessageAction></>}>
    {edit ? <textarea autoFocus defaultValue={m.text} className="field-sizing-content w-64 bg-transparent" onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onSave(m.id, e.currentTarget.value) } }} /> : m.text}</GlassMessage>
  const on = m.state === 'thinking' || m.state === 'writing'
  return <GlassMessage data-id={m.id} variant="plain" name="Guide" streaming={on} actions={<><GlassMessageAction asChild label="Copy answer"><GlassCopyButton variant="soft" size="sm" iconOnly value={m.text} /></GlassMessageAction><GlassMessageAction label="Try again" onClick={() => onRetry(m.id)}>R</GlassMessageAction></>}>
    {m.trace && <GlassTrace running={m.state === 'thinking'} steps={[{ id: 'a', kind: 'think', title: 'Thinking', status: m.state === 'thinking' ? 'running' : 'done', detail: S.join(' ') }, { id: 'b', kind: 'search', title: 'Searched', sources }]} />}
    {m.text && <GlassCitations sources={sources}><T>{m.text}</T>{!on && <GlassTraceSources />}</GlassCitations>}
    {m.state === 'failed' && <p role="alert" data-failed="">The server did not answer.</p>}
  </GlassMessage>
})
const history = (n: number, long?: boolean): M[] => Array.from({ length: n }, (_, i) => ({ id: `h${uid}-${i}`, role: i % 2 ? 'assistant' : 'user', state: 'done', text: i % 2 ? (long && i % 10 === 9 ? part(i) : S.slice(0, 2 + (i % 3)).join(' ')) : S[i % 5].slice(0, 40) }))
function Ai({ n = 6, how = 'md', long, phone, trace, keyed = true, box = 'h-[34rem]' }: any) {
  const [chats, setChats] = useState<Record<string, M[]>>(() => (uid++, { one: history(n, long), two: (uid++, history(8)), three: [] }))
  const [chat, setChat] = useState('one'); const [edit, setEdit] = useState<string>()
  const at = useRef(chat); at.current = chat
  const runs = useRef<Record<string, { stop: () => void }>>({}); const [, tick] = useState(0)
  const put = (c: string, f: (a: M[]) => M[]) => setChats((all) => ({ ...all, [c]: f(all[c]) }))
  const me: any = (W.A = { put, setChat, chats, at, runs })
  const run = me.run = (c: string, o: any = {}) => new Promise<void>((ok) => {
    const { text, rate = 200, burst = 60, think = 400, fail = -1, seed = 1 } = { ...W.next, ...o }; const id = o.id ?? 'a' + ++uid
    put(c, (a) => [...a.filter((m) => m.id !== id), { id, role: 'assistant', text: '', state: 'thinking', trace: o.trace ?? trace }])
    let n = 0, timer = 0, r = seed; const full = text ?? W.LONG
    const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647
    const end = (state: any) => { clearTimeout(timer); delete runs.current[c]; put(c, (a) => a.map((m) => (m.id === id ? { ...m, state } : m))); tick((x) => x + 1); ok() }
    runs.current[c] = { stop: () => end('stopped') }; tick((x) => x + 1)
    let due = performance.now() + think
    const write = () => { const now = performance.now(); const step = 1 + Math.floor(rnd() * burst * 2); n += Math.max(step, 0); if (fail >= 0 && n >= fail) return end('failed'); const s = full.slice(0, n)
      put(c, (a) => a.map((m) => (m.id === id ? { ...m, state: 'writing', text: s } : m))); if (n >= full.length) return end('done')
      due = Math.max(now, due + (step / rate) * 1000); timer = window.setTimeout(write, Math.max(0, due - performance.now())) }
    timer = window.setTimeout(write, think)
  })
  const send = me.send = (text: string, files: File[] = [], o: any = {}) => { const c = at.current; put(c, (a) => [...a, { id: 'q' + ++uid, role: 'user', text, files }]); if (!o.mute) return run(c, o) }
  const again = me.again = (id: string) => { const c = at.current; put(c, (a) => a.slice(0, a.findIndex((m) => m.id === id))); run(c) }
  const save = (id: string, text: string) => { const c = at.current; setEdit(undefined); runs.current[c]?.stop(); put(c, (a) => [...a.slice(0, a.findIndex((m) => m.id === id)), { id, role: 'user', text }]); run(c) }
  const ref = useRef({ again, save }); ref.current = { again, save }
  const stable = useMemo(() => ({ onEdit: setEdit, onRetry: (id: string) => ref.current.again(id), onSave: (id: string, t: string) => ref.current.save(id, t) }), [])
  const ms = chats[chat]
  return <div className="flex w-full max-w-2xl flex-col gap-3">
    <nav className="flex gap-2">{Object.keys(chats).map((c) => <button key={c} data-chat={c} onClick={() => setChat(c)}>{c}{runs.current[c] ? ' …' : ''}</button>)}</nav>
    <GlassMessageScroller key={keyed ? chat : 'all'} aria-label="Chat" className={`${box} rounded-[20px] border border-black/10 bg-neutral-100 dark:border-white/12 dark:bg-[#1c1d20]`}>
      {ms.map((m, i) => <Row key={m.id} m={m} how={how} last={i === ms.length - 1} edit={edit === m.id} {...stable} />)}
    </GlassMessageScroller>
    <GlassPromptInput placeholder="Ask anything" accept="image/*,.pdf" running={!!runs.current[chat]} onStop={() => runs.current[chat]?.stop()} onSend={({ text, files }) => { send(text, files.map((f) => f.file)) }} storageKey={`draft:${chat}`} />
  </div>
}
// ── People ──
type P = { id: number; who?: string; text?: string; day: string; time: string; pics?: number; status?: any; r?: GlassMessageReaction[]; gone?: boolean }
const names = ['Nino Beridze', 'Kwame Mensah']
const mk = (i: number): P => ({ id: i, who: i % 5 < 2 ? undefined : names[Math.floor(i / 5) % 2], text: i % 11 === 4 ? undefined : S[i % 2].slice(0, 12 + (i * 7) % 50), pics: i % 11 === 4 ? 1 + (i % 3) : 0, day: 'Day ' + Math.floor(i / 12), time: `9:${10 + (i % 50)}` })
function People({ n = 40, older = 0, box = 'h-[34rem]' }: any) {
  const [ms, set] = useState<P[]>(() => Array.from({ length: n }, (_, i) => mk(1000 + i))); const [left, setLeft] = useState(older); const [typing, setTyping] = useState<string>()
  W.P = { set, setTyping, ms, upd: (id: number, f: any) => set((a) => a.map((m) => (m.id === id ? { ...m, ...f } : m))) }
  const load = () => new Promise<void>((ok) => setTimeout(() => { set((a) => [...Array.from({ length: 20 }, (_, i) => mk(a[0].id - 20 + i)), ...a]); setLeft((l: number) => l - 20); ok() }, 400))
  const id = useRef(5000)
  W.P.say = (f: any) => set((a) => [...a, { id: id.current++, day: 'Day 9', time: '9:59', ...f }])
  const react = (id: number, emoji: string) => set((a) => a.map((m) => { if (m.id !== id) return m; const those = m.r ?? []; const one = those.find((o) => o.emoji === emoji); const count = (one?.count ?? (one ? 1 : 0)) + (one?.mine ? -1 : 1); const next = { ...one, emoji, count, mine: !one?.mine }; return { ...m, r: (one ? those.map((o) => (o === one ? next : o)) : [...those, next]).filter((o) => o.count !== 0) } }))
  return <div className="flex w-full max-w-md flex-col gap-3">
    <GlassMessageScroller aria-label="Trip" onReachStart={left ? load : undefined} className={`${box} rounded-[20px] border border-black/10 bg-neutral-100 dark:border-white/12 dark:bg-[#1c1d20]`}>
      {ms.map((m, i) => <Fragment key={m.id}>{m.day !== ms[i - 1]?.day && <GlassMarker sticky>{m.day}</GlassMarker>}
        <GlassMessage data-id={m.id} from={m.who ? 'them' : 'me'} name={m.who} time={m.time} status={m.status} onRetry={() => W.P.upd(m.id, { status: 'sending' })} avatar={m.who && <GlassAvatar name={m.who} aria-hidden />} reactions={m.r} onReact={(e) => react(m.id, e)}
          attachments={m.pics ? <GlassAttachmentGroup>{Array.from({ length: m.pics }, (_, k) => <GlassAttachment key={k} file={{ name: `late-${m.id}-${k}.svg`, type: "image/svg+xml" }} src={`late-${m.id}-${k}.svg`} />)}</GlassAttachmentGroup> : undefined}
          actions={<GlassMessageAction label="Delete" onClick={() => set((a) => a.filter((x) => x.id !== m.id))}>D</GlassMessageAction>}>{m.text}</GlassMessage></Fragment>)}
      {typing && <GlassMessage key="typing" streaming name={typing} avatar={<GlassAvatar name={typing} aria-hidden />} />}
    </GlassMessageScroller>
    <GlassPromptInput placeholder="Message" accept="image/*" onSend={({ text, files }) => W.P.say({ text, pics: files.length, status: 'sending' })} />
  </div>
}
const root = createRoot(document.getElementById('root')!); let at = 0
W.mount = ({ place = 'ai', ...p }: any = {}) => { const C = place === 'ai' ? Ai : People; root.render(<StrictMode><main className="mx-auto max-w-[1100px] p-2"><section data-stage="chat" className="relative flex flex-col items-center rounded-2xl bg-stage p-2"><C key={++at} {...p} /></section></main></StrictMode>) }
W.mount({})
