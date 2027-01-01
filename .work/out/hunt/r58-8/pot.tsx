'use client'
// A pottery studio's desk: what pupils write, with the pictures of their pots, and an assistant that looks things up.
import { useEffect, useRef, useState } from 'react'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassPromptInput, GlassPromptTool } from '@/components/liquid-glass/glass-prompt-input'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassTrace, type GlassTraceStep } from '@/components/liquid-glass/glass-trace'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const toast = createToaster()
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 80 60"><path fill="#f6e3c5" d="M0 0h80v60H0z"/><path fill="${c}" d="M25 15h30l5 30q-20 10-40 0z"/></svg>`)}`
type M = { id: number; from: 'me' | 'them'; text: string; status?: any; files?: any[]; mine?: boolean; steps?: GlassTraceStep[]; streaming?: boolean; likes?: boolean }
const P = [{ value: 'ana', label: 'Ana Beridze' }, { value: 'kofi', label: 'Kofi Mensah' }, { value: 'mei', label: 'Mei Chen' }]
const start: Record<string, M[]> = { ana: [{ id: 1, from: 'them', text: 'My bowl has a crack. Is it lost?', files: [{ file: { name: 'Bowl.jpg', size: 340000 }, alt: 'A red bowl', src: pic('#c8553d') }, { file: { name: 'Underside.jpg', size: 240000 }, alt: 'Its foot', src: pic('#588b8b') }] }], kofi: [{ id: 2, from: 'them', text: 'When is the kiln opened?' }], mei: [] }
export function App() {
  const [who, setWho] = useState('ana'); const [talks, setTalks] = useState(start); const [busy, setBusy] = useState<string | null>(null); const [look, setLook] = useState(true); const [older, setOlder] = useState(true); const [unread, setUnread] = useState<Record<string, number>>({ kofi: 1 }); const [glaze, setGlaze] = useState(false)
  const id = useRef(10); const tries = useRef(0); const timers = useRef<any[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const add = (to: string, m: Partial<M>) => { const one = { id: ++id.current, from: 'me', text: '', ...m } as M; setTalks((t) => ({ ...t, [to]: [...t[to], one] })); return one.id }
  const put = (to: string, i: number, part: Partial<M>) => setTalks((t) => ({ ...t, [to]: t[to].map((m) => (m.id === i ? { ...m, ...part } : m)) }))
  const later = (f: () => void, ms: number) => timers.current.push(setTimeout(f, ms))
  const answer = (to: string) => { setBusy(to); const a = add(to, { from: 'them', text: '', steps: look ? [{ id: 's', kind: 'search', title: 'Looking in the kiln book', status: 'running' }] : undefined }); later(() => put(to, a, { steps: look ? [{ id: 's', kind: 'search', title: 'Looked in the kiln book', duration: 900, sources: [{ title: 'Cracks and what they mean', url: 'https://example.com/c', site: 'clay.example' }] }] : undefined, text: 'A crack that', streaming: true }), 900); later(() => { put(to, a, { text: 'A crack that stops above the foot can be filled and fired again.', streaming: false }); setBusy(null); if (to !== whoNow.current) setUnread((u) => ({ ...u, [to]: (u[to] ?? 0) + 1 })) }, 1800) }
  const whoNow = useRef(who); whoNow.current = who
  const send = (to: string, text: string, files: any[], was?: number) => { const i = was ?? add(to, { text, files: files.map((f) => ({ file: f.file ?? f })), status: 'sending' }); if (was) put(to, was, { status: 'sending' }); later(() => { if (!tries.current++) return put(to, i, { status: 'failed' }); put(to, i, { status: 'read' }); answer(to) }, 600) }
  const list = talks[who]; const name = P.find((p) => p.value === who)!.label
  return <div className="flex h-dvh flex-col bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><GlassNavbar><GlassNavbarBrand href="#top">Kiln &amp; Co</GlassNavbarBrand><GlassNavbarActions><GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => { document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark' }}>Dark</GlassMenuItem><GlassMenuItem destructive onSelect={() => { const was = list; setTalks((t) => ({ ...t, [who]: [] })); toast('Emptied', { action: { label: 'Undo', onAction: () => setTalks((t) => ({ ...t, [who]: was })) } }) }}>Empty this talk</GlassMenuItem></GlassMenuContent></GlassMenu></GlassNavbarActions></GlassNavbar>
    <GlassResizablePanels className="min-h-0 flex-1 p-2"><GlassResizablePanel defaultSize="220px" minSize="110px" maxSize={40} collapsible><GlassListbox aria-label="Pupils" value={who} onValueChange={(v) => { if (v) { setWho(v); setUnread((u) => ({ ...u, [v]: 0 })) } }} options={P.map((p) => ({ ...p, trailing: unread[p.value] || undefined }))} className="h-full" /></GlassResizablePanel><GlassResizableHandle label="Width of the list" />
      <GlassResizablePanel minSize={40}><div className="flex h-full min-w-0 flex-col gap-2 px-2"><div className="flex items-center gap-3"><GlassHoverCard><GlassHoverCardTrigger href="#pupil">{name}</GlassHoverCardTrigger><GlassHoverCardContent><p>{name}, since spring</p></GlassHoverCardContent></GlassHoverCard><GlassAvatarGroup size="sm" max={2} aria-label="Teachers">{['Ines Duarte', 'Tariq Aziz', 'Lena Fischer'].map((n) => <GlassAvatar key={n} name={n} />)}</GlassAvatarGroup><GlassToggle size="sm" pressed={glaze} onPressedChange={setGlaze}>Glaze</GlassToggle></div>
        {glaze && <GlassCompareSlider aria-label="Before and after the fire" before={<img src={pic('#d8c3a5')} alt="Before" />} after={<img src={pic('#1e6ef4')} alt="After" />} className="h-40 w-full shrink-0" />}
        <GlassMessageScroller key={who} aria-label={`Talk with ${name}`} className="min-h-0 flex-1" onReachStart={older && who === 'ana' ? async () => { await new Promise((r) => setTimeout(r, 500)); setOlder(false); setTalks((t) => ({ ...t, ana: [...Array.from({ length: 8 }, (_, i) => ({ id: -i - 1, from: i % 2 ? 'me' : 'them', text: `An older line, number ${8 - i}` }) as M).reverse(), ...t.ana] })) } : undefined}>
          <GlassMarker variant="line">Today</GlassMarker>
          {list.map((m) => <GlassMessage key={m.id} from={m.from} status={m.status} streaming={m.streaming} onRetry={() => send(who, m.text, [], m.id)} reactions={m.likes ? [{ emoji: '👍', count: 1, mine: true }] : []} onReact={() => put(who, m.id, { likes: !m.likes })} attachments={m.files?.length ? <GlassAttachmentGroup aria-label="Pictures">{m.files.map((f) => <GlassAttachment key={f.file.name} {...f} />)}</GlassAttachmentGroup> : undefined} actions={<GlassMessageAction label="Copy" onClick={() => toast('Copied')}><svg viewBox="0 0 24 24" className="size-4"><path d="M5 5h14v14H5z" fill="currentColor" /></svg></GlassMessageAction>}>{m.steps && <GlassTrace steps={m.steps} running={m.steps[0].status === 'running'} />}{m.text}</GlassMessage>)}
        </GlassMessageScroller>
        <GlassCollapsible><GlassCollapsibleTrigger>House rules</GlassCollapsibleTrigger><GlassCollapsibleContent>We answer within a day. Wet clay goes on the lower shelf.</GlassCollapsibleContent></GlassCollapsible>
        <GlassPromptInput key={`p${who}`} aria-label="Message" placeholder={`To ${name}`} storageKey={`pot:${who}`} accept="image/*" mentions={P as any} running={busy === who} onStop={() => { timers.current.forEach(clearTimeout); setBusy(null); setTalks((t) => ({ ...t, [who]: t[who].map((m) => ({ ...m, streaming: false })) })) }} onSend={({ text, files }: any) => send(who, text, files ?? [])}><GlassPromptTool icon={<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /></svg>} pressed={look} onPressedChange={setLook}>Look up</GlassPromptTool></GlassPromptInput></div></GlassResizablePanel></GlassResizablePanels><GlassToaster toaster={toast} title="Notes" /></div>
}
