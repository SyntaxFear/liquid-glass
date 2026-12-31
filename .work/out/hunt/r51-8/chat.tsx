'use client'
import { Fragment, useRef, useState } from 'react'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${c}"/><circle cx="400" cy="300" r="180" fill="white"/></svg>`)}`
type M = { id: number; mine?: boolean; text?: string; pics?: string[]; status?: 'sending' | 'sent' | 'failed'; mood?: string; wait?: boolean }
const first = (n: number): M[] => Array.from({ length: n }, (_, i) => ({ id: i, mine: i % 3 === 0, text: `Message ${i + 1}, about the trip.` }))
const Dot = () => <svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><circle cx="12" cy="12" r="6" /></svg>
export function App() {
  const [all, setAll] = useState<Record<string, M[]>>({ Ana: [...first(9), { id: 20, pics: [pic('#0a84ff'), pic('#34c759'), pic('#ff9f0a')] }], Luka: first(3), Nino: [] })
  const [who, setWho] = useState('Ana')
  const [old, setOld] = useState(2)
  const [off, setOff] = useState(false)
  const count = useRef(100)
  const put = (name: string, f: (m: M[]) => M[]) => setAll((a) => ({ ...a, [name]: f(a[name]) }))
  const list = all[who]
  const send = async (name: string, m: M) => {
    await wait(500)
    if (m.text === 'fail') return put(name, (x) => x.map((y) => (y.id === m.id ? { ...y, status: 'failed' } : y)))
    put(name, (x) => x.map((y) => (y.id === m.id ? { ...y, status: 'sent' } : y)))
    const id = ++count.current; put(name, (x) => [...x, { id, wait: true, text: '' }])
    for (const w of 'All right, see you at the gate then.'.split(' ')) { await wait(60); put(name, (x) => x.map((y) => (y.id === id ? { ...y, text: `${y.text} ${w}` } : y))) }
    put(name, (x) => x.map((y) => (y.id === id ? { ...y, wait: false } : y)))
  }
  return (<>
    <GlassBanner tone="orange" dismissible open={off} onOpenChange={setOff}>You are offline.</GlassBanner>
    <div className="mx-auto grid h-[640px] max-w-5xl grid-cols-[minmax(0,1fr)] gap-4 p-4 sm:grid-cols-[14rem_minmax(0,1fr)]">
      <GlassItemGroup aria-label="Chats">{Object.keys(all).map((n) => <GlassItem key={n} media={<GlassAvatar name={n} />} title={n} selected={n === who} description={<span className="block truncate">{all[n].at(-1)?.text ?? 'Pictures'}</span>} onClick={() => setWho(n)} swipeActions={[{ label: 'Clear', icon: <Dot />, tone: 'red', removes: false, onSelect: () => { const was = all[n]; put(n, () => []); toast(`${n} is cleared`, { action: { label: 'Undo', onAction: () => put(n, () => was) } }) } }]} />)}</GlassItemGroup>
      <section className="flex min-h-0 min-w-0 flex-col gap-3">
        <GlassHoverCard><h2><GlassHoverCardTrigger href="#" payload={who}>{who}</GlassHoverCardTrigger></h2><GlassHoverCardContent>{(x: unknown) => <p>{x as string}, Tbilisi</p>}</GlassHoverCardContent></GlassHoverCard>
        {list.length ? <GlassLightbox><GlassMessageScroller key={who} aria-label={who} className="min-h-0 flex-1" onReachStart={old && who === 'Ana' ? async () => { await wait(400); setOld(old - 1); const b = old * -100; put(who, (x) => [...Array.from({ length: 8 }, (_, i) => ({ id: b + i, text: `Older ${b + i}` })), ...x]) } : undefined}>
          {list.map((m, i) => <Fragment key={m.id}>{i === 4 && <GlassMarker sticky>Today</GlassMarker>}
            <GlassMessage from={m.mine ? 'me' : 'them'} name={m.mine ? 'Me' : who} avatar={m.mine ? undefined : <GlassAvatar name={who} aria-hidden />} time="14:02" status={m.status} streaming={m.wait} onRetry={() => { put(who, (x) => x.map((y) => (y.id === m.id ? { ...y, text: 'again', status: 'sending' } : y))); void send(who, { ...m, text: 'again' }) }}
              reactions={m.mood ? [{ emoji: m.mood, count: 1, mine: true }] : []} onReact={(e) => put(who, (x) => x.map((y) => (y.id === m.id ? { ...y, mood: y.mood === e ? undefined : e } : y)))}>
              {m.pics ? <div className="grid w-60 grid-cols-3 gap-1">{m.pics.map((s, k) => <GlassLightboxImage key={s} src={s} alt={`Picture ${k + 1}`} width={800} height={600} caption={`Picture ${k + 1} of the gate`} className="aspect-square" />)}</div>
                : <GlassContextMenu><GlassContextMenuTrigger><span>{m.text}</span></GlassContextMenuTrigger><GlassContextMenuContent aria-label="Message"><GlassMenuItem onSelect={() => toast('Copied')}>Copy</GlassMenuItem><GlassMenuItem destructive onSelect={() => put(who, (x) => x.filter((y) => y.id !== m.id))}>Delete</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>}
            </GlassMessage></Fragment>)}
        </GlassMessageScroller></GlassLightbox> : <GlassEmptyState className="flex-1" title="No messages yet">Say hello.</GlassEmptyState>}
        {off && <GlassAlert tone="orange" title="Not sent" actions={<GlassAlertAction onClick={() => setOff(false)}>Try again</GlassAlertAction>} />}
        <GlassPromptInput key={who} aria-label="Message" placeholder={`To ${who}`} storageKey={`chat-${who}`} suggestions={list.length ? [] : ['Hello!', 'Are you there?']} onSend={async ({ text }) => { if (text === 'off') { setOff(true); throw new Error('offline') } const m: M = { id: ++count.current, mine: true, text, status: 'sending' }; put(who, (x) => [...x, m]); void send(who, m) }} />
      </section>
    </div>
    <output data-state="" className="hidden">{JSON.stringify({ who, n: list.length, last: list.at(-1)?.text, off })}</output>
    <GlassToaster />
  </>)
}
