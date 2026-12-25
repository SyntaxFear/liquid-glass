// @ts-nocheck
import * as React from 'react'
import { useMemo, useState } from 'react'
import { Airplane01Icon, BedIcon, FerryBoatIcon, HeartIcon, MapsIcon, Moon02Icon, SlidersHorizontalIcon, Share08Icon, Train01Icon, UserIcon } from '@hugeicons/core-free-icons'
import { GlassButton, GlassCard, GlassSlideToConfirm, GlassTabs, GlassBadge } from '@/components/liquid-glass'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger, GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow, GlassFieldset, GlassFieldsetLegend } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassHeading, GlassText } from '@/components/liquid-glass/glass-typography'
import { I, lang, pic, t, wait } from './shared'

const money = (n: number) => new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)
const places = [
  { value: 'lisbon', label: t('Lisbon', 'Lizbon'), description: t('Portugal', 'Portekiz'), group: t('Europe', 'Avrupa') },
  { value: 'izmir', label: 'İzmir', description: t('Turkey', 'Türkiye'), group: t('Europe', 'Avrupa') },
  { value: 'cappadocia', label: t('Cappadocia', 'Kapadokya'), description: t('Turkey', 'Türkiye'), group: t('Europe', 'Avrupa') },
  { value: 'kyoto', label: t('Kyoto', 'Kyoto'), description: t('Japan', 'Japonya'), group: t('Asia', 'Asya') },
  { value: 'svaneti', label: t('Svaneti', 'Svaneti'), description: t('Georgia', 'Gürcistan'), group: t('Asia', 'Asya') },
]
const names = [t('A house over the harbour', 'Limana bakan taş ev'), t('Slow train to the coast', 'Sahile giden yavaş tren'), t('Four days on foot in the mountains', 'Dağlarda yürüyerek dört gün, çadırda konaklama'), t('Balloons at sunrise', 'Gün doğarken balonlar'), t('Island by ferry', 'Feribotla ada'), t('Old town, small hotel', 'Eski şehirde küçük otel'), t('Vineyards by bicycle', 'Bisikletle bağ yolları')]
const kinds = [{ v: 'train', l: t('Train', 'Tren'), i: Train01Icon }, { v: 'ferry', l: t('Ferry', 'Feribot'), i: FerryBoatIcon }, { v: 'plane', l: t('Plane', 'Uçak'), i: Airplane01Icon }]
const trips = Array.from({ length: 14 }, (_, i) => ({ id: 'trip-' + i, name: names[i % 7], place: places[i % 5], kind: kinds[i % 3], price: 180 + ((i * 137) % 900), stars: 3 + ((i * 7) % 20) / 10, count: 20 + i * 13, hue: (i * 47) % 360, nights: 2 + (i % 5) }))
const people = ['Ana Beridze', 'Kwame Mensah', 'Yuki Tanaka', 'Ayşe Yılmaz', 'Mateo Silva']

function FilterFields({ f, set }: any) {
  return (
    <div className="flex flex-col gap-6">
      <RangeSlider label={t('Price at most', 'En yüksek fiyat')} min={100} max={1200} step={20} value={f.price} onChange={(price) => set({ ...f, price })} />
      <RadioGroup label={t('How to get there', 'Ulaşım')} value={f.kind} onChange={(kind) => set({ ...f, kind })} options={[{ value: 'any', label: t('Any', 'Fark etmez') }, ...kinds.map((k) => ({ value: k.v, label: k.l }))]} />
      <div className="flex flex-col gap-3">
        <Checkbox label={t('Free cancellation', 'Ücretsiz iptal')} checked={f.free} onChange={(free) => set({ ...f, free })} />
        <Checkbox label={t('Breakfast included', 'Kahvaltı dahil')} checked={f.food} onChange={(food) => set({ ...f, food })} />
      </div>
    </div>
  )
}
const FRESH = { price: 1200, kind: 'any', free: false, food: false }

function Results({ open }: any) {
  const [f, setF] = useState(FRESH), [draft, setDraft] = useState(FRESH), [sort, setSort] = useState('best'), [page, setPage] = useState(1), [to, setTo] = useState<string | null>(null), [stay, setStay] = useState(null), [loading, setLoading] = useState(false), [guests, setGuests] = useState({ adults: 2, kids: 0 }), [quick, setQuick] = useState<string[]>([])
  const shown = useMemo(() => trips.filter((x) => x.price <= f.price && (f.kind === 'any' || x.kind.v === f.kind) && (!to || x.place.value === to)).sort((a, b) => (sort === 'price' ? a.price - b.price : sort === 'stars' ? b.stars - a.stars : 0)), [f, to, sort])
  const rows = shown.slice((page - 1) * 6, page * 6)
  const search = async () => { setLoading(true); await wait(700); setLoading(false); setPage(1) }
  return (
    <main id="main" className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-24">
      <section className="relative -mt-20 overflow-hidden rounded-b-[40px] px-4 pt-32 pb-10 sm:px-8" style={{ backgroundImage: `url("${pic(200, 1400, 700)}")`, backgroundSize: 'cover' }}>
        <h1 className="text-4xl font-semibold tracking-tight text-white">{t('Where to next?', 'Sırada neresi var?')}</h1>
        <form data-t="search" onSubmit={(e) => { e.preventDefault(); search() }} className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto_auto]">
          <GlassCombobox size="lg" aria-label={t('Going to', 'Nereye')} options={places} value={to} onValueChange={setTo} placeholder={t('City or country', 'Şehir ya da ülke')} className="w-full" empty={t('No such place', 'Böyle bir yer yok')} clearLabel={t('Clear', 'Temizle')} />
          <GlassDateRangePicker size="lg" aria-label={t('Your dates', 'Tarihleriniz')} value={stay} onValueChange={setStay} minDays={2} nights={(n) => t(`${n} nights`, `${n} gece`)} className="w-full" startLabel={t('First day', 'İlk gün')} endLabel={t('Last day', 'Son gün')} chooseLabel={t('Choose the dates', 'Tarih seçin')} clearLabel={t('Clear', 'Temizle')} previousLabel={t('Previous month', 'Önceki ay')} nextLabel={t('Next month', 'Sonraki ay')} />
          <GlassPopover>
            <GlassPopoverTrigger data-t="guests">{t(`${guests.adults + guests.kids} travellers`, `${guests.adults + guests.kids} yolcu`)}</GlassPopoverTrigger>
            <GlassPopoverContent>
              <GlassPopoverTitle>{t('Travellers', 'Yolcular')}</GlassPopoverTitle>
              <GlassField orientation="horizontal"><GlassFieldLabel>{t('Adults', 'Yetişkin')}</GlassFieldLabel><GlassNumberInput min={1} max={9} value={guests.adults} onValueChange={(adults) => setGuests({ ...guests, adults: adults ?? 1 })} decrementLabel={t('Fewer', 'Azalt')} incrementLabel={t('More', 'Artır')} /></GlassField>
              <GlassField orientation="horizontal"><GlassFieldLabel>{t('Children', 'Çocuk')}</GlassFieldLabel><GlassNumberInput min={0} max={9} value={guests.kids} onValueChange={(kids) => setGuests({ ...guests, kids: kids ?? 0 })} decrementLabel={t('Fewer', 'Azalt')} incrementLabel={t('More', 'Artır')} /></GlassField>
              <GlassPopoverClose variant="solid">{t('Done', 'Tamam')}</GlassPopoverClose>
            </GlassPopoverContent>
          </GlassPopover>
          <GlassButton size="lg" type="submit" material="tinted" className="bg-[#0088ff] text-white">{t('Search', 'Ara')}</GlassButton>
        </form>
      </section>
      <div className="flex flex-wrap items-center gap-2">
        <GlassChipGroup aria-label={t('Quick filters', 'Hızlı filtreler')}>
          {[t('By the sea', 'Deniz kenarı'), t('With children', 'Çocuklu'), t('Dogs welcome', 'Köpek dostu'), t('Under €300', '300 € altı')].map((x) => <GlassChip key={x} pressed={quick.includes(x)} onPressedChange={(on) => setQuick(on ? [...quick, x] : quick.filter((q) => q !== x))}>{x}</GlassChip>)}
        </GlassChipGroup>
        <div className="ms-auto flex items-center gap-2">
          <GlassNativeSelect aria-label={t('Sort by', 'Sırala')} value={sort} onValueChange={(v) => setSort(v ?? 'best')} options={[{ value: 'best', label: t('Best match', 'En uygun') }, { value: 'price', label: t('Lowest price', 'En düşük fiyat') }, { value: 'stars', label: t('Best rated', 'En çok beğenilen') }]} className="w-44" />
          <div className="lg:hidden">
            <GlassSheet onOpenChange={(o) => o && setDraft(f)}>
              <GlassSheetTrigger icon={<I i={SlidersHorizontalIcon} />}>{t('Filters', 'Filtreler')}</GlassSheetTrigger>
              <GlassSheetContent>
                <GlassSheetTitle>{t('Filters', 'Filtreler')}</GlassSheetTitle>
                <GlassSheetBody><FilterFields f={draft} set={setDraft} /></GlassSheetBody>
                <GlassSheetFooter>
                  <GlassSheetClose onClick={() => { setF(FRESH); setPage(1) }}>{t('Clear', 'Temizle')}</GlassSheetClose>
                  <GlassSheetClose variant="solid" onClick={() => { setF(draft); setPage(1) }}>{t('Show the trips', 'Gezileri göster')}</GlassSheetClose>
                </GlassSheetFooter>
              </GlassSheetContent>
            </GlassSheet>
          </div>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <GlassPanel className="hidden self-start p-4 lg:sticky lg:top-24 lg:block"><h2 className="mb-4 font-semibold">{t('Filters', 'Filtreler')}</h2><FilterFields f={f} set={(x) => { setF(x); setPage(1) }} /></GlassPanel>
        <div className="flex min-w-0 flex-col gap-4">
          <p className="text-sm opacity-70" aria-live="polite">{t(`${shown.length} trips`, `${shown.length} gezi`)}</p>
          {rows.length === 0 ? (
            <GlassEmptyState kind="search" title={t('No trip fits', 'Uygun gezi yok')} actions={<GlassEmptyStateAction onClick={() => { setF(FRESH); setTo(null) }}>{t('Clear the filters', 'Filtreleri temizle')}</GlassEmptyStateAction>}>{t('Raise the price or choose another place.', 'Fiyatı yükseltin ya da başka bir yer seçin.')}</GlassEmptyState>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {rows.map((x) => (
                <li key={x.id}>
                  <GlassPanel className="flex h-full flex-col overflow-clip" data-trip={x.id}>
                    <div className="relative">
                      {loading ? <GlassSkeleton shape="block" className="aspect-[3/2] h-auto rounded-none" label={t('Loading', 'Yükleniyor')} /> : <GlassAspectRatio ratio={3 / 2} className="rounded-none"><GlassImage src={pic(x.hue)} alt={x.name} /></GlassAspectRatio>}
                      <GlassToggle className="absolute end-3 top-3" tone="red" aria-label={t(`Save ${x.name}`, `${x.name}: kaydet`)} icon={<I i={HeartIcon} />} />
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-4">
                      <div className="flex items-start justify-between gap-2"><h3 className="font-semibold">{loading ? <GlassSkeleton label="" className="w-40" /> : x.name}</h3>{x.id === 'trip-0' && <GlassBadge>{t('New', 'Yeni')}</GlassBadge>}</div>
                      <p className="text-sm opacity-70">{x.place.label}, {x.place.description}</p>
                      <GlassRating readOnly size="sm" value={x.stars} count={x.count} />
                      <div className="mt-auto flex items-center justify-between gap-2 pt-2"><span><b>{money(x.price)}</b> <span className="text-sm opacity-70">{t(`${x.nights} nights`, `${x.nights} gece`)}</span></span><GlassButton size="sm" onClick={() => open(x)}>{t('See it', 'İncele')}</GlassButton></div>
                    </div>
                  </GlassPanel>
                </li>
              ))}
            </ul>
          )}
          {shown.length > 6 && <GlassPagination total={shown.length} pageSize={6} page={page} onPageChange={setPage} previousLabel={t('Previous page', 'Önceki sayfa')} nextLabel={t('Next page', 'Sonraki sayfa')} pageLabel={(p) => t(`Page ${p}`, `Sayfa ${p}`)} summary={(p, n) => t(`${p} of ${n}`, `${p} / ${n}`)} />}
        </div>
      </div>
    </main>
  )
}

function Detail({ trip, back, book }: any) {
  const [tab, setTab] = useState('about')
  return (
    <main id="main" className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pt-4 pb-24">
      <GlassBreadcrumb moreLabel={t('More', 'Diğer')}>
        <GlassBreadcrumbItem asChild><a href="#trips" onClick={back}>{t('Trips', 'Geziler')}</a></GlassBreadcrumbItem>
        <GlassBreadcrumbItem asChild><a href="#place" onClick={back}>{trip.place.description}</a></GlassBreadcrumbItem>
        <GlassBreadcrumbItem>{trip.name}</GlassBreadcrumbItem>
      </GlassBreadcrumb>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1"><GlassHeading level={1}>{trip.name}</GlassHeading><GlassRating readOnly value={trip.stars} count={trip.count} size="sm" /></div>
        <div className="flex gap-2"><GlassCopyButton value={location.href} label={t('Copy link', 'Bağlantıyı kopyala')} copiedLabel={t('Copied', 'Kopyalandı')} errorLabel={t('Not copied', 'Kopyalanamadı')} /><GlassToggle icon={<I i={HeartIcon} />} tone="red" onPressedChange={(on) => on && toast.success(t('Saved to your list', 'Listenize eklendi'))}>{t('Save', 'Kaydet')}</GlassToggle></div>
      </div>
      <GlassLightbox closeLabel={t('Close', 'Kapat')} previousLabel={t('Previous', 'Önceki')} nextLabel={t('Next', 'Sonraki')} countLabel={(a, b) => t(`${a} of ${b}`, `${a} / ${b}`)} label={t('Photos', 'Fotoğraflar')}>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:grid-rows-2">
          {[0, 30, 60, 90, 120].map((d, i) => <GlassLightboxImage key={d} src={pic(trip.hue + d, 1500, 1000)} thumbnail={pic(trip.hue + d)} width={1500} height={1000} alt={t(`View ${i + 1}`, `Görünüm ${i + 1}`)} caption={t(`From the window, day ${i + 1}.`, `Pencereden, ${i + 1}. gün.`)} className={i ? 'aspect-[3/2]' : 'col-span-2 aspect-[3/2] sm:row-span-2'} />)}
        </div>
      </GlassLightbox>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-5">
          <GlassTabs aria-label={t('About this trip', 'Gezi hakkında')} value={tab} onValueChange={setTab} options={[{ value: 'about', label: t('About', 'Genel') }, { value: 'plan', label: t('Day by day', 'Gün gün') }, { value: 'facts', label: t('Good to know', 'Bilmeniz gerekenler') }]} />
          {tab === 'about' && <>
            <GlassReadMore lines={3} className="text-[15px] leading-6" moreLabel={t('Read more', 'Devamını oku')} lessLabel={t('Show less', 'Daha az')}>{t('The house stands at the end of a lane that no car fits into. In the morning the boats come in under the window, and by nine the bread is on the table. We walk in the mornings and leave the afternoons to you. The harbour has two places to swim, one of them known only to the children who will show it to you if you ask kindly.', 'Ev, hiçbir arabanın sığmadığı bir sokağın sonunda. Sabahları tekneler pencerenin altından geçer, dokuzda ekmek masadadır. Sabahları yürürüz, öğleden sonralar sizindir. Limanda yüzülecek iki yer var; birini yalnızca çocuklar bilir, nazikçe sorarsanız gösterirler.')}</GlassReadMore>
            <p className="text-[15px]">{t('Your host is ', 'Ev sahibiniz ')}<GlassHoverCard><GlassHoverCardTrigger href="#ana">Ana Beridze</GlassHoverCardTrigger><GlassHoverCardContent><div className="flex items-center gap-3"><GlassAvatar name="Ana Beridze" size="lg" aria-hidden /><div><b>Ana Beridze</b><p className="text-sm opacity-70">{t('Answers within an hour', 'Bir saat içinde yanıtlar')}</p></div></div></GlassHoverCardContent></GlassHoverCard>.</p>
            <div className="flex items-center gap-3"><GlassAvatarGroup aria-label={t('Already going', 'Şimdiden katılanlar')} max={4} moreLabel={(n) => t(`${n} more`, `${n} kişi daha`)}>{people.map((n) => <GlassAvatar key={n} name={n} />)}</GlassAvatarGroup><span className="text-sm opacity-70">{t('are already going', 'şimdiden katılıyor')}</span></div>
          </>}
          {tab === 'plan' && <GlassTimeline aria-label={t('Day by day', 'Gün gün')} items={[{ id: 'a', title: t('Arrival', 'Varış'), time: '2027-04-10T15:00', body: t('We meet you at the station.', 'Sizi istasyonda karşılarız.') }, { id: 'b', title: t('Walk to the lighthouse', 'Fenere yürüyüş'), time: '2027-04-11T09:00', active: true }, { id: 'c', title: t('Home', 'Dönüş'), time: '2027-04-13T11:00' }]} />}
          {tab === 'facts' && <GlassDescriptionList><GlassDescriptionItem label={t('Check-in', 'Giriş')}>{t('From 15:00', '15.00’ten sonra')}</GlassDescriptionItem><GlassDescriptionItem label={t('House code', 'Ev kodu')} copy copyLabel={t('Copy', 'Kopyala')}>NX-4821</GlassDescriptionItem><GlassDescriptionItem label={t('Pets', 'Evcil hayvan')}>{null}</GlassDescriptionItem></GlassDescriptionList>}
        </div>
        <GlassPanel className="flex flex-col gap-4 self-start p-5" data-t="price">
          <p className="text-2xl font-semibold">{money(trip.price)} <span className="text-sm font-normal opacity-70">{t(`for ${trip.nights} nights`, `${trip.nights} gece`)}</span></p>
          <GlassCollapsible><GlassCollapsibleTrigger>{t('What is in the price', 'Fiyata neler dahil')}</GlassCollapsibleTrigger><GlassCollapsibleContent>{t('The house, breakfast and the city tax.', 'Ev, kahvaltı ve şehir vergisi.')}</GlassCollapsibleContent></GlassCollapsible>
          <GlassSeparator />
          <GlassButton size="lg" material="tinted" className="w-full bg-[#0088ff] text-white" onClick={book}>{t('Book this trip', 'Bu geziyi ayırt')}</GlassButton>
        </GlassPanel>
      </div>
    </main>
  )
}

function Checkout({ trip, done, back }: any) {
  const [step, setStep] = useState('who'), [failed, setFailed] = useState(false), [pay, setPay] = useState('card'), [code, setCode] = useState('')
  const form = React.useRef<HTMLFormElement>(null), tries = React.useRef(0)
  return (
    <main id="main" className="mx-auto grid max-w-5xl gap-6 px-4 pt-4 pb-24 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="flex min-w-0 flex-col gap-5">
        <GlassHeading level={1}>{t('Your booking', 'Rezervasyonunuz')}</GlassHeading>
        <GlassStepper aria-label={t('Checkout', 'Ödeme adımları')} value={step} onValueChange={setStep} doneLabel={t('done', 'tamamlandı')} errorLabel={t('look again', 'tekrar bakın')} steps={[{ value: 'who', label: t('Travellers', 'Yolcular') }, { value: 'extras', label: t('Extras', 'Ekstralar') }, { value: 'pay', label: t('Payment', 'Ödeme') }]}>
          <GlassStepperPanel value="who" keepMounted>
            <GlassForm ref={form} onSubmit={({ email }: any) => { if (email === 'taken@x.com') return { email: t('That address has an account.', 'Bu adresin bir hesabı var.') }; setStep('extras') }} summary={t('Look at these again', 'Şunlara tekrar bakın')} className="flex flex-col gap-5">
              <GlassFieldset>
                <GlassFieldsetLegend>{t('Who is going', 'Kim gidiyor')}</GlassFieldsetLegend>
                <GlassFieldRow>
                  <GlassField name="first"><GlassFieldLabel>{t('First name', 'Ad')}</GlassFieldLabel><GlassInput required className="w-full" autoComplete="given-name" clearLabel={t('Clear', 'Temizle')} /><GlassFieldError match="valueMissing">{t('Enter the first name.', 'Adı yazın.')}</GlassFieldError></GlassField>
                  <GlassField name="last"><GlassFieldLabel>{t('Last name', 'Soyad')}</GlassFieldLabel><GlassInput required className="w-full" autoComplete="family-name" clearLabel={t('Clear', 'Temizle')} /><GlassFieldError match="valueMissing">{t('Enter the last name.', 'Soyadı yazın.')}</GlassFieldError></GlassField>
                </GlassFieldRow>
                <GlassFieldRow>
                  <GlassField name="born"><GlassFieldLabel>{t('Date of birth', 'Doğum tarihi')}</GlassFieldLabel><GlassDatePicker required max="2026-12-24" className="w-full" chooseLabel={t('Choose a date', 'Tarih seçin')} todayLabel={t('Today', 'Bugün')} clearLabel={t('Clear', 'Temizle')} /><GlassFieldError match="valueMissing">{t('Enter the date of birth.', 'Doğum tarihini yazın.')}</GlassFieldError></GlassField>
                  <GlassField name="country"><GlassFieldLabel>{t('Passport', 'Pasaport')}</GlassFieldLabel><GlassNativeSelect required placeholder={t('Choose a country', 'Ülke seçin')} options={places.map((p) => ({ value: p.value, label: p.description })).filter((p, i, a) => a.findIndex((q) => q.label === p.label) === i)} className="w-full" /><GlassFieldError match="valueMissing">{t('Choose the country.', 'Ülkeyi seçin.')}</GlassFieldError></GlassField>
                </GlassFieldRow>
              </GlassFieldset>
              <GlassField name="email"><GlassFieldLabel>{t('Email', 'E-posta')}</GlassFieldLabel><GlassInput type="email" required className="w-full" autoComplete="email" clearLabel={t('Clear', 'Temizle')} /><GlassFieldHint>{t('The tickets go here.', 'Biletler buraya gelir.')}</GlassFieldHint><GlassFieldError match="valueMissing">{t('Enter your email address.', 'E-posta adresinizi yazın.')}</GlassFieldError><GlassFieldError match="typeMismatch">{t('Enter a whole email address.', 'Tam bir e-posta adresi yazın.')}</GlassFieldError></GlassField>
              <GlassField name="phone"><GlassFieldLabel optional={t('optional', 'isteğe bağlı')}>{t('Phone', 'Telefon')}</GlassFieldLabel><GlassPhoneInput defaultCountry={lang === 'tr' ? 'TR' : 'GE'} className="w-full" countryLabel={t('Country', 'Ülke')} searchLabel={t('Search countries', 'Ülke ara')} empty={t('No results', 'Sonuç yok')} /><GlassFieldError match="customError">{t('That number is not complete.', 'Numara tamamlanmamış.')}</GlassFieldError></GlassField>
              <GlassField name="terms"><Checkbox label={t('I have read the terms', 'Koşulları okudum')} checked={false} required /><GlassFieldError match="valueMissing">{t('Please read them first.', 'Önce koşulları okuyun.')}</GlassFieldError></GlassField>
              <GlassFormMessage failed={t('That did not work.', 'Olmadı.')} />
              <div className="flex gap-2"><GlassButton type="button" onClick={back}>{t('Back to the trip', 'Geziye dön')}</GlassButton><GlassFormSubmit pendingLabel={t('Checking', 'Kontrol ediliyor')} successLabel={t('Continue', 'Devam')}>{t('Continue', 'Devam')}</GlassFormSubmit></div>
            </GlassForm>
          </GlassStepperPanel>
          <GlassStepperPanel value="extras">
            <div className="flex flex-col gap-5">
              <GlassField name="extras"><GlassFieldLabel>{t('Anything else?', 'Başka bir şey?')}</GlassFieldLabel>
                <GlassChoiceCardGroup multiple defaultValue={['bag']}>
                  <GlassChoiceCard value="bag" title={t('A suitcase', 'Bir bavul')} trailing={money(25)} description={t('Up to 23 kg', '23 kiloya kadar')} />
                  <GlassChoiceCard value="seat" title={t('Seats together', 'Yan yana koltuk')} trailing={money(12)} description={t('By the window where there is one', 'Varsa pencere kenarı')} />
                  <GlassChoiceCard value="lunch" title={t('Lunch', 'Öğle yemeği')} trailing={t('Sold out', 'Tükendi')} disabled description={t('Back in May', 'Mayısta yeniden')} />
                </GlassChoiceCardGroup>
              </GlassField>
              <div className="flex gap-2"><GlassStepperPrevious>{t('Back', 'Geri')}</GlassStepperPrevious><GlassStepperNext>{t('Next', 'İleri')}</GlassStepperNext></div>
            </div>
          </GlassStepperPanel>
          <GlassStepperPanel value="pay">
            <div className="flex flex-col gap-5">
              <GlassAlert tone="red" title={t('The payment did not go through', 'Ödeme alınamadı')} open={failed} onOpenChange={setFailed} dismissible closeLabel={t('Close', 'Kapat')} actions={<GlassAlertAction onClick={() => setPay('bank')}>{t('Pay by transfer', 'Havaleyle öde')}</GlassAlertAction>}>{t('The bank turned the card down.', 'Banka kartı kabul etmedi.')}</GlassAlert>
              <RadioGroup label={t('Pay with', 'Ödeme yöntemi')} value={pay} onChange={setPay} options={[{ value: 'card', label: t('Card', 'Kart'), description: t('Ends in 4242', 'Son dört hane 4242') }, { value: 'bank', label: t('Bank transfer', 'Havale'), description: t('Within two days', 'İki gün içinde') }]} />
              <GlassField name="code"><GlassFieldLabel optional={t('optional', 'isteğe bağlı')}>{t('Voucher', 'Hediye kodu')}</GlassFieldLabel>
                <GlassInputGroup className="w-full"><GlassInputGroupInput value={code} onValueChange={setCode} /><GlassInputGroupButton onClick={() => toast(code ? t('Voucher added', 'Kod eklendi') : t('Write the code first', 'Önce kodu yazın'))}>{t('Apply', 'Uygula')}</GlassInputGroupButton></GlassInputGroup>
              </GlassField>
              <GlassSlideToConfirm pendingLabel={t('Paying', 'Ödeniyor')} successLabel={t('Paid', 'Ödendi')} errorLabel={t('Not paid, slide to retry', 'Ödenmedi, yeniden kaydırın')} onConfirm={async () => { await wait(700); if (!tries.current++ && pay === 'card') { setFailed(true); throw new Error('no') } setTimeout(done, 700) }}>{t(`Slide to pay ${money(trip.price)}`, `${money(trip.price)} ödemek için kaydırın`)}</GlassSlideToConfirm>
              <GlassStepperPrevious>{t('Back', 'Geri')}</GlassStepperPrevious>
            </div>
          </GlassStepperPanel>
        </GlassStepper>
      </div>
      <GlassPanel className="flex flex-col gap-3 self-start p-4 max-lg:order-first" data-t="summary">
        <div className="flex gap-3"><GlassImage src={pic(trip.hue)} alt="" className="size-16 shrink-0 rounded-xl" /><div className="min-w-0"><p className="font-semibold">{trip.name}</p><p className="text-sm opacity-70">{trip.place.label}</p></div></div>
        <GlassDescriptionList variant="bare" size="sm"><GlassDescriptionItem label={t('Nights', 'Gece')}>{trip.nights}</GlassDescriptionItem><GlassDescriptionItem label={t('Travellers', 'Yolcu')}>2</GlassDescriptionItem><GlassDescriptionItem label={t('In all', 'Toplam')}><b>{money(trip.price)}</b></GlassDescriptionItem></GlassDescriptionList>
      </GlassPanel>
    </main>
  )
}

function Confirmed({ trip, back }: any) {
  return (
    <main id="main" className="mx-auto flex max-w-xl flex-col items-center gap-6 px-4 pt-8 pb-24 text-center">
      <GlassEmptyState kind="done" size="lg" title={<h1>{t('You are going!', 'Yola çıkıyorsunuz!')}</h1>} actions={<><GlassEmptyStateAction onClick={() => toast.success(t('Added to your calendar', 'Takviminize eklendi'))}>{t('Add to calendar', 'Takvime ekle')}</GlassEmptyStateAction><GlassEmptyStateAction variant="quiet" onClick={back}>{t('More trips', 'Diğer geziler')}</GlassEmptyStateAction></>}>{t('The tickets are in your inbox.', 'Biletler e-postanızda.')}</GlassEmptyState>
      <GlassPanel className="flex w-full flex-col items-center gap-4 p-6"><GlassQrCode value="https://example.com/b/NX-4821" label={t('QR code of your ticket', 'Biletinizin karekodu')} /><p className="text-sm">{t('Your booking is ', 'Rezervasyon numaranız ')}<GlassCopyButton variant="text" value="NX-4821" label={t('Copy', 'Kopyala')} copiedLabel={t('Copied', 'Kopyalandı')} errorLabel={t('Not copied', 'Kopyalanamadı')} />.</p></GlassPanel>
    </main>
  )
}

export default function Travel() {
  const [at, setAt] = useState<any>({ page: 'list' }), go = (page: string, trip = at.trip) => { setAt({ page, trip }); scrollTo(0, 0) }
  const links = [['trips', t('Trips', 'Geziler')], ['places', t('Places', 'Yerler')], ['guides', t('Guides', 'Rehberler')], ['help', t('Help', 'Yardım')]]
  return (
    <div className="min-h-dvh bg-[#f4f5f7] text-neutral-950 dark:bg-[#0c0d10] dark:text-white">
      <GlassBanner tone="blue" dismissible closeLabel={t('Close', 'Kapat')} action={<GlassBannerAction asChild><a href="#routes">{t('See them', 'Göz atın')}</a></GlassBannerAction>}>{t('Night trains to Batumi are back.', 'Batum gece trenleri geri döndü.')}</GlassBanner>
      <GlassNavbar skipLabel={t('Skip to content', 'İçeriğe geç')} className="top-14">
        <GlassNavbarBrand href="#"><I i={MapsIcon} /> Wayfare</GlassNavbarBrand>
        <GlassNavbarLinks aria-label={t('Main', 'Ana menü')} menuLabel={t('Menu', 'Menü')} closeLabel={t('Close', 'Kapat')}>{links.map(([v, l]) => <GlassNavbarLink key={v} href={'#' + v} current={v === 'trips'}>{l}</GlassNavbarLink>)}</GlassNavbarLinks>
        <GlassNavbarActions>
          <GlassNavbarAction className="px-0" aria-label={t('Dark or light', 'Koyu ya da açık')} onClick={() => { const e = document.documentElement; e.dataset.theme = e.dataset.theme === 'dark' ? 'light' : 'dark' }}><I i={Moon02Icon} /></GlassNavbarAction>
          <GlassNavbarAction variant="solid">{t('Sign in', 'Giriş yap')}</GlassNavbarAction>
        </GlassNavbarActions>
      </GlassNavbar>
      {at.page === 'list' && <Results open={(x: any) => go('trip', x)} />}
      {at.page === 'trip' && <Detail trip={at.trip} back={() => go('list')} book={() => go('book')} />}
      {at.page === 'book' && <Checkout trip={at.trip} back={() => go('trip')} done={() => go('done')} />}
      {at.page === 'done' && <Confirmed trip={at.trip} back={() => go('list')} />}
      <GlassToaster aria-label={t('Notifications', 'Bildirimler')} labels={{ less: t('Show less', 'Daha az'), clear: t('Clear', 'Temizle'), close: t('Close', 'Kapat') }} />
    </div>
  )
}
