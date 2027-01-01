'use client'
// The desk of a quiz show: the host signs in with a code, puts the rounds in order, takes the teams in, and counts.
import { useEffect, useRef, useState } from 'react'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassSheet, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassForm, GlassFormSubmit, GlassFormMessage } from '@/components/liquid-glass/glass-form'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const toast = createToaster()
const I = ({ d }: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d={d} /></svg>
const rounds0 = [['warm', 'Warm-up', '5'], ['maps', 'Maps without names', '10'], ['songs', 'Songs backwards', '8'], ['last', 'The last ten', '10']].map(([value, label, trailing]) => ({ value, label, trailing: `${trailing} min` }))
const people = ['Ana', 'Kofi', 'Mei', 'Tariq', 'Lena'].map((n) => ({ value: n.toLowerCase(), label: n }))
const questions: any[] = [{ id: 'q1', title: 'Which river is the longest?', required: true, options: [{ value: 'nile', label: 'Nile' }, { value: 'lena', label: 'Lena' }] }, { id: 'q2', type: 'multiple', title: 'Which are islands?', options: [{ value: 'crete', label: 'Crete' }, { value: 'malta', label: 'Malta' }, { value: 'laos', label: 'Laos' }] }, { id: 'q3', type: 'text', title: 'Name a tree', placeholder: 'One word' }]
export function App() {
  const [inn, setIn] = useState(false); const [wrong, setWrong] = useState(false); const [at, setAt] = useState('rounds'); const [rounds, setRounds] = useState(rounds0); const [banner, setBanner] = useState(true); const [sheet, setSheet] = useState(false); const [emoji, setEmoji] = useState<string | null>('🦉')
  const [teams, setTeams] = useState([{ value: 't1', label: '🐝 Bees', description: 'Ana, Kofi', column: 'wait' }]); const [level, setLevel] = useState(3); const [vol, setVol] = useState(40); const [points, setPoints] = useState(120); const [left, setLeft] = useState(0); const fail = useRef(true)
  useEffect(() => { if (!left) return; const t = setTimeout(() => setLeft((n) => n - 1), 120); return () => clearTimeout(t) }, [left])
  if (!inn) return <main className="grid min-h-dvh place-items-center bg-white text-neutral-900"><div className="grid justify-items-center gap-4"><h1 className="text-2xl font-semibold">Host desk</h1><GlassOtpInput aria-label="Host code" length={4} invalid={wrong} onValueChange={() => setWrong(false)} onComplete={async (c: string) => { await new Promise((r) => setTimeout(r, 300)); c === '1234' ? setIn(true) : setWrong(true) }} /><p role="status">{wrong ? 'Not that one' : ''}</p></div></main>
  return <div className="min-h-dvh bg-white pb-28 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
    <GlassBanner open={banner} onOpenChange={setBanner} dismissible action={<GlassBannerAction onClick={() => setAt('teams')}>Teams</GlassBannerAction>}>Doors open at seven</GlassBanner>
    <main className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-6 px-4 pt-6"><h1 className="text-2xl font-semibold">Quiz night</h1>
      <GlassTabs aria-label="Desk" value={at} onValueChange={setAt} options={[{ value: 'rounds', label: 'Rounds' }, { value: 'teams', label: 'Teams' }, { value: 'play', label: 'Play' }]} />
      {at === 'rounds' && <><GlassSortableList aria-label="Rounds" items={rounds} onItemsChange={setRounds} className="max-w-md" /><p>First: {rounds[0].label}</p><GlassField className="w-60"><GlassFieldLabel>Level</GlassFieldLabel><GlassRating value={level} onValueChange={(v: any) => setLevel(v)} /></GlassField></>}
      {at === 'teams' && <><GlassKanban aria-label="Teams" columns={[{ value: 'wait', label: 'At the door' }, { value: 'in', label: 'Seated' }]} cards={teams} onCardsChange={setTeams as any} className="h-72" /><GlassPanel className="flex flex-wrap items-center gap-4 p-4"><GlassQrCode value="https://quiz.example/join/7QK2" label="Join" className="w-28" /><div className="grid gap-2"><p>quiz.example/join/7QK2</p><GlassCopyButton value="https://quiz.example/join/7QK2" /></div></GlassPanel></>}
      {at === 'play' && <><GlassQuestionnaire aria-label="Round one" questions={questions} onComplete={async (a: any) => { await new Promise((r) => setTimeout(r, 400)); if (fail.current) { fail.current = false; throw new Error('x') } setPoints((p) => p + (a.q1 === 'nile' ? 40 : 0)); toast('Round one is in') }} /><div className="flex flex-wrap items-center gap-8"><GlassProgressCircle value={100 - left} size="lg" label="Time" /><GlassButton size="sm" onClick={() => setLeft(20)}>Start the clock</GlassButton><GlassKnob aria-label="Applause" value={vol} defaultValue={40} onValueChange={setVol} /><p className="text-3xl"><GlassNumberTicker value={points} /> points</p></div><GlassToggleGroup aria-label="Lights" defaultValue="warm"><GlassToggleGroupItem value="warm">Warm</GlassToggleGroupItem><GlassToggleGroupItem value="cold">Cold</GlassToggleGroupItem></GlassToggleGroup><GlassMarquee>{teams.map((t) => <span key={t.value} className="px-4">{t.label}</span>)}</GlassMarquee></>}
    </main>
    <GlassFloatingActionButton label="Add" className="fixed" actions={[{ label: 'Team', icon: <I d="M4 12h16M12 4v16" />, onSelect: () => setSheet(true) }, { label: 'Round', icon: <I d="M4 7h16M4 12h16M4 17h10" />, onSelect: () => { setRounds((r) => [...r, { value: `r${r.length}`, label: `Round ${r.length + 1}`, trailing: '5 min' }]); setAt('rounds') } }]} />
    <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>New team</GlassSheetTitle><GlassSheetDescription>Two to five people.</GlassSheetDescription><GlassForm onSubmit={async (v: any) => { await new Promise((r) => setTimeout(r, 300)); setTeams((l) => [...l, { value: `t${Date.now()}`, label: `${emoji ?? ''} ${v.team}`, description: [v.who].flat().join(', '), column: 'wait' }]); setSheet(false); setAt('teams'); toast(`${v.team} can come in`) }}>
      <div className="flex items-end gap-3"><GlassEmojiPicker aria-label="Badge" onEmojiSelect={setEmoji}>{emoji}</GlassEmojiPicker><GlassField name="team" className="flex-1"><GlassFieldLabel>Team</GlassFieldLabel><GlassInput required className="w-full" /></GlassField></div>
      <GlassField name="who"><GlassFieldLabel>Who</GlassFieldLabel><GlassMultiSelect options={people} required className="w-full" /></GlassField><GlassField name="phone"><GlassFieldLabel>Phone</GlassFieldLabel><GlassPhoneInput defaultCountry="GE" className="w-full" /></GlassField><GlassFormMessage /><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassFormSubmit>Add team</GlassFormSubmit></GlassSheetFooter></GlassForm></GlassSheetContent></GlassSheet>
    <GlassToaster toaster={toast} title="Notes" /></div>
}
