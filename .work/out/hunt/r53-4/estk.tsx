// A property agent: homes one saves, a flat walked round (360), its papers (Quick Look), a viewing to book, questions to the agent, sharing it, the bell.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNotificationBell, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassFileThumb, formatFileSize } from '@/components/liquid-glass/glass-file'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const svg = (s: string, w = 480, h = 360) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`)}`
const round = (hue: number) => Array.from({ length: 24 }, (_, i) => svg(`<path fill="#dfe8ee" d="M0 0h480v360H0z"/><path fill="hsl(${hue} 40% ${45 + 15 * Math.cos((i * Math.PI) / 12)}%)" d="M${120 + 60 * Math.sin((i * Math.PI) / 12)} 90h200v200h-200z"/><text x="20" y="40" font-size="28">${i * 15}</text>`))
const HOMES = [
  { id: 'mill', name: 'The old mill, two floors', where: 'Riverside', price: 412000, hue: 20, likes: 14 },
  { id: 'top', name: 'Top floor with a terrace', where: 'Old town', price: 356000, hue: 200, likes: 999 },
  { id: 'yard', name: 'Yard house', where: 'Riverside', price: 298000, hue: 120, likes: 0 },
]
const ask = createConfirm()
const day = (n: number) => { const d = new Date(Date.now() + n * 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
export function App() {
  const [at, setAt] = useState<string | null>(null)
  const [only, setOnly] = useState<'all' | 'saved'>('all')
  const [area, setArea] = useState('any')
  const [saved, setSaved] = useState<Record<string, boolean>>({ top: true })
  const [news, setNews] = useState<readonly GlassNotification[]>([{ id: 'n1', group: 'Viewings', title: 'Price is lower', description: 'Top floor with a terrace', time: Date.now() - 36e5 }])
  const [viewing, setViewing] = useState<Record<string, string>>({})
  const [book, setBook] = useState<string | null>(null)
  const [slots, setSlots] = useState<string[]>([]), [busy, setBusy] = useState(true)
  const [talk, setTalk] = useState<Parameters<typeof toCommentTree>[0]>([{ id: 'q1', author: 'Mara Holt', time: Date.now() - 2 * 864e5, body: 'Is the roof new?', likes: 2 }, { id: 'q2', parentId: 'q1', author: 'Agent Bo', time: Date.now() - 864e5, body: 'From 2021. The papers are above.' }])
  const [files, setFiles] = useState<GlassQuickLookFile[]>([{ name: 'Floor plan.svg', size: 24000, src: svg('<path d="M20 20h440v320H20zM240 20v320" fill="none" stroke="#333" stroke-width="6"/>') }, { name: 'Energy report.pdf', size: 1200000 }, { name: 'Costs.csv', size: 420, src: 'data:text/csv,What,Euro%0AHeating,120%0AWater,40' }])
  const tries = useRef(0), sent = useRef(0), likes = useRef(0)
  const home = HOMES.find((h) => h.id === at)
  const images = useMemo(() => (home ? round(home.hue) : []), [home])
  const text = useRef<HTMLDivElement>(null)
  const tell = (title: string, description: string, open?: string) => setNews((n) => [{ id: 'n' + Math.random(), group: 'Viewings', title, description, time: Date.now(), onSelect: open ? () => { say('open ' + open); setAt(open) } : undefined }, ...n])
  useEffect(() => { if (!book) return; setBusy(true); setSlots([]); const t = setTimeout(() => { setBusy(false); setSlots([1, 2, 3, 4, 5, 8, 9].flatMap((d) => ['09:00', '11:30', '14:00', '17:30'].map((t) => `${day(d)}T${t}`))) }, 900); return () => clearTimeout(t) }, [book])
  useEffect(() => { if (at) scrollTo(0, 0) }, [at])
  const list = HOMES.filter((h) => (only === 'all' || saved[h.id]) && (area === 'any' || h.where === area))
  const like = (h: (typeof HOMES)[0], variant: 'soft' | 'glass') => <GlassLikeButton variant={variant} label={`Save ${h.name}`} count={h.likes + (saved[h.id] && h.id !== 'top' ? 1 : 0)} pressed={!!saved[h.id]} onPressedChange={async (on) => { setSaved((s) => ({ ...s, [h.id]: on })); say(`like ${h.id} ${on}`); if (h.id === 'yard' && ++likes.current === 1) { await wait(500); setSaved((s) => ({ ...s, [h.id]: !on })); throw new Error('offline') } }} />
  return (
    <div className="min-h-dvh pb-24 text-neutral-900 dark:text-white">
      <GlassScrollProgress className="fixed" />
      <GlassNavbar>
        <GlassNavbarBrand href="#main" onClick={(e: any) => { e.preventDefault(); setAt(null) }}>Hearth</GlassNavbarBrand>
        <GlassNavbarLinks aria-label="Hearth"><GlassNavbarLink href="#all" current={only === 'all' && !at} onClick={(e) => { e.preventDefault(); setAt(null); setOnly('all') }}>Homes</GlassNavbarLink><GlassNavbarLink href="#saved" current={only === 'saved' && !at} onClick={(e) => { e.preventDefault(); setAt(null); setOnly('saved') }}>Saved</GlassNavbarLink></GlassNavbarLinks>
        <GlassNavbarActions><GlassNotificationBell variant="plain" size="sm" items={news} onItemsChange={(n) => { say('news ' + n.length + ' unread ' + n.filter((x) => !x.read).length); setNews(n) }} /></GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto max-w-5xl px-4 pt-6">
        {!home ? (<>
          <div className="mb-5 flex flex-wrap items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">Homes</h1><GlassTabs aria-label="Which" value={only} onValueChange={setOnly} options={[{ value: 'all', label: 'All' }, { value: 'saved', label: 'Saved' }]} /><GlassSelect label="Area" value={area} onValueChange={setArea} options={[{ value: 'any', label: 'Any area' }, { value: 'Riverside', label: 'Riverside' }, { value: 'Old town', label: 'Old town' }]} /></div>
          <ul className="grid gap-4 md:grid-cols-3">{list.map((h) => <li key={h.id}><GlassPanel className="p-4"><img alt="" src={round(h.hue)[3]} className="w-full rounded-xl" /><h2 className="mt-3 font-semibold">{h.name}</h2><p className="text-sm opacity-70">{h.where} · €{h.price.toLocaleString('en')}</p>{viewing[h.id] && <p className="text-sm">Viewing {viewing[h.id].replace('T', ', ')}</p>}<div className="mt-3 flex justify-between"><GlassSoftButton aria-label={`Open ${h.name}`} onClick={() => setAt(h.id)}>Look inside</GlassSoftButton>{like(h, 'soft')}</div></GlassPanel></li>)}</ul>
          {!list.length && <GlassEmptyState title="Nothing saved" description="Press a heart." />}
        </>) : (<div className="grid gap-6 md:grid-cols-[1fr_20rem]">
          <div ref={text} className="flex min-w-0 flex-col gap-6">
            <div className="flex items-center gap-3"><GlassSoftButton onClick={() => setAt(null)}>Back</GlassSoftButton><h1 className="min-w-0 flex-1 truncate text-2xl font-semibold">{home.name}</h1></div>
            <GlassViewer360 key={home.id} alt={`${home.name}, from all sides`} ratio={4 / 3} images={images} onValueCommit={(v) => say('360 ' + v)} />
            <div className="flex flex-wrap items-center gap-3">{like(home, 'glass')}
              <GlassShareSheet><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title={home.name} description={home.where} url={`/homes/${home.id}`} image={images[3]}>
                <GlassShareSheetRow label="People">{['Ida', 'Uncle Joss'].map((p) => <GlassShareSheetTarget key={p} label={p} shape="circle" onSelect={async () => { await wait(600); if (++sent.current === 1) throw new Error('no'); say('sent ' + p); toast.success(`Sent to ${p}`) }} />)}</GlassShareSheetRow>
                <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => say('copied ' + t)} /><GlassShareSheetAction label={saved[home.id] ? 'Take from saved' : 'Save it'} onSelect={() => setSaved((s) => ({ ...s, [home.id]: !s[home.id] }))} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
              <GlassButton onClick={() => setBook(home.id)}>{viewing[home.id] ? 'Change the viewing' : 'Book a viewing'}</GlassButton></div>
            {viewing[home.id] && <p role="status">You come on {viewing[home.id].replace('T', ' at ')} <GlassSoftButton size="sm" onClick={async () => { if (!(await ask())) return; const was = viewing[home.id]; setViewing(({ [home.id]: _, ...r }) => r); tell('Viewing cancelled', home.name); toast('Cancelled', { action: { label: 'Undo', onAction: () => setViewing((v) => ({ ...v, [home.id]: was })) } }) }}>Cancel</GlassSoftButton></p>}
            <GlassPanel className="p-5"><h2 className="mb-4 text-[17px] font-semibold">Questions</h2><GlassCommentThread aria-label="Questions" avatar={<GlassAvatar name="You" aria-hidden />} comments={toCommentTree(talk)} onLike={(c, liked) => setTalk((t) => t.map((x) => (x.id === c.id ? { ...x, liked, likes: (x.likes ?? 0) + (liked ? 1 : -1) } : x)))} onSend={async (body, to) => { await wait(400); if (body.includes('fail')) throw new Error('x'); setTalk((t) => [...t, { id: 'c' + t.length, parentId: to?.id, author: 'You', body, time: Date.now(), mine: true }]); setTimeout(() => { setTalk((t) => [...t, { id: 'r' + t.length, parentId: 'q1', author: 'Agent Bo', body: 'I will ask.', time: Date.now() }]); tell('Agent Bo answered', body, home.id) }, 1500) }} onEdit={({ id }, body) => setTalk((t) => t.map((x) => (x.id === id ? { ...x, body, edited: true } : x)))} onRemove={({ id }) => setTalk((t) => t.filter((x) => x.id !== id))} /></GlassPanel>
          </div>
          <aside><h2 className="mb-3 font-semibold">Papers</h2><GlassQuickLook files={files} actions={(f: any) => <GlassSoftButton size="lg" variant="bare" onClick={() => { say('ask ' + f.name); toast(`${f.name} asked for`) }}>Ask</GlassSoftButton>} onOpenChange={(o) => { if (o) setTimeout(() => setFiles((f) => f.map((x) => (x.name === 'Energy report.pdf' && !x.src ? { ...x, name: 'Energy report.txt', src: 'data:text/plain,Class B' } : x))), 1500) }}><GlassItemGroup>{files.map((f, i) => <GlassItem key={i} asChild title={f.name} meta={formatFileSize(f.size ?? 0, 'en')} media={<GlassFileThumb file={f} />}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup></GlassQuickLook></aside>
        </div>)}
      </main>
      <GlassSheet open={!!book} onOpenChange={(o) => !o && setBook(null)}><GlassSheetContent><GlassSheetTitle>A viewing</GlassSheetTitle><GlassSheetBody>
        <GlassForm onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(600); if (++tries.current === 1) { setSlots((s) => s.filter((x) => x !== v.when)); return { when: 'Somebody was faster. Choose another.' } } setViewing((a) => ({ ...a, [book!]: v.when })); tell('Viewing booked', v.when.replace('T', ' at '), book!); setBook(null); toast.success('Booked') }}>
          <GlassField name="when"><GlassFieldLabel>Day and time</GlassFieldLabel><GlassBookingSlots required variant="plain" className="w-full" loading={busy} slots={slots} defaultValue={book ? viewing[book] ?? null : null} onValueChange={(v) => say('slot ' + v)}>By the clock in town.</GlassBookingSlots><GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField>
          <GlassField name="note"><GlassFieldLabel>A note</GlassFieldLabel><GlassTextarea className="w-full" /></GlassField><GlassFormMessage /><GlassFormSubmit>Book it</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Cancel the viewing?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">Cancel it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog><GlassToaster />
    </div>
  )
}
