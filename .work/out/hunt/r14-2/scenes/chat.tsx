// @ts-nocheck
import { useState } from 'react'
import { wait, log, page, pic } from './shared'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const people = ['Ana Beridze', 'Kwame Mensah', 'Yuki Tanaka', 'Mateo Silva']
const first = (who) => Array.from({ length: 14 }, (_, i) => ({ id: who + i, mine: i % 3 === 2, text: ['Did the tent dry?', 'Nearly. It hangs in the hall and drips on the shoes.', 'I bring the stove and two cups.', 'Good.'][i % 4], time: `14:${10 + i}`, files: i === 6 ? [{ name: 'Map of the pass.pdf', size: 2400000, type: 'application/pdf' }] : i === 9 ? [{ name: 'lake.png', type: 'image/png', size: 90000, src: pic(200) }, { name: 'hut.png', type: 'image/png', size: 90000, src: pic(20) }] : null, reactions: i === 1 ? [{ emoji: '👍', count: 2 }] : [] }))
export function Chat() {
  const [who, setWho] = useState(people[0]), [all, setAll] = useState(() => Object.fromEntries(people.map((p) => [p, first(p)]))), [typing, setTyping] = useState(false), [find, setFind] = useState('')
  const put = (f) => setAll((a) => ({ ...a, [who]: f(a[who]) }))
  const send = async ({ text, files }) => { log('send', text, files.map((f) => f.file.name)); const id = 'm' + Date.now(); put((l) => [...l, { id, mine: true, text, time: '15:00', status: 'sending', files: files.length ? files.map((f) => ({ name: f.file.name, type: f.file.type, size: f.file.size, file: f.file })) : null, reactions: [] }]); await wait(400); put((l) => l.map((m) => m.id === id ? { ...m, status: 'sent' } : m)); setTyping(true); wait(1200).then(() => { setTyping(false); put((l) => [...l, { id: id + 'r', text: 'All right, see you there at six in the morning.', time: '15:01', reactions: [] }]) }) }
  return <div className={page + ' h-screen p-4'} style={{ minHeight: 0 }}><GlassToaster />
    <GlassResizablePanels className="h-full">
      <GlassResizablePanel defaultSize="300px" minSize="220px"><div className="flex h-full flex-col gap-3 p-2"><GlassInput aria-label="Find people" placeholder="Find people" value={find} onValueChange={setFind} className="w-full" />
        <GlassItemGroup aria-label="Conversations">{people.filter((p) => p.toLowerCase().includes(find.toLowerCase())).map((p) => <GlassItem key={p} media={<GlassAvatar name={p} size="lg" status="online" />} title={p} description={<span className="block truncate">{all[p].at(-1).text}</span>} meta={all[p].at(-1).time} selected={p === who} onClick={() => setWho(p)} swipeActions={[{ label: 'Mute', icon: <i />, onSelect: () => log('mute', p) }, { label: 'Delete', icon: <i />, tone: 'red', onSelect: () => log('del', p) }]} />)}</GlassItemGroup></div></GlassResizablePanel>
      <GlassResizableHandle label="Resize the list" />
      <GlassResizablePanel minSize={40}><div className="flex h-full flex-col gap-3 p-2">
        <header className="flex items-center gap-3"><GlassAvatar name={who} /><b>{who}</b><GlassStatusDot tone="green" label="Online" showLabel /><GlassMenu><GlassMenuTrigger aria-label="More" className="ms-auto w-12 px-0">···</GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => toast('Muted for an hour')}>Mute</GlassMenuItem><GlassMenuItem>Files</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem destructive>Leave</GlassMenuItem></GlassMenuContent></GlassMenu></header>
        <GlassMessageScroller key={who} aria-label={'With ' + who} className="min-h-0 flex-1"><GlassMarker sticky>Today</GlassMarker>
          {all[who].map((m) => <GlassMessage key={m.id} from={m.mine ? 'me' : 'them'} name={m.mine ? 'You' : who} avatar={m.mine ? undefined : <GlassAvatar name={who} aria-hidden />} time={m.time} status={m.status} reactions={m.reactions} onReact={(e) => { log('react', e); put((l) => l.map((x) => x.id !== m.id ? x : { ...x, reactions: x.reactions.some((r) => r.emoji === e && r.mine) ? x.reactions.filter((r) => r.emoji !== e) : [...x.reactions, { emoji: e, count: 1, mine: true }] })) }} attachments={m.files && <GlassAttachmentGroup aria-label="Files">{m.files.map((f) => <GlassAttachment key={f.name} file={f.file ?? f} src={f.src} />)}</GlassAttachmentGroup>} actions={<GlassMessageAction asChild label="Copy"><GlassCopyButton value={m.text} variant="soft" size="sm" iconOnly /></GlassMessageAction>}>{m.text}</GlassMessage>)}
          {typing && <GlassMessage key="t" name={who} avatar={<GlassAvatar name={who} aria-hidden />} streaming />}
        </GlassMessageScroller>
        <GlassPromptInput key={'p' + who} placeholder={'Write to ' + who} accept="image/*,.pdf" onSend={send} upload={async (f, { onProgress }) => { onProgress(.5); await wait(300); return f.name }} />
      </div></GlassResizablePanel>
    </GlassResizablePanels></div>
}
