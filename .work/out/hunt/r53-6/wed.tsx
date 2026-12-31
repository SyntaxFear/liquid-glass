// A paper shop for weddings: set an invitation in a font, draw a monogram on its back, fetch a proof, put it in the cart, pay by card.
import { useMemo, useState } from 'react'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassDrawingCanvas, drawingToSvg, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const FONTS = [{ family: 'Georgia', category: 'Serif' }, { family: 'Times New Roman', category: 'Serif' }, { family: 'Lato Late', category: 'Sans' }, { family: 'Broken One', category: 'Sans' }, { family: 'Courier New', category: 'Mono' }, ...Array.from({ length: 30 }, (_, i) => ({ family: `Script ${i + 1}`, category: 'Hand' }))]
let proof = 0, pays = 0
export function App() {
  const [me, setMe] = useState<any>({ name: 'Ana Beridze', email: 'ana@example.com' })
  const [tab, setTab] = useState('front')
  const [names, setNames] = useState('Ana & Luka'), [font, setFont] = useState<string | null>('Georgia'), [mono, setMono] = useState<GlassDrawing | null>(null)
  const [flipped, setFlipped] = useState(false), [draw, setDraw] = useState(false), [draft, setDraft] = useState<GlassDrawing | null>(null)
  const [cart, setCart] = useState(false), [items, setItems] = useState<GlassShoppingCartItem[]>([]), [pay, setPay] = useState(false), [paid, setPaid] = useState(false)
  const [votes, setVotes] = useState([4, 7, 2]), [vote, setVote] = useState<string | null>(null)
  const svg = useMemo(() => mono?.strokes.length ? 'data:image/svg+xml,' + encodeURIComponent(drawingToSvg(mono)) : '', [mono])
  const total = items.reduce((a, i) => a + (i.price ?? 0) * (i.quantity ?? 1), 0)
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-5 p-4 text-neutral-900 dark:text-white">
      <GlassNavbar><GlassNavbarBrand href="#">Paper & Ring</GlassNavbarBrand><GlassNavbarActions><GlassThemeSwitcher compact variant="plain" onValueChange={(v) => say('theme ' + v)} /><GlassSoftButton onClick={() => setCart(true)}>Cart {items.length}</GlassSoftButton>
        <GlassUserMenu variant="plain" user={me}>{me ? <><GlassMenuItem onSelect={() => setCart(true)}>Your cart</GlassMenuItem><GlassMenuItem onSelect={() => setDraw(true)}>Your monogram</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem onSelect={() => setMe(null)}>Sign out</GlassMenuItem></> : <GlassMenuItem onSelect={async () => { await wait(300); setMe({ name: 'Luka Meladze', email: 'luka@example.com', status: 'online' }) }}>Sign in</GlassMenuItem>}</GlassUserMenu></GlassNavbarActions></GlassNavbar>
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
        <GlassPanel className="flex flex-col gap-4 p-5">
          <GlassField><GlassFieldLabel>Names</GlassFieldLabel><GlassInput className="w-full" value={names} onValueChange={setNames} /></GlassField>
          <GlassField><GlassFieldLabel>Font</GlassFieldLabel><GlassFontPicker className="w-full" fonts={FONTS} suggested={['Courier New', 'Georgia']} value={font} onValueChange={(f) => { say('font ' + f); setFont(f) }} loadFont={async (f) => { say('load ' + f); await wait(400); if (f === 'Broken One') throw new Error('no font') }} /></GlassField>
          <div className="flex flex-wrap gap-2"><GlassSoftButton onClick={() => { setDraft(mono); setDraw(true) }}>{mono ? 'Change the monogram' : 'Draw a monogram'}</GlassSoftButton>
            <GlassDownloadButton variant="soft" filename="proof.svg" label="Proof" resetAfter={2500} onDownloaded={() => say('downloaded')} onDownloadError={(e) => say('download failed ' + (e as Error).message)} onDownload={async ({ signal, progress }) => { proof++; for (let i = 1; i <= 8; i++) { await wait(120); if (signal.aborted) { say('stopped'); return } progress(i / 8); if (proof === 1 && i === 5) throw new Error('press') } return new Blob([drawingToSvg(mono)]) }} /></div>
          <GlassButton size="lg" onClick={() => { setItems((a) => a.some((i) => i.id === 'inv' + font) ? a.map((i) => i.id === 'inv' + font ? { ...i, quantity: (i.quantity ?? 1) + 10 } : i) : [...a, { id: 'inv' + font, title: `Invitation in ${font ?? 'our font'}`, description: names, price: 1.8, quantity: 40, min: 10, max: 60, media: svg ? <img src={svg} alt="" className="size-full object-contain" /> : undefined }]); setPaid(false); setCart(true) }}>Put it in the cart</GlassButton>
        </GlassPanel>
        <div className="flex flex-col items-center gap-4">
          <GlassTabs aria-label="Side" size="sm" value={flipped ? 'back' : 'front'} onValueChange={(v) => setFlipped(v === 'back')} options={[{ value: 'front', label: 'Front' }, { value: 'back', label: 'Back' }]} />
          <GlassConfetti active={paid} onEnd={() => say('confetti end')}><GlassFlipCard aria-label="Invitation" className="h-72 w-80 max-w-full p-6" flipped={flipped} onFlippedChange={(f) => { say('flip ' + f); setFlipped(f) }}
            front={<div className="grid h-full place-content-center text-center" style={{ fontFamily: font ?? undefined }}><p className="text-3xl">{names || 'Your names'}</p><p className="mt-2 text-sm">12 June, by the lake</p></div>}
            back={<div className="grid h-full place-content-center justify-items-center gap-3">{svg ? <img src={svg} alt="Monogram" className="h-36 max-w-full rounded-xl bg-white" /> : <p>No monogram yet</p>}<GlassSoftButton onClick={() => { setDraft(mono); setDraw(true) }}>Draw</GlassSoftButton></div>} /></GlassConfetti>
          <GlassPoll className="max-w-80" question="Which paper do the others like?" value={vote} onValueChange={async (v: any) => { say('vote ' + v); setVote(v); await wait(400); if (v === 'c') { setVote(null); toast.error('Linen is sold out') } }} options={['a', 'b', 'c'].map((v, i) => ({ value: v, label: ['Cotton', 'Kraft', 'Linen'][i], votes: votes[i] }))} note="2 days left" />
          <GlassSoftButton size="sm" onClick={() => setVotes((v) => [v[0] + 5, v[1], v[2] + 1])}>More votes come in</GlassSoftButton>
        </div>
      </div>
      <GlassDialog open={draw} onOpenChange={setDraw}><GlassDialogContent className="w-[34rem] max-w-full"><GlassDialogTitle>Monogram</GlassDialogTitle><GlassDialogDescription>Two letters are enough.</GlassDialogDescription><GlassDrawingCanvas aria-label="Monogram" value={draft} onValueChange={(d) => { say('draw ' + (d?.strokes.length ?? 0)); setDraft(d) }} className="h-72 w-full" />
        <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setMono(draft); setFlipped(true) }}>Use it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet side="right" open={cart} onOpenChange={setCart}><GlassSheetContent><GlassSheetTitle>Cart</GlassSheetTitle><GlassSheetBody>
        <GlassShoppingCart variant="bare" title={null} aria-label="Cart" currency="EUR" items={items} adjustments={[{ label: 'Delivery', amount: total > 80 ? 'Free' : 6 }]} onQuantityChange={(id, q) => { say(`q ${id} ${q}`); setItems((a) => a.map((i) => i.id === id ? { ...i, quantity: q } : i)) }} onRemove={async (id) => { await wait(300); setItems((a) => a.filter((i) => i.id !== id)) }} onCheckout={() => { setCart(false); setPay(true) }} />
      </GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={pay} onOpenChange={setPay}><GlassDialogContent><GlassDialogTitle>Pay €{total.toFixed(2)}</GlassDialogTitle>
        <GlassForm onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(600); if (++pays === 1) return { card: 'The bank said no. Try once more.' }; setPay(false); setPaid(true); setItems([]); toast.success('Paid. They are printed on Monday.') }}>
          <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required className="w-full" /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
          <GlassField name="mail"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" defaultValue={me?.email} /><GlassFieldError /></GlassField>
          <GlassFormMessage /><GlassFormSubmit>Pay</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </div>
  )
}
