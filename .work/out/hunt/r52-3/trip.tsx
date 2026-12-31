// A school trip by coach: a door to sign in at, one seat each in a form, a purse with a tape, the packing shop with a code, a preview in the dark, stories from last year.
import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { FavouriteIcon, UserIcon } from '@hugeicons/core-free-icons'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = <T,>(ms: number, v?: T) => new Promise<T>((r) => setTimeout(r, ms, v as T))
const pic = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${a}" d="M0 0h90v160H0z"/><circle cx="45" cy="70" r="24" fill="${b}"/></svg>`)}`
const ROWS = [1, 2, 3, 4, 5].map((n) => ({ label: String(n), seats: [`${n}A`, `${n}B`, null, `${n}C`, `${n}D`] }))
const PEOPLE = [{ id: 'y25', name: '2025', src: pic('#26406b', '#f0b429'), stories: [{ id: 'a', alt: 'The coach', caption: 'We left at six', src: pic('#26406b', '#f0b429') }, { id: 'b', alt: 'The lake', src: pic('#0f3d3a', '#cfe3d6') }] }]
export function Trip() {
  const [who, setWho] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [tab, setTab] = useState('seat')
  const [seat, setSeat] = useState<string | null>(null)
  const [taken, setTaken] = useState(['2A', '2B', '4C'])
  const [spent, setSpent] = useState<{ sum: string; value: number }[]>([])
  const [n, setN] = useState<number | null>(0)
  const [things, setThings] = useState<GlassShoppingCartItem[]>([])
  const [open, setOpen] = useState(false)
  useEffect(() => { const t = setTimeout(() => setThings([{ id: 'cape', title: 'Rain cape', price: 12.9, quantity: 1, max: 2 }, { id: 'cup', title: 'Tin cup', price: 6.5, originalPrice: 9, quantity: 2 }, { id: 'lamp', title: 'Head lamp', price: 19, soldOut: true }]), 500); return () => clearTimeout(t) }, [])
  if (!who) return (
    <div className="grid min-h-dvh place-items-center bg-gradient-to-br from-emerald-700 to-sky-900 p-6">
      <div className="flex w-full max-w-sm flex-col gap-6"><h1 className="text-center text-2xl font-semibold text-white">Class 7b goes to the lake</h1>
        <GlassSignInButtons variant="glass" last="school" error={error} errorLabel={(e) => (e instanceof Error ? e.message : null)} onSignIn={async (v) => { log('sign', v); setError(null); await later(500); if (v === 'code') throw new Error('The code is a year old.'); if (v === 'away') return new Promise(() => {}); setWho(v) }}>
          <GlassSignInButton value="school" icon={<HugeiconsIcon icon={UserIcon} />}>School account</GlassSignInButton><GlassSignInButton value="code" icon={<HugeiconsIcon icon={FavouriteIcon} />}>A code from the letter</GlassSignInButton><GlassSignInButton value="away">Elsewhere</GlassSignInButton><GlassSignInButton value="link" asChild><a href="#guest">As a guest</a></GlassSignInButton>
        </GlassSignInButtons></div>
    </div>
  )
  const all = spent.reduce((a, b) => a + b.value, 0)
  return (
    <div className="flex h-dvh flex-col overflow-y-auto bg-stage px-4 text-neutral-900 dark:text-white">
      <GlassPageHeader title="To the lake" description="Friday at six." actions={<GlassSoftButton size="lg" onClick={() => { setWho(null); setError('You were signed out.') }}>Leave</GlassSoftButton>}><GlassTabs aria-label="Part" value={tab} onValueChange={setTab} options={[{ value: 'seat', label: 'Seat' }, { value: 'purse', label: 'Purse' }, { value: 'pack', label: 'Pack' }]} /></GlassPageHeader>
      <div className="flex shrink-0 flex-col gap-5 py-5">
        {tab === 'seat' && <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
          <GlassPanel className="p-5"><GlassForm onSubmit={async (v: any) => { log('sent', v); await later(500); const s = String(v.seat); if (s === '1A') { setTaken((t) => [...t, '1A']); return { seat: 'Somebody was quicker.' } } setSeat(s) }}>
            <GlassField name="kid"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Who goes?</GlassFieldError></GlassField>
            <GlassField name="seat"><GlassFieldLabel>Seat</GlassFieldLabel><GlassSeatPicker name="seat" stage="Driver" size="lg" max={1} rows={ROWS} taken={taken} onValueChange={(v) => log('seat', v)} /></GlassField>
            <div className="flex items-center gap-3"><GlassFormMessage sent="The seat is yours" /><GlassSoftButton type="reset" size="lg" className="ms-auto">Reset</GlassSoftButton><GlassFormSubmit>Take it</GlassFormSubmit></div>
          </GlassForm></GlassPanel>
          <div className="flex flex-col gap-5"><GlassTiltCard className="w-72 p-5"><GlassTiltLayer depth={40}><h2 className="text-lg font-semibold">{seat ? `Seat ${seat}` : 'No seat yet'}</h2></GlassTiltLayer><p>Coach 2</p><GlassTiltLayer depth={30} className="mt-3"><GlassSoftButton disabled={!seat} onClick={() => { log('given back', seat); setSeat(null) }}>Give it back</GlassSoftButton></GlassTiltLayer><GlassAnalogClock variant="bare" at="2026-10-16T06:00Z" timeZone="UTC" size="sm" label="Leaves" className="mt-3" /></GlassTiltCard>
            {seat && <GlassSeatPicker readOnly aria-label="Your seat" stage={false} legend={false} size="sm" rows={ROWS} value={[seat]} />}</div>
        </div>}
        {tab === 'purse' && <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[auto_1fr]">
          <GlassCalculator value={n} onValueChange={(v) => setN(v)} onResult={(value, sum) => { log('=', value, sum); setSpent((s) => [...s, { value, sum }]) }} />
          <GlassTreeTable aria-label="Spent" columns={[{ accessor: 'name', header: 'What' }, { accessor: 'v', header: 'Lari', align: 'end', width: 70 }]} data={[{ id: 'all', name: 'All of it', v: all, children: spent.map((s, i) => ({ id: `s${i}`, name: s.sum, v: s.value })) }]} defaultExpanded={['all']} density="compact" />
          <GlassButton onClick={() => { setSpent([]); setN(0) }}>Begin again</GlassButton>
        </div>}
        {tab === 'pack' && <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2"><GlassShoppingCart items={things} currency="GEL" onQuantityChange={(id, q) => { log('q', id, q); setThings((t) => t.map((x) => (x.id === id ? { ...x, quantity: q } : x))) }} onRemove={(id) => setThings((t) => t.filter((x) => x.id !== id))} onCheckout={() => { log('pay'); setTab('purse') }} />
          <div data-preview="" data-theme="light" className="rounded-3xl bg-white p-5 text-neutral-900 data-[theme=dark]:bg-neutral-900 data-[theme=dark]:text-white"><p className="mb-3">How the tent looks at night</p><GlassThemeSwitcher target="[data-preview]" showLabel options={['light', 'dark']} defaultValue="light" onValueChange={(v) => log('preview', v)} /><GlassCard className="mt-4 p-4">The tent</GlassCard></div></div>}
        <GlassButton onClick={() => setOpen(true)}>Last year</GlassButton>
        <GlassStoryViewer row={false} people={PEOPLE} open={open} onOpenChange={(o, d) => { log('open', o, d.reason); setOpen(o) }} duration={1} onSeen={(s) => log('seen', s.id)} />
        <div className="h-60 rounded-[28px] bg-gradient-to-r from-sky-600 to-emerald-600 p-4" />
      </div>
      <div className="mt-auto shrink-0 bg-gradient-to-r from-emerald-700 to-sky-800 p-4"><GlassFooter variant="glass"><GlassFooterLinks><GlassFooterGroup title="Help"><GlassFooterLink href="#call">Call the teacher</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Rules"><GlassFooterLink href="#quiet">Quiet hours</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>Class 7b</GlassFooterEnd></GlassFooter></div>
    </div>
  )
}
