import { useState } from 'react'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
const L = ['en-US','de-DE','fr-FR','pt-BR','ar-EG','ar-SA','ar-AE','ar-MA','he-IL','fa-IR','ur-PK','hi-IN','th-TH','bn-BD','mr-IN','ja-JP','ka-GE','tr-TR','sv-SE','de-CH','ckb-IQ','ps-AF']
const F: any = { plain: {}, eur: { style: 'currency', currency: 'EUR' }, own: { style: 'currency', currency: 'ILS' }, sar: { style: 'currency', currency: 'SAR' }, code: { style: 'currency', currency: 'USD', currencyDisplay: 'code' }, name: { style: 'currency', currency: 'USD', currencyDisplay: 'name' }, acc: { style: 'currency', currency: 'USD', currencySign: 'accounting' }, pct: { style: 'percent', maximumFractionDigits: 1 }, compact: { notation: 'compact', maximumFractionDigits: 1 }, long: { notation: 'compact', compactDisplay: 'long' }, unit: { style: 'unit', unit: 'kilometer-per-hour' }, gb: { style: 'unit', unit: 'gigabyte' }, sign: { signDisplay: 'exceptZero' } }
const V: any = { a: 1234.5, b: -1234.5 }
export const All = () => {
  const [on, set] = useState(false); (window as any).go = set
  return <main className="p-2 text-sm">{L.flatMap((l) => Object.keys(F).flatMap((f) => Object.keys(V).map((v) => {
    const k = f === 'pct' ? 1 / 1000 : f === 'compact' || f === 'long' ? 1000 : 1, n = V[v] * k
    const t = new Intl.NumberFormat(l, { signDisplay: 'negative' as any, ...F[f] }).format(n)
    return <div key={l + f + v} data-row={`${l} ${f} ${v}`} className="flex gap-10"><bdi data-a="" className="whitespace-pre tabular-nums">{t}</bdi><bdi data-b=""><GlassCounter value={on ? n : n + 1 * k} locales={l} format={F[f]} /></bdi></div>
  })))}</main>
}
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
export const Signs = () => <main className="grid p-4">{['he-IL', 'ar-AE', 'ar-EG', 'en-US'].flatMap((l) => ['always', 'negative'].flatMap((signDisplay: any) => [1, -1].map((v) => { const format: any = { style: 'currency', currency: 'ILS', signDisplay }; return <div key={l + signDisplay + v} data-row={`${l} ${signDisplay} ${v}`}><bdi data-a="" className="whitespace-pre tabular-nums">{new Intl.NumberFormat(l, format).format(v * 55)}</bdi> <bdi data-b=""><GlassCounter value={v * 55} locales={l} format={format} /></bdi></div> })))}</main>
const T = ['20% הנחה', 'הנחה 20%', '₪55 לחודש', 'רק ₪55', '20–30 דקות', '10-20 דקות', '5° בחוץ', '5 מתוך 12', '5.2 GB מתוך 15 GB', '20% خصم', 'خصم 20%', 'من 5 إلى 10', '5 (חדש)', '(5) חדש', '+5 חדשים', '‎+5% השבוע', '1,234.50 ₪', '3/12 משימות', '5 א׳', '٢٠٪ خصم', '5★ דירוג', '#5 בדירוג', '−5 ימים', '10:30–11:00 בבוקר']
export const Texts = () => { const [on, set] = useState(false); (window as any).go = set; return <main className="grid gap-1 p-4">{T.map((t) => <div key={t} data-row={t} className="flex gap-10"><bdi data-a="" className="whitespace-pre tabular-nums">{t}</bdi><bdi data-b=""><GlassCounter value={on ? 2 : 1} text={on ? t : t.replace(/\d/, '7')} /></bdi></div>)}</main> }
export const Shop = () => { const [q, set] = useState(1); return <main className="grid max-w-md gap-6 p-4">
  <GlassShoppingCart locale="he-IL" currency="ILS" title="העגלה" countLabel={(x) => `${x} פריטים`} onQuantityChange={(_, x) => set(x)} onRemove={() => {}} onCheckout={() => {}} items={[{ id: 'a', title: 'ספל', quantity: q, price: 55 }]} adjustments={[{ label: 'הנחה', amount: -20 * q }]} />
  <div data-stat=""><GlassStat label="תזרים" value={-1234 * q} format={{ style: 'currency', currency: 'ILS' }} locale="he-IL" /></div>
  <div data-tick=""><GlassNumberTicker value={-1234 * q} format={{ style: 'currency', currency: 'ILS' }} locale="he-IL" /></div></main> }
