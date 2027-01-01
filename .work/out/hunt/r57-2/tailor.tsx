// A tailor: a cloth looked at through a lens, marks on a drawing of the coat, a voucher, a card, the page in four languages; the order is seen again in the account.
import { useEffect, useRef, useState } from 'react'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const T: Record<string, Record<string, string>> = {
  en: { cloths: 'Cloths', marks: 'Your coat', order: 'Order', add: 'Take this cloth', adding: 'Cutting a sample', added: 'Taken', not: 'Not taken', sold: 'Sold out', look: 'Look closer', first: 'Your first coat', apply: 'Apply', pay: 'Pay', card: 'Card', name: 'Name on the card', where: 'Where does it pinch?', miss: 'Mark the place first.', out: 'Sign out', orders: 'Your orders', send: 'Send the marks' },
  de: { cloths: 'Stoffe', marks: 'Ihr Mantel', order: 'Bestellung', add: 'Diesen Stoff nehmen', adding: 'Muster wird geschnitten', added: 'Genommen', not: 'Nicht genommen', sold: 'Ausverkauft', look: 'Genauer ansehen', first: 'Ihr erster Mantel', apply: 'Einlösen', pay: 'Bezahlen', card: 'Karte', name: 'Name auf der Karte', where: 'Wo drückt es?', miss: 'Bitte zuerst die Stelle markieren.', out: 'Abmelden', orders: 'Ihre Bestellungen', send: 'Markierung senden' },
  ar: { cloths: 'أقمشة', marks: 'معطفك', order: 'الطلب', add: 'خذ هذا القماش', adding: 'يُقص', added: 'تم', not: 'لم يتم', sold: 'نفد', look: 'انظر عن قرب', first: 'معطفك الأول', apply: 'تطبيق', pay: 'ادفع', card: 'بطاقة', name: 'الاسم على البطاقة', where: 'أين يضيق؟', miss: 'حدد المكان أولاً.', out: 'خروج', orders: 'طلباتك', send: 'أرسل' },
}
const weave = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 300 200"><defs><pattern id="p" width="8" height="8" patternUnits="userSpaceOnUse"><path fill="${a}" d="M0 0h8v8H0z"/><path fill="${b}" d="M0 0h4v4H0zm4 4h4v4H4z"/><path stroke="#fff" stroke-opacity=".35" stroke-width=".4" d="m0 8 8-8"/></pattern></defs><path fill="url(#p)" d="M0 0h300v200H0z"/><circle cx="210" cy="60" r="3" fill="#c33"/></svg>`)}`
type Cloth = { id: string; title: string; price: number | null; was?: number; src: string; weights: { id: string; name: string; more: number }[]; soldOut?: boolean }
const CLOTHS: Cloth[] = [
  { id: 'twill', title: 'Harris twill', price: 64, was: 80, src: weave('#566', '#89a'), weights: [{ id: 'l', name: '280 g', more: 0 }, { id: 'h', name: '420 g', more: 18.5 }] },
  { id: 'loden', title: 'Loden', price: 92.5, src: weave('#274', '#396'), weights: [{ id: 'l', name: '340 g', more: 0 }, { id: 'h', name: '520 g', more: 30 }] },
  { id: 'vicuna', title: 'Vicuña, hand woven in the mountains above Arequipa', price: null, src: weave('#a73', '#c95'), weights: [] },
  { id: 'camel', title: 'Camel hair', price: 140, src: weave('#b96', '#d8b080'), weights: [], soldOut: true },
]
const ACCOUNTS = [{ value: 'me', name: 'Ilse Brandt', email: 'ilse@example.com' }, { value: 'shop', name: 'Theatre wardrobe', email: 'wardrobe@stage.example' }]
const Coat = () => <svg role="img" aria-label="A coat from the front" viewBox="0 0 320 300" className="block w-full bg-[#eee6da] text-[#6b5a48]"><path d="M120 30 60 70 30 210l34 8 22-84v146h148V134l22 84 34-8-30-140-60-40-40 30zM160 60v220" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" /></svg>
const money = (n: number, l: string) => new Intl.NumberFormat(l, { style: 'currency', currency: 'EUR' }).format(n)
export function App() {
  const [lang, setLang] = useState('en'), t = T[lang], [user, setUser] = useState<string | null>('me'), [tab, setTab] = useState('cloths')
  const [got, setGot] = useState<{ id: string; weight?: string; price: number }[]>([]), [weight, setWeight] = useState<Record<string, string>>({ twill: 'l', loden: 'l' })
  const [close, setClose] = useState<string | null>(null), [drawing, setDrawing] = useState<Record<string, GlassDrawing | null>>({}), [off, setOff] = useState(false), [pay, setPay] = useState(false), [orders, setOrders] = useState<{ id: string; sum: number; drawing: GlassDrawing | null }[]>([]), [show, setShow] = useState(false)
  const fails = useRef(0), codes = useRef(0), pays = useRef(0)
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang])
  const sum = got.reduce((a, g) => a + g.price * 3, 0) * (off ? 0.8 : 1), who = user ?? 'nobody', [card, setCard] = useState<GlassCardValue>({})
  const cloth = CLOTHS.find((c) => c.id === close)
  return <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#101113] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#top">Brandt</GlassNavbarBrand><GlassNavbarActions>
      <GlassLanguageSwitcher variant="plain" display="code" align="end" languages={['en', 'de', { value: 'ar' }]} value={lang} onValueChange={(v) => { say('lang', v); setLang(v) }} />
      <GlassThemeSwitcher compact variant="plain" storageKey="tailor" />
      <GlassUserMenu variant="plain" user={ACCOUNTS.find((a) => a.value === user) ?? null}>{user ? <><GlassUserMenuAccounts accounts={ACCOUNTS} value={user} onValueChange={(v) => { say('account', v); setUser(v) }} /><GlassMenuSeparator /><GlassMenuItem onSelect={() => setShow(true)}>{t.orders}</GlassMenuItem><GlassMenuItem onSelect={() => { setUser(null); toast('Signed out') }}>{t.out}</GlassMenuItem></> : <GlassMenuItem onSelect={() => setUser('me')}>Sign in</GlassMenuItem>}</GlassUserMenu>
    </GlassNavbarActions></GlassNavbar>
    <main className="mx-auto flex max-w-4xl flex-col gap-6 px-4 pt-5 pb-20">
      <GlassTabs aria-label="Steps" value={tab} onValueChange={setTab} options={[{ value: 'cloths', label: t.cloths }, { value: 'marks', label: t.marks }, { value: 'order', label: t.order }]} />
      <div hidden={tab !== 'cloths'}><ul className="grid grid-cols-2 gap-3 md:grid-cols-4">{CLOTHS.map((c) => { const more = c.weights.find((x) => x.id === weight[c.id]); return <li key={c.id} className="flex"><GlassProductCard title={c.title} href={`#${c.id}`} media={<img src={c.src} alt="" />} price={c.price === null ? null : c.price + (more?.more ?? 0)} originalPrice={c.was} currency="EUR" soldOut={c.soldOut} soldOutLabel={t.sold} addLabel={t.add} pendingLabel={t.adding} successLabel={t.added} errorLabel={t.not}
        mediaAction={<GlassButton size="sm" iconOnly aria-label={`${t.look}: ${c.title}`} onClick={() => setClose(c.id)}>+</GlassButton>} onAdd={async () => { say('add', c.id); await wait(1000); if (c.id === 'loden' && fails.current++ < 1) { toast.error('The bale is being moved'); throw new Error('bale') } setGot((g) => [...g.filter((x) => x.id !== c.id), { id: c.id, weight: more?.id, price: (c.price ?? 200) + (more?.more ?? 0) }]) }}>
        {c.weights.length > 0 && <GlassChipGroup aria-label="Weight">{c.weights.map((x) => <GlassChip key={x.id} pressed={weight[c.id] === x.id} onPressedChange={() => setWeight((v) => ({ ...v, [c.id]: x.id }))}>{x.name}</GlassChip>)}</GlassChipGroup>}</GlassProductCard></li> })}</ul></div>
      <div hidden={tab !== 'marks'}><GlassForm className="max-w-md" onSubmit={async (v: any) => { say('marks', Object.keys(v), String(v.marks).slice(0, 22)); await wait(600); setTab('order') }}>
        <GlassField name="marks"><GlassFieldLabel>{t.where}</GlassFieldLabel><GlassDrawingCanvas required value={drawing[who] ?? null} onValueChange={(d) => { say('drawing', d?.strokes.length ?? null); setDrawing((x) => ({ ...x, [who]: d })) }} colors={[{ value: '#ff383c', label: 'Too tight' }, { value: '#0088ff', label: 'Too wide' }]}><Coat /></GlassDrawingCanvas><GlassFieldHint>{t.marks}</GlassFieldHint><GlassFieldError match="valueMissing">{t.miss}</GlassFieldError></GlassField>
        <GlassFormSubmit>{t.send}</GlassFormSubmit></GlassForm></div>
      {tab === 'order' && <div className="grid gap-5 md:grid-cols-2"><GlassPanel className="flex flex-col gap-3 p-5"><h2 className="text-[17px] leading-6 font-semibold">{t.order} <GlassBadge>{got.length}</GlassBadge></h2>{got.map((g) => <p key={g.id} className="flex justify-between"><span>{CLOTHS.find((c) => c.id === g.id)!.title}</span><span>{money(g.price * 3, lang)}</span></p>)}<GlassDrawingCanvas readOnly aria-label="Marks" value={drawing[who] ?? null} className="w-48"><Coat /></GlassDrawingCanvas><p data-sum className="text-2xl font-semibold">{money(sum, lang)}</p><GlassButton disabled={!got.length} onClick={() => setPay(true)}>{t.pay}</GlassButton></GlassPanel>
        <div className="flex flex-col gap-4"><GlassCoupon offer="20%" title={t.first} code="MANTEL20" expires="2027-01-31" applyLabel={t.apply} applied={off} onApply={async (c) => { say('code', c); await wait(700); return codes.current++ > 0 }} onAppliedChange={setOff} /><GlassCoupon offer={money(10, lang)} title="Winter" code="W10" expires="2026-12-31" applyLabel={t.apply} onApply={() => {}} /></div></div>}
    </main>
    <GlassDialog open={!!close} onOpenChange={(o) => !o && setClose(null)}><GlassDialogContent><GlassDialogTitle>{cloth?.title ?? '…'}</GlassDialogTitle>{cloth && <GlassMagnifier zoom={4} size="sm" className="aspect-[3/2]"><img src={cloth.src} alt={cloth.title} /></GlassMagnifier>}<GlassDialogFooter><GlassButton variant="soft" onClick={() => setClose(CLOTHS[(CLOTHS.findIndex((c) => c.id === close) + 1) % 4].id)}>Next cloth</GlassButton><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassSheet side="right" open={pay} onOpenChange={setPay}><GlassSheetContent><GlassSheetTitle>{t.pay}</GlassSheetTitle><GlassSheetBody><GlassForm className="flex flex-col gap-5" onSubmit={async (v: any) => { say('pay', v, card); await wait(900); if (pays.current++ < 1) return { card: 'The bank said no. Another card?' }; setOrders((o) => [...o, { id: `B-${o.length + 1}`, sum, drawing: drawing[who] ?? null }]); setGot([]); setPay(false); setTab('cloths'); toast.success('Ordered') }}>
      <GlassField name="holder"><GlassFieldLabel>{t.name}</GlassFieldLabel><GlassInput required className="w-full" autoComplete="cc-name" /><GlassFieldError match="valueMissing">Enter the name.</GlassFieldError></GlassField>
      <GlassField name="card"><GlassFieldLabel>{t.card}</GlassFieldLabel><GlassCardInput required className="w-full" value={card} onValueChange={(c, d) => { say('card', d); setCard(c) }} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
      <GlassFormMessage /><GlassFormSubmit pendingLabel="…">{`${t.pay} ${money(sum, lang)}`}</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={show} onOpenChange={setShow}><GlassDialogContent><GlassDialogTitle>{t.orders}</GlassDialogTitle><GlassDialogDescription>{orders.length ? '' : 'None yet.'}</GlassDialogDescription>{orders.map((o) => <div key={o.id} className="flex items-center gap-3"><GlassDrawingCanvas readOnly aria-label={o.id} value={o.drawing} className="w-24"><Coat /></GlassDrawingCanvas><span>{o.id}</span><span className="ms-auto">{money(o.sum, lang)}</span></div>)}<GlassDialogFooter><GlassDialogClose>OK</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
