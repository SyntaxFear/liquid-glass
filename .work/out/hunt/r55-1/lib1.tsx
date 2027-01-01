import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogDescription } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const pic = (a: string, b: string, t: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${a}" d="M0 0h90v160H0z"/><path fill="${b}" d="M20 40h50v70H20z"/><text x="45" y="80" text-anchor="middle" font-size="8" fill="#fff">${t}</text></svg>`)}`
type Book = { code: string; title: string; by: string; shelf: string; likes: number }
const BOOKS: Book[] = [{ code: '9780201379624', title: 'Salt and Tide', by: 'Ines Duarte', shelf: 'sea', likes: 41 }, { code: '4006381333931', title: 'The Slow Oven', by: 'Nino Beridze', shelf: 'bread', likes: 1283 }, { code: '5901234123457', title: 'Pruning an Old Orchard', by: 'Tomasz Wolny', shelf: 'trees', likes: 7 }, { code: '2000000000015', title: 'A Field Guide to Night Moths of the Northern Coast', by: 'Aili Saar', shelf: 'moths', likes: 0 }]
const people = [{ id: 'new', name: 'New in', stories: [{ id: 'a', src: pic('#23395d', '#c8553d', 'Salt and Tide'), alt: 'Salt and Tide, the cover', caption: 'On the shelf since Monday', when: '2h' }, { id: 'b', src: pic('#27493c', '#f2b93b', 'The Slow Oven'), alt: 'The Slow Oven, the cover', when: '5h' }] }, { id: 'kids', name: 'Children', stories: [{ id: 'c', src: pic('#6b3fa0', '#3d7ea6', 'Saturday'), alt: 'Reading hour, Saturday at ten', when: '1d' }] }]
async function openPdf({ src, password }: GlassPdfRequest) { await wait(500); if (src === '/none.pdf') throw new Error('gone'); const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ url: src, password }).promise }
function useCamera() {
  const [stream, set] = useState<MediaStream>(), code = useRef<string | null>(null); W.show = (c: string | null) => { code.current = c }
  useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }), x = c.getContext('2d')!; const t = setInterval(() => { x.fillStyle = '#3a4048'; x.fillRect(0, 0, 640, 480); x.fillStyle = '#e9e4d8'; x.fillRect(200, 120, 240, 240); if (code.current) { x.fillStyle = '#111'; for (let i = 0; i < 40; i++) x.fillRect(240 + i * 4, 200, i % 3 ? 2 : 3, 80) } }, 80); set(c.captureStream()); return () => clearInterval(t) }, [])
  const detector = useMemo(() => ({ detect: async () => code.current ? [{ rawValue: code.current, format: 'ean_13', boundingBox: { x: 240, y: 200, width: 160, height: 80 } }] : [] }), [])
  return { stream, detector }
}
let shelfFails = 1, renewFails = 1, likeFails = 1
const shelves = (): any[] => [{ value: 'home', label: 'Home and garden', children: [{ value: 'bread', label: 'Bread' }, { value: 'trees', label: 'Trees' }] }, { value: 'nature', label: 'Nature', children: [] }, { value: 'old', label: 'Old prints', disabled: true }]
export function Library() {
  const [view, setView] = useState('take'), [branch, setBranch] = useState('harbour'), [mine, setMine] = useState<Book[]>([]), [on, setOn] = useState(false), [bad, setBad] = useState(''), [shelf, setShelf] = useState<string[] | null>(null), [open, setOpen] = useState<Book | null>(null), [showing, setShowing] = useState(false), [renew, setRenew] = useState<string[]>([]), [due, setDue] = useState<Record<string, string>>({}), [reviews, setReviews] = useState<{ name: string; text: string; stars: number }[]>([{ name: 'Lado Kvara', text: 'I took it for a night and kept it for three weeks. The chapter on rye alone is worth the walk here, and the pictures of the old mill are from our own town. My grandmother says half of it is wrong, and then she baked the loaf on page forty all the same, twice, and did not tell me until Sunday.', stars: 5 }, { name: 'M.', text: 'Good.', stars: 3 }])
  const { stream, detector } = useCamera()
  const add = (v: string) => { const b = BOOKS.find((x) => x.code === v.replace(/\D/g, '')); log('scan', v); if (!b) { setBad(v); return } setBad(''); setMine((m) => m.includes(b) ? m : [...m, b]); toast.success(`${b.title} is yours`, { description: 'Until 22 January', action: { label: 'Undo', onAction: () => setMine((m) => m.filter((x) => x !== b)) } }) }
  const found = BOOKS.filter((b) => !shelf || shelf.at(-1) === b.shelf || shelf.length === 1 && (shelf[0] === 'nature' ? ['sea', 'moths'] : ['bread', 'trees']).includes(b.shelf))
  return <div className="min-h-screen bg-[#f3efe8] text-neutral-900 dark:bg-[#1b1916] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#top">Reading room</GlassNavbarBrand><GlassNavbarActions>
      <GlassWorkspaceSwitcher variant="plain" label="Branch" heading="Branches" workspaces={[{ value: 'harbour', name: 'Harbour', detail: 'Open until 19:00' }, { value: 'hill', name: 'Hill Street and Old Town', detail: 'Open until 17:00' }, { value: 'north', name: 'North', detail: 'Shut today' }]} value={branch} onValueChange={async (v) => { log('branch', v); await wait(600); if (v === 'north') { toast.error('North is shut today'); throw new Error('shut') } setBranch(v) }} />
      <GlassThemeSwitcher compact variant="plain" /></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto grid max-w-4xl grid-cols-1 gap-5 p-4 pb-24">
      <GlassStoryViewer people={people} duration={30} onSeen={(s, p) => log('seen', p.id + s.id)} actions={(p) => p.id === 'new' ? <GlassButton size="lg" onClick={() => { setView('find'); log('to find') }}>To the shelves</GlassButton> : null} />
      <GlassTabs aria-label="What to do" value={view} onValueChange={setView} options={[{ value: 'take', label: 'Take' }, { value: 'find', label: 'Find' }, { value: 'mine', label: `Mine${mine.length ? ` ${mine.length}` : ''}` }]} />
      {view === 'take' && <><div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2"><GlassBarcodeScanner continuous active={on} onActiveChange={(a) => { log('camera', a); setOn(a) }} stream={stream} detector={detector} formats={['ean_13']} onScan={({ value }) => add(value)} />
        <GlassPanel className="p-4"><h2 className="text-[17px] font-semibold">You take</h2><ul className="text-sm">{mine.map((b) => <li key={b.code} className="flex min-h-10 items-center justify-between gap-3"><span className="min-w-0 truncate">{b.title}</span><GlassSoftButton size="sm" onClick={() => setMine((m) => m.filter((x) => x !== b))}>Put back</GlassSoftButton></li>)}{!mine.length && <li className="py-2 opacity-70">Nothing yet</li>}</ul><p role="status" className="min-h-5 text-sm">{bad && `No book has the number ${bad}.`}</p></GlassPanel></div>
        <GlassVirtualKeyboard className="mx-auto" /></>}
      {view === 'find' && <><GlassCascader aria-label="Shelf" className="w-full max-w-md" options={useShelves} anyLevel search="Find a shelf" value={shelf} onValueChange={(v, o) => { log('shelf', v, o?.map((x: any) => x.label)); setShelf(v) }} loadChildren={async (o: any) => { await wait(500); if (shelfFails-- > 0) throw new Error('x'); return [{ value: 'sea', label: 'The sea' }, { value: 'moths', label: 'Moths' }] }} />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">{found.map((b) => <li key={b.code}><GlassPanel className="flex h-full flex-col gap-3 p-4"><h3 className="font-semibold">{b.title}</h3><p className="text-sm">{b.by}</p><div className="mt-auto flex flex-wrap items-center gap-2"><GlassSoftButton onClick={() => { setOpen(b); setShowing(true) }}>Look inside</GlassSoftButton><GlassLikeButton variant="soft" label={`Like ${b.title}`} count={b.likes} onPressedChange={async (l) => { log('like', b.title, l); await wait(400); if (likeFails-- > 0) throw new Error('x') }} /><GlassDownloadButton variant="soft" iconOnly label={`Download a chapter of ${b.title}`} href={b.shelf === 'moths' ? '/none/chapter.bin' : '/guide.pdf'} filename={`${b.title}.pdf`} onDownloaded={() => log('have', b.title)} onDownloadError={(e) => log('no file', String(e))} /></div></GlassPanel></li>)}</ul></>}
      {view === 'mine' && (mine.length ? <GlassPanel className="p-5"><GlassForm onSubmit={async (v: any) => { log('renew', JSON.stringify(v)); await wait(500); if (renewFails-- > 0) return { renew: 'Somebody waits for one of these.' }; const c = [v.renew].flat(); setDue((d) => ({ ...d, ...Object.fromEntries(c.map((x: string) => [x, '5 February'])) })); setRenew([]) }}>
        <GlassField name="renew"><GlassFieldLabel>Keep longer</GlassFieldLabel><GlassTransferList required filterable fromLabel="At home" toLabel="Keep longer" options={mine.map((b) => ({ value: b.code, label: b.title, description: `Until ${due[b.code] ?? '22 January'}` }))} value={renew} onValueChange={(v) => { log('tl', v); setRenew(v) }} /><GlassFieldError match="valueMissing">Take over one at least.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
        <GlassFormMessage sent="They are yours for two weeks more." /><div className="flex flex-wrap gap-3"><GlassFormSubmit pendingLabel="Asking">Keep them</GlassFormSubmit><GlassHoldButton variant="soft" size="lg" pendingLabel="Giving back" onConfirm={async () => { await wait(500); setMine([]); setRenew([]); toast('All given back') }}>Hold to give all back</GlassHoldButton></div></GlassForm></GlassPanel> : <GlassPanel className="p-6">You have no books. <GlassSoftButton onClick={() => setView('take')}>Take one</GlassSoftButton></GlassPanel>)}
    </main>
    <GlassDialog open={showing} onOpenChange={setShowing}><GlassDialogContent className="w-[42rem]">{open && <><GlassDialogTitle>{open.title}</GlassDialogTitle><GlassDialogDescription>{open.by}</GlassDialogDescription><div className="grid min-h-0 gap-5 overflow-y-auto p-1">
      <GlassPdfViewer src={open.shelf === 'moths' ? '/none.pdf' : '/guide.pdf'} load={openPdf} aria-label={`From ${open.title}`} className="h-80" onPageChange={(p) => log('page', p)} onError={() => log('pdf error')} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{reviews.map((r, i) => <GlassTestimonial key={i} variant="plate" lines={3} name={r.name} rating={r.stars}>{r.text}</GlassTestimonial>)}</div>
      <GlassForm onSubmit={async (v: any) => { await wait(400); setReviews((r) => [...r, { name: v.name, text: v.words, stars: 4 }]) }}><GlassField name="name"><GlassFieldLabel>Your name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Who says it?</GlassFieldError></GlassField><GlassField name="words"><GlassFieldLabel>What you say</GlassFieldLabel><GlassTextarea required className="w-full" /><GlassFieldError match="valueMissing">A word at least.</GlassFieldError></GlassField><GlassFormMessage sent="Thank you." /><GlassFormSubmit>Say it</GlassFormSubmit></GlassForm></div></>}</GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
const useShelves = shelves()
