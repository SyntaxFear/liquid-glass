import { useEffect, useState, type ReactNode } from 'react'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassIconPanel, GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassProse } from '@/components/liquid-glass/glass-typography'
import { Glyph, type GlyphName } from '@/components/liquid-glass/glass-parts'
const w = (typeof window === 'undefined' ? {} : window) as any
const of = (name: string, g: GlyphName, group?: string): GlassIcon => ({ name, icon: <Glyph name={g} />, group })
export const ICONS = [of('arrow-left', 'arrow-left', 'Arrows'), of('arrow-right', 'arrow-right', 'Arrows'), of('calendar', 'calendar', 'Time'), of('clock', 'clock', 'Time'), of('undo', 'undo', 'Arrows'), of('bin', 'trash')]
export const plans = [
  { value: 'solo', title: 'Solo', description: 'For one person and their notes.', price: 0, unit: 'for good', features: ['1 seat', '3 notebooks', { label: 'Shared pages', included: false }] },
  { value: 'team', title: 'Team', description: 'For people who write together.', price: { month: 15, year: 12 }, originalPrice: { year: 15 }, highlighted: true, badge: 'Most taken', features: ['10 seats', 'As many notebooks as you like', 'Shared pages'] },
]
export const periods = [{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a month, paid yearly' }]
const T = Date.now()
export const news = [
  { id: 'a', group: 'Mail', title: 'Inès Moreau', description: 'The contract is signed. Thank you both!', media: <Glyph name="file" />, time: T - 120000 },
  { id: 'b', group: 'Mail', title: 'Hollis Grant', description: 'Photos from Saturday', time: T - 3000000, read: true },
  { id: 'c', group: 'Calendar', title: 'Design review', description: 'In ten minutes, Room 2', time: T - 300000 },
]
const D = [{ label: 'Photos', value: 46.4e9 }, { label: 'Videos', value: 31.8e9 }, { label: 'Apps', value: 22.6e9 }]
export const P: Record<string, (c?: string) => ReactNode> = {
  coupon: (c) => <GlassCoupon className={c} offer="20% off" title="Your first order" description="On everything but gift cards" code="HELLO20" expires="2099-01-31" onApply={() => {}} />,
  xy: (c) => <GlassXYPad className={c} aria-label="Filter" x={{ label: 'Cutoff' }} y={{ label: 'Resonance' }} />,
  draw: (c) => <GlassDrawingCanvas className={c} aria-label="Sketch" />,
  icon: (c) => <GlassIconPicker className={c} aria-label="Icon" icons={ICONS} defaultValue="calendar" />,
  iconpanel: (c) => <GlassIconPanel className={c} icons={ICONS} defaultValue="calendar" />,
  card: (c) => <GlassCardInput className={c} defaultValue={{ number: '4242424242424242', expiry: '12/34', cvc: '123' }} />,
  flip: (c) => <GlassFlipCard className={`h-40 w-72 p-5 ${c ?? ''}`} aria-label="Porto" front={<h3>Porto</h3>} back={<p>Three nights, two trains, one long lunch.</p>} />,
  price: (c) => <GlassPricingTable className={c} plans={plans} periods={periods} defaultPeriod="year" onChoose={() => {}} />,
  store: (c) => <GlassStorageMeter className={c} label="Phone" max={128e9} data={D} />,
  clock: (c) => <GlassWorldClock className={c} cities={[{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Tokyo', name: 'Office' }]} at="2026-10-16T09:00Z" home="Europe/Lisbon" onRemove={() => {}} />,
  lang: (c) => <GlassLanguageSwitcher className={c} languages={['en', 'de', 'ka', 'ar', 'ja']} defaultValue="de" />,
  weather: (c) => <GlassWeatherCard className={c} place="Lisbon" temperature={16} condition="cloudy" high={19} low={12} hours={Array.from({ length: 12 }, (_, i) => ({ time: i ? `2026-10-16T${10 + i}:00` : 'Now', temperature: 16 + (i % 4), condition: i % 3 ? 'rain' : 'clear', rain: i % 3 ? 0.4 : 0 }) as const)} days={[{ date: 'Today', condition: 'cloudy', high: 19, low: 12 }, { date: '2026-10-17', condition: 'rain', high: 15, low: 11, rain: 0.8 }]} note="Updated at 14:05" />,
  island: (c) => <GlassDynamicIsland className={c} activities={[{ id: 't', label: 'Pasta timer', leading: <Glyph name="clock" />, trailing: '8 min', content: <><GlassPopoverTitle>Pasta</GlassPopoverTitle><GlassPopoverDescription>Ready in 8 minutes. The water boils already.</GlassPopoverDescription><GlassSoftButton size="lg">Stop</GlassSoftButton></> }, { id: 's', label: 'Song', leading: <Glyph name="play" />, content: 'x' }]} />,
  news: (c) => <GlassNotificationCenter className={c} defaultItems={news} maxVisible={1} />,
  steps: (c) => <GlassOnboardingChecklist className={c} title="Get ready to travel" defaultValue={['a']} steps={[{ value: 'a', label: 'Make an account', description: 'Your trips are kept there.' }, { value: 'h', label: 'Say where you start', description: 'So that we know your station.', action: <GlassSoftButton>Choose a station</GlassSoftButton> }, { value: 'f', label: 'Bring your friends', description: 'They see the plan.' }]} />,
  sign: (c) => <GlassSignInButtons className={c} last="email" error="There is no passkey for this page yet."><GlassSignInButton value="email" icon={<Glyph name="file" />}>Continue with email</GlassSignInButton><GlassSignInButton value="work">Continue with work</GlassSignInButton></GlassSignInButtons>,
}
export function Wrapped() {
  const [s, set] = useState<{ cls: string; k: number; only?: string[]; own?: string; per?: string; css?: string; tag?: string }>({ cls: '', k: 0 })
  useEffect(() => void (w.put = (o: object) => set((x) => ({ cls: '', css: '', own: undefined, per: '', tag: '', only: x.only, k: x.k + 1, ...o }))), [])
  const all = s.only ?? Object.keys(P), cols = [['coupon', 'xy', 'draw', 'icon', 'card', 'store', 'lang'], ['iconpanel', 'flip', 'clock', 'sign', 'island'], ['price', 'steps'], ['weather', 'news']]
  return (
    <main key={s.k} className={`p-3 ${s.cls}`}>
      {s.css ? <style>{s.css}</style> : null}
      <div className="grid grid-cols-4 items-start gap-4">
        {cols.map((c, i) => <div key={i} className="grid min-w-0 gap-5">{c.filter((n) => all.includes(n)).map((n) => <div key={n} data-p={n} className={`min-w-0 ${s.per ?? ''}`}>{s.tag ? <GlassProse className="max-w-none">{P[n](s.own)}</GlassProse> : P[n](s.own)}</div>)}</div>)}
      </div>
    </main>
  )
}
// text-right text-justify italic underline tracking-widest break-all leading-loose text-3xl whitespace-pre whitespace-pre-wrap max-w-[232px] font-serif font-bold leading-none uppercase select-none pointer-events-none pointer-events-auto cursor-pointer opacity-80 scale-95 rotate-1 will-change-transform overflow-hidden rounded-3xl isolate columns-2 indent-8 capitalize hyphens-auto
