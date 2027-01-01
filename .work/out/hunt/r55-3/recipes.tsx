// A recipe book on the web: recipes in columns, one recipe read aloud step by step, the shopping brought home, the market on a map.
import { useEffect, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSelect } from '@/components/liquid-glass/glass-select'

const later = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
const COOKS: Record<string, string> = { ida: 'Ida Holm', marek: 'Marek Wolny', sena: 'Sena Aydın' }
const RECIPES = [
  { id: 'soup', title: 'Barley soup', cook: 'ida', text: 'The kind that is better on the second day.', hue: 40, h: 120, minutes: 50 },
  { id: 'pierogi', title: 'Pierogi with cabbage', cook: 'marek', text: 'Make twice as many as you think. Lay them on a floured cloth, none touching another, and cook them in water that hardly moves.', hue: 90, h: 200, minutes: 95 },
  { id: 'lentil', title: 'Red lentil balls', cook: 'sena', text: 'No oven, and cold lemon on top.', hue: 10, h: 90, minutes: 35 },
  { id: 'bread', title: 'Rye in a pot', cook: 'ida', text: 'Two minutes of work, a night of waiting. Do not open the lid before the first half hour is over, however good it smells in the kitchen.', hue: 30, h: 160, minutes: 720 },
  { id: 'plum', title: 'Plum cake', cook: 'marek', text: 'From a tin of any size.', hue: 300, h: 140, minutes: 60 },
  { id: 'egg', title: 'Eggs in yoghurt', cook: 'sena', text: 'Breakfast, and nobody says that it has to be morning. Brown the butter until it smells of nuts.', hue: 55, h: 110, minutes: 15 },
  { id: 'fish', title: 'Herring, fried', cook: 'ida', text: 'Rye flour, salt, butter.', hue: 200, h: 180, minutes: 20 },
]
const MORE = [
  { id: 'beet', title: 'Beetroot, baked whole', cook: 'marek', text: 'In its skin, on salt.', hue: 330, h: 130, minutes: 80 },
  { id: 'rice', title: 'Rice with fine noodles', cook: 'sena', text: 'The pot that stands beside everything else.', hue: 48, h: 100, minutes: 25 },
]
type Recipe = (typeof RECIPES)[number]
const STEPS = [
  { time: 0, text: 'Wash the barley until the water is clear.' },
  { time: 4, text: 'Fry the leek in butter, slowly.' },
  { time: 8, text: '' },
  { time: 11, text: 'Barley in, water on, salt last.' },
  { time: 15, text: 'Forty minutes with the lid half on.' },
  { time: 20, text: 'Dill, and a spoon of cream.' },
]
const PLACES = [
  { id: 'hall', label: 'Market hall', lat: 54.352, lng: 18.646, detail: 'Tuesday to Saturday, until 18:00' },
  { id: 'quay', label: 'Fish quay', lat: 54.361, lng: 18.66, detail: 'Every morning until it is sold' },
  { id: 'farm', label: 'Farm gate', lat: 54.33, lng: 18.61, detail: 'Sundays' },
]
const WAY = [{ points: [[54.33, 18.61], [54.34, 18.63], [54.352, 18.646], [54.361, 18.66]] as [number, number][], kind: 'line' as const, color: '#0088ff', label: 'The way' }]
const ACCOUNTS = [
  { value: 'home', name: 'Nora Lind', email: 'nora@example.com' },
  { value: 'work', name: 'Saltbox Kitchen', email: 'kitchen@example.com' },
]
type Order = { number: string; items: { id: string; title: string; price: number; quantity: number }[]; slot: string }

function RecipePage({ recipe, followed, follow, onBack, onOrder }: { recipe: Recipe; followed: boolean; follow: (on: boolean) => Promise<void>; onBack: () => void; onOrder: (o: Order) => void }) {
  const [serves, setServes] = useState<string | number | null>(4)
  const [time, setTime] = useState(0)
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!on) return
    const t = setInterval(() => setTime((x) => Math.min(24, x + 0.25)), 250)
    return () => clearInterval(t)
  }, [on])
  const n = Number(serves)
  const items = [
    { id: 'barley', title: 'Pearl barley, 100 g', price: 0.9, quantity: n },
    { id: 'leek', title: 'Leek', price: 0.75, quantity: Math.ceil(n / 2) },
    { id: 'butter', title: 'Butter', price: 2.49, quantity: 1 },
  ]
  const tries = useRef(0)
  return (
    <>
      <GlassSoftButton onClick={onBack}>All recipes</GlassSoftButton>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <h1 className="text-[28px] leading-9 font-semibold">{recipe.title}</h1>
        <GlassFollowButton size="sm" aria-label={`Follow ${COOKS[recipe.cook]}`} pressed={followed} onPressedChange={follow} />
      </div>
      <div className="mt-6 grid items-start gap-8 md:grid-cols-2">
        <section>
          <div className="mb-3 flex items-center gap-3">
            <h2 className="text-[17px] font-semibold">Read aloud</h2>
            <GlassSoftButton onClick={() => setOn(!on)}>{on ? 'Pause' : 'Play'}</GlassSoftButton>
            <span data-time="" className="text-sm tabular-nums">{time.toFixed(0)} s</span>
          </div>
          <GlassLyrics label="The steps" value={time} onValueChange={setTime} lines={STEPS} className="h-64 w-full" />
        </section>
        <GlassForm onSubmit={async ({ serves, slot }: { serves: string; slot: string }) => {
          await later(700)
          if (tries.current++ === 0) throw new Error('The shop does not answer.')
          onOrder({ number: 'SB-118', items, slot })
          void serves
        }}>
          <GlassField name="serves">
            <GlassFieldLabel>For how many</GlassFieldLabel>
            <GlassWheelPicker options={[1, 2, 3, 4, 5, 6, 8, 10, 12].map((v) => ({ value: v, label: String(v) }))} unit="plates" value={serves} onValueChange={setServes} className="w-full" />
          </GlassField>
          <GlassField name="slot">
            <GlassFieldLabel>Bring it</GlassFieldLabel>
            <GlassWheelPicker required defaultValue={null} options={[{ value: 'noon', label: 'By noon' }, { value: 'five', label: 'By five', disabled: true }, { value: 'seven', label: 'By seven' }, { value: 'tomorrow', label: 'Tomorrow' }]} className="w-full" />
            <GlassFieldError match="valueMissing">Say when.</GlassFieldError>
          </GlassField>
          <p data-sum="" className="text-sm">{items.reduce((s, i) => s + i.price * i.quantity, 0).toFixed(2)} €</p>
          <GlassFormMessage failed="The shop does not answer. Try once more." />
          <GlassFormSubmit>Buy it all</GlassFormSubmit>
        </GlassForm>
      </div>
    </>
  )
}

export function App() {
  const [page, setPage] = useState<'recipes' | 'orders' | 'markets'>('recipes')
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [list, setList] = useState<Recipe[]>([])
  const [kind, setKind] = useState('all')
  const [follows, setFollows] = useState<Record<string, boolean>>({ ida: true })
  const [who, setWho] = useState<string | null>('home')
  const [orders, setOrders] = useState<Order[]>([])
  const [paper, setPaper] = useState<Order | null>(null)
  const [place, setPlace] = useState<string | null>(null)
  const [long, setLong] = useState<Record<string, boolean>>({})
  const { choice, ask, forget } = useCookieConsent({ storageKey: 'saltbox' })
  const user = ACCOUNTS.find((a) => a.value === who) ?? null
  useEffect(() => { let on = true; void later(600).then(() => on && setList(RECIPES)); return () => { on = false } }, [who])
  const follow = (cook: string) => async (on: boolean) => {
    await later(300)
    if (cook === 'sena') throw new Error('off')
    setFollows((f) => ({ ...f, [cook]: on }))
  }
  const go = (to: typeof page) => { setPage(to); setRecipe(null); scrollTo(0, 0) }
  const last = useRef(paper); if (paper) last.current = paper
  const shown = list.filter((r) => kind === 'all' || (kind === 'quick' ? r.minutes < 40 : follows[r.cook]))
  return (
    <div className="flex min-h-dvh flex-col bg-stage text-neutral-900 dark:text-white">
      <GlassNavbar>
        <GlassNavbarBrand href="#top">Saltbox</GlassNavbarBrand>
        <GlassNavbarLinks>
          {(['recipes', 'orders', 'markets'] as const).map((p) => <GlassNavbarLink key={p} href={`#${p}`} current={page === p} onClick={(e) => (e.preventDefault(), go(p))}>{{ recipes: 'Recipes', orders: 'Shopping', markets: 'Markets' }[p]}</GlassNavbarLink>)}
        </GlassNavbarLinks>
        <GlassNavbarActions>
          <GlassUserMenu variant="plain" size="sm" user={user}>
            {user ? (
              <>
                <GlassUserMenuAccounts accounts={ACCOUNTS} value={who!} onValueChange={async (v) => { setList([]); await later(200); setWho(v) }} />
                <GlassMenuSeparator />
                <GlassMenuItem onSelect={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Light or dark</GlassMenuItem>
                <GlassMenuItem onSelect={ask}>Cookies</GlassMenuItem>
                <GlassMenuItem onSelect={() => { setWho(null); toast('Signed out', { action: { label: 'Undo', onAction: () => setWho('home') } }) }}>Sign out</GlassMenuItem>
              </>
            ) : <GlassMenuItem onSelect={() => setWho('home')}>Sign in</GlassMenuItem>}
          </GlassUserMenu>
        </GlassNavbarActions>
      </GlassNavbar>
      <main className="mx-auto w-full max-w-5xl px-4 pt-8 pb-16">
        {recipe ? (
          <RecipePage recipe={recipe} followed={!!follows[recipe.cook]} follow={follow(recipe.cook)} onBack={() => setRecipe(null)} onOrder={(o) => { setOrders((all) => [...all, { ...o, number: `SB-${118 + all.length}` }]); setPaper(o) }} />
        ) : page === 'recipes' ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-[28px] leading-9 font-semibold">What to cook</h1>
              <GlassTabs aria-label="Which" value={kind} onValueChange={setKind} options={[{ value: 'all', label: 'All' }, { value: 'quick', label: 'Quick' }, { value: 'mine', label: 'Followed' }]} />
            </div>
            <GlassMasonryGrid className="mt-6 gap-4" role="list">
              {shown.map((r) => (
                <GlassPanel key={r.id} role="listitem" className="overflow-clip">
                  <div style={{ height: r.h, background: `linear-gradient(160deg, hsl(${r.hue} 60% 62%), hsl(${r.hue + 30} 55% 42%))` }} />
                  <div className="flex flex-col gap-2 p-4">
                    <h2 className="text-[17px] leading-6 font-semibold">{r.title}</h2>
                    <p className="text-sm">{long[r.id] || r.text.length < 60 ? r.text : r.text.slice(0, 48) + '…'}</p>
                    {r.text.length >= 60 && <GlassSoftButton size="sm" className="self-start" onClick={() => setLong((l) => ({ ...l, [r.id]: !l[r.id] }))}>{long[r.id] ? 'Less' : 'More'}</GlassSoftButton>}
                    <div className="flex items-center justify-between gap-2"><span className="text-sm">{COOKS[r.cook]}</span><GlassFollowButton variant="soft" size="sm" aria-label={`Follow ${COOKS[r.cook]}`} pressed={!!follows[r.cook]} onPressedChange={follow(r.cook)} /></div>
                    <GlassSoftButton variant="solid" onClick={() => { setRecipe(r); scrollTo(0, 0) }}>Cook {r.title}</GlassSoftButton>
                  </div>
                </GlassPanel>
              ))}
            </GlassMasonryGrid>
            {!shown.length && <GlassEmptyState title={list.length ? 'Nobody followed yet' : 'One moment'} />}
            {kind === 'all' && list.length === RECIPES.length && <div className="mt-6 text-center"><GlassButton onClick={async () => { await later(500); setList((l) => [...l, ...MORE]) }}>More recipes</GlassButton></div>}
          </>
        ) : page === 'orders' ? (
          <>
            <h1 className="text-[28px] leading-9 font-semibold">Shopping</h1>
            {!orders.length && <GlassEmptyState title="Nothing bought yet" actions={<GlassEmptyStateAction onClick={() => go('recipes')}>To the recipes</GlassEmptyStateAction>} />}
            <div className="mt-6 flex flex-wrap items-start gap-6">
              {orders.map((o) => <GlassReceipt key={o.number} currency="EUR" title="Saltbox" prints={false} details={[{ label: 'Order', value: o.number, copy: true }]} items={o.items} adjustments={[{ label: 'Bringing it', amount: 'Free' }]} />)}
            </div>
          </>
        ) : (
          <>
            <h1 className="text-[28px] leading-9 font-semibold">Markets</h1>
            {choice?.maps ? (
              <div className="mt-6 flex flex-col gap-4 md:flex-row">
                <ul className="flex flex-col gap-2 md:w-60">{PLACES.map((p) => <li key={p.id}><GlassSoftButton className="w-full" variant={place === p.id ? 'solid' : undefined} onClick={() => setPlace(p.id)}>{p.label}</GlassSoftButton></li>)}</ul>
                <GlassMap aria-label="Markets" places={PLACES} shapes={WAY} selected={place} onSelectedChange={setPlace} className="h-96 md:flex-1" />
              </div>
            ) : <GlassEmptyState title="The map needs your yes" actions={<GlassEmptyStateAction onClick={ask}>Choose</GlassEmptyStateAction>}>It comes from another site.</GlassEmptyState>}
          </>
        )}
      </main>
      <GlassFooter className="mt-auto">
        <GlassFooterBrand href="#top" description="Recipes that somebody has cooked.">Saltbox</GlassFooterBrand>
        <GlassFooterLinks>
          <GlassFooterGroup title="Cook"><GlassFooterLink href="#recipes" current={page === 'recipes'} onClick={(e) => (e.preventDefault(), go('recipes'))}>Recipes</GlassFooterLink><GlassFooterLink href="#markets" current={page === 'markets'} onClick={(e) => (e.preventDefault(), go('markets'))}>Markets</GlassFooterLink></GlassFooterGroup>
          <GlassFooterGroup title="Saltbox"><GlassFooterLink href="#about">About us</GlassFooterLink><GlassFooterLink href="#write">Write to us</GlassFooterLink></GlassFooterGroup>
        </GlassFooterLinks>
        <GlassFooterEnd>© 2026 Saltbox <GlassFooterLink href="#terms">Terms</GlassFooterLink><GlassFooterActions><GlassSoftButton onClick={ask}>Cookies</GlassSoftButton><GlassSoftButton onClick={forget}>Forget my answer</GlassSoftButton></GlassFooterActions></GlassFooterEnd>
      </GlassFooter>
      <GlassDialog open={!!paper} onOpenChange={(o) => !o && setPaper(null)}>
        <GlassDialogContent>
          <GlassDialogTitle>It is on its way</GlassDialogTitle>
          {last.current && <GlassReceipt variant="bare" currency="EUR" title="Saltbox" details={[{ label: 'Order', value: last.current.number, copy: true }]} items={last.current.items} payments={[{ label: 'Visa ending 4242', amount: last.current.items.reduce((s, i) => s + i.price * i.quantity, 0) }]} code="https://saltbox.example/r/118" />}
          <GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => go('orders')}>All my shopping</GlassDialogClose></GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
      <GlassCookieConsent storageKey="saltbox" policy={<a href="#privacy">Read more</a>} categories={[{ id: 'necessary', label: 'Necessary', description: 'That you are signed in.', required: true }, { id: 'maps', label: 'Maps', description: 'They come from another site.' }, { id: 'statistics', label: 'Statistics', description: 'Which recipes are read.' }]} />
      <GlassToaster />
    </div>
  )
}
