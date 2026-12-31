// A photographer's site: her packages, prints for sale, a client's album with its room, the contract, the bill.
import { useEffect, useMemo, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { FavouriteIcon, Download01Icon } from '@hugeicons/core-free-icons'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassToolbarButton, GlassToolbarGroup } from '@/components/liquid-glass/glass-toolbar'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = <T,>(ms: number, v?: T) => new Promise<T>((r) => setTimeout(r, ms, v as T))
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
const pic = (a: string, b: string, c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="${a}"/><circle cx="140" cy="60" r="24" fill="${c}"/><path fill="${b}" d="M0 150l60-60 40 40 40-50 60 70v50H0z"/></svg>`)}`
const PRINTS = [
  { id: 'ridge', name: 'Ridge at dawn', price: 60, pic: pic('#f3c9a5', '#7a4a3c', '#fff1c9') },
  { id: 'fjord', name: 'Fjord', price: 85, was: 110, pic: pic('#8cc4dc', '#1f5f7a', '#ffffff') },
  { id: 'night', name: 'Night train', price: 120, pic: pic('#1c2a4a', '#0b1020', '#fbe08c') },
  { id: 'field', name: 'Field, last copy', price: 40, pic: pic('#d9e0b0', '#5d7a4c', '#f6b26b') },
]
const SIZES: Record<string, number> = { S: 1, M: 1.5, L: 2.5 }
const GB = 1e9
const ALBUMS = [{ id: 'wedding', label: 'Wedding', value: 8.4 * GB }, { id: 'party', label: 'Party', value: 3.1 * GB }, { id: 'film', label: 'Film', value: 5.2 * GB }, { id: 'tests', label: 'Tests', value: 0.04 * GB }]
const categories = [{ id: 'necessary', label: 'Necessary', description: 'Your bag.', required: true }, { id: 'maps', label: 'Maps', description: 'Where the studio is.' }, { id: 'statistics', label: 'Statistics', description: 'Which pictures are seen.' }]
let tries = 0
export function Photo() {
  const [page, setPage] = useState<'site' | 'album' | 'contract'>('site')
  const [prints, setPrints] = useState<typeof PRINTS | null>(null)
  const [size, setSize] = useState('S')
  const [kept, setKept] = useState<string[]>([])
  const [bag, setBag] = useState<{ id: string; size: string; n: number }[]>([])
  const [left, setLeft] = useState(1)
  const [sheet, setSheet] = useState(false)
  const [bill, setBill] = useState<null | { id: string; size: string; n: number }[]>(null)
  const [albums, setAlbums] = useState(ALBUMS)
  const [plan, setPlan] = useState<string | null>('20')
  const [follow, setFollow] = useState(false)
  const [sign, setSign] = useState(false)
  const { choice, ask, forget } = useCookieConsent()
  useEffect(() => { const t = setTimeout(() => setPrints(PRINTS), 700); return () => clearTimeout(t) }, [])
  const go = (to: typeof page) => (e: React.MouseEvent) => { e.preventDefault(); setPage(to); window.scrollTo(0, 0) }
  const price = (id: string, s: string) => PRINTS.find((p) => p.id === id)!.price * SIZES[s]
  const items = useMemo(() => (bill ?? []).map((b) => ({ id: b.id + b.size, title: PRINTS.find((p) => p.id === b.id)!.name, description: `Size ${b.size}`, price: price(b.id, b.size), quantity: b.n })), [bill])
  const add = (id: string) => async () => {
    log('add', id, size); await later(800)
    if (id === 'night' && tries++ === 0) { throw new Error('offline') }
    if (id === 'field') setLeft(0)
    setBag((b) => { const at = b.find((x) => x.id === id && x.size === size); return at ? b.map((x) => (x === at ? { ...x, n: x.n + 1 } : x)) : [...b, { id, size, n: 1 }] })
  }
  const n = bag.reduce((a, b) => a + b.n, 0)
  return (
    <div className="min-h-screen">
      <GlassCookieConsent align="end" categories={categories} policy={<a href="#privacy">Read more</a>} onConsent={(c) => log('consent', c)} />
      <GlassToaster />
      <GlassNavbar>
        <GlassNavbarBrand href="#site" onClick={go('site')}>Mara Voss</GlassNavbarBrand>
        <GlassNavbarLinks>
          <GlassNavbarLink href="#site" current={page === 'site'} onClick={go('site')}>Prints</GlassNavbarLink>
          <GlassNavbarLink href="#album" current={page === 'album'} onClick={go('album')}>Your album</GlassNavbarLink>
          <GlassNavbarLink href="#contract" current={page === 'contract'} onClick={go('contract')}>Contract</GlassNavbarLink>
        </GlassNavbarLinks>
        <GlassNavbarActions><GlassNavbarAction variant="solid" onClick={() => setSheet(true)}>Bag {n}</GlassNavbarAction></GlassNavbarActions>
      </GlassNavbar>
      <main className="mx-auto flex max-w-5xl flex-col gap-8 p-4 pt-8 pb-10">
        {page === 'site' && <>
          <div className="flex flex-wrap items-center justify-between gap-4"><h1 className="text-3xl font-semibold">Mountains, trains and people</h1><GlassFollowButton aria-label="Follow Mara Voss" pressed={follow} onPressedChange={(v) => { setFollow(v) }} /></div>
          <GlassSpotlightGroup className="grid gap-3 sm:grid-cols-3">
            {[['A day', 'From the first coffee to the last dance.', '$1,800'], ['An hour', 'Portraits, in the studio or by the water.', '$260'], ['A walk', 'You, a hill and one camera.', '$140']].map(([t, x, c]) => (
              <GlassSpotlightCard key={t} className="flex flex-col p-5"><h2 className="text-[17px] font-semibold">{t}</h2><p className="mt-1 text-sm opacity-70">{x}</p><p className="mt-4 mb-4 text-xl font-semibold">{c}</p><GlassSoftButton className="mt-auto self-start" onClick={() => { setPage('contract'); window.scrollTo(0, 0) }}>Ask for it</GlassSoftButton></GlassSpotlightCard>
            ))}
          </GlassSpotlightGroup>
          <div className="flex flex-wrap items-center gap-4"><h2 className="text-xl font-semibold">Prints</h2><GlassTabs aria-label="Size" value={size} onValueChange={setSize} options={Object.keys(SIZES).map((s) => ({ value: s, label: s }))} /></div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {(prints ?? PRINTS).map((p) => (
              <GlassProductCard key={p.id} title={p.name} description={`Size ${size}`} href={`#${p.id}`} media={<GlassImage src={p.pic} alt="" />}
                price={prints ? p.price * SIZES[size] : null} originalPrice={prints && p.was ? p.was * SIZES[size] : null} badge={p.was ? 'Sale' : undefined} soldOut={p.id === 'field' && left === 0}
                mediaAction={<GlassToggle size="sm" tone="red" icon={<HugeiconsIcon icon={FavouriteIcon} />} aria-label={`Keep ${p.name}`} pressed={kept.includes(p.id)} onPressedChange={(v) => setKept((k) => (v ? [...k, p.id] : k.filter((x) => x !== p.id)))} />}
                onAdd={add(p.id)} />
            ))}
          </div>
          <section className="flex flex-col gap-3"><h2 className="text-xl font-semibold">Where I am</h2>
            <GlassPanel className="p-4">{choice?.maps ? <div className="grid h-40 place-items-center rounded-2xl bg-[#8cc4dc]" data-testid="map">A map</div> : <GlassEmptyState size="sm" title="The map needs your yes" actions={<GlassEmptyStateAction onClick={ask}>Choose</GlassEmptyStateAction>}>It comes from another site.</GlassEmptyState>}</GlassPanel></section>
          {Array.from({ length: 10 }, (_, i) => <p key={i} className="max-w-2xl opacity-70">Note {i + 1}. I print in my own cellar on paper that is made two valleys away, and I sign each one on its back with a pencil, because ink goes through.</p>)}
        </>}
        {page === 'album' && <>
          <h1 className="text-2xl font-semibold">Your album</h1>
          <GlassPanel className="flex flex-col gap-5 p-5">
            <GlassStorageMeter label="In the cellar" max={Number(plan) * GB} data={albums} tube={false} className="max-w-none" />
            <GlassSelect label="Room" value={plan} onValueChange={setPlan} options={[{ value: '10', label: '10 GB' }, { value: '20', label: '20 GB' }, { value: '1000', label: '1 TB' }]} />
            <GlassItemGroup>{albums.map((a) => <GlassItem key={a.id} title={a.label} actions={<GlassSoftButton size="sm" onClick={() => { const was = albums; setAlbums(albums.filter((x) => x.id !== a.id)); toast(`${a.label} is deleted`, { action: { label: 'Undo', onAction: () => setAlbums(was) } }) }}>Delete {a.label}</GlassSoftButton>} />)}</GlassItemGroup>
            {!albums.length && <p data-testid="none">Nothing is kept here.</p>}
          </GlassPanel>
          <GlassStorageMeter label="Of the plan" max={Number(plan) * GB} data={albums} size="lg" className="max-w-md" />
        </>}
        {page === 'contract' && <>
          <h1 className="text-2xl font-semibold">Our contract</h1>
          <GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="Contract" className="h-[70vh]" onLoad={(d) => log('loaded', d.numPages)} actions={<GlassToolbarGroup aria-label="File"><GlassToolbarButton label="Download" icon={<HugeiconsIcon icon={Download01Icon} />} onClick={() => log("download")} /></GlassToolbarGroup>} />
          <GlassButton className="self-start" onClick={() => setSign(true)}>Read it large</GlassButton>
        </>}
        <footer className="flex gap-3"><GlassSoftButton variant="bare" onClick={ask}>Cookies</GlassSoftButton><GlassSoftButton variant="bare" onClick={forget}>Forget me</GlassSoftButton><GlassSoftButton variant="bare" onClick={() => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? 'light' : 'dark' }}>Light</GlassSoftButton></footer>
      </main>
      <GlassBackToTop after={300} showProgress />
      <GlassSheet side="right" open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>{bill ? 'Paid' : 'Your bag'}</GlassSheetTitle><GlassSheetBody>
        {bill ? <GlassReceipt title="Mara Voss" description="Cellar, 3 Mill Lane" details={[{ label: 'Order', value: 'MV-311', copy: true }]} items={items} adjustments={[{ label: 'Post', amount: 'Free' }]} payments={[{ label: 'Visa ending 4242', amount: items.reduce((a, i) => a + i.price * i.quantity, 0) }]} code="https://mara.example/r/311" />
          : bag.length ? <GlassItemGroup>{bag.map((b) => <GlassItem key={b.id + b.size} title={PRINTS.find((p) => p.id === b.id)!.name} description={`Size ${b.size}, ${b.n}`} meta={`$${price(b.id, b.size) * b.n}`} actions={<GlassSoftButton size="sm" aria-label={`Take out ${b.id}`} onClick={() => { if (b.id === 'field') setLeft(1); setBag(bag.filter((x) => x !== b)) }}>Out</GlassSoftButton>} />)}</GlassItemGroup> : <p data-testid="empty">It is empty.</p>}
      </GlassSheetBody><GlassSheetFooter>{bill ? <GlassSoftButton size="lg" onClick={() => { setSheet(false); setBill(null) }}>Go on</GlassSoftButton> : <GlassSoftButton size="lg" variant="solid" disabled={!bag.length} onClick={() => { setBill(bag); setBag([]) }}>Pay</GlassSoftButton>}</GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassDialog open={sign} onOpenChange={setSign}><GlassDialogContent className="max-w-3xl"><GlassDialogTitle>The contract</GlassDialogTitle><GlassDialogDescription>Six sheets.</GlassDialogDescription><GlassPdfViewer src="/guide.pdf" load={openPdf} defaultPage={3} aria-label="Contract, large" className="h-[50vh]" /><GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </div>
  )
}
