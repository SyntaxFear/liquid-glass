import * as React from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { I, log, pic, wait } from './shared'
import { GridViewIcon, ListViewIcon, FavouriteIcon, Delete02Icon, Search01Icon } from '@hugeicons/core-free-icons'
import { applyFilters, GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassHeading } from '@/components/liquid-glass/glass-typography'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassItemGroup, GlassItem, GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem, GlassCarouselControls } from '@/components/liquid-glass/glass-carousel'
import { GlassField, GlassFieldLabel, GlassFieldError, GlassFieldRow, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassChoiceCardGroup, GlassChoiceCard } from '@/components/liquid-glass/glass-choice-card'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetBody, GlassSheetFooter, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { toast, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupButton } from '@/components/liquid-glass/glass-input-group'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassDescriptionList, GlassDescriptionItem } from '@/components/liquid-glass/glass-description-list'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStepper, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarActions, GlassNavbarAction } from '@/components/liquid-glass/glass-navbar'
import { GlassNavigationMenu, GlassNavigationMenuItem, GlassNavigationMenuTrigger, GlassNavigationMenuContent, GlassNavigationMenuLink } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
const eur = (n: number) => new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR' }).format(n)
type P = { id: string; name: string; price: number; was?: number; kind: string; stars: number; count: number; hue: number; light: string; stock: number }
const names = ['Olive tree', 'Desk lamp in brass', 'Fern in a hanging basket', 'Paper lantern', 'Monstera', 'Reading lamp with a very long neck', 'Snake plant', 'Candle holder']
const all: P[] = Array.from({ length: 37 }, (_, i) => ({ id: 'p' + i, name: names[i % 8] + (i > 7 ? ` No. ${i}` : ''), price: 12 + ((i * 137) % 240) + 0.5, was: i % 4 === 1 ? 300 : undefined, kind: i % 2 ? 'Lamp' : 'Plant', stars: 3 + ((i * 7) % 20) / 10, count: 4 + i * 11, hue: (i * 47) % 360, light: ['Shade', 'Half shade', 'Sun'][i % 3], stock: i % 5 === 3 ? 0 : 3 + i }))
const fields: any[] = [{ id: 'kind', label: 'Kind', type: 'options', options: ['Lamp', 'Plant'].map((v) => ({ value: v, label: v })) }, { id: 'light', label: 'Light', type: 'options', options: ['Shade', 'Half shade', 'Sun'].map((v) => ({ value: v, label: v })) }, { id: 'price', label: 'Price', type: 'number', format: { style: 'currency', currency: 'EUR' } }, { id: 'name', label: 'Name' }]
const cities = ['Tbilisi', 'Batumi', 'Kutaisi', 'Rustavi', 'Gori', 'Zugdidi', 'Poti', 'Telavi', 'İzmir', 'Lisbon'].map((c) => ({ value: c, label: c }))
type Line = { id: string; size: string; n: number }

function Listing({ open, add, liked, like }: any) {
  const [filters, setFilters] = useState<any[]>([]), [sort, setSort] = useState('best'), [page, setPage] = useState(1), [as, setAs] = useState('grid'), [busy, setBusy] = useState(false)
  const shown = useMemo(() => (applyFilters(all, filters, fields) as P[]).slice().sort((a, b) => (sort === 'low' ? a.price - b.price : sort === 'top' ? b.stars - a.stars : 0)), [filters, sort])
  const rows = shown.slice((page - 1) * 9, page * 9), top = useRef<HTMLDivElement>(null)
  const turn = async (p: number) => { log('page', p); setPage(p); setBusy(true); top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); await wait(500); setBusy(false) }
  return (
    <main id="main" className="mx-auto flex max-w-6xl flex-col gap-5 px-4 pt-4 pb-24">
      <GlassBreadcrumb><GlassBreadcrumbItem href="#home">Home</GlassBreadcrumbItem><GlassBreadcrumbItem href="#house">House and garden</GlassBreadcrumbItem><GlassBreadcrumbItem>Plants and lamps</GlassBreadcrumbItem></GlassBreadcrumb>
      <div ref={top} className="flex scroll-mt-24 flex-wrap items-end justify-between gap-3">
        <GlassHeading level={1}>Plants and lamps</GlassHeading>
        <div className="flex items-center gap-2">
          <GlassSelect label="Sort by" className="w-48" value={sort} onValueChange={(v: any) => { log('sort', v); setSort(v); setPage(1) }} options={[{ value: 'best', label: 'Best match' }, { value: 'low', label: 'Lowest price' }, { value: 'top', label: 'Best rated' }]} />
          <GlassToggleGroup size="lg" aria-label="Show as" value={as} onValueChange={(v: any) => v && setAs(v)}><GlassToggleGroupItem value="grid" aria-label="Grid"><I_ i={GridViewIcon} /></GlassToggleGroupItem><GlassToggleGroupItem value="list" aria-label="List"><I_ i={ListViewIcon} /></GlassToggleGroupItem></GlassToggleGroup>
        </div>
      </div>
      <GlassFilters size="lg" fields={fields} value={filters} onValueChange={(v: any) => { log('filters', v.length); setFilters(v); setPage(1) }} results={shown.length} total={all.length} />
      {!rows.length ? <GlassEmptyState kind="search" title="Nothing like that" actions={<GlassEmptyStateAction onClick={() => setFilters([])}>Clear the filters</GlassEmptyStateAction>}>Take one of the filters away.</GlassEmptyState>
        : as === 'list' ? <GlassItemGroup aria-label="Products" size="lg">{rows.map((p) => <GlassItem key={p.id} media={<img src={pic(p.hue)} alt="" className="size-12 rounded-xl object-cover" />} title={p.name} description={`${p.kind}, ${p.light}`} meta={eur(p.price)} onClick={() => open(p)} actions={<GlassItemAction onClick={() => add(p.id, 'M', 1)}>Add</GlassItemAction>} />)}</GlassItemGroup>
          : <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">{rows.map((p) => (
            <li key={p.id} className="min-w-0"><GlassPanel className="flex h-full flex-col overflow-clip" data-p={p.id}>
              <div className="relative">{busy ? <GlassSkeleton shape="block" className="aspect-[4/3] h-auto w-full rounded-none" label="Loading" /> : <button className="block w-full" aria-label={`Open ${p.name}`} onClick={() => open(p)}><img src={pic(p.hue)} alt="" className="aspect-[4/3] w-full object-cover" /></button>}
                <GlassToggle size="sm" className="absolute end-2 top-2" tone="red" aria-label={`Save ${p.name}`} icon={<I_ i={FavouriteIcon} />} pressed={liked.includes(p.id)} onPressedChange={(on) => like(p.id, on)} />
                {p.was && <span className="absolute start-2 top-2"><GlassChip size="sm" tone="red">Sale</GlassChip></span>}</div>
              <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4"><h3 className="font-semibold">{p.name}</h3><GlassRating readOnly size="sm" value={p.stars} count={p.count} />
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1"><span className="tabular-nums"><b>{eur(p.price)}</b>{p.was && <s className="ms-1 text-sm opacity-60">{eur(p.was)}</s>}</span>
                  {p.stock ? <GlassButton size="sm" onClick={() => add(p.id, 'M', 1)}>Add</GlassButton> : <GlassStatusDot tone="red" label="Sold out" showLabel />}</div></div>
            </GlassPanel></li>))}</ul>}
      {shown.length > 9 && <GlassPagination className="self-center" total={shown.length} pageSize={9} page={page} onPageChange={turn} />}
    </main>
  )
}
const I_ = ({ i }: any) => I(i)

function Product({ p, add, back }: any) {
  const [size, setSize] = useState<any>('M'), [n, setN] = useState<number | null>(1), [pot, setPot] = useState<any>('clay'), [reviews, setReviews] = useState([{ who: 'Ana Beridze', stars: 5, text: 'Came in one piece, and the pot is lovely.' }, { who: 'Kwame Mensah', stars: 3, text: 'Smaller than I had thought.' }]), [stars, setStars] = useState<number | null>(null), [text, setText] = useState('')
  const [sent, setSent] = useState(false)
  return (
    <main id="main" className="mx-auto flex max-w-6xl flex-col gap-8 px-4 pt-4 pb-24">
      <GlassBreadcrumb><GlassBreadcrumbItem href="#home" onClick={(e: any) => { e.preventDefault(); back() }}>Plants and lamps</GlassBreadcrumbItem><GlassBreadcrumbItem>{p.name}</GlassBreadcrumbItem></GlassBreadcrumb>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="min-w-0">
          <GlassLightbox label="Pictures" onOpenChange={(o) => log('lightbox', o)}>
            <GlassCarousel aria-label="Pictures" slideSize="100cqw">
              <GlassCarouselSlides>{[0, 40, 80, 120, 200].map((d, i) => <GlassCarouselItem key={d}><GlassLightboxImage src={pic(p.hue + d)} alt={`View ${i + 1}`} caption={`${p.name}, view ${i + 1}`} width={640} height={420} className="aspect-[3/2] w-full" /></GlassCarouselItem>)}</GlassCarouselSlides>
              <GlassCarouselControls />
            </GlassCarousel>
          </GlassLightbox>
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <GlassHeading level={1}>{p.name}</GlassHeading>
          <GlassRating readOnly value={p.stars} count={p.count} />
          <p className="text-2xl font-semibold tabular-nums">{eur(p.price * ({ S: 0.8, M: 1, L: 1.6 } as any)[size])}</p>
          <GlassField name="size"><GlassFieldLabel>Size</GlassFieldLabel><GlassChoiceCardGroup className="grid-cols-3" value={size} onValueChange={(v: any) => { log('size', v); setSize(v) }}><GlassChoiceCard value="S" title="Small" description="30 cm" /><GlassChoiceCard value="M" title="Medium" description="60 cm" /><GlassChoiceCard value="L" title="Large" description="120 cm" /></GlassChoiceCardGroup></GlassField>
          <GlassField name="pot"><GlassFieldLabel>Pot</GlassFieldLabel><GlassToggleGroup aria-label="Pot" value={pot} onValueChange={setPot}><GlassToggleGroupItem value="clay">Clay</GlassToggleGroupItem><GlassToggleGroupItem value="stone">Stone</GlassToggleGroupItem><GlassToggleGroupItem value="none">None</GlassToggleGroupItem></GlassToggleGroup></GlassField>
          <div className="flex items-end gap-2"><GlassNumberInput size="lg" aria-label="How many" min={1} max={p.stock} value={n} onValueChange={(v) => { log('n', v); setN(v) }} className="w-36 shrink-0" />
            <GlassActionButton size="lg" material="tinted" className="flex-1 bg-blue-600 text-white" pendingLabel="Adding" successLabel="Added" errorLabel="Not added" resetAfter={1500} onAction={async () => { await wait(600); add(p.id, size, n ?? 1, true) }}>Add to cart</GlassActionButton></div>
          <GlassAccordion defaultValue={['ship']} multiple><GlassAccordionItem value="ship"><GlassAccordionTrigger>Delivery</GlassAccordionTrigger><GlassAccordionContent>By van, in two days. Large ones come with two people.</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="care"><GlassAccordionTrigger>Care</GlassAccordionTrigger><GlassAccordionContent>Water it once a week, and turn it now and then.</GlassAccordionContent></GlassAccordionItem></GlassAccordion>
        </div>
      </div>
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="flex flex-col gap-4"><h2 className="text-xl font-semibold">Reviews</h2>{reviews.map((r, i) => <GlassPanel key={i} className="flex flex-col gap-2 p-4"><div className="flex items-center gap-3"><GlassAvatar name={r.who} aria-hidden /><b>{r.who}</b><GlassRating readOnly size="sm" value={r.stars} className="ms-auto" /></div><p>{r.text}</p></GlassPanel>)}</div>
        <GlassPanel className="flex flex-col gap-4 self-start p-5"><h2 className="font-semibold">Write a review</h2>
          <GlassForm className="flex flex-col gap-4" onSubmit={async (v: any) => { log('review', v); await wait(500); setReviews((x) => [{ who: 'You', stars: stars!, text }, ...x]); setSent(true); setText(''); setStars(null) }}>
            <GlassField name="stars"><GlassFieldLabel>Stars</GlassFieldLabel><GlassRating required value={stars} onValueChange={(v) => { log('stars', v); setStars(v) }} /><GlassFieldError match="valueMissing">Choose the stars.</GlassFieldError></GlassField>
            <GlassField name="text"><GlassFieldLabel>Words</GlassFieldLabel><GlassTextarea required rows={2} maxLength={120} value={text} onValueChange={setText} className="w-full" /><GlassFieldError match="valueMissing">Say a word or two.</GlassFieldError></GlassField>
            <GlassFormSubmit pendingLabel="Sending" successLabel="Sent">Send</GlassFormSubmit>
          </GlassForm></GlassPanel>
      </section>
      <section className="flex flex-col gap-3"><h2 className="text-xl font-semibold">Goes well with it</h2>
        <GlassCarousel aria-label="Goes well with it" slideSize="min(60cqw, 220px)"><GlassCarouselSlides fade>{all.slice(3, 12).map((q) => <GlassCarouselItem key={q.id}><GlassPanel className="flex flex-col gap-2 overflow-clip pb-3"><img src={pic(q.hue)} alt="" draggable={false} className="aspect-[4/3] w-full object-cover" /><b className="truncate px-3">{q.name}</b><span className="px-3"><GlassButton size="sm" onClick={() => add(q.id, 'M', 1)}>Add</GlassButton></span></GlassPanel></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></section>
    </main>
  )
}

function Cart({ open, setOpen, lines, setLines, checkout, code, setCode }: any) {
  const [draft, setDraft] = useState(''), [gift, setGift] = useState(false), [note, setNote] = useState('')
  const sum = lines.reduce((s: number, l: Line) => s + l.n * all.find((p) => p.id === l.id)!.price, 0), off = code ? sum * 0.1 : 0
  return (
    <GlassSheet side="end" open={open} onOpenChange={(o, d: any) => { log('cart', o, d?.reason); setOpen(o) }}>
      <GlassSheetContent>
        <GlassSheetTitle>Your cart</GlassSheetTitle>
        <GlassSheetBody>
          {!lines.length ? <GlassEmptyState size="sm" kind="empty" title="Nothing in it yet" actions={<GlassEmptyStateAction onClick={() => setOpen(false)}>Go on looking</GlassEmptyStateAction>} /> : <div className="flex flex-col gap-4">
            <GlassItemGroup variant="bare" aria-label="In the cart">{lines.map((l: Line) => { const p = all.find((x) => x.id === l.id)!; return <GlassItem key={l.id + l.size} media={<img src={pic(p.hue)} alt="" className="size-12 rounded-xl object-cover" />} title={p.name} description={`${l.size}, ${eur(p.price)}`} actions={<GlassNumberInput size="sm" aria-label={`${p.name}, how many`} className="w-24" min={1} max={20} value={l.n} onValueChange={(v) => { log('line', l.id, v); setLines((x: Line[]) => x.map((y) => (y === l ? { ...y, n: v ?? 1 } : y))) }} />} swipeActions={[{ label: 'Remove', icon: I(Delete02Icon), tone: 'red', removes: true, onSelect: () => { log('remove', l.id); const was = lines; setLines((x: Line[]) => x.filter((y) => !(y.id === l.id && y.size === l.size))); toast('Taken out', { action: { label: 'Undo', onAction: () => setLines(was) } }) } }]} /> })}</GlassItemGroup>
            <GlassField><GlassFieldLabel>Promo code</GlassFieldLabel><GlassInputGroup className="w-full"><GlassInputGroupInput value={draft} onValueChange={setDraft} placeholder="GREEN10" /><GlassInputGroupButton onClick={() => { log('code', draft); if (draft.toUpperCase() === 'GREEN10') { setCode(draft); toast.success('10% off') } else toast.error('No such code') }}>Apply</GlassInputGroupButton></GlassInputGroup></GlassField>
            <GlassField orientation="horizontal"><GlassFieldLabel>It is a present</GlassFieldLabel><Switch label="" checked={gift} onChange={setGift} /></GlassField>
            {gift && <GlassField><GlassFieldLabel>What the card says</GlassFieldLabel><GlassTextarea rows={2} value={note} onValueChange={setNote} className="w-full" /></GlassField>}
            <GlassDescriptionList variant="bare" size="sm"><GlassDescriptionItem label="Goods">{eur(sum)}</GlassDescriptionItem>{!!off && <GlassDescriptionItem label="Promo code">{'-' + eur(off)}</GlassDescriptionItem>}<GlassDescriptionItem label="In all"><b><GlassNumberTicker value={sum - off} format={{ style: 'currency', currency: 'EUR' }} /></b></GlassDescriptionItem></GlassDescriptionList>
          </div>}
        </GlassSheetBody>
        {!!lines.length && <GlassSheetFooter><GlassPopconfirm asChild title="Empty the cart?" confirmLabel="Empty it" cancelLabel="Keep it" tone="red" onConfirm={() => { log('emptied'); setLines([]) }}><GlassSoftButton size="xl">Empty</GlassSoftButton></GlassPopconfirm><GlassSheetClose variant="solid" onClick={checkout}>Check out</GlassSheetClose></GlassSheetFooter>}
      </GlassSheetContent>
    </GlassSheet>
  )
}

function Checkout({ total, done, back }: any) {
  const [step, setStep] = useState(new URLSearchParams(location.search).get('step') ?? 'you'), [way, setWay] = useState<any>('van'), [day, setDay] = useState<any>(null), [pay, setPay] = useState('card'), tries = useRef(0), [failed, setFailed] = useState(false), [agree, setAgree] = useState(false)
  const next = (to: string) => () => { log('step', to); setStep(to); scrollTo({ top: 0, behavior: 'smooth' }) }
  return (
    <main id="main" className="mx-auto flex max-w-2xl flex-col gap-6 px-4 pt-4 pb-24">
      <GlassHeading level={1}>Check out</GlassHeading>
      <GlassStepper aria-label="Check out" value={step} onValueChange={(v: any) => { log('stepper', v); setStep(v) }} steps={[{ value: 'you', label: 'You' }, { value: 'way', label: 'Delivery' }, { value: 'pay', label: 'Payment' }]}>
        <GlassStepperPanel value="you" keepMounted>
          <GlassForm className="flex flex-col gap-5" onSubmit={async (v: any) => { log('you', v); await wait(400); if (v.email === 'old@x.com') return { email: 'That address is blocked.' }; next('way')() }}>
            <GlassFieldRow><GlassField name="first"><GlassFieldLabel>First name</GlassFieldLabel><GlassInput required className="w-full" autoComplete="given-name" /><GlassFieldError match="valueMissing">Your first name.</GlassFieldError></GlassField><GlassField name="last"><GlassFieldLabel>Last name</GlassFieldLabel><GlassInput required className="w-full" autoComplete="family-name" /><GlassFieldError match="valueMissing">Your last name.</GlassFieldError></GlassField></GlassFieldRow>
            <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldHint>The bill goes there.</GlassFieldHint><GlassFieldError match="valueMissing">Where does the bill go?</GlassFieldError><GlassFieldError match="typeMismatch">That is no whole address.</GlassFieldError></GlassField>
            <GlassField name="phone"><GlassFieldLabel>Phone</GlassFieldLabel><GlassPhoneInput required defaultCountry="GE" className="w-full" /><GlassFieldError match="valueMissing">The driver calls you.</GlassFieldError><GlassFieldError match="customError">That number is not whole.</GlassFieldError></GlassField>
            <GlassFieldRow><GlassField name="city"><GlassFieldLabel>City</GlassFieldLabel><GlassCombobox required options={cities} className="w-full" /><GlassFieldError match="valueMissing">Choose a city.</GlassFieldError></GlassField><GlassField name="post"><GlassFieldLabel optional="optional">Post code</GlassFieldLabel><GlassInput inputMode="numeric" className="w-full" /></GlassField></GlassFieldRow>
            <GlassFormSubmit pendingLabel="Looking" successLabel="Go on">Go on</GlassFormSubmit>
          </GlassForm>
        </GlassStepperPanel>
        <GlassStepperPanel value="way">
          <GlassForm className="flex flex-col gap-5" onSubmit={(v: any) => { log('way', v); next('pay')() }}>
            <GlassField name="way"><GlassFieldLabel>How</GlassFieldLabel><GlassChoiceCardGroup value={way} onValueChange={setWay}><GlassChoiceCard value="van" title="By van" trailing="€9" description="To your door" /><GlassChoiceCard value="shop" title="You fetch it" trailing="Free" description="Rustaveli 24, till eight" /></GlassChoiceCardGroup></GlassField>
            {way === 'van' && <GlassFieldRow><GlassField name="day"><GlassFieldLabel>Day</GlassFieldLabel><GlassDatePicker required min="2026-12-26" unavailable={{ dayOfWeek: [0] }} value={day} onValueChange={(v) => { log('day', v); setDay(v) }} className="w-full" /><GlassFieldError match="valueMissing">Choose a day.</GlassFieldError></GlassField><GlassField name="at"><GlassFieldLabel>Hour</GlassFieldLabel><GlassTimePicker step={60} defaultValue="12:00" className="w-full" /></GlassField></GlassFieldRow>}
            <GlassField name="note"><GlassFieldLabel optional="optional">For the driver</GlassFieldLabel><GlassTextarea rows={2} className="w-full" /></GlassField>
            <div className="flex gap-2"><GlassStepperPrevious>Back</GlassStepperPrevious><GlassFormSubmit>Go on</GlassFormSubmit></div>
          </GlassForm>
        </GlassStepperPanel>
        <GlassStepperPanel value="pay">
          <div className="flex flex-col gap-5">
            <GlassAlert tone="red" title="The card was refused" open={failed} onOpenChange={setFailed} dismissible>Try again, or pay in the shop.</GlassAlert>
            <RadioGroup label="Pay" value={pay} onChange={setPay} options={[{ value: 'card', label: 'By card' }, { value: 'shop', label: 'In the shop', description: 'With cash or a card' }]} />
            {pay === 'card' && <GlassField name="card"><GlassFieldLabel>Card number</GlassFieldLabel><GlassInput inputMode="numeric" className="w-full" placeholder="0000 0000 0000 0000" /></GlassField>}
            <Checkbox label="I have read the terms, and they are fine with me" checked={agree} onChange={setAgree} />
            <GlassSlideToConfirm disabled={!agree} pendingLabel="Paying" successLabel="Paid" errorLabel="Refused, slide again" onConfirm={async () => { log('pay'); await wait(700); if (!tries.current++) { setFailed(true); throw new Error('no') } setTimeout(done, 700) }}>{`Slide to pay ${eur(total + (way === 'van' ? 9 : 0))}`}</GlassSlideToConfirm>
            <div className="flex gap-2"><GlassStepperPrevious>Back</GlassStepperPrevious><GlassButton onClick={back}>To the shop</GlassButton></div>
          </div>
        </GlassStepperPanel>
      </GlassStepper>
    </main>
  )
}

export default function Shop() {
  const [at, setAt] = useState<any>({ page: new URLSearchParams(location.search).get('at') ?? 'list', p: all[4] }), go = (page: string, p = at.p) => { log('go', page); setAt({ page, p }); scrollTo(0, 0) }
  const [lines, setLines] = useState<Line[]>([{ id: 'p0', size: 'M', n: 1 }, { id: 'p5', size: 'L', n: 2 }]), [cart, setCart] = useState(false), [find, setFind] = useState(false), [liked, setLiked] = useState<string[]>([]), [code, setCode] = useState(''), [sale, setSale] = useState(true)
  const add = (id: string, size: string, n: number, show = false) => { log('add', id, size, n); setLines((l) => (l.some((x) => x.id === id && x.size === size) ? l.map((x) => (x.id === id && x.size === size ? { ...x, n: x.n + n } : x)) : [...l, { id, size, n }])); if (show) setCart(true); else toast.success('In your cart', { action: { label: 'See it', onAction: () => setCart(true) } }) }
  const count = lines.reduce((s, l) => s + l.n, 0), total = lines.reduce((s, l) => s + l.n * all.find((p) => p.id === l.id)!.price, 0) * (code ? 0.9 : 1)
  return (
    <div className="min-h-dvh bg-[#f4f5f2] text-neutral-900 dark:bg-[#111412] dark:text-white">
      <GlassBanner open={sale} onOpenChange={setSale} dismissible tone="green">Free delivery until Sunday</GlassBanner>
      <GlassNavbar className={sale ? 'top-14' : ''}>
        <GlassNavbarBrand href="#home" onClick={(e: any) => { e.preventDefault(); go('list') }}>Lumen</GlassNavbarBrand>
        <GlassNavigationMenu aria-label="Lumen">
          <GlassNavigationMenuItem value="shop"><GlassNavigationMenuTrigger>Shop</GlassNavigationMenuTrigger><GlassNavigationMenuContent className="w-80 sm:w-[27rem] sm:grid-cols-2">{['Lamps', 'Plants', 'Pots', 'Candles'].map((x) => <GlassNavigationMenuLink key={x} href="#list" description="All of them" onClick={(e: any) => { e.preventDefault(); go('list') }}>{x}</GlassNavigationMenuLink>)}</GlassNavigationMenuContent></GlassNavigationMenuItem>
          <GlassNavigationMenuItem><GlassNavigationMenuLink href="#care" onClick={(e: any) => e.preventDefault()}>Care</GlassNavigationMenuLink></GlassNavigationMenuItem>
          <GlassNavigationMenuItem><GlassNavigationMenuLink href="#shops" onClick={(e: any) => e.preventDefault()}>Shops</GlassNavigationMenuLink></GlassNavigationMenuItem>
        </GlassNavigationMenu>
        <GlassNavbarActions><GlassNavbarAction aria-label="Search" onClick={() => setFind(true)}><I_ i={Search01Icon} /></GlassNavbarAction><GlassNavbarAction variant="solid" onClick={() => setCart(true)}>{`Cart, ${count}`}</GlassNavbarAction></GlassNavbarActions>
      </GlassNavbar>
      {at.page === 'list' ? <Listing open={(p: P) => go('product', p)} add={add} liked={liked} like={(id: string, on: boolean) => { log('like', id, on); setLiked((l) => (on ? [...l, id] : l.filter((x) => x !== id))) }} /> : at.page === 'product' ? <Product key={at.p.id} p={at.p} add={add} back={() => go('list')} /> : at.page === 'checkout' ? <Checkout total={total} back={() => go('list')} done={() => { setLines([]); go('done') }} />
        : <main id="main" className="mx-auto flex max-w-xl flex-col gap-6 px-4 pt-6 pb-24"><GlassEmptyState kind="done" size="lg" title="Thank you" actions={<GlassEmptyStateAction onClick={() => go('list')}>Go on looking</GlassEmptyStateAction>}>Order 4118 is on its way.</GlassEmptyState><GlassPanel className="p-5"><GlassTimeline aria-label="The order" items={['Paid', 'Packed', 'On the way', 'At your door'].map((title, i) => ({ id: title, title, ...(i ? { timeLabel: 'Soon' } : { time: Date.now() }), active: i === 0 }))} /></GlassPanel></main>}
      <Cart open={cart} setOpen={setCart} lines={lines} setLines={setLines} code={code} setCode={setCode} checkout={() => go('checkout')} />
      <GlassCommandDialog open={find} onOpenChange={setFind} label="Search" placeholder="Search plants and lamps" items={all.slice(0, 20).map((p) => ({ value: p.id, group: 'Products', label: p.name, description: eur(p.price), onSelect: () => go('product', p) }))} />
      <GlassToaster />
    </div>
  )
}
