import { useState } from 'react'
import { Everywhere, LaterTab } from './kit'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCarousel } from '@/components/liquid-glass/glass-carousel'
const T = { en: { title: 'Night of the Tides', description: 'Harbour Hall', details: [{ label: 'Date', value: '14 Feb' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }], b: 'Add to calendar' },
  de: { title: 'Weihnachtsoratorium', description: 'Konzerthaus am Gendarmenmarkt', details: [{ label: 'Datum', value: '14. Februar' }, { label: 'Einlass', value: '19:30' }, { label: 'Sitzplatz', value: 'C 12' }, { label: 'Platzkategorie', value: 'Parkett' }], b: 'Zum Kalender hinzufügen' },
  ka: { title: 'ზღვის მოქცევის ღამე', description: 'საკონცერტო დარბაზი', details: [{ label: 'თარიღი', value: '14 თებერვალი' }, { label: 'შესვლა', value: '19:30' }, { label: 'ადგილი', value: 'C 12' }, { label: 'სექტორი', value: 'პარტერი' }], b: 'კალენდარში დამატება' },
  ar: { title: 'ليلة المد والجزر', description: 'قاعة الميناء', details: [{ label: 'التاريخ', value: '١٤ فبراير' }, { label: 'الأبواب', value: '19:30' }, { label: 'المقعد', value: 'C 12' }], b: 'أضف إلى التقويم' } }
const L = () => { const l = document.documentElement.lang as keyof typeof T; return { t: T[l], labels: { de: { used: 'Entwertet', number: 'Ticketnummer', code: 'Code', expired: 'Abgelaufen', cancelled: 'Storniert' }, ka: { used: 'გამოყენებული', number: 'ნომერი', code: 'კოდი' }, ar: { used: 'مستخدمة' }, en: {} }[l] } }
const One = ({ c = '', i = 0 }) => { const { t, labels } = L(); return <GlassTicket title={t.title} description={t.description} details={t.details} labels={labels} code="https://harbourhall.example/t/48213" number="NT-48213" className={c} variant={i % 4 === 3 ? 'glass' : 'plain'} status={i === 5 ? 'used' : 'valid'}><GlassSoftButton>{t.b}</GlassSoftButton></GlassTicket> }
export const Places = () => <Everywhere of={(c, i) => <One key={i} c={c} i={i} />} />
export const Single = () => <One />
export const Later = () => <LaterTab><One /></LaterTab>
// My tickets: the wallet's list; the server says each is read at the gate, one is cancelled, one passed on to a friend is gone
export function Wallet() {
  const [all, setAll] = useState<any[] | null>(null)
  const load = () => { setAll(null); setTimeout(() => setAll([{ id: 'a', title: 'Ferry', when: new Date(Date.UTC(2027, 1, 14)), code: 'AAA', status: 'valid' }, { id: 'b', title: 'Match', when: null, code: null, number: 'X-1', status: 'valid' }, { id: 'c', title: 'Zoo', when: null, code: 'CCC', status: 'expired' }]), 300) }
  const set = (id: string, x: any) => setAll((l) => l!.map((t) => (t.id === id ? { ...t, ...x } : t)))
  return <div className="flex max-w-lg flex-col gap-4 p-4"><GlassButton onClick={load}>Load</GlassButton>{!all ? 'none' : all.map((t) => <GlassTicket key={t.id} title={t.title} details={t.when ? [{ label: 'Day', value: t.when.toLocaleDateString('en-GB', { timeZone: 'UTC' }) }] : []} code={t.code ?? undefined} number={t.number} status={t.status}>
    <GlassSoftButton onClick={() => set(t.id, { status: 'used' })}>Read {t.id}</GlassSoftButton><GlassSoftButton onClick={() => set(t.id, { code: 'NEW' + t.id, number: 'N-' + t.id, status: 'valid' })}>Renew {t.id}</GlassSoftButton></GlassTicket>)}</div>
}
