import { useState, type ReactNode } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const L = () => document.documentElement.lang
const W: Record<string, [string, string, string]> = {
  // en: [de, ka, ar]
  'Order': ['Bestellnummer', 'შეკვეთის ნომერი', 'رقم الطلب'],
  'Date': ['Rechnungsdatum', 'თარიღი', 'التاريخ'],
  'Delivery': ['Versandkostenpauschale', 'მიწოდების ღირებულება', 'رسوم التوصيل'],
  'Free': ['Kostenlos', 'უფასო', 'مجاني'],
  'Subtotal': ['Zwischensumme', 'ჯამი ფასდაკლებამდე', 'المجموع الفرعي'],
  'Total': ['Gesamtbetrag', 'სულ გადასახდელი', 'الإجمالي'],
  'Card': ['Kreditkartenzahlung', 'საბანკო ბარათით', 'بطاقة ائتمان'],
  'Mug': ['Emaille-Kaffeebecher Meeresrauschen', 'მომინანქრებული ფინჯანი', 'كوب من المينا'],
  'Lamp': ['Schreibtischleuchte', 'საკითხავი სანათი', 'مصباح للقراءة'],
  'Thanks': ['Vielen Dank! Rückgabe innerhalb von 30 Tagen möglich.', 'გმადლობთ! დაბრუნება შესაძლებელია 30 დღის განმავლობაში.', 'شكرا لك. يمكن الإرجاع خلال ثلاثين يوما.'],
  'Humidity': ['Luftfeuchtigkeit', 'ჰაერის ტენიანობა', 'رطوبة الهواء'],
  'High': ['Überdurchschnittlich', 'საშუალოზე მაღალი', 'مرتفع جدا'],
  'Budget': ['Haushaltsbudget', 'ოჯახის ბიუჯეტი', 'الميزانية'],
  'Salary': ['Gehaltsabrechnung', 'ხელფასი', 'الراتب'],
  'Rent': ['Wohnungsmiete', 'ბინის ქირა', 'الإيجار'],
  'Food': ['Lebensmittel', 'სურსათი', 'الطعام'],
  'Savings': ['Rücklagen', 'დანაზოგი', 'المدخرات'],
  'Email': ['Mit E-Mail-Adresse fortfahren', 'ელფოსტით გაგრძელება', 'المتابعة بالبريد'],
  'Passkey': ['Mit Passkey fortfahren', 'წვდომის გასაღებით გაგრძელება', 'المتابعة بمفتاح المرور'],
  'Last': ['Zuletzt verwendet', 'ბოლოს გამოყენებული', 'آخر استخدام'],
  'Failed': ['Die Anmeldung ist fehlgeschlagen. Bitte erneut versuchen.', 'შესვლა ვერ მოხერხდა. სცადეთ თავიდან.', 'لم ينجح ذلك. حاول مرة أخرى.'],
  'Scan': ['Barcode scannen', 'კოდის სკანირება', 'مسح الرمز'],
  'About': ['Die Kamera startet erst nach dem Drücken.', 'კამერა დაჭერის შემდეგ ჩაირთვება.', 'تبدأ الكاميرا عند الضغط.'],
  'Start': ['Kamera einschalten', 'კამერის ჩართვა', 'تشغيل الكاميرا'],
  'Type': ['Artikelnummer eingeben', 'შეიყვანეთ კოდი', 'اكتب الرمز'],
  'Use': ['Übernehmen', 'გამოყენება', 'استخدام'],
  'Plan': ['Baugenehmigungsverfahren', 'ნახაზების მომზადება', 'الرسومات'],
  'Roof': ['Dachdeckerarbeiten', 'სახურავის სამუშაოები', 'السقف'],
  'Move': ['Einzug', 'გადასვლა', 'الانتقال'],
  'Download': ['Rechnung herunterladen', 'ანგარიშის ჩამოტვირთვა', 'تنزيل الفاتورة'],
  'Done': ['Heruntergeladen', 'ჩამოტვირთულია', 'تم التنزيل'],
  'Pending': ['Wird vorbereitet', 'მზადდება', 'جار التحضير'],
  'Linear': ['Geradlinig', 'წრფივი', 'خطي'],
  'Radial': ['Kreisförmig', 'რადიალური', 'دائري'],
  'Conic': ['Kegelförmig', 'კონუსური', 'مخروطي'],
  'System': ['Systemeinstellung', 'სისტემური', 'النظام'],
  'Light': ['Hell', 'ღია', 'فاتح'],
  'Dark': ['Dunkel', 'მუქი', 'داكن'],
  'City': ['Frankfurt am Main', 'თბილისი, საქართველო', 'القاهرة'],
  'Settings': ['Benachrichtigungseinstellungen', 'შეტყობინებების პარამეტრები', 'الإعدادات'],
  'Word': ['Schadenfreude ist die Freude über das Missgeschick anderer.', 'სიტყვის მნიშვნელობა ლექსიკონში', 'معنى الكلمة في القاموس'],
}
const t = (k: string) => { const i = ['de', 'ka', 'ar'].indexOf(L()); return i < 0 ? k : W[k][i] }
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 12 8"><path fill="#f6b38b" d="M0 0h12v8H0z"/><path fill="#2f6f8f" d="M0 5h12v3H0z"/><circle cx="8" cy="3" r="1.4" fill="#fff1c9"/><path fill="#6b2d5c" d="m0 5 3-3 2 2 2-1 5 2z"/></svg>')}`

const E: Record<string, () => ReactNode> = {
  Flip: () => <GlassFlipClock seconds label={t('City')} />,
  FlipW: () => <GlassFlipClock seconds className="w-full" label={t('City')} />,
  Receipt: () => <GlassReceipt title={t('Mug')} description={t('City')} currency="EUR" details={[{ label: t('Order'), value: 'NP-20417-2026-DE', copy: true }, { label: t('Date'), value: '28.12.2026, 14:05' }]} items={[{ id: 'a', title: t('Mug'), description: t('Lamp'), price: 1249.9, quantity: 2 }, { id: 'b', title: t('Lamp'), price: 89.5 }]} adjustments={[{ label: t('Delivery'), amount: t('Free') }]} payments={[{ label: t('Card'), amount: 2589.3 }]} code="https://x.example/r/1" labels={{ subtotal: t('Subtotal'), total: t('Total') }}>{t('Thanks')}</GlassReceipt>,
  ReceiptW: () => <GlassReceipt variant="bare" className="w-full" title={t('Mug')} currency="EUR" details={[{ label: t('Order'), value: 'NP-20417-2026-DE', copy: true }]} items={[{ id: 'a', title: t('Mug'), price: 1249.9, quantity: 2 }]} adjustments={[{ label: t('Delivery'), amount: t('Free') }]} labels={{ subtotal: t('Subtotal'), total: t('Total') }} />,
  Gauge: () => <GlassGauge label={t('Humidity')} value={72} showRange format={{ style: 'percent' }} zones={[{ from: 0, label: t('Light') }, { from: 60, label: t('High'), tone: 'orange' }]} />,
  GaugeW: () => <GlassGauge className="w-full" size="lg" label={t('Humidity')} value={12480} max={20000} showRange zones={[{ from: 0, label: t('Light') }, { from: 9000, label: t('High'), tone: 'orange' }]} />,
  Quick: () => <GlassQuickLook files={[{ name: t('Settings') + '.svg', size: 2480000, src: pic, thumbnail: pic }, { name: t('Word') + '.txt', size: 312, src: `data:text/plain,${encodeURIComponent(t('Thanks'))}` }]}><div className="flex flex-wrap gap-2"><GlassQuickLookItem index={0} /><GlassQuickLookItem index={1} /></div></GlassQuickLook>,
  Sankey: () => <GlassSankeyChart aria-label="x" format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} data={[{ from: t('Salary'), to: t('Budget'), value: 3200 }, { from: t('Budget'), to: t('Rent'), value: 1750 }, { from: t('Budget'), to: t('Food'), value: 780 }, { from: t('Budget'), to: t('Savings'), value: 670 }]} />,
  Sign: () => <GlassSignInButtons last="email" lastLabel={t('Last')} error={t('Failed')}><GlassSignInButton value="email" icon={<Glyph name="search" />}>{t('Email')}</GlassSignInButton><GlassSignInButton value="passkey" icon={<Glyph name="search" />}>{t('Passkey')}</GlassSignInButton></GlassSignInButtons>,
  SignW: () => <GlassSignInButtons variant="glass" layout="row" last="email" lastLabel={t('Last')}><GlassSignInButton value="email" icon={<Glyph name="search" />}>{t('Email')}</GlassSignInButton><GlassSignInButton value="passkey" icon={<Glyph name="search" />}>{t('Passkey')}</GlassSignInButton></GlassSignInButtons>,
  Scan: () => <GlassBarcodeScanner labels={{ title: t('Scan'), about: t('About'), start: t('Start'), type: t('Type'), use: t('Use') }} />,
  Gantt: () => <GlassGanttChart now="2026-10-16" defaultTasks={[{ value: 'a', label: t('Plan'), start: '2026-10-05', end: '2026-10-09', progress: 100, description: t('City') }, { value: 'b', label: t('Roof'), start: '2026-10-12', end: '2026-10-21', progress: 60, after: 'a' }, { value: 'c', label: t('Move'), start: '2026-10-26', milestone: true, after: 'b' }]} />,
  Down: () => <GlassDownloadButton label={t('Download')} pendingLabel={t('Pending')} successLabel={t('Done')} onDownload={() => new Promise((r) => setTimeout(() => r(new Blob(['x'])), 1500))} />,
  DownW: () => <GlassDownloadButton className="w-full" variant="soft" label={t('Download')} pendingLabel={t('Pending')} successLabel={t('Done')} onDownload={() => new Promise((r) => setTimeout(() => r(new Blob(['x'])), 1500))} />,
  Mag: () => <GlassMagnifier zoom={2.5} rest={{ x: 70, y: 40 }} className="aspect-[3/2]"><img src={pic} alt="A bay" /></GlassMagnifier>,
  Grad: () => <GlassGradientPicker typeNames={{ linear: t('Linear'), radial: t('Radial'), conic: t('Conic') }} presets={['linear-gradient(90deg, #ff2d55, #6155f5)']} />,
  GradW: () => <GlassGradientPicker className="w-full" typeNames={{ linear: t('Linear'), radial: t('Radial'), conic: t('Conic') }} />,
  GradP: () => <GlassGradientPanel typeNames={{ linear: t('Linear'), radial: t('Radial'), conic: t('Conic') }} />,
  Theme: () => <GlassThemeSwitcher storageKey={null} target="#none" showLabel labels={{ system: t('System'), light: t('Light'), dark: t('Dark') }} />,
  ThemeW: () => <GlassThemeSwitcher storageKey={null} target="#none" className="w-full" />,
  Clock: () => <GlassAnalogClock seconds label={t('City')} />,
  ClockW: () => <GlassAnalogClock seconds className="w-full" label={t('City')} />,
  Card: () => <GlassFlipCard aria-label="x" className="h-56 w-full p-5" front={<p className="text-[17px] font-semibold">{t('Settings')}</p>} back={<p>{t('Word')}</p>} />,
  CardO: () => <GlassFlipCard aria-label="x" className="size-60 p-5" front={<p>{t('Settings')}</p>} back={<p>{t('Word')}</p>} />,
}
const q = () => new URLSearchParams(location.search)
const kinds = () => q().get('kinds')!.split(',')
const Tabs = ({ children }: { children: ReactNode }) => { const [v, s] = useState('a'); return <div className="flex w-full flex-col gap-3"><GlassTabs aria-label="t" value={v} onValueChange={s} options={[{ value: 'a', label: 'First' }, { value: 'b', label: 'Later' }]} />{v === 'b' && children}</div> }
const Box = ({ n, children, className = '' }: { n: string; children: ReactNode; className?: string }) => <section data-box={n} className={className}><p className="text-xs text-red-600">{n}</p>{children}</section>
/** The ordinary places, one under another. */
export const Places = () => <main className="flex flex-col gap-8 p-4">{kinds().map((k) => { const X = E[k]; return <div key={k} data-kind={k} className="flex flex-col gap-6">
  <Box n={k + ' header'}><header className="flex w-full items-center justify-between gap-3"><strong>Harbour</strong><X /></header></Box>
  <Box n={k + ' row'}><div className="flex items-center gap-3"><div className="min-w-0 flex-1 truncate">{t("Settings")}</div><X /></div></Box>
  <Box n={k + ' grid2'}><div className="grid grid-cols-2 gap-4"><X /><X /></div></Box>
  <Box n={k + ' grid3'}><div className="grid grid-cols-3 gap-4"><X /><X /><X /></div></Box>
  <Box n={k + ' side'}><div className="flex gap-4"><aside className="w-[280px] shrink-0"><GlassPanel className="p-4"><X /></GlassPanel></aside><p className="min-w-0 flex-1">text</p></div></Box>
  <Box n={k + ' photo'}><div className="rounded-3xl bg-cover p-6" style={{ backgroundImage: `url("${pic}")` }}><X /></div></Box>
</div> })}</main>
export const Over = () => { const [d, sd] = useState(false); return <main className="flex min-h-screen flex-col gap-8 p-4">{kinds().map((k) => { const X = E[k]; return <div key={k} className="flex flex-col gap-4">
  <GlassDialog><GlassDialogTrigger asChild><GlassButton>dialog {k}</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{t('Settings')}</GlassDialogTitle><div data-in=""><X /></div></GlassDialogContent></GlassDialog>
  <GlassSheet><GlassSheetTrigger asChild><GlassButton>sheet {k}</GlassButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>{t('Settings')}</GlassSheetTitle><div data-in=""><X /></div></GlassSheetContent></GlassSheet>
  <Tabs><div data-tab=""><X /></div></Tabs></div> })}</main> }
export const Corner = () => <main className="flex h-screen flex-col justify-end"><div className="flex justify-end p-1">{kinds().map((k) => { const X = E[k]; return <div key={k}><X /></div> })}</div></main>
