import { useEffect, useState } from 'react'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const shot = (hue: number, i: number, n: number) => { const a = (i / n) * 2 * Math.PI, x = Math.sin(a) * 90, z = Math.cos(a); return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 400 400"><rect x="90" y="110" width="220" height="180" rx="60" fill="hsl(${hue} 55% 55%)"/>${z > 0 ? `<circle cx="${200 + x}" cy="190" r="${14 + z * 12}" fill="hsl(${hue} 70% 88%)"/>` : ''}<text x="200" y="340" text-anchor="middle" font-size="26">${Math.round((i / n) * 360)}</text></svg>`)}` }
const COLOURS = { Oak: 28, Sea: 205, Moss: 120 } as const
type C = keyof typeof COLOURS
const setOf = (c: C) => Array.from({ length: c === 'Moss' ? 24 : 36 }, (_, i) => shot(COLOURS[c], i, c === 'Moss' ? 24 : 36))
type R = { id: number; name: string; text: string; stars: number; likes: number; liked: boolean }
const WORDS = 'It came in two days and stands well by the window. The legs were loose at first, and the shop sent a key the same week. My son sleeps in it, the cat too, and nobody wants to give it up again.'.split(' ')
const REVIEWS: R[] = Array.from({ length: 14 }, (_, i) => ({ id: i, name: ['Nino Kapanadze', 'Tomás Rivera', 'Aiko Mori', 'Jonas Berg'][i % 4]!, text: WORDS.slice(0, 5 + ((i * 7) % 33)).join(' '), stars: 1 + (i % 5), likes: i * 97, liked: i % 3 === 0 }))

const Review = ({ r }: { r: R }) => {
  const [open, set] = useState(false)
  return (
    <GlassPanel role="listitem" data-review={r.id} className="p-4">
      <div className="flex items-center gap-3"><GlassAvatar name={r.name} size="sm" /><p className="min-w-0 flex-1 truncate text-sm font-semibold">{r.name}</p></div>
      <p className="mt-3 text-[15px] leading-6">{open ? r.text + ' ' + WORDS.join(' ') : r.text}</p>
      <div className="mt-3 flex items-center justify-between"><GlassSoftButton size="sm" onClick={() => set(!open)}>{open ? 'Less' : 'More'}</GlassSoftButton>
        <GlassLikeButton variant="soft" size="sm" label={`Helpful, ${r.name}`} count={r.likes} defaultPressed={r.liked} onPressedChange={async (on) => { say(['like', r.id, on]); await wait(500); if (r.id === 2) throw new Error('no') }} /></div>
    </GlassPanel>
  )
}
export const Shop = () => {
  const [colour, setColour] = useState<C>('Oak')
  const [images, setImages] = useState<string[]>([])
  useEffect(() => { let on = true; setImages([]); wait(400).then(() => on && setImages(setOf(colour))); return () => void (on = false) }, [colour])
  const [liked, setLiked] = useState<{ pressed: boolean; count: number }>()
  useEffect(() => { wait(700).then(() => setLiked({ pressed: true, count: 1283 })) }, [])
  const [q, setQ] = useState(''), [sort, setSort] = useState<'new' | 'best'>('new'), [reviews, setReviews] = useState<R[] | null>(null)
  const [n, setN] = useState(6)
  useEffect(() => { wait(1000).then(() => setReviews(REVIEWS)) }, [])
  w().add = (text: string) => setReviews((all) => [{ id: 100 + (all?.length ?? 0), name: 'New One', text, stars: 5, likes: 0, liked: false }, ...(all ?? [])])
  const found = (reviews ?? []).filter((r) => r.text.toLowerCase().includes(q.toLowerCase())).sort((a, b) => (sort === 'best' ? b.stars - a.stars || a.id - b.id : 0)).slice(0, n)
  const [country, setCountry] = useState<string | null>(null)
  const [paid, setPaid] = useState(false)
  const ship = country ? { GE: 0, DE: 12.5, FR: 14 }[country] : undefined
  const items = [{ id: 'chair', title: `Chair, ${colour}`, description: 'Oak and wool', price: 249, quantity: 2 }]
  return (
    <div className="min-h-screen pb-20">
      <GlassNavbar className="sticky top-0 z-10"><GlassNavbarBrand href="#">North & Pine</GlassNavbarBrand>
      </GlassNavbar>
      <main className="mx-auto grid max-w-5xl gap-8 px-4 pt-6 md:grid-cols-2">
        <GlassViewer360 alt={`A chair, ${colour}`} images={images} autoPlay className="mx-auto max-w-sm" onValueCommit={(v) => say(['turn', v])} />
        <div className="flex min-w-0 flex-col gap-5">
          <h1 className="text-3xl font-semibold">Harbour chair</h1>
          <GlassTabs aria-label="Colour" value={colour} onValueChange={(v) => setColour(v as C)} options={Object.keys(COLOURS).map((v) => ({ value: v as C, label: v }))} />
          <div className="flex flex-wrap items-center gap-3">
            <GlassLikeButton count={liked?.count} pressed={liked?.pressed ?? false} onPressedChange={async (on) => { say(['heart', on]); setLiked((l) => l && { pressed: on, count: l.count + (on ? 1 : -1) }); await wait(300) }} />
            <GlassShareSheet>
              <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
              <GlassShareSheetContent title={`Harbour chair, ${colour}`} url={`/chairs/harbour?colour=${colour}`} image={images[0]}>
                <GlassShareSheetRow label="People">{['Ana Beridze', 'Kwame Mensah', 'Mei Tanaka', 'Mateo Silva', 'Ingrid Dahl', 'Omar Haddad', 'Priya Nair'].map((name) => <GlassShareSheetTarget key={name} label={name} shape="circle" onSelect={async () => { await wait(600); say(['sent', name]); if (name[0] === 'O') throw new Error('x') }} />)}</GlassShareSheetRow>
                <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => say(['copied', t])} /><GlassShareSheetAction label="Add to a list" onSelect={() => say('list')} /></GlassShareSheetActions>
              </GlassShareSheetContent>
            </GlassShareSheet>
          </div>
          <GlassPanel className="p-5">
            <GlassForm onSubmit={async (d: any) => { say(['order', d instanceof FormData ? [...d.entries()] : d && typeof d === 'object' && !('nativeEvent' in d) ? d : 'event']); await wait(900); if (country === 'FR') throw new Error('No'); setPaid(true) }}>
              <GlassField name="mail"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError match="valueMissing">Write your email.</GlassFieldError></GlassField>
              <GlassField name="country"><GlassFieldLabel>Send it to</GlassFieldLabel><GlassCountryPicker required countries={['GE', 'DE', 'FR', 'IT']} suggested={['GE']} value={country} onValueChange={setCountry} className="w-full" /><GlassFieldHint>{country ? (ship === undefined ? 'We ask the post' : `Delivery $${ship}`) : 'Four countries'}</GlassFieldHint><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField>
              <div className="flex items-center gap-4"><GlassFormMessage sent="Your order is on its way." className="min-w-0" /><GlassFormSubmit pendingLabel="Ordering" successLabel="Ordered" className="ms-auto">Order</GlassFormSubmit></div>
            </GlassForm>
          </GlassPanel>
          <GlassDialog open={paid} onOpenChange={setPaid}>
            <GlassDialogContent aria-label="Receipt">
              <GlassReceipt variant="bare" title="North & Pine" details={[{ label: 'Order', value: 'NP-20417', copy: true }]} items={items} adjustments={[{ label: 'Delivery', amount: ship === 0 ? 'Free' : (ship ?? null) }]} payments={[{ label: 'Visa ending 4242', amount: 498 + (ship ?? 0) }]} code="https://northandpine.example/r/20417" className="w-full">Thank you.</GlassReceipt>
              <GlassDialogClose>Done</GlassDialogClose>
            </GlassDialogContent>
          </GlassDialog>
          <GlassSheet><GlassSheetTrigger>Past orders</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Past orders</GlassSheetTitle><GlassSheetBody className="flex flex-col gap-4">{[1, 2, 3].map((i) => <GlassReceipt key={i} variant="bare" prints={false} title="North & Pine" details={[{ label: 'Order', value: 'NP-' + i, copy: true }]} items={items} className="w-full" />)}</GlassSheetBody></GlassSheetContent></GlassSheet>
        </div>
      </main>
      <section className="mx-auto mt-12 max-w-5xl px-4">
        <div className="mb-4 flex flex-wrap items-center gap-3"><h2 className="me-auto text-xl font-semibold">Letters</h2><GlassInput aria-label="Search letters" value={q} onValueChange={(v: string) => setQ(v)} className="w-56" /><GlassTabs aria-label="Order" size="sm" value={sort} onValueChange={(v) => setSort(v as 'new')} options={[{ value: 'new', label: 'New' }, { value: 'best', label: 'Best' }]} /></div>
        {reviews && !found.length ? <GlassEmptyState title="No letters" /> : <GlassMasonryGrid role="list" aria-label="Letters" className="gap-4">{reviews ? found.map((r) => <Review key={r.id} r={r} />) : [1, 2, 3].map((i) => <GlassSkeleton key={i} className="h-40 w-full" />)}</GlassMasonryGrid>}
        {reviews && n < 14 && <GlassButton className="mt-6" onClick={() => setN(14)}>Show all</GlassButton>}
      </section>
    </div>
  )
}
