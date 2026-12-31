// A small press for cards: a design from a wall, its words and font, where it goes, the bill's address, what people said; two accounts.
import { useEffect, useRef, useState } from 'react'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker, SYSTEM_FONTS } from '@/components/liquid-glass/glass-font-picker'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const DESIGNS = [['Fern', 'h-40', '#2f6f4f', 'Georgia'], ['Tide', 'h-64', '#1d5c8a', null], ['Ember', 'h-48', '#a33c1f', 'Courier New'], ['Plain', 'h-32', '#4a4a4a', null], ['Dusk', 'h-56', '#5b3a7a', 'Verdana'], ['Straw', 'h-44', '#8a6a1d', null], ['Slate', 'h-60', '#34495e', null], ['Moss', 'h-36', '#4c6b2f', null]] as const
const PAPERS = [{ id: 'cotton', name: 'Cotton', text: 'Heavy and soft, 600 g', price: 2.4 }, { id: 'laid', name: 'Laid', text: 'With the lines of the mould', price: 1.6 }, { id: 'new', name: 'Recycled', text: 'Grey, a little rough', price: 0.9 }]
const ACCOUNTS = [{ value: 'me', name: 'Greta Vos', email: 'greta@vos.example' }, { value: 'firm', name: 'Vos and Daughters', email: 'office@vos.example' }]
const PLACES: GlassAddressOption[] = [{ value: 'a', label: '12 Mill Lane', description: 'Leeds', address: { line1: '12 Mill Lane', city: 'Leeds', postalCode: 'LS1 4AP' } }, { value: 'b', label: '12 Mill Road', description: 'Cambridge', address: async () => { await wait(700); return { line1: '12 Mill Road', city: 'Cambridge', postalCode: 'CB1 2AD' } } }, { value: 'c', label: '12 Milton Street', description: 'Nowhere', address: async () => { await wait(500); throw new Error('no') } }] as GlassAddressOption[]
const SAVED: Record<string, Partial<GlassAddress>> = { me: { country: 'GB' }, firm: { country: 'US', line1: '400 Harbor Blvd', city: 'Belmont', region: 'CA', postalCode: '94002' } }
type Order = { id: number; design: string; font: string | null; paper: string; to: string }

export function App() {
  const [page, setPage] = useState<'wall' | 'card' | 'orders'>('wall'), [acc, setAcc] = useState('me'), [dark, setDark] = useState(false)
  const [design, setDesign] = useState('Fern'), [font, setFont] = useState<string | null>('Georgia'), [words, setWords] = useState('Come to supper'), [paper, setPaper] = useState('laid')
  const [ship, setShip] = useState<Partial<GlassAddress>>(SAVED.me), [paying, setPaying] = useState(false), [orders, setOrders] = useState<Order[] | null>(null), finds = useRef(0), sent = useRef(0), id = useRef(1)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { setOrders(null); const t = setTimeout(() => setOrders(acc === 'firm' ? [{ id: 900, design: 'Slate', font: null, paper: 'cotton', to: 'Belmont' }] : []), 800); return () => clearTimeout(t) }, [acc])
  const go = (v: typeof page) => (e: { preventDefault(): void }) => { e.preventDefault(); setPage(v); scrollTo(0, 0) }
  const d = DESIGNS.find((x) => x[0] === design)!
  const load = async (q: string, signal: AbortSignal, country: string | null) => { say('ask', q, country); await wait(400); if (finds.current++ < 1) throw new Error('off'); if (signal.aborted) return []; return PLACES.filter((x) => String(x.label).toLowerCase().startsWith(q.toLowerCase())) }
  return <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#101113] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#top">Small Press</GlassNavbarBrand><GlassNavbarLinks aria-label="Press"><GlassNavbarLink href="#w" current={page === 'wall'} onClick={go('wall')}>Designs</GlassNavbarLink><GlassNavbarLink href="#c" current={page === 'card'} onClick={go('card')}>Your card</GlassNavbarLink><GlassNavbarLink href="#o" current={page === 'orders'} onClick={go('orders')}>Orders</GlassNavbarLink></GlassNavbarLinks>
      <GlassNavbarActions><GlassUserMenu variant="plain" user={ACCOUNTS.find((a) => a.value === acc)}><GlassUserMenuAccounts accounts={ACCOUNTS} value={acc} onValueChange={async (v) => { await wait(300); setAcc(v); setShip(SAVED[v]); toast(`Signed in as ${ACCOUNTS.find((a) => a.value === v)!.name}`) }} /><GlassMenuSeparator /><GlassMenuItem onSelect={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</GlassMenuItem></GlassUserMenu></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto flex max-w-4xl flex-col gap-6 px-4 pt-4 pb-24">
      {page === 'wall' && <><h1 className="text-2xl font-semibold">Designs</h1><GlassMasonryGrid columnWidth={150} className="gap-3">{DESIGNS.map(([n, h, c, f]) => <button key={n} type="button" onClick={() => { setDesign(n); if (f) setFont(f); setPage('card'); scrollTo(0, 0) }} className={`flex w-full items-end rounded-[20px] p-4 text-start font-medium text-white ${h}`} style={{ background: c }}>{n}</button>)}</GlassMasonryGrid>
        <div className="grid gap-4 md:grid-cols-3">{[['Ada Lind', 'We printed the menus. The guests took all of them home.', 5], ['Oskar', 'Fast.', 4], ['Beatriz Fonseca de Almeida', 'The first colour was wrong, they printed it again the same day without a word, and sent both.', 4.5]].map(([n, t, r]) => <GlassTestimonial key={n} name={String(n)} description="Bought in May" rating={Number(r)} lines={3} trailing={n === 'Oskar' ? 'Menus' : undefined}>{t}</GlassTestimonial>)}</div><GlassBackToTop extended position="bottom-center" /></>}
      {page === 'card' && <div className="grid gap-6 md:grid-cols-2"><div className="flex flex-col gap-5">
          <div data-card className="grid h-56 place-items-center rounded-[24px] p-6 text-center text-3xl text-white" style={{ background: d[2], fontFamily: font ? `"${font}", var(--font-sans)` : undefined }}>{words || 'Your words'}</div>
          <GlassSpotlightGroup className="grid grid-cols-3 gap-3">{PAPERS.map((p) => <GlassSpotlightCard key={p.id} className="flex flex-col gap-1 p-3"><b className="text-[15px]">{p.name}</b><span className="grow text-xs opacity-70">{p.text}</span><GlassSoftButton size="sm" aria-pressed={paper === p.id} onClick={() => setPaper(p.id)}>{paper === p.id ? 'Chosen' : `${p.price.toFixed(2)} £`}</GlassSoftButton></GlassSpotlightCard>)}</GlassSpotlightGroup></div>
        <div className="flex flex-col gap-4"><GlassField><GlassFieldLabel>Words</GlassFieldLabel><GlassInput value={words} onChange={(e) => setWords(e.target.value)} className="w-full" /></GlassField>
          <GlassField><GlassFieldLabel>Font</GlassFieldLabel><GlassFontPicker value={font} onValueChange={(f) => { say('font', f); setFont(f) }} fonts={[...SYSTEM_FONTS, { family: 'House Sans', label: 'House Sans (ours)', category: 'Ours' }]} suggested={['Georgia', 'House Sans']} loadFont={async (f) => { if (f === 'House Sans') say('load', f); await wait(50) }} className="w-full" /><GlassFieldHint>Each one in its own letters.</GlassFieldHint></GlassField>
          <div className="flex gap-2"><GlassButton onClick={() => { setDesign('Fern'); setFont('Georgia'); setWords('Come to supper'); setPaper('laid') }}>Start again</GlassButton><GlassButton onClick={() => setPaying(true)}>Order 50</GlassButton></div></div></div>}
      {page === 'orders' && (orders === null ? <GlassPanel className="p-6">Looking them up</GlassPanel> : orders.length ? <GlassItemGroup>{orders.map((o) => <GlassItem key={o.id} title={`50 of ${o.design}`} description={`${o.font ?? 'No font'}, ${o.paper}, to ${o.to}`} actions={<GlassHoldButton variant="soft" size="sm" pendingLabel="Stopping" errorLabel="Already on the press" onConfirm={async () => { await wait(600); if (o.id === 900) throw new Error('late'); setOrders((a) => a!.filter((x) => x.id !== o.id)); toast('Stopped') }}>Hold to stop</GlassHoldButton>} />)}</GlassItemGroup> : <GlassPanel className="p-6"><GlassEmptyState title="No orders"><GlassSoftButton onClick={() => setPage('wall')}>See the designs</GlassSoftButton></GlassEmptyState></GlassPanel>)}
    </main>
    <GlassSheet open={paying} onOpenChange={setPaying} side="right"><GlassSheetContent><GlassSheetTitle>50 of {design}</GlassSheetTitle><GlassSheetBody>
      <GlassForm onSubmit={async (v: Record<string, string>) => { say('sent', v); await wait(600); if (/x/i.test(v['ship.postalCode'] ?? '')) return { 'ship.postalCode': 'No round there.' }; if (sent.current++ < 1) throw new Error('press'); setOrders((a) => [{ id: id.current++, design, font, paper, to: v['ship.city'] }, ...(a ?? [])]); setPaying(false); setPage('orders'); toast('The press is warm') }}>
        <GlassAddressInput legend="Where it goes" name="ship" required value={ship} onValueChange={(a, x) => { say('addr', a, x?.option?.value ?? ''); setShip(a) }} loadOptions={load} countries={['GB', 'US', 'IE', 'DE', 'JP']} suggested={['GB']} regions={{ US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] }} />
        <GlassField name="card"><GlassFieldLabel>Name on the bill</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Who pays?</GlassFieldError></GlassField>
        <div className="flex items-center gap-3"><GlassFormMessage /><GlassFormSubmit className="ms-auto">Order</GlassFormSubmit></div></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassToaster />
  </div>
}
