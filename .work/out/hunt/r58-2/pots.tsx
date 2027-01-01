// A pottery studio: a long landing page (navbar, reading line, pots one likes, a letter from the kiln with comments, a footer) and the glaze desk (a gradient put on a pot, ordered to a country).
import { useEffect, useRef, useState } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldHint, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().heard ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const START = 'linear-gradient(180deg, #0a7ea4, #f4e9d8)'
const PRE = [{ value: START, label: 'Shore' }, { value: 'linear-gradient(180deg, #5b2a86, #f5a3c7)', label: 'Plum' }]
type Pot = { id: string; name: string; glaze: string; likes: number; liked: boolean }
type C = { id: string; parentId?: string; author: string; body: string; time: string; mine?: boolean; likes?: number; liked?: boolean; edited?: boolean }
const Jar = ({ glaze, big }: { glaze: string; big?: boolean }) => <div aria-hidden className={`${big ? 'h-56 w-44' : 'h-28 w-full'} rounded-[36%_36%_24%_24%]`} style={{ background: glaze }} />
const confirm = createConfirm()
export function App() {
  const [page, setPage] = useState<'home' | 'desk'>('home')
  const [pots, setPots] = useState<Pot[]>([{ id: 'a', name: 'Salt jar', glaze: START, likes: 999, liked: false }, { id: 'b', name: 'Tall vase', glaze: PRE[1].value, likes: 41, liked: true }, { id: 'c', name: 'Bowl', glaze: 'radial-gradient(circle, #ffd60a, #b3541e)', likes: 0, liked: false }])
  const [cs, setCs] = useState<C[]>([{ id: '1', author: 'Nino Lomidze', time: '2026-12-31T10:00Z', body: 'How long does the kiln need to cool?', likes: 3 }, { id: '2', parentId: '1', author: 'Studio', time: '2026-12-31T11:00Z', body: 'A day and a half. We open it with the radio on.' }])
  const [story, setStory] = useState(3)
  const [glaze, setGlaze] = useState(START), [country, setCountry] = useState<string | null>(null)
  const [sent, setSent] = useState<{ name: string; country: string; glaze: string }[]>([])
  const [mine, setMine] = useState(false), [tries, setTries] = useState(0)
  const [sort, setSort] = useState<string | null>('new')
  const text = useRef<HTMLElement>(null)
  useEffect(() => { const t = setTimeout(() => setStory(9), 1500); return () => clearTimeout(t) }, [])
  const nav = (to: typeof page, id?: string) => (e: any) => { e.preventDefault(); setPage(to); setTimeout(() => (id ? document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) : window.scrollTo(0, 0)), 30) }
  const shown = sort === 'liked' ? [...pots].sort((a, b) => b.likes - a.likes) : pots
  return (
    <div className="flex min-h-dvh flex-col">
      <GlassToaster />
      <GlassNavbar>
        <GlassNavbarBrand href="#" onClick={nav('home')}>Clay & Salt</GlassNavbarBrand>
        <GlassNavbarLinks><GlassNavbarLink href="#pots" onClick={nav('home', 'pots')}>Pots</GlassNavbarLink><GlassNavbarLink href="#letter" onClick={nav('home', 'letter')}>Letter</GlassNavbarLink><GlassNavbarLink href="#desk" current={page === 'desk'} onClick={nav('desk')}>Glaze desk</GlassNavbarLink></GlassNavbarLinks>
        <GlassNavbarActions><GlassNavbarAction onClick={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Dark</GlassNavbarAction></GlassNavbarActions>
      </GlassNavbar>
      {page === 'home' && <GlassScrollProgress from={text} />}
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-10 p-4 pt-8 pb-16">
        {page === 'home' ? <>
          <section className="flex flex-col items-start gap-4"><h1 className="text-4xl font-semibold">Pots that keep their salt</h1><p className="max-w-prose opacity-70">Thrown by hand, glazed by you, fired on Fridays.</p><GlassButton onClick={nav('desk')}>Glaze your own</GlassButton></section>
          <section id="pots" className="scroll-mt-24"><div className="mb-4 flex items-end justify-between"><h2 className="text-xl font-semibold">This week</h2><GlassSelect label="Order" className="w-40" value={sort} onValueChange={setSort} options={[{ value: 'new', label: 'Newest' }, { value: 'liked', label: 'Most liked' }]} /></div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">{shown.map((p) => <GlassPanel key={p.id} className="flex flex-col gap-3 p-4"><Jar glaze={p.glaze} /><div className="flex items-center justify-between gap-2"><span className="min-w-0 truncate font-medium">{p.name}</span><GlassLikeButton variant="soft" label={`Like ${p.name}`} count={p.likes} pressed={p.liked} onPressedChange={async (on) => { log('like', p.id, on); const put = (d: number, l: boolean) => setPots((all) => all.map((x) => (x.id === p.id ? { ...x, likes: x.likes + d, liked: l } : x))); put(on ? 1 : -1, on); await later(400); if (p.id === 'c') { put(on ? -1 : 1, !on); throw new Error('offline') } }} onPressError={() => toast.error('You are offline')} /></div></GlassPanel>)}</div></section>
          <article id="letter" ref={text} className="flex max-w-prose scroll-mt-24 flex-col gap-4"><h2 className="text-2xl font-semibold">A letter from the kiln</h2>{Array.from({ length: story }, (_, i) => <p key={i}>{`${i + 1}. `}The bricks tick as they cool, and nobody is allowed to look. Somebody always looks. The shelf nearest to the door takes the most salt, so that is where the small bowls go, and the jars stand at the back where the flame turns round. </p>)}</article>
          <section className="max-w-2xl"><div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-semibold">{cs.length} comments</h2><GlassLikeButton label="Like the letter" showLabel count={128} onPressedChange={(on) => log('letter', on)} /></div>
            <GlassCommentThread aria-label="Comments" avatar={<GlassAvatar name="You" aria-hidden />} comments={toCommentTree(cs)} onSend={async (body, to) => { log('send', body, to?.id ?? '-'); await later(500); if (body.includes('glue') && !w().okay) { w().okay = true; throw new Error('no') } setCs((c) => [...c, { id: String(Math.random()), parentId: to?.id, author: 'You', time: new Date().toISOString(), body, mine: true }]) }}
              onLike={(c, on) => setCs((all) => all.map((x) => (x.id === c.id ? { ...x, liked: on, likes: (x.likes ?? 0) + (on ? 1 : -1) } : x)))} onEdit={async (c, body) => { await later(300); setCs((all) => all.map((x) => (x.id === c.id ? { ...x, body, edited: true } : x))) }}
              onRemove={async (c) => { if (await confirm()) setCs((all) => all.filter((x) => x.id !== c.id && x.parentId !== c.id)) }} /></section>
        </> : <>
          <h1 className="text-2xl font-semibold">Glaze desk</h1>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-[auto_1fr]"><div className="flex flex-col items-center gap-3"><Jar glaze={glaze} big /><GlassButton onClick={() => setMine(true)}>Mix it larger</GlassButton></div>
            <GlassForm className="flex max-w-md flex-col gap-4" onSubmit={async (v: any) => { log('order', v); await later(600); if (v.country === 'AQ') return { country: 'No ship goes there this year.' }; setTries((n) => n + 1); if (tries === 0) throw new Error('kiln is full'); setSent((s) => [v, ...s]); setPots((all) => [{ id: `m${all.length}`, name: v.name, glaze: v.glaze, likes: 0, liked: false }, ...all]) }} onReset={() => { log('reset') }}>
              <GlassField name="name"><GlassFieldLabel>What is it called?</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Every pot has a name.</GlassFieldError></GlassField>
              <GlassField name="glaze"><GlassFieldLabel>Glaze</GlassFieldLabel><GlassGradientPicker value={glaze} onValueChange={setGlaze} onValueCommit={(v) => log('commit', v)} presets={PRE} maxStops={4} /><GlassFieldHint>From the rim to the foot.</GlassFieldHint></GlassField>
              <GlassField name="country"><GlassFieldLabel>Where it goes</GlassFieldLabel><GlassCountryPicker required value={country} onValueChange={(c) => { log('country', c); setCountry(c) }} suggested={['GE', 'TR']} autoComplete="country" className="w-full" /><GlassFieldError /></GlassField>
              <GlassFormMessage failed="The kiln is full just now. Try again." /><div className="flex gap-3"><GlassFormSubmit>Order it</GlassFormSubmit><GlassFormReset>Start anew</GlassFormReset></div></GlassForm></div>
          {sent.length > 0 && <GlassPanel className="flex flex-col gap-2 p-4" data-testid="sent">{sent.map((s, i) => <div key={s.name + i} className="flex items-center gap-3"><span className="size-8 rounded-full" style={{ background: s.glaze }} /><span className="flex-1">{s.name} to {s.country}</span><GlassHoldButton variant="soft" onConfirm={() => { setSent((x) => x.filter((y) => y !== s)); toast(`${s.name} is called off`) }}>Hold to call off</GlassHoldButton></div>)}</GlassPanel>}
        </>}
      </main>
      <GlassFooter className="mt-auto"><GlassFooterBrand href="#" description="Fired on Fridays.">Clay & Salt</GlassFooterBrand>
        <GlassFooterLinks><GlassFooterGroup title="Studio"><GlassFooterLink href="#pots" onClick={nav('home', 'pots')}>Pots</GlassFooterLink><GlassFooterLink href="#letter" onClick={nav('home', 'letter')}>Letter</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Yours"><GlassFooterLink href="#desk" current={page === 'desk'} onClick={nav('desk')}>Glaze desk</GlassFooterLink><GlassFooterLink href="#help">Help</GlassFooterLink></GlassFooterGroup></GlassFooterLinks>
        <GlassFooterEnd>© 2027 Clay & Salt <GlassFooterLink href="#terms">Terms</GlassFooterLink><GlassFooterActions><GlassCountryPicker aria-label="Ship to" size="sm" countries={['GE', 'TR', 'DE', 'FR']} value={country} onValueChange={setCountry} className="w-44" /></GlassFooterActions></GlassFooterEnd></GlassFooter>
      <GlassDialog alert controller={confirm.controller as any}><GlassDialogContent><GlassDialogTitle>Delete the comment and its answers?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose value="confirm" variant="destructive">Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet open={mine} onOpenChange={setMine}><GlassSheetContent><GlassSheetTitle>Your glaze</GlassSheetTitle><GlassSheetBody><div className="flex flex-col items-center gap-4"><Jar glaze={glaze} /><GlassGradientPanel aria-label="Glaze" value={glaze} onValueChange={setGlaze} presets={PRE} className="w-full max-w-72" /></div></GlassSheetBody></GlassSheetContent></GlassSheet>
    </div>
  )
}
