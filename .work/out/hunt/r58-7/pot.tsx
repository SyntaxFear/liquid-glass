'use client'
// A pottery studio: its sign for the door (a font, a theme of its own, a guest's words), glazes on cards, the kiln's timer, the members' pages.
import { useEffect, useRef, useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const SEC = 1000, MIN = 60_000, HOUR = 3_600_000
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden><path d={d} /></svg>
const GLAZES = [['Celadon', '#9dbfa8', 1280], ['Tenmoku', '#4a2c20', 1300], ['Ash', '#b9b09a', 1260], ['Oxblood', '#7c1f24', 1290], ['Cobalt', '#28488f', 1240]] as const
const FONTS = [...['DejaVu Serif', 'Liberation Serif', 'Spectral'].map((family) => ({ family, category: 'Serif' })), ...['DejaVu Sans', 'Liberation Sans'].map((family) => ({ family, category: 'Sans serif' })), ...['DejaVu Sans Mono', 'Liberation Mono'].map((family) => ({ family, category: 'Monospace' }))]
const WORDS = ['I came for a bowl and left with a hobby. My first one leans a little, as I do, and it stands on the window where everybody has to look at it.', 'Warm room, cold clay, good tea.']
const clock = (ms: number) => `${Math.floor(ms / HOUR)}:${String(Math.floor(ms / MIN) % 60).padStart(2, '0')}:${String(Math.floor(ms / SEC) % 60).padStart(2, '0')}`
const tries: Record<string, number> = {}
const loadFont = async (f: string) => { log('font ' + f); tries[f] = (tries[f] ?? 0) + 1; await wait(200); if (f === 'Spectral' && tries[f] === 1) throw new Error('404') }

let saves = 0
export function App() {
  const [tab, setTab] = useState('sign'), [font, setFont] = useState<string | null>('DejaVu Serif'), [who, setWho] = useState(0), [large, setLarge] = useState(false), [saved, setSaved] = useState<string>()
  const [glaze, setGlaze] = useState(0), [fire, setFire] = useState<number | null>(2 * HOUR), [left, setLeft] = useState<number | null>(null), [total, setTotal] = useState(0), [unit, setUnit] = useState<any>(['hours', 'minutes'])
  const [edit, setEdit] = useState(false), [bowls, setBowls] = useState([12, 9, 9, 4]), [plan, setPlan] = useState('open')
  const { choice, ask } = useCookieConsent({ storageKey: 'pot' })
  const scroll = useRef<HTMLDivElement>(null)
  useEffect(() => { if (left === null) return; if (left <= 0) { setLeft(null); log('fired'); toast.success('The kiln is done'); setBowls((b) => [b[0], b[1], b[2], b[3] + 8]); return } const t = setTimeout(() => setLeft(left - total / 8), 250); return () => clearTimeout(t) }, [left])
  return <div className="text-neutral-900 dark:text-white"><GlassTabBar aria-label="Studio" value={tab} onValueChange={setTab} className="fixed bottom-4 left-1/2 z-10 -translate-x-1/2" items={[{ value: 'sign', label: 'Sign', icon: <Icon d="M4 5h16v9H4zM12 14v6" /> }, { value: 'kiln', label: 'Kiln', icon: <Icon d="M5 20V9a7 7 0 0 1 14 0v11zM9 20v-6h6v6" /> }, { value: 'club', label: 'Club', icon: <Icon d="M4 20a8 8 0 0 1 16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8" /> }]}>
    <GlassTabBarPanel value="sign"><div className="mx-auto max-w-3xl space-y-5 p-4 pb-28"><div className="flex items-center gap-3"><h1 className="me-auto text-xl font-semibold">{saved ? `Sign in ${saved}` : 'The sign on the door'}</h1><GlassThemeSwitcher target="#sign" storageKey="sign" size="sm" onValueChange={(t) => log('sign ' + t)} /></div>
      <div id="sign" className="group/sign rounded-[28px] bg-[#f3e3cf] p-5 text-black data-[theme=dark]:bg-[#3a241a] data-[theme=dark]:text-white" style={{ fontFamily: font ? `"${font}", sans-serif` : undefined }}><p className="pb-4 text-3xl">Clay & Co.</p><GlassTestimonial variant="plate" size={large ? 'lg' : 'md'} name={['Ana Beridze', 'Mateo Silva'][who]} description="A guest" rating={5 - who} lines={2}>{WORDS[who]}</GlassTestimonial></div>
      <div className="flex flex-wrap items-center gap-4"><GlassSoftButton onClick={() => setWho(1 - who)}>Another guest</GlassSoftButton><label className="flex items-center gap-2"><Switch checked={large} onChange={setLarge} aria-label="Large" />Large</label></div>
      <GlassForm className="space-y-4" onSubmit={async (v: any) => { log(JSON.stringify(v)); await wait(400); if (saves++ === 0) return { font: 'The printer does not have it.' } as any; setSaved(v.font); toast.success('Printed') }}><GlassField name="font"><GlassFieldLabel>Font</GlassFieldLabel><GlassFontPicker required fonts={FONTS} loadFont={loadFont} suggested={['Spectral']} suggestedLabel="On last year's sign" value={font} onValueChange={(f) => { log('value ' + f); setFont(f) }} /><GlassFieldHint>As on the cups</GlassFieldHint><GlassFieldError match="valueMissing">Choose one.</GlassFieldError><GlassFieldError match="customError" /></GlassField><GlassFormMessage /><GlassFormSubmit>Print it</GlassFormSubmit></GlassForm></div></GlassTabBarPanel>
    <GlassTabBarPanel value="kiln"><div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 p-4 pb-28 md:grid-cols-2"><div className="space-y-5"><h1 className="text-xl font-semibold">{GLAZES[glaze][0]}, {GLAZES[glaze][2]} °C</h1><GlassCardStack variant="bare" loop aria-label="Glazes" className="h-72 max-w-56" value={glaze} onValueChange={(g) => { log('glaze ' + g); setGlaze(g) }}>{GLAZES.map(([n, c]) => <figure key={n} className="flex size-full items-end rounded-[28px] p-5 text-white" style={{ background: c }}><figcaption>{n}</figcaption></figure>)}</GlassCardStack><GlassSelect label="Glaze" options={GLAZES.map(([n], i) => ({ value: String(i), label: n }))} value={String(glaze)} onValueChange={(v) => setGlaze(Number(v))} /></div>
      <GlassPanel className="space-y-4 self-start p-5"><h2 className="text-[17px] font-semibold">{left === null ? 'Fire for' : clock(left)}</h2><GlassDurationPicker aria-label="Fire for" className="w-full" units={unit} step={unit.length === 3 ? 10 : 5} min={10 * MIN} max={12 * HOUR} value={fire} disabled={left !== null} onValueChange={(v) => { log('fire ' + v / MIN); setFire(v) }} />{left !== null && <Progress aria-label="Fired" value={100 - (left / total) * 100} />}
        <div className="flex flex-wrap gap-2"><GlassSoftButton onClick={() => setUnit(unit.length === 2 ? ['hours', 'minutes', 'seconds'] : ['hours', 'minutes'])}>{unit.length === 2 ? 'With seconds' : 'Without seconds'}</GlassSoftButton><GlassSoftButton disabled={left !== null} onClick={() => setFire((f) => Math.min(12 * HOUR, (f ?? 0) + 15 * MIN))}>15 more</GlassSoftButton><GlassSoftButton variant="solid" disabled={!fire} onClick={() => { if (left !== null) return setLeft(null); setTotal(fire!); setLeft(fire) }}>{left === null ? 'Fire' : 'Stop'}</GlassSoftButton></div></GlassPanel>
      <div className="relative h-60 overflow-clip rounded-[28px] bg-[#7dd3fc] p-4"><div className="absolute -bottom-20 -left-10 size-56 rounded-full bg-[#0f766e]" /><GlassWeatherCard variant="glass" place="In the yard" temperature={left === null ? 4 : 31} condition={left === null ? 'fog' : 'clear'} className="relative w-56" note="By the kiln's door" /></div></div></GlassTabBarPanel>
    <GlassTabBarPanel value="club"><div className="relative mx-auto max-w-3xl p-4"><div ref={scroll} tabIndex={0} role="region" aria-label="Club" className="h-[70vh] space-y-8 overflow-y-auto p-2 pb-24"><h1 className="text-xl font-semibold">Club</h1><GlassLeaderboard aria-label="Bowls this year" items={['Ida', 'Bo', 'Cem', 'You'].map((name, i) => ({ id: name, name, score: bowls[i], me: i === 3, onSelect: () => setEdit(true) }))} /><GlassPricingTable variant="plain" currentPlan={plan} onChoose={async (p) => { await wait(400); setPlan(p); log('plan ' + p) }} plans={[{ value: 'open', title: 'Open door', price: 12, unit: 'an evening', features: ['A wheel'] }, { value: 'key', title: 'Own key', price: 80, unit: 'a month', features: ['A wheel', 'A shelf'] }]} /><div className="grid gap-4">{WORDS.map((w, i) => <GlassTestimonial key={i} name={['Ana Beridze', 'Mateo Silva'][i]}>{w}</GlassTestimonial>)}</div><GlassSoftButton variant="bare" onClick={ask}>Cookies: {choice ? Object.keys(choice).filter((k) => choice[k]).join(', ') : 'no answer'}</GlassSoftButton></div><GlassBackToTop className="absolute bottom-20" after={100} extended position="bottom-center" /></div></GlassTabBarPanel>
  </GlassTabBar>
    <GlassDialog open={edit} onOpenChange={setEdit}><GlassDialogContent><GlassDialogTitle>Your bowls</GlassDialogTitle><p className="py-4">{bowls[3]} so far</p><GlassButton onClick={() => { setBowls((b) => [b[0], b[1], b[2], b[3] + 5]); setEdit(false) }}>Five more</GlassButton></GlassDialogContent></GlassDialog>
    <GlassCookieConsent storageKey="pot" align="end" categories={[{ id: 'needed', label: 'Needed', required: true }, { id: 'map', label: 'Map' }]} /><GlassToaster />
  </div>
}
