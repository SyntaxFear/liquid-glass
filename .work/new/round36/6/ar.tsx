import { useState } from 'react'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
const W: any = { ar: ['ar-EG', 'EGP', 'منتجات', 'السلة', 'كوب', 'خصم'], he: ['he-IL', 'ILS', 'פריטים', 'עגלה', 'ספל', 'הנחה'], en: ['en-US', 'USD', 'items', 'Cart', 'Mug', 'Code'] }
export const Ar = () => { const [q, set] = useState(1); const [l, c, n, t, m, o] = W[document.documentElement.lang]; return <main className="p-4"><GlassShoppingCart locale={l} currency={c} className="max-w-sm" title={t} countLabel={(x) => `${x} ${n}`} onRemove={() => {}} onQuantityChange={(_, x) => set(x)} onCheckout={() => {}} items={[{ id: 'a', title: m, quantity: q, price: 1234.5, originalPrice: 1500 }]} adjustments={[{ label: o, amount: -20 * q }]} /></main> }
/** The same text at rest as plain text, and on the counter after a change: signs in the same places. */
const TEXTS = ['3 منتجات', '‏١٬٢٣٤٫٥٠ ج.م.‏', '‏1,234.50 ‏₪', '10:30 ص', 'منذ 5 دقائق', '12 פריטים', '$1,234.50', '-5 items', '٣٤', '؜-‏٢٠٫٠٠ ج.م.‏', '120 כ״ס', '3 件']
export const Texts = () => { const [on, set] = useState(false); (window as any).go = set; return <main className="grid gap-2 p-4 text-xl">{TEXTS.map((t, i) => <div key={i} className="flex gap-10"><bdi data-a="" className="whitespace-pre tabular-nums">{t}</bdi><bdi data-b=""><GlassCounter value={on ? 2 : 1} text={on ? t : t.replace(/[\d]/, '7')} /></bdi></div>)}<GlassNumberInput aria-label="n" locale="ar-EG" defaultValue={5} format={{ style: 'currency', currency: 'EGP' }} className="w-60" /></main> }
