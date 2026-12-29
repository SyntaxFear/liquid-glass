import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const w = window as any
const say = (...a: any[]) => void (w.said = [...(w.said ?? []), a])
const wait = (ms = 200) => new Promise<void>((r) => setTimeout(r, ms))
const P = 'We left the harbour before the gulls were up. The water lay flat. '
/** A list of results that is filtered, and loads more at its end. */
export function TopList() {
  const [n, setN] = useState(30); const [few, setFew] = useState(false); const [page, go] = useState('list')
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => { if (!end.current) return; const o = new IntersectionObserver(([e]) => e.isIntersecting && setTimeout(() => setN((x) => Math.min(90, x + 15)), 200)); o.observe(end.current); return () => o.disconnect() }, [page])
  return <><GlassToaster /><header className="sticky top-0 z-10 flex gap-2 bg-white p-2 dark:bg-black"><GlassButton size="sm" onClick={() => setFew(!few)}>Few</GlassButton><GlassButton size="sm" onClick={() => { go(page === 'list' ? 'one' : 'list'); window.scrollTo(0, 0) }}>Page</GlassButton><GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Hi</GlassDialogTitle></GlassDialogContent></GlassDialog></header>
    {page === 'one' ? <p>{P}</p> : <main data-list>{Array.from({ length: few ? 3 : n }, (_, i) => <p key={i} className="p-4"><a href="#x">Result {i}</a> {P}</p>)}<div ref={end} /></main>}
    <GlassFloatingActionButton label="Write" icon="W" onClick={() => say('write')} />
    <GlassBackToTop className="bottom-24" showProgress onClick={() => say('up')} /></>
}
/** A long text in a dialog. */
export function TopDialog() {
  return <GlassDialog><GlassDialogTrigger>Terms</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Terms</GlassDialogTitle><div className="relative"><div data-box className="h-64 overflow-auto" tabIndex={0}>{P.repeat(60)}</div><GlassBackToTop after={100} size="md" className="absolute" label="Nach oben" /></div></GlassDialogContent></GlassDialog>
}
const found = [{ value: 'a', label: '548 Market Street', description: 'San Francisco, CA', address: { country: 'US', line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' } }, { value: 'b', label: '12 Market Place', description: 'Bristol', address: async () => { await wait(300); return { country: 'GB', line1: '12 Market Place', city: 'Bristol', postalCode: 'BS1 5TR' } } }]
const load = async (q: string, signal: AbortSignal, country: string | null) => { say('ask', q, country); await wait(); signal.throwIfAborted(); return found.filter((f) => f.label.toLowerCase().includes(q.toLowerCase())) }
/** A checkout: where to, the bill to the same place or another. */
export function Checkout() {
  const [ship, setShip] = useState<Partial<GlassAddress>>({ country: 'US' }); const [bill, setBill] = useState<Partial<GlassAddress>>({ country: 'US' }); const [same, setSame] = useState(true)
  return <GlassForm className="max-w-120 p-3" onSubmit={async (d: any) => { say('sent', d); await wait(); return d['ship.city'] === 'Atlantis' ? { 'ship.city': 'Nobody lives there.' } : undefined }}>
    <GlassAddressInput legend="Ship to" name="ship" required value={ship} onValueChange={(a, d) => { setShip(a); say('ship', a, d.option?.value) }} loadOptions={load} />
    <label><input type="checkbox" checked={same} onChange={(e) => { setSame(e.target.checked); if (!e.target.checked) setBill(ship) }} /> Bill to the same address</label>
    {!same && <GlassAddressInput legend="Bill to" name="bill" required value={bill} onValueChange={setBill} />}
    <GlassFormMessage sent="Ordered." /><GlassFormSubmit>Order</GlassFormSubmit></GlassForm>
}
/** The saved ones: press one, change it, save it. */
export function Saved() {
  const [all, setAll] = useState<GlassAddress[]>([{ country: 'DE', line1: 'Marktstraße 21', line2: '', city: 'München', region: '', postalCode: '80331' }, { country: 'JP', line1: 'Marunouchi 1-9', line2: '', city: 'Chiyoda', region: 'Tokyo', postalCode: '100-0005' }])
  const [i, pick] = useState<number | null>(null); const [draft, setDraft] = useState<GlassAddress | null>(null)
  return <><GlassToaster /><GlassCard className="p-4">{all.map((a, n) => <div key={n} data-saved><GlassButton onClick={() => { pick(n); setDraft(a) }}>{a.line1}</GlassButton></div>)}</GlassCard>
    <GlassDialog open={i !== null} onOpenChange={(o) => !o && pick(null)}><GlassDialogContent><GlassDialogTitle>Address</GlassDialogTitle><GlassAddressInput aria-label="Address" size="sm" value={draft} onValueChange={setDraft} labels={{ country: 'Land', street: 'Straße', city: 'Ort', postalCode: 'PLZ' }} optionalLabel="freiwillig" locale="de" /><GlassButton onClick={async () => { await wait(); setAll((x) => x.map((a, n) => (n === i ? draft! : a))); pick(null); toast({ title: 'Saved' }) }}>Save</GlassButton></GlassDialogContent></GlassDialog></>
}
