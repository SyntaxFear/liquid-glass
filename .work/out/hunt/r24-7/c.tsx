import { useEffect, useState } from 'react'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage } from '@/components/liquid-glass/glass-form'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms = 200) => new Promise((r) => setTimeout(r, ms))
const L = ((window as any).log = (window as any).log ?? ([] as any[]))
const img = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><path fill="${c}" d="M0 0h400v300H0z"/><circle cx="200" cy="150" r="90" fill="#fff8"/></svg>`)}`
// words to learn
const WORDS = [['Saudade', 'A longing'], ['Fernweh', 'A longing for far places'], ['Hygge', 'Cosiness']]
export function Learn() {
  const [i, setI] = useState(0); const [f, setF] = useState(false)
  return <div className="flex w-80 flex-col gap-3"><GlassFlipCard id="word" aria-label="Word" className="h-48 p-5" flipped={f} onFlippedChange={(x) => { L.push(x); setF(x) }} front={<h3 className="pe-8 text-2xl">{WORDS[i][0]}</h3>} back={<div><p className="pe-8">{WORDS[i][1]}</p><a href="#more">More</a></div>} /><div className="flex gap-2"><GlassButton onClick={() => { setF(false); setI((i + 1) % 3) }}>Next</GlassButton><GlassButton onClick={() => setF(!f)}>Answer</GlassButton></div></div>
}
// a payment card whose back asks for the code; in a sheet too
const Pay = () => <GlassForm id="payform" className="w-80" onSubmit={async () => { L.push(Object.fromEntries(new FormData(document.querySelector('form')!))); await wait() }}><GlassFlipCard aria-label="Card" className="h-52 p-5" pressable={false} front={<div className="flex flex-col gap-2 pe-8"><GlassInput name="number" aria-label="Number" required /><GlassInput name="name" aria-label="Holder" /></div>} back={<div className="pe-8"><GlassInput name="code" aria-label="Code" required /></div>} /><GlassButton type="submit" className="mt-3">Pay</GlassButton></GlassForm>
export const PayPage = () => <div><GlassSheet><GlassSheetTrigger asChild><GlassButton>Open</GlassButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Pay</GlassSheetTitle><Pay /></GlassSheetContent></GlassSheet></div>
export function Team() { return <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">{['Ana', 'Ben', 'Cleo'].map((n, i) => <GlassFlipCard key={n} id={n} variant={i ? 'bare' : 'glass'} controls={i !== 2} aria-label={n} className="h-60" front={<div className="h-full"><img src={img('#5e5ce6')} alt={n} className="size-full rounded-[28px] object-cover" /></div>} back={<div className="flex h-full flex-col rounded-[28px] bg-white p-5 text-black"><p>About {n}, who has much to say: {'words and words '.repeat(i === 1 ? 30 : 3)}</p><GlassSoftButton onClick={() => L.push('mail ' + n)}>Write</GlassSoftButton></div>} />)}</div> }
// a dashboard: loading, tiles one can hide, a tile grows
export function Board() {
  const [d, setD] = useState(false); const [hide, setHide] = useState<string[]>([]); const [wide, setWide] = useState(false)
  useEffect(() => { wait().then(() => setD(true)) }, [])
  const x = (n: string) => <GlassSoftButton size="sm" onClick={() => setHide((h) => [...h, n])}>Hide</GlassSoftButton>
  return <div><button id="all" onClick={() => setHide([])}>all</button> <button id="wide" onClick={() => setWide(!wide)}>wide</button><GlassBentoGrid id="board" columns={4}>
    {!hide.includes('a') && <GlassBentoTile id="a" across={2} down={2} title={<h3>House</h3>} description="Four rooms" media={d ? <GlassImage src={img('#0a84ff')} alt="" /> : <GlassSkeleton className="size-full" />}>{x('a')}</GlassBentoTile>}
    {!hide.includes('b') && <GlassBentoTile id="b" title="Guests" across={wide ? 2 : 1}>{d ? '12' : <GlassSkeleton className="h-8 w-20" />}{x('b')}</GlassBentoTile>}
    {!hide.includes('c') && <GlassBentoTile id="c" title="Rating" description="of 5">{x('c')}</GlassBentoTile>}
    <GlassBentoTile id="d" across={2} title="To do"><ul>{(d ? ['Beds', 'Towels', 'Keys', 'Bread', 'Milk', 'Wood', 'Garden', 'Boat'] : []).map((t) => <li key={t} className="py-1">{t}</li>)}</ul></GlassBentoTile>
    <GlassBentoTile id="e" media={<img src={img('#30d158')} alt="" />} /><GlassBentoTile id="f" title="Ask"><GlassInput aria-label="Ask" /></GlassBentoTile></GlassBentoGrid></div>
}
// a shop
const GOODS = [{ id: 1, t: 'Enamel mug', p: 24, o: 32, k: 'cup' }, { id: 2, t: 'Wool blanket with a very long name of the maker', p: 120.5, k: 'home' }, { id: 3, t: 'Tent', p: 340, k: 'out', s: true }, { id: 4, t: 'Lamp', p: 64, k: 'home' }]
export function Shop() {
  const [k, setK] = useState('all'); const [cart, setCart] = useState<Record<number, number>>({}); const [like, setLike] = useState<number[]>([]); const [cur, setCur] = useState('USD')
  const add = async (id: number) => { L.push('add ' + id); await wait(); if (id === 4) { toast.error?.('No room'); throw new Error('no') } setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 })) }
  useEffect(() => { const f = (e: any) => e.preventDefault(); addEventListener('unhandledrejection', f); return () => removeEventListener('unhandledrejection', f) }, [])
  return <div><GlassToaster /><GlassTabs aria-label="Kind" value={k} onValueChange={setK} options={['all', 'home'].map((v) => ({ value: v, label: v }))} /><button id="cur" onClick={() => setCur(cur === 'USD' ? 'EUR' : 'USD')}>{cur}</button><p id="cart">{JSON.stringify(cart)}</p>
    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">{GOODS.filter((g) => k === 'all' || g.k === k).map((g) => <GlassProductCard key={g.id} id={'g' + g.id} title={g.t} href={'#g' + g.id} media={<GlassImage src={img('#ff9f0a')} alt="" />} price={g.p} originalPrice={g.o} currency={cur} soldOut={g.s} rating={4.5} ratingCount={12} mediaAction={<GlassToggle size="sm" aria-label={'Keep ' + g.t} pressed={like.includes(g.id)} onPressedChange={(on: boolean) => setLike((l) => (on ? [...l, g.id] : l.filter((x) => x !== g.id)))}>♥</GlassToggle>} onAdd={() => add(g.id)} actions={cart[g.id] ? <GlassNumberInput aria-label="How many" value={cart[g.id]} min={0} onValueChange={(n) => setCart((c) => ({ ...c, [g.id]: n ?? 0 }))} /> : undefined} />)}</div></div>
}
// people to answer, with undo; the server is told
export function People() {
  const all = ['Nino', 'Tom', 'Aylin', 'Per', 'Ida']; const [list, setList] = useState(all); const [last, setLast] = useState<string[]>([])
  const go = (n: string, w: string) => { L.push(`${w} ${n}`); setLast((l) => [n, ...l]); setList((l) => l.filter((x) => x !== n)) }
  return <div className="flex w-80 flex-col gap-3"><GlassCardStack id="ppl" aria-label="People" className="h-72" empty="Done" value={0} onValueChange={() => go(list[0], 'later')}>{list.map((n) => <article key={n} className="flex h-full flex-col"><h3>{n}</h3><a href={'#' + n}>profile</a><GlassInput aria-label={'Note for ' + n} /><div className="mt-auto flex gap-2"><GlassSoftButton onClick={() => go(n, 'yes')}>Yes</GlassSoftButton><GlassSoftButton onClick={() => go(n, 'no')}>No</GlassSoftButton></div></article>)}</GlassCardStack><GlassButton onClick={() => { if (last.length) { setList((l) => [last[0], ...l]); setLast((l) => l.slice(1)) } }}>Undo</GlassButton></div>
}
export function Tips() { const [v, setV] = useState(0); return <div className="w-72"><p id="v">{v}</p><GlassCardStack id="tips" loop aria-label="Tips" value={v} onValueChange={async (n) => { L.push(n); await wait(); setV(n) }}>{[1, 2, 3, 4].map((n) => <article key={n} className="h-40">Tip {n}</article>)}</GlassCardStack><GlassButton onClick={() => setV(0)}>First</GlassButton></div> }
// times
const H = Array.from({ length: 24 }, (_, i) => ({ value: i, label: String(i).padStart(2, '0') })), M = Array.from({ length: 12 }, (_, i) => i * 5)
export function Alarm() {
  const [h, setH] = useState(7); const [m, setM] = useState(30); const [saved, setSaved] = useState('7:30')
  return <div><p id="saved">{saved}</p><GlassSheet><GlassSheetTrigger asChild><GlassButton>Alarm</GlassButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Wake me at</GlassSheetTitle><GlassWheelPicker aria-label="Time" className="w-full"><GlassWheel aria-label="Hour" loop options={H} value={h} onValueChange={(x) => { L.push('h' + x); setH(x as number) }} /><GlassWheel aria-label="Minute" loop options={M} unit="min" value={m} onValueChange={(x) => { L.push('m' + x); setM(x as number) }} /></GlassWheelPicker><GlassButton onClick={async () => { await wait(); setSaved(`${h}:${m}`) }}>Save</GlassButton><GlassButton onClick={() => { setH(6); setM(0) }}>Six</GlassButton></GlassSheetContent></GlassSheet></div>
}
export const Order = () => <GlassForm className="grid w-80 gap-3" onSubmit={async () => { L.push(Object.fromEntries(new FormData(document.querySelector('form')!))); await wait() }}><GlassField name="size"><GlassFieldLabel>Size</GlassFieldLabel><GlassWheelPicker options={['S', 'M', 'L', { value: 'XL', disabled: true }, 'XXL']} defaultValue={null} required className="w-full" /><GlassFieldError match="valueMissing">Choose one.</GlassFieldError></GlassField><GlassFormMessage sent="Ordered" /><GlassButton type="submit">Order</GlassButton><GlassButton type="reset">Reset</GlassButton></GlassForm>
