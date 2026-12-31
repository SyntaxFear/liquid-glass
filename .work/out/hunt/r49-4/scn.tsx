'use client'
import { useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
const L = ((globalThis as any).L ??= []) as string[]
const wait = (ms: number, bad = false) => new Promise<void>((y, n) => setTimeout(() => (bad ? n(new Error('No')) : y()), ms))
const pic = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="#cfe3d6" d="M0 0h200v200H0z"/><circle cx="100" cy="110" r="50" fill="#1f5f7a"/></svg>')
/** The bar of an article in an app's page and in a sheet that scrolls itself. */
export const Prog = () => <div><GlassScrollProgress />{Array.from({ length: 30 }, (_, i) => <p key={i} className="py-3">Part {i} of the story.</p>)}</div>
export const Sign = () => {
  const [last, setLast] = useState<string | null>('google'); const [n, setN] = useState(0)
  return <GlassSignInButtons last={last} onSignIn={async (v: string) => { L.push('sign ' + v); await wait(900, v === 'github'); L.push('in ' + v); setLast(v); setN(n + 1) }}><GlassSignInButton value="google">Continue with Google</GlassSignInButton><GlassSignInButton value="apple">Continue with Apple</GlassSignInButton><GlassSignInButton value="github">Continue with GitHub</GlassSignInButton></GlassSignInButtons>
}
/** A person's card opens in a sheet as they are pressed. */
export const Org = () => {
  const [who, set] = useState<string | null>(null)
  return <><GlassOrgChart aria-label="House" value={who} onValueChange={(v: string | null) => { L.push('who ' + v); set(v) }} items={[{ value: 'a', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'b', label: 'Mateo Silva', children: [{ value: 'c', label: 'Yuki Tanaka' }, { value: 'd', label: 'Omar Haddad' }] }, { value: 'e', label: 'Lena Vogt', children: [{ value: 'f', label: 'Ines Duarte' }] }] }]} />
    <GlassSheet open={who !== null} onOpenChange={(o) => { L.push('sheet ' + o); if (!o) set(null) }}><GlassSheetContent><GlassSheetTitle>{who}</GlassSheetTitle><p>About them</p></GlassSheetContent></GlassSheet></>
}
/** A shelf: two columns, each with a heart, one that fails. */
export const Shelf = () => {
  const [open, setOpen] = useState(false)
  return <><GlassMasonryGrid columnWidth={150} aria-label="Shelf">{['Mug', 'Bowl', 'Plate', 'Jug', 'Cup', 'Pan'].map((t, i) => <GlassProductCard key={t} title={t} href={'#' + t} media={<img src={pic} alt="" />} price={20 + i} mediaAction={<GlassLikeButton variant="soft" size="sm" label={'Like ' + t} onPressedChange={() => (L.push('like ' + t), wait(400, i === 1))} />} onAdd={() => (L.push('add ' + t), wait(700, i === 2))} />)}</GlassMasonryGrid>
    <GlassSheet open={open} onOpenChange={setOpen}><GlassSheetTrigger>Cart</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Cart</GlassSheetTitle><GlassSheetBody>Things</GlassSheetBody></GlassSheetContent></GlassSheet></>
}
import { useEffect } from 'react'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
/** An upload that says how far it is on the button that stops it; a countdown on the button that sends the code again. */
export const Busy = () => {
  const [n, set] = useState(0)
  useEffect(() => { const t = setInterval(() => set((n) => n + 1), 100); return () => clearInterval(t) }, [])
  return <div className="flex flex-col gap-4"><GlassButton onClick={() => L.push('stop')}>{`Cancel, ${n % 100} %`}</GlassButton><GlassSoftButton onClick={() => L.push('soft')}>{`Stop at ${n % 100} %`}</GlassSoftButton>
    <GlassButton icon={n % 20 < 10 ? <svg viewBox="0 0 16 16" width="16"><circle cx="8" cy="8" r="6" /></svg> : <svg viewBox="0 0 16 16" width="16"><rect width="12" height="12" /></svg>} aria-label="Icon" onClick={() => L.push('icon')} />
    <GlassButton onClick={() => L.push('second')}>{`Wait here, ${Math.floor(n / 10)} s`}</GlassButton></div>
}
