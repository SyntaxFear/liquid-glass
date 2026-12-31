'use client'
import { useEffect, useState } from 'react'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
/** A festival on a phone: what is on, the words of the song that is sung now, what to pack. */
const W = globalThis as any, log = (s: string) => (W.L ??= []).push(s)
const SONGS: Record<string, string[]> = { en: Array.from({ length: 16 }, (_, i) => `Line ${i + 1} of the river song`), ge: Array.from({ length: 16 }, (_, i) => `სტრიქონი ${i + 1}, მდინარის სიმღერა`) }
const STAGES = ['River', 'Hill', 'Barn', 'Wood', 'Tent']
const PACK = ['Tent', 'Boots', 'Lamp']
export const App = () => {
  const [now, setNow] = useState(20)
  const [lang, setLang] = useState('en')
  const [stages, setStages] = useState(STAGES)
  const [mine, setMine] = useState<string[]>(['River'])
  const [packed, setPacked] = useState<string[]>([])
  const [pack, setPack] = useState(PACK)
  const [view, setView] = useState('on')
  const [votes, setVotes] = useState<Record<string, number>>({ fiddle: 9, rain: 5, dance: 4, mud: 2, chai: 1 })
  useEffect(() => { const t = setInterval(() => setNow((n) => n + 0.5), 500); return () => clearInterval(t) }, [])
  return <div className="min-h-dvh bg-[#f3e9dc] pb-28 text-neutral-900 dark:bg-[#1d1712] dark:text-white"><main id="main" className="mx-auto max-w-3xl space-y-5 p-4">
    <GlassTabs aria-label="View" value={view} onValueChange={setView} options={[{ value: 'on', label: 'On now' }, { value: 'pack', label: 'Packing' }, { value: 'say', label: 'Said' }]} />
    <div hidden={view !== 'on'}><GlassBentoGrid columns={3}>{stages.map((s, i) => <GlassBentoTile key={s} across={i === 0 ? 2 : 1} down={i === 0 ? 2 : 1} title={<h2>{s}</h2>} description={mine.includes(s) ? 'In your plan' : 'Free entry'}><div className="flex flex-wrap gap-2"><GlassSoftButton onClick={() => setStages((all) => [s, ...all.filter((x) => x !== s)])}>First</GlassSoftButton><GlassSoftButton onClick={() => setMine((m) => (m.includes(s) ? m.filter((x) => x !== s) : [...m, s]))}>{mine.includes(s) ? 'Leave' : 'Go'}</GlassSoftButton></div></GlassBentoTile>)}</GlassBentoGrid></div>
    <div hidden={view !== 'pack'} className="space-y-4"><GlassOnboardingChecklist title="Before you go" doneTitle="All packed" value={packed} onValueChange={(v) => { log('pack ' + v); setPacked(v) }} steps={pack.map((s) => ({ value: s, label: s, description: `Is the ${s.toLowerCase()} in the bag?`, action: <GlassSoftButton onClick={() => setPacked((p) => [...p, s])}>It is in</GlassSoftButton> }))} /><GlassButton onClick={() => setPack((p) => [...p, 'Towel ' + p.length])}>One more thing</GlassButton></div>
    <div hidden={view !== 'say'} className="space-y-4"><GlassWordCloud aria-label="Said" data={Object.entries(votes).map(([label, value]) => ({ label, value }))} /><div className="flex flex-wrap gap-2">{Object.keys(votes).map((w) => <GlassSoftButton key={w} onClick={() => setVotes((v) => ({ ...v, [w]: v[w] + 5 }))}>{w}</GlassSoftButton>)}</div><GlassWorldClock aria-label="Radio" seconds cities={[{ timeZone: 'Asia/Tbilisi' }, { timeZone: 'Europe/Dublin' }]} /></div>
    <GlassSheet><GlassSheetTrigger>Sing along</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>River, now</GlassSheetTitle><GlassSelect label="Words" options={[{ value: 'en', label: 'English' }, { value: 'ge', label: 'ქართული' }]} value={lang} onValueChange={(v) => v && setLang(v)} /><GlassSheetBody><GlassLyrics variant="bare" value={now} onValueChange={(t) => { log('to ' + t); setNow(t) }} lines={SONGS[lang].map((text, i) => ({ time: i * 3, text }))} className="h-72" /></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
  </main>
  <GlassDock aria-label="Plan" size="md" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">{mine.map((s) => <GlassDockItem key={s} label={s} icon={<b>{s[0]}</b>} running={s === stages[0]} onSelect={async () => { await new Promise((d) => setTimeout(d, 400)); log('stage ' + s); setStages((all) => [s, ...all.filter((x) => x !== s)]); setView('on') }} />)}{mine.length > 0 && <GlassDockSeparator />}<GlassDockItem label="Packing" icon={<b>?</b>} badge={pack.length - packed.length} badgeLabel={(n) => `${n} to pack`} onSelect={() => setView('pack')} /><GlassDockItem label="Map" icon={<b>M</b>} asChild><a href="#map" /></GlassDockItem></GlassDock></div>
}
