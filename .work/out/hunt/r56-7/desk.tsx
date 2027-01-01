'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassLyrics, type GlassLyricsLine } from '@/components/liquid-glass/glass-lyrics'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
const PAGE = <Icon d="M6 3h9l4 4v14H6zM9 12h7M9 16h7" />, TALK = <Icon d="M4 5h16v11H10l-5 4v-4H4z" />, EAR = <Icon d="M4 13a8 8 0 0 1 16 0v6h-4v-6M4 13v6h4v-6" />, BOOK = <Icon d="M4 5h7v15H4zM13 5h7v15h-7z" />, SEND = <Icon d="M4 12 20 4l-5 16-4-6z" />
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
/** Silence of a length. */
const quiet = (seconds: number) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
type Job = { id: string; name: string; client: string; zone: string; city: string; kind: 'paper' | 'talk'; src?: string; lines?: GlassLyricsLine[] }
const JOBS: Job[] = [
  { id: 'guide', name: 'Five days in Harbour Town', client: 'Ines Duarte', city: 'Lisbon', zone: 'Europe/Lisbon', kind: 'paper', src: '/guide.pdf' },
  { id: 'talk', name: 'The lighthouse keeper', client: 'Aiko Mori', city: 'Tokyo', zone: 'Asia/Tokyo', kind: 'talk', lines: ['Ich war neunzehn, als ich kam', 'Der alte Wärter gab mir den Schlüssel', '', 'Im Winter kam drei Wochen niemand', 'Man hört dann auf zu reden', 'Und fängt an zu zählen', 'Die Lampe, die Stufen, die Möwen', 'Heute macht das ein Schalter in der Stadt'].map((text, i) => ({ time: i * 3, text })) },
  { id: 'gone', name: 'A contract, second version', client: 'Kofi Mensah', city: 'Accra', zone: 'Africa/Accra', kind: 'paper', src: '/no-such.pdf' },
]
const chapters = ['Cover', 'What is in it', 'The harbour', 'The old streets', 'Boats and prices', 'Where to eat']
const ago = (m: number) => Date.now() - m * 60000
const TALKS: Record<string, any[]> = {
  guide: [{ id: 'a', author: 'Ines Duarte', time: ago(300), body: 'Please keep the names of the streets as they are.', likes: 1 }, { id: 'b', parentId: 'a', author: 'Mina Sato', time: ago(200), body: 'And the boats?', mine: true }],
  talk: [], gone: [{ id: 'c', author: 'Kofi Mensah', time: ago(20), body: 'The file is on its way.' }],
}
let sends = 0, hands = 0
export const App = () => {
  const [id, setId] = useState('guide')
  const job = JOBS.find((j) => j.id === id)!
  const [page, setPage] = useState<Record<string, number>>({ guide: 1, gone: 1 })
  const [pages, setPages] = useState(0)
  const [view, setView] = useState('work')
  const [words, setWords] = useState<Record<string, string>>({})
  const [line, setLine] = useState('0')
  const [talks, setTalks] = useState(TALKS)
  const [done, setDone] = useState<string[]>([])
  const [hand, setHand] = useState(false)
  const [dict, setDict] = useState(false)
  const [dictOn, setDictOn] = useState(false)
  const [charge, setCharge] = useState<number | null>(null)
  const [seen, setSeen] = useState<string[]>([])
  const [rec, setRec] = useState(false)
  const [ask] = useState(() => createConfirm())
  const audio = useRef<HTMLAudioElement>(null)
  const [src, setSrc] = useState('')
  useEffect(() => { setSrc(quiet(26)); const t = setTimeout(() => setCharge(23), 1200); return () => clearTimeout(t) }, [])
  useEffect(() => { if (charge === null) return; const t = setTimeout(() => setCharge((c) => Math.max(0, Math.min(100, c! + (rec ? 7 : -1)))), 1500); return () => clearTimeout(t) }, [charge, rec])
  const talk = talks[id], change = (f: (l: any[]) => any[]) => setTalks((t) => ({ ...t, [id]: f(t[id]) }))
  const open = (j: string) => { log('job ' + j); setId(j); setView('work') }
  const news = (j: string) => (seen.includes(j) ? 0 : talks[j].filter((c) => !c.mine).length)
  const look = (v: string) => { setView(v); if (v === 'talk') setSeen((s) => [...s, id]) }
  const lines = job.lines?.map((l, i) => ({ ...l, translation: words[`${id}${i}`] || undefined }))
  return <GlassSidebarProvider storageKey={null}>
    <GlassSidebar><GlassSidebarContent aria-label="Jobs"><GlassSidebarGroup><GlassSidebarGroupLabel>On the desk</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>
      {JOBS.map((j) => <GlassSidebarMenuItem key={j.id}><GlassSidebarMenuButton current={j.id === id} onClick={() => open(j.id)}>{j.kind === 'talk' ? EAR : PAGE}{j.name}</GlassSidebarMenuButton>{news(j.id) ? <GlassSidebarMenuBadge>{news(j.id)}</GlassSidebarMenuBadge> : null}</GlassSidebarMenuItem>)}
    </GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent><GlassSidebarRail /></GlassSidebar>
    <GlassSidebarInset><div className="mx-auto w-full max-w-4xl space-y-5 p-4 pb-32">
      <div className="flex items-center gap-4"><GlassSidebarTrigger /><div className="min-w-0 flex-1"><h1 className="truncate text-xl font-semibold">{job.name}</h1><p className="text-sm opacity-70">{done.includes(id) ? 'Handed in' : 'For ' + job.client}</p></div>
        <GlassAnalogClock size="sm" timeZone={job.zone} aria-label={`Time in ${job.city}`} /><GlassBattery value={charge} charging={rec} aria-label="Recorder, battery" /></div>
      <GlassTabs aria-label="Part" value={view} onValueChange={look} options={[{ value: 'work', label: 'Work' }, { value: 'talk', label: `Talk ${talk.filter((c) => !c.removed).length}` }]} />
        <div hidden={view !== "work"}><div>
          {job.kind === 'paper' ? <div className="flex flex-col gap-4 sm:flex-row"><div className="flex w-full flex-col gap-3 sm:w-56"><GlassListbox aria-label="Chapters" options={chapters.map((label, i) => ({ value: String(i + 1), label, trailing: words[`${id}${i}`] ? '✓' : String(i + 1) }))} value={String(page[id])} onValueChange={(v) => { log('chapter ' + v); setPage((p) => ({ ...p, [id]: Number(v) })) }} className="w-full" /></div>
            <GlassPdfViewer src={job.src!} load={openPdf} page={page[id]} onPageChange={(n) => { log('page ' + n); setPage((p) => ({ ...p, [id]: n })) }} onLoad={(d) => { log('pages ' + d.numPages); setPages(d.numPages) }} onError={() => log('pdf error')} aria-label={job.name} className="h-96 sm:flex-1" /></div>
            : <div className="grid grid-cols-1 gap-4 md:grid-cols-2"><div className="min-w-0 space-y-4"><GlassLyrics key={id} media={audio} lines={lines!} label="What he says" className="h-80" /><GlassAudioPlayer ref={audio} src={src} label={job.name} className="w-full" /></div>
              <GlassPanel className="space-y-4 p-5"><GlassField><GlassFieldLabel>Line</GlassFieldLabel><GlassSelect className="w-full" value={line} onValueChange={(v: any) => { setLine(v); if (audio.current) audio.current.currentTime = job.lines![+v].time! }} options={job.lines!.map((l, i) => ({ value: String(i), label: l.text || 'Silence', disabled: !l.text }))} /></GlassField></GlassPanel></div>}
          <form className="mt-4 flex items-end gap-3" onSubmit={(e) => { e.preventDefault(); const at = job.kind === 'paper' ? page[id] - 1 : +line; const t = String(new FormData(e.currentTarget).get('t')); setWords((w) => ({ ...w, [`${id}${at}`]: t })); log(`said ${at} ${t}`); e.currentTarget.reset(); if (job.kind === 'talk') setLine(String(Math.min(7, at === 1 ? 3 : at + 1))) }}><GlassInput name="t" required aria-label="In English" placeholder="In English" className="min-w-0 flex-1" /><GlassButton type="submit">Keep</GlassButton></form>
        </div></div>
        {view === "talk" && <div className="max-w-xl space-y-5"><div className="flex items-center gap-3"><GlassAvatar name={job.client} size="sm" /><span className="flex-1">{job.client}, {job.city}</span><GlassFollowButton variant="soft" label="Tell me" pressedLabel="Telling you" undoLabel="Be quiet" icon={null} aria-label={`Tell me when ${job.client} writes`} defaultPressed={id === 'guide'} onPressedChange={async (p) => { log('follow ' + p); await wait(300); if (id === 'gone') throw new Error('offline') }} /></div>
          <GlassCommentThread key={id} aria-label="Talk" avatar={<GlassAvatar name="Mina Sato" aria-hidden />} comments={toCommentTree(talk)}
            onSend={async (body, to) => { await wait(400); if (sends++ === 0) throw new Error('offline'); change((l) => [...l, { id: 'n' + Math.random(), parentId: to?.id, author: 'Mina Sato', time: Date.now(), body, mine: true }]) }}
            onLike={(c, liked) => change((l) => l.map((x) => (x.id === c.id ? { ...x, liked, likes: (x.likes ?? 0) + (liked ? 1 : -1) } : x)))}
            onEdit={async (c, body) => { await wait(200); change((l) => l.map((x) => (x.id === c.id ? { ...x, body, edited: true } : x))) }}
            onRemove={async (c) => { if (await ask()) change((l) => (l.some((x) => x.parentId === c.id) ? l.map((x) => (x.id === c.id ? { ...x, removed: true } : x)) : l.filter((x) => x.id !== c.id))) }}
            menu={(c) => <GlassMenuItem onSelect={() => { setDict(true); setDictOn(true); log('look up ' + c.author) }}>Look up a word</GlassMenuItem>} /></div>}
      </div></GlassSidebarInset>
    <GlassDock aria-label="Tools" className="fixed inset-x-0 bottom-4 z-20 mx-auto max-w-[calc(100%-2rem)]">
      <GlassDockItem label="Work" icon={PAGE} running onSelect={() => look('work')} />
      <GlassDockItem label="Talk" icon={TALK} badge={JOBS.reduce((n, j) => n + news(j.id), 0)} running={view === 'talk'} onSelect={() => look('talk')} />
      <GlassDockItem label="Dictionary" icon={BOOK} running={dictOn} onSelect={async () => { if (!dictOn) await wait(900); setDictOn(true); setDict(true) }} />
      <GlassDockItem label="Recorder" icon={EAR} running={rec} onSelect={() => setRec(!rec)} />
      <GlassDockSeparator /><GlassDockItem label="Hand in" icon={SEND} disabled={done.includes(id)} onSelect={() => setHand(true)} />
    </GlassDock>
    <GlassSheet side="right" open={dict} onOpenChange={setDict}><GlassSheetContent><GlassSheetTitle>Dictionary</GlassSheetTitle><GlassSheetBody><GlassPdfViewer src="/guide.pdf" load={openPdf} defaultPage={3} aria-label="Dictionary" className="h-80 shrink-0" /><p className="pt-4">The word of the day is Leuchtturm.</p></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={hand} onOpenChange={setHand}><GlassDialogContent><GlassDialogTitle>Hand in {job.name}?</GlassDialogTitle><GlassForm className="space-y-4" onSubmit={async (v: any) => { log(JSON.stringify(v)); await wait(400); if (hands++ === 0) return { form: 'The client’s post is full.' }; setDone((d) => [...d, id]); setHand(false); toast.success('Handed in', { action: { label: 'Take it back', onAction: () => setDone((d) => d.filter((x) => x !== id)) } } as any) }}>
      <GlassFormMessage /><GlassField name="words"><GlassFieldLabel>How many words</GlassFieldLabel><GlassInput required inputMode="numeric" className="w-full" /><GlassFieldError /></GlassField><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Hand in</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Delete this?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </GlassSidebarProvider>
}
