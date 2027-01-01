// The office of a charity run: the poster (font, gradient, shadow), the page with voices of runners, how many sign up, what they bring in, teams one follows.
import { useEffect, useState } from 'react'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassField, GlassFieldHint, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).heard ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const G0 = 'linear-gradient(90deg, #ff2d55, #6155f5)'
const YEARS: Record<string, (number | null)[]> = { '2026': [18400, 5200, 2300, 1710], '2025': [9100, 4000, 1900, 1850], '2024': [6000, null, 1200, 900] }
const STEPS = ['Opened the page', 'Chose a distance', 'Left their name', 'Ran']
const TEAMS = ['Night Nurses', 'Old Bridge School', 'The Post Office']
type Look = { font: string | null; ground: string; shadow: { x: number; y: number }; words: string }
export function App() {
  const [view, setView] = useState('poster'), [look, setLook] = useState<Look>({ font: 'Georgia', ground: G0, shadow: { x: 0, y: -8 }, words: 'Run for the lake' }), [kept, setKept] = useState(look), [was, setWas] = useState<Look[]>([])
  const [year, setYear] = useState('2026'), [nums, setNums] = useState<(number | null)[] | null>(null), [step, setStep] = useState<number | null>(null), [km, setKm] = useState<string | number | null>(null), [gift, setGift] = useState<number | null>(null), [runs, setRuns] = useState<string[]>([]), [team, setTeam] = useState<string[]>([])
  useEffect(() => { setNums(null); setStep(null); const t = setTimeout(() => setNums(YEARS[year]!), 500); return () => clearTimeout(t) }, [year])
  const change = (c: Partial<Look>) => setLook((l) => ({ ...l, ...c })), dirty = JSON.stringify(look) !== JSON.stringify(kept)
  const data = STEPS.map((label, i) => ({ label, value: nums?.[i] ?? null, ...(i === 3 ? { tone: 'green' as const } : {}) }))
  const poster = <div data-poster="" style={{ background: look.ground, fontFamily: look.font ?? undefined }} className="grid h-44 place-items-center rounded-3xl p-4 text-center text-3xl text-white"><span style={{ textShadow: `${look.shadow.x}px ${-look.shadow.y}px 6px #0008` }}>{look.words}</span></div>
  return (
    <div className="min-h-dvh p-4 text-neutral-900 dark:text-white"><div className="mx-auto max-w-3xl">
      <header className="mb-4 flex flex-wrap items-center gap-3"><h1 className="min-w-0 flex-1 truncate text-xl font-semibold">Lake Run</h1><GlassFlipClock size="sm" aria-label="Start" at="2027-06-06T07:30:00Z" timeZone="UTC" hour12={false} /><GlassSoftButton onClick={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Dark</GlassSoftButton></header>
      <GlassTabs aria-label="Views" value={view} onValueChange={setView} options={[{ value: 'poster', label: 'Poster' }, { value: 'page', label: 'Sign up' }, { value: 'figures', label: 'Figures' }, { value: 'teams', label: 'Teams' }]} />
      <div className="mt-5">
      {view === 'poster' && <div className="grid gap-4 md:grid-cols-2"><div className="flex flex-col gap-3">{poster}<div className="flex gap-2"><GlassButton material="tinted" disabled={!dirty} onClick={() => { setWas((w) => [...w, kept]); setKept(look); toast.success('Poster kept') }}>Keep</GlassButton><GlassButton disabled={!was.length} onClick={() => { const l = was[was.length - 1]!; setWas((w) => w.slice(0, -1)); setLook(l); setKept(l) }}>Undo</GlassButton></div><output className="text-xs break-all">{look.font ?? 'none'} {look.ground} {look.shadow.x},{look.shadow.y}</output></div>
        <GlassPanel className="flex flex-col gap-4 p-5">
          <GlassField><GlassFieldLabel>Words</GlassFieldLabel><GlassInput value={look.words} onChange={(e) => change({ words: e.target.value })} className="w-full" /></GlassField>
          <GlassField><GlassFieldLabel>Font</GlassFieldLabel><GlassFontPicker value={look.font} onValueChange={(font) => { change({ font }); say('font ' + font) }} suggested={['Georgia', 'Courier New']} className="w-full" /></GlassField>
          <GlassField><GlassFieldLabel>Ground</GlassFieldLabel><GlassGradientPicker value={look.ground} onValueChange={(ground) => change({ ground })} onValueCommit={(g) => say('ground ' + g)} presets={[{ value: 'linear-gradient(0deg, #34c759, #0088ff)', label: 'Meadow' }, 'radial-gradient(circle, #ffcc00, #ff2d55)']} /></GlassField>
          <GlassXYPad aria-label="Shadow" className="w-full" x={{ label: 'Across', min: -20, max: 20 }} y={{ label: 'Up', min: -20, max: 20 }} value={look.shadow} onValueChange={(shadow) => change({ shadow })} defaultValue={{ x: 0, y: -8 }} />
        </GlassPanel></div>}
      {view === 'page' && <div className="grid gap-4 md:grid-cols-2"><div className="flex flex-col gap-4">{poster}<GlassPanel className="p-5"><GlassTestimonial name="Marta Lindqvist" description="Ran ten, walked the last two" rating={4} lines={3} trailing="2026">I had not run since school. My daughter signed us both up on a Tuesday, and by Sunday I had shoes. It rained on the whole way round the lake, somebody handed me soup at kilometre eight, and I have told everybody since that it was sunshine.</GlassTestimonial></GlassPanel></div>
        <GlassPanel className="p-5"><GlassForm className="flex flex-col gap-4" onSubmit={async (v: any) => { say('sent ' + JSON.stringify(v)); await wait(500); if (v.name === 'Ana') return { name: 'Ana has signed up already.' }; setRuns((r) => [...r, `${v.name}, ${v.km} km, ${v.gift || 0} €`]); setNums((n) => n && [n[0]! + 1, (n[1] ?? 0) + 1, n[2]! + 1, n[3]!]) }}>
          <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Who runs?</GlassFieldError></GlassField>
          <GlassField name="km"><GlassFieldLabel>Distance</GlassFieldLabel><GlassWheelPicker required value={km} onValueChange={(v) => { setKm(v); say('km ' + v) }} options={[{ value: '3', label: '3 km' }, { value: '5', label: '5 km' }, { value: '10', label: '10 km' }, { value: '21', label: 'Half marathon', disabled: true }]} /><GlassFieldError match="valueMissing">How far?</GlassFieldError></GlassField>
          <GlassField name="gift"><GlassFieldLabel>Gift, in euros</GlassFieldLabel><div className="flex gap-2"><GlassNumberInput value={gift} onValueChange={setGift} min={0} className="min-w-0 flex-1" /><GlassPopover><GlassPopoverTrigger className="h-10 px-4">Work out</GlassPopoverTrigger><GlassPopoverContent aria-label="Work out the gift"><GlassCalculator size="sm" className="w-full" defaultValue={gift ?? 0} onResult={(r, s) => { setGift(Math.max(0, r)); say(s + ' = ' + r) }} /></GlassPopoverContent></GlassPopover></div><GlassFieldHint>So much for each kilometre, times the kilometres.</GlassFieldHint></GlassField>
          <GlassFormMessage sent="See you at the lake." /><GlassFormSubmit>Sign up</GlassFormSubmit></GlassForm><ul className="mt-3 text-sm">{runs.map((r, i) => <li key={i}>{r}</li>)}</ul></GlassPanel></div>}
      {view === 'figures' && <GlassPanel className="flex flex-col gap-4 p-5"><div className="flex flex-wrap items-end gap-3"><GlassSelect label="Year" value={year} onValueChange={(v) => v && setYear(v)} options={Object.keys(YEARS).map((v) => ({ value: v, label: v }))} /><GlassSheet side="bottom"><GlassSheetTrigger>Calculator</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Calculator</GlassSheetTitle><GlassSheetBody><GlassCalculator className="mx-auto" value={step === null ? null : data[step]!.value} onResult={(r, s) => say(s + ' = ' + r)} /></GlassSheetBody></GlassSheetContent></GlassSheet></div>
        <GlassFunnelChart aria-label="From a visit to the run" data={data} empty={nums ? 'No figures' : 'Counting'} active={step} onActiveChange={(i) => { setStep(i); say('step ' + i) }} /><p className="text-sm">{step === null ? 'Point at a step.' : `${STEPS[step]}: ${data[step]!.value ?? 'nobody counted'}`}</p></GlassPanel>}
      {view === 'teams' && <GlassItemGroup aria-label="Teams">{TEAMS.map((t) => <GlassItem key={t} title={t} description={team.includes(t) ? 'You run with them' : 'Looking for runners'} actions={<GlassFollowButton variant="soft" tone="green" label="Join" pressedLabel="Joined" undoLabel="Leave" aria-label={`Join ${t}`} pressed={team.includes(t)} onPressedChange={async (on, d) => { if (on && team.length >= 2) { d.cancel(); toast('Two teams at most'); return } setTeam((a) => (on ? [...a, t] : a.filter((x) => x !== t))) }} />} />)}</GlassItemGroup>}
      </div></div><GlassToaster />
    </div>)
}
