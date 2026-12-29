import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
const offers = ['20% off', 'Free delivery', 'Kostenlose Lieferung', 'Versandkostenfrei', 'Begrüßungsgeschenk', 'უფასო მიწოდება', 'მიწოდება უფასოდ', 'საჩუქარი', 'Бесплатная доставка', 'БЕСПЛАТНО', 'توصيل مجاني', 'مجاناً', '送料無料', '初回限定クーポン', 'ส่งฟรี', '무료배송', 'KOSTENLOS', 'GRATISVERSAND', 'WWWWWWWW', '€1.299,00', '1.299,00 €', '−20 %', '3 for 2', 'Doppelt punkten', 'Ilmainen toimitus', 'Δωρεάν αποστολή', 'मुफ़्त डिलीवरी', 'משלוח חינם', 'Gratisversand', 'Mmmmmmmm', 'Willkommen', 'Kostenlos']
const Set = ({ w }: { w: number }) => <div className="grid gap-3" style={{ width: w }}>{offers.map((o) => <GlassCoupon key={o} offer={o} title="Für die erste Bestellung" code="WILLKOMMEN15" expires="2030-01-31" applyLabel="Anwenden" onApply={() => {}} />)}</div>
export const C300 = () => <Set w={300} />
export const C358 = () => <Set w={358} />
export const C400 = () => <Set w={400} />
export const C440 = () => <Set w={440} />
export const C600 = () => <Set w={600} />
const f = ['Benutzerkonten', 'Zwei-Faktor-Authentifizierung', 'Speicherplatz', 'Prioritätsunterstützung', 'Datenschutzvereinbarung']
const mk = (n: number, ka?: boolean) => ({ plans: ['Einsteiger', 'Professionell', 'Unternehmen', 'Großunternehmen', 'Verwaltung'].slice(0, n).map((t, i) => ({ value: `p${i}`, title: ka ? ['დამწყები', 'პროფესიონალი', 'ორგანიზაცია', 'კორპორაცია', 'მთავრობა'][i] : t, price: i * 10, description: 'Für kleine Teams', features: ['a'], action: 'Auswählen' })), compare: [{ label: ka ? 'უსაფრთხოება' : 'Sicherheit' }, ...f.map((label, i) => ({ label: ka ? ['მომხმარებლები', 'ორფაქტორიანი ავთენტიფიკაცია', 'მეხსიერება', 'პრიორიტეტული მხარდაჭერა', 'შეთანხმება'][i] : label, values: Object.fromEntries(['p0', 'p1', 'p2', 'p3', 'p4'].map((p, k) => [p, i % 2 ? k > 1 : k > 1 ? (ka ? 'შეუზღუდავი' : 'Unbegrenzt') : '5 GB'])) }))] })
export const P3 = () => <GlassPricingTable aria-label="Preise" {...(mk(3) as any)} />
export const P4 = () => <GlassPricingTable aria-label="Preise" {...(mk(4) as any)} />
export const P5 = () => <GlassPricingTable aria-label="Preise" {...(mk(5) as any)} />
export const K4 = () => <GlassPricingTable aria-label="ფასები" {...(mk(4, true) as any)} />
