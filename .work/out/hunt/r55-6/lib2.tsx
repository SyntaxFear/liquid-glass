'use client'
import { useEffect, useMemo, useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const WORDS = {
  en: { title: 'Town library', pin: 'Your PIN', wrong: 'Not that one', open: 'Unlocked', none: 'No card', home: 'My books', shelf: 'Shelf', pay: 'Pay', due: 'To bring back', read: 'Pages read', fine: 'You owe', last: 'Last year', leave: 'Leave', work: 'Work out', send: 'Pay it', hear: 'Evenings at the library', hearText: 'Every Thursday at seven, with tea.', phone: 'Your number', take: 'Take home', mark: 'Shelf mark' },
  de: { title: 'Stadtbibliothek', pin: 'Ihre Geheimzahl', wrong: 'Das ist sie nicht', open: 'Entsperrt', none: 'Ohne Karte', home: 'Meine Bücher', shelf: 'Regal', pay: 'Bezahlen', due: 'Zurückzubringen', read: 'Gelesene Seiten', fine: 'Mahngebühren', last: 'Voriges Jahr', leave: 'Abmelden', work: 'Ausrechnen', send: 'Jetzt bezahlen', hear: 'Abendveranstaltungen', hearText: 'Jeden Donnerstag um sieben, mit Tee.', phone: 'Ihre Telefonnummer', take: 'Ausleihen', mark: 'Signatur' },
  ka: { title: 'ქალაქის ბიბლიოთეკა', pin: 'თქვენი PIN', wrong: 'ეს არ არის', open: 'გაიხსნა', none: 'ბარათის გარეშე', home: 'ჩემი წიგნები', shelf: 'თარო', pay: 'გადახდა', due: 'დასაბრუნებელი', read: 'წაკითხული გვერდები', fine: 'ჯარიმა', last: 'გასული წელი', leave: 'გასვლა', work: 'გამოთვლა', send: 'გადაიხადეთ', hear: 'საღამოები ბიბლიოთეკაში', hearText: 'ყოველ ხუთშაბათს, შვიდ საათზე.', phone: 'თქვენი ნომერი', take: 'წაღება', mark: 'შიფრი' },
  ar: { title: 'مكتبة المدينة', pin: 'رقمك السري', wrong: 'ليس هذا', open: 'مفتوح', none: 'بلا بطاقة', home: 'كتبي', shelf: 'الرف', pay: 'الدفع', due: 'للإعادة', read: 'الصفحات المقروءة', fine: 'عليك', last: 'العام الماضي', leave: 'خروج', work: 'احسب', send: 'ادفع', hear: 'أمسيات المكتبة', hearText: 'كل خميس في السابعة.', phone: 'رقمك', take: 'خذه', mark: 'رمز الرف' },
}
type Lang = keyof typeof WORDS
const TITLES = ['The long river', 'Salt and bread', 'A house by the quay', 'Winter bees', 'Letters to a lighthouse', 'The glass mountain', 'How boats are built', 'Small lamps']
type Book = { id: number; title: string; mark: string; year: number }
const BOOKS: Book[] = Array.from({ length: 2400 }, (_, i) => ({ id: i, title: `${TITLES[i % 8]}${i > 7 ? `, volume ${Math.floor(i / 8) + 1}` : ''}`, mark: `${'ABCDEFGH'[i % 8]}${String(100 + (i % 900))}.${String(i % 97).padStart(2, '0')}`, year: 1950 + (i % 75) }))
const days = (year: number) => Array.from({ length: 365 }, (_, i) => ({ date: new Date(Date.UTC(year, 0, 1 + i)).toISOString().slice(0, 10), value: (i * 37 + year) % 11 > 5 ? ((i * 13) % 60) + 4 : 0 })).filter((d) => d.value)
let pays = 0
export const App = () => {
  const [lang, setLang] = useState<Lang>('en')
  const w = WORDS[lang]
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang])
  const [pin, setPin] = useState(''), [wrong, setWrong] = useState(false), [busy, setBusy] = useState(false), [inside, setInside] = useState(false)
  const [page, setPage] = useState<'home' | 'shelf' | 'pay'>('home')
  const [mine, setMine] = useState<Book[] | null>(null)
  const [year, setYear] = useState('2026')
  const [day, setDay] = useState<string | null>(null)
  const [fine, setFine] = useState(12.4)
  const [amount, setAmount] = useState('')
  const [phone, setPhone] = useState('+995')
  const [find, setFind] = useState('')
  const [list] = useState(createVirtualListController)
  const check = async (code: string) => { log('pin ' + code); setBusy(true); await wait(500); setBusy(false); if (code === '2580') { setInside(true); setMine(null); setTimeout(() => setMine(BOOKS.slice(0, 3)), 600) } else { setWrong(true); setPin('') } }
  const write = (v: string) => { setPin(v); setWrong(false) }
  const money = new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR' })
  const shown = useMemo(() => BOOKS.filter((b) => b.mark.replace('.', '').startsWith(find)), [find])
  useEffect(() => list.scrollTo(0, { align: 'start' }), [find, list])
  const pages = useMemo(() => days(+year), [year])
  return <div className="min-h-dvh pb-24">
    <GlassNavbar><GlassNavbarBrand href="#main">{w.title}</GlassNavbarBrand><GlassNavbarActions><GlassLanguageSwitcher variant="plain" display="code" languages={['en', 'de', 'ka', 'ar']} value={lang} onValueChange={(v) => { log('lang ' + v); setLang(v as Lang) }} align="end" />{inside && <GlassNavbarAction onClick={() => { setInside(false); setPin(''); setPage('home'); setAmount('') }}>{w.leave}</GlassNavbarAction>}</GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto w-full max-w-4xl space-y-6 p-4">
      {!inside ? <div className="mx-auto grid w-full max-w-72 justify-items-center gap-5 pt-6"><h1 className="text-xl font-semibold">{w.pin}</h1>
        <GlassOtpInput aria-label={w.pin} length={4} mask autoComplete="off" value={pin} onValueChange={write} onComplete={check} invalid={wrong} disabled={busy} />
        <p role="status" className="h-5 text-sm">{wrong ? w.wrong : ''}</p>
        <GlassNumberKeypad value={pin} onValueChange={write} maxLength={4} onComplete={check} disabled={busy} corner={<GlassDialog><GlassDialogTrigger render={<GlassSoftButton variant="bare" size="sm" />}>{w.none}</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{w.phone}</GlassDialogTitle><output className="block py-2 text-center text-2xl tabular-nums" dir="ltr">{phone || '–'}</output><GlassNumberKeypad type="phone" letters value={phone} onValueChange={setPhone} maxLength={12} className="w-full" /><GlassDialogFooter><GlassDialogClose>OK</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>} /></div>
      : <>
        <GlassTabs aria-label={w.title} value={page} onValueChange={(v) => { log('page ' + v); setPage(v) }} options={[{ value: 'home', label: w.home }, { value: 'shelf', label: w.shelf }, { value: 'pay', label: w.pay }]} />
        {page === 'home' && <GlassBentoGrid>
          <GlassBentoTile across={2} down={2} title={<h2>{w.due}</h2>} description={mine ? String(mine.length) : '…'}>{mine ? <ul className="space-y-1">{mine.map((b) => <li key={b.id} className="flex items-center justify-between gap-2"><span className="min-w-0 truncate">{b.title}</span><GlassSoftButton size="sm" aria-label={`Renew ${b.title}`} onClick={() => { setMine((m) => m!.filter((x) => x.id !== b.id)); toast(`${b.title}: back`, { action: { label: 'Undo', onAction: () => setMine((m) => [b, ...m!]) } }) }}>✓</GlassSoftButton></li>)}</ul> : <p>…</p>}</GlassBentoTile>
          <GlassBentoTile title={<h2>{w.fine}</h2>}><div className="flex h-full flex-col justify-end gap-2"><p className="text-3xl font-semibold tabular-nums">{money.format(fine)}</p>{fine > 0 && <GlassSoftButton onClick={() => setPage('pay')}>{w.pay}</GlassSoftButton>}</div></GlassBentoTile>
          <GlassBentoTile title={<h2>{w.hear}</h2>} description={w.hearText} media={<div className="absolute inset-0 bg-[#e9a15b]"><span className="absolute bottom-0 left-1/4 h-3/4 w-1/2 rounded-t-3xl bg-[#7d3a4a]" /></div>} />
          <GlassBentoTile across={4} title={<h2>{w.read}</h2>} description={day ? new Intl.DateTimeFormat(lang, { dateStyle: 'full', timeZone: 'UTC' }).format(new Date(day)) : year}><div className="space-y-3"><GlassTabs size="sm" aria-label="Year" value={year} onValueChange={setYear} options={[{ value: '2025', label: '2025' }, { value: '2026', label: '2026' }]} /><GlassHeatmapDays aria-label={`${w.read} ${year}`} tone="green" data={pages} from={`${year}-01-01`} to={`${year}-12-31`} missing={0} onActiveChange={(d) => { log('day ' + d); setDay(d) }} /></div></GlassBentoTile>
        </GlassBentoGrid>}
        {page === 'shelf' && <div className="space-y-4"><GlassField><GlassFieldLabel>{w.mark}</GlassFieldLabel><GlassMaskedInput mask="@###.##" uppercase value={find} onValueChange={(v, d) => { log(`mark ${v} ${d.text} ${d.complete}`); setFind(v) }} /></GlassField>
          <GlassVirtualList aria-label={w.shelf} items={shown} itemKey={(b) => b.id} estimatedSize={56} controller={list} className="h-[30rem]">{(b) => <GlassItem title={b.title} description={`${b.mark} · ${b.year}`} actions={<GlassSoftButton size="sm" disabled={mine?.some((m) => m.id === b.id)} onClick={() => { log('take ' + b.id); setMine((m) => [...(m ?? []), b]); toast.success(b.title) }}>{w.take}</GlassSoftButton>} />}</GlassVirtualList>
          {Array.from({ length: 12 }, (_, i) => <p key={i} className="leading-7">{w.hearText} {w.hearText} {w.hearText}</p>)}</div>}
        {page === 'pay' && <GlassForm className="mx-auto max-w-sm space-y-5" onSubmit={async (v: any) => { log('pay ' + JSON.stringify(v)); await wait(500); if (pays++ === 0) throw { bank: 'The bank did not answer.' }; setFine((f) => Math.max(0, Math.round((f - Number(amount)) * 100) / 100)); setAmount(''); setPage('home'); toast.success(money.format(Number(amount))) }}>
          <GlassPanel className="flex items-center justify-between gap-3 p-4"><output className="text-3xl font-semibold tabular-nums">{money.format(Number(amount))}</output><GlassPopover><GlassPopoverTrigger>{w.work}</GlassPopoverTrigger><GlassPopoverContent aria-label={w.work} align="end"><GlassCalculator size="sm" className="w-full" defaultValue={fine} onResult={(r, s) => { log(`${s} = ${r}`); setAmount(String(Math.max(0, Math.round(r * 100) / 100))) }} /></GlassPopoverContent></GlassPopover></GlassPanel>
          <GlassField name="amount"><GlassFieldLabel>{w.fine}: {money.format(fine)}</GlassFieldLabel><GlassNumberKeypad type="decimal" value={amount} onValueChange={setAmount} maxLength={3} required className="w-full" /><GlassFieldError /></GlassField>
          <GlassFormMessage /><GlassFormSubmit className="w-full">{w.send}</GlassFormSubmit></GlassForm>}
      </>}
    </main>
    <GlassBackToTop extended label={lang === 'de' ? 'Nach oben' : undefined} position="bottom-center" />
    <GlassToaster />
  </div>
}
