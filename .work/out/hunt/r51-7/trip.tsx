'use client'
import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMaskedInput, maskText } from '@/components/liquid-glass/glass-masked-input'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const HOUR = 3_600_000, MIN = 60_000
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
const pic = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${a}" d="M0 0h90v160H0z"/><path fill="${b}" d="M0 120 30 60l20 30 14-20 26 50v40H0z"/></svg>`)}`
const words: Record<string, any> = {
  en: { trips: 'Trips', mine: 'My tickets', book: 'Book', share: 'Share', marks: 'What guests say', pass: 'Passport', long: 'How long with a guide', pay: 'Pay', see: 'See the trip', none: 'No tickets yet', back: 'Trips', cancel: 'Cancel the ticket' },
  de: { trips: 'Reisen', mine: 'Meine Fahrkarten', book: 'Buchen', share: 'Teilen', marks: 'Was Gäste sagen', pass: 'Reisepassnummer', long: 'Wie lange mit Führung', pay: 'Bezahlen', see: 'Zur Reise', none: 'Noch keine Fahrkarten', back: 'Reisen', cancel: 'Fahrkarte stornieren' },
  ar: { trips: 'رحلات', mine: 'تذاكري', book: 'احجز', share: 'مشاركة', marks: 'ماذا يقول الضيوف', pass: 'رقم الجواز', long: 'كم مع المرشد', pay: 'ادفع', see: 'إلى الرحلة', none: 'لا تذاكر بعد', back: 'رحلات', cancel: 'إلغاء التذكرة' },
}
const trips = [
  { id: 'svaneti', name: 'Svaneti', colour: '#0f766e', marks: [8.4, 7.1, 9.2, 6.3, 5.2, 9.6] },
  { id: 'kazbegi', name: 'Kazbegi', colour: '#0a5fd6', marks: [6.1, 8.8, 7.0, 9.1, 8.2, 7.7] },
  { id: 'tusheti', name: 'Tusheti', colour: '#b45309', marks: [9.8, 4.1, 5.2, 9.3, 2.2, 9.1] },
]
const spokes = ['Quiet', 'Kitchen', 'Beds', 'Garden', 'Way there', 'Hosts']
const people0 = [
  { id: 'nino', name: 'Nino', stories: [{ id: 'svaneti', src: pic('#f6b38b', '#2f6f8f'), alt: 'Svaneti at dusk', caption: 'Svaneti', when: '2h' }, { id: 'kazbegi', src: pic('#24304f', '#ffd98a'), alt: 'Kazbegi at night', caption: 'Kazbegi', when: '1h' }] },
  { id: 'mateo', name: 'Mateo', stories: [{ id: 'tusheti', src: pic('#bfe0ea', '#5f8f5a'), alt: 'The road to Tusheti', caption: 'Tusheti', when: '5h' }] },
]
type Tick = { no: string; trip: string; pass: string; long: number; status: 'valid' | 'cancelled' }
let tries = 0
export const App = () => {
  const [lang, setLang] = useState('en')
  const [page, setPage] = useState<{ at: 'trips' | 'trip' | 'result' | 'mine'; id?: string }>({ at: 'trips' })
  const [tickets, setTickets] = useState<Tick[]>([])
  const [seen, setSeen] = useState<string[]>([])
  const [booking, setBooking] = useState(false)
  const [paid, setPaid] = useState<'pending' | 'done' | 'error'>('pending')
  const [stories, setStories] = useState(false)
  const t = words[lang]
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang])
  const go = (p: typeof page) => { setPage(p); window.scrollTo(0, 0) }
  const trip = trips.find((x) => x.id === page.id) ?? trips[0]
  const confirm = async (tick: Tick) => { setPaid('pending'); await wait(1200); if (tries++ === 0) setPaid('error'); else { setPaid('done'); setTickets((a) => [tick, ...a.filter((x) => x.no !== tick.no)]) } }
  const [last, setLast] = useState<Tick | null>(null)
  return (
    <>
      <GlassNavbar>
        <GlassNavbarBrand asChild><button type="button" onClick={() => go({ at: 'trips' })}>Wayfare</button></GlassNavbarBrand>
        <GlassNavbarLinks>
          <GlassNavbarLink asChild current={page.at !== 'mine'}><a href="#trips" onClick={(e) => { e.preventDefault(); go({ at: 'trips' }) }}>{t.trips}</a></GlassNavbarLink>
          <GlassNavbarLink asChild current={page.at === 'mine'}><a href="#mine" onClick={(e) => { e.preventDefault(); go({ at: 'mine' }) }}>{t.mine}</a></GlassNavbarLink>
        </GlassNavbarLinks>
        <GlassNavbarActions><GlassLanguageSwitcher variant="plain" size="sm" align="end" display="code" languages={['en', 'de', 'ar']} value={lang} onValueChange={(v) => { log('lang ' + v); setLang(v) }} /></GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto max-w-4xl px-4 pb-24">
        {page.at === 'trips' && <>
          <GlassPageHeader title={t.trips} description="Walks in the Caucasus." className="top-20" />
          <GlassStoryViewer open={stories} onOpenChange={(o) => { log('stories ' + o); setStories(o) }} people={people0.map((p) => ({ ...p, stories: p.stories.map((s) => ({ ...s, seen: seen.includes(p.id + s.id) })) }))} onSeen={(s, p) => setSeen((a) => [...a, p.id + s.id])}
            actions={(_p, s) => <GlassSoftButton size="lg" onClick={() => { setStories(false); go({ at: 'trip', id: s.id }) }}>{t.see}</GlassSoftButton>} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">{trips.map((x) => <li key={x.id}><button type="button" onClick={() => go({ at: 'trip', id: x.id })} className="flex h-40 w-full items-end rounded-2xl p-4 text-white" style={{ background: x.colour }}>{x.name}</button></li>)}</ul>
        </>}
        {page.at === 'trip' && <Trip key={trip.id} trip={trip} t={t} lang={lang} back={() => go({ at: 'trips' })} book={() => setBooking(true)} />}
        {page.at === 'result' && last && <GlassResultPage autoFocus kind={paid} title={paid === 'pending' ? 'Waiting for your bank' : paid === 'error' ? 'Your card was refused' : `You are going to ${trip.name}`}
          details={<GlassDescriptionList><GlassDescriptionItem label="Booking" copy>{last.no}</GlassDescriptionItem><GlassDescriptionItem label="Paid">{paid === 'done' ? '€ 412.00' : null}</GlassDescriptionItem></GlassDescriptionList>}
          actions={paid === 'pending' ? undefined : paid === 'error' ? <><GlassResultPageAction onClick={() => void confirm(last)}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => { go({ at: 'trip', id: last.trip }); setBooking(true) }}>Change the booking</GlassResultPageAction></> : <GlassResultPageAction onClick={() => go({ at: 'mine' })}>{t.mine}</GlassResultPageAction>}>
          {paid === 'pending' ? 'This takes a few seconds.' : paid === 'error' ? 'Nothing was paid.' : 'Your ticket is ready.'}</GlassResultPage>}
        {page.at === 'mine' && <Mine t={t} tickets={tickets} set={setTickets} />}
      </main>
      <GlassDialog open={booking} onOpenChange={(o) => { log('booking ' + o); setBooking(o) }}>
        <GlassDialogContent>
          <GlassDialogTitle>{t.book}: {trip.name}</GlassDialogTitle>
          <GlassForm onSubmit={async (v: any) => { log('send ' + JSON.stringify(v)); await wait(600); if (v.pass === 'AB1234567') return { pass: 'This passport has run out.' }; const tick: Tick = { no: 'WF-' + v.pass.slice(-4), trip: trip.id, pass: v.pass, long: +v.long, status: 'valid' }; setLast(tick); setBooking(false); go({ at: 'result', id: trip.id }); void confirm(tick) }}>
            <GlassField name="pass"><GlassFieldLabel>{t.pass}</GlassFieldLabel><GlassMaskedInput mask="@@ #######" uppercase required className="w-full" defaultValue={last?.trip === trip.id ? last.pass : undefined} /><GlassFieldError match="valueMissing">Enter it.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
            <GlassField name="long"><GlassFieldLabel>{t.long}</GlassFieldLabel><GlassDurationPicker required step={15} min={30 * MIN} max={8 * HOUR} defaultValue={last?.trip === trip.id ? last.long : undefined} className="w-full" /><GlassFieldHint>Half an hour to eight hours.</GlassFieldHint><GlassFieldError match="valueMissing">Say how long.</GlassFieldError></GlassField>
            <div className="flex items-center justify-end gap-3"><GlassFormMessage /><GlassDialogClose>Not now</GlassDialogClose><GlassFormSubmit>{t.pay}</GlassFormSubmit></div>
          </GlassForm>
        </GlassDialogContent>
      </GlassDialog>
      <GlassToaster />
    </>
  )
}
const Trip = ({ trip, t, lang, back, book }: any) => {
  const [rows, setRows] = useState<any[] | null>(null)
  const [beside, setBeside] = useState<string | null>(null)
  const [active, setActive] = useState<number | null>(null)
  useEffect(() => { const id = setTimeout(() => setRows(spokes.map((of, i) => ({ of, ...Object.fromEntries(trips.map((x) => [x.id, x.marks[i]])) }))), 700); return () => clearTimeout(id) }, [])
  const files = [{ name: `${trip.name}.svg`, src: pic('#f6b38b', '#2f6f8f'), size: 2000 }, { name: 'Packing.txt', size: 60, src: `data:text/plain,${encodeURIComponent('Boots\nRain coat\nBread')}` }, { name: 'Costs.csv', size: 60, src: `data:text/csv,${encodeURIComponent('What,Lari\nBus,40\nHorse,60')}` }]
  return <>
    <GlassPageHeader className="top-20" title={trip.name} description="Six days on foot." back={<GlassPageHeaderBack asChild><button type="button" onClick={back}>{t.back}</button></GlassPageHeaderBack>}
      actions={<><Share title={trip.name} url={`/trips/${trip.id}`} label={t.share} /><GlassSoftButton size="lg" variant="solid" onClick={book}>{t.book}</GlassSoftButton></>}>
      <GlassChipGroup aria-label="Beside">{trips.filter((x) => x.id !== trip.id).map((x) => <GlassChip key={x.id} pressed={beside === x.id} onPressedChange={(on: boolean) => setBeside(on ? x.id : null)}>{x.name}</GlassChip>)}</GlassChipGroup>
    </GlassPageHeader>
    <h2 className="mt-4 mb-3 text-[17px] font-semibold">{t.marks}</h2>
    <GlassRadarChart aria-label={t.marks} data={rows ?? []} x="of" xLabel="Mark for" max={10} empty={rows ? undefined : 'Loading'} active={active} onActiveChange={(a) => { log('radar ' + a); setActive(a) }} series={[{ key: trip.id, label: trip.name }, ...(beside ? [{ key: beside, label: trips.find((x) => x.id === beside)!.name }] : [])]} />
    <p data-read="">{active != null && rows ? `${rows[active].of}: ${rows[active][trip.id]}` : 'Nothing read'}</p>
    <GlassQuickLook files={files}><div className="my-6 flex flex-wrap gap-2">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook>
    <GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="The guide" className="h-[30rem]" locale={lang} />
    <div className="h-96" />
  </>
}
const Share = ({ title, url, label, children }: any) => <GlassShareSheet onOpenChange={(o) => log('share ' + o)}><GlassShareSheetTrigger asChild><GlassSoftButton size="lg">{label}</GlassSoftButton></GlassShareSheetTrigger>
  <GlassShareSheetContent title={title} url={url}><GlassShareSheetRow label="People">{['Ana Beridze', 'Kwame Mensah', 'Omar Haddad'].map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" onSelect={async () => { await wait(900); if (n[0] === 'O') throw new Error('no'); toast.success(`Sent to ${n}`) }} />)}</GlassShareSheetRow>
    <GlassShareSheetActions><GlassShareSheetCopy />{children}</GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
const Mine = ({ t, tickets, set }: any) => {
  const [sort, setSort] = useState<string | null>('new'); const [ask, setAsk] = useState<Tick | null>(null)
  const shown = sort === 'old' ? [...tickets].reverse() : tickets
  const turn = (no: string, status: string) => set((a: Tick[]) => a.map((x) => (x.no === no ? { ...x, status } : x)))
  return <>
    <GlassPageHeader className="top-20" title={t.mine} actions={<GlassSelect label="Order" value={sort} onValueChange={setSort} options={[{ value: 'new', label: 'Newest' }, { value: 'old', label: 'Oldest' }]} />} />
    {!shown.length && <p data-none="">{t.none}</p>}
    <div className="mt-4 grid gap-5">{shown.map((x: Tick) => <GlassTicket key={x.no} status={x.status} title={trips.find((y) => y.id === x.trip)!.name} description="With a guide" code={`https://wayfare.example/t/${x.no}`} number={x.no} details={[{ label: 'Passport', value: maskText('@@ #######', x.pass) }, { label: 'Guide', value: `${x.long / HOUR} h` }]}>
      <div className="flex flex-wrap gap-2"><Share title={`Ticket ${x.no}`} url={`/t/${x.no}`} label={t.share}><GlassShareSheetAction label="Save for later" onSelect={() => toast('Saved')} /></Share>{x.status === 'valid' && <GlassSoftButton size="lg" onClick={() => setAsk(x)}>{t.cancel}</GlassSoftButton>}</div></GlassTicket>)}</div>
    <GlassDialog alert open={!!ask} onOpenChange={(o) => { if (!o) setAsk(null) }}><GlassDialogContent><GlassDialogTitle>Cancel it?</GlassDialogTitle><GlassDialogDescription>The code stops working.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="destructive" onClick={() => { const no = ask!.no; turn(no, 'cancelled'); toast('Cancelled', { action: { label: 'Undo', onAction: () => turn(no, 'valid') } }) }}>Cancel ticket</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </>
}
