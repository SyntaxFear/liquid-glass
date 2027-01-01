import { useEffect, useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a)
export const Tabs = () => { const [items, set] = useState(Array.from({ length: 9 }, (_, i) => ({ value: `t${i}`, label: `Tram ${i + 1} to the harbour` }))); W.items = items; const [v, setV] = useState<string | null>('t0'); W.v = v; return <div className="p-4"><GlassBrowserTabs aria-label="Trams" items={items} onItemsChange={set} value={v} onValueChange={setV}>{items.map((i) => <GlassBrowserTabsPanel key={i.value} value={i.value} className="h-[900px] p-4">{i.label}</GlassBrowserTabsPanel>)}</GlassBrowserTabs></div> }
export const Hold = () => { const [off, setOff] = useState(false); W.off = setOff; return <div className="grid h-[1800px] content-start justify-items-start gap-4 p-4 pt-60"><GlassHoldButton disabled={off} onConfirm={() => log('door')}>Hold to open the doors</GlassHoldButton><GlassHoldButton variant="soft" resetAfter={600} onConfirm={async () => { log('bell') }} successLabel="Rang">Hold to ring</GlassHoldButton></div> }
export const Live = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((x) => x + 1), 120); return () => clearInterval(t) }, [])
  return <div className="grid grid-cols-1 gap-6 p-4"><GlassLeaderboard aria-label="Trams" goodWhen="down" podium format={(s) => `${s.toFixed(1)} s`} items={['Ada', 'Bo', 'Cem', 'Duru', 'Ece'].map((name, i) => ({ id: name, name, score: 60 + ((n * (i + 3)) % 17), onSelect: () => log(name) }))} /><GlassStorageMeter label="Seats" max={40} format={String} data={[{ label: 'Sitting', value: 30 + (n % 20) }]} /><GlassAnalogClock at={'nonsense'} label="Broken" size="md" /><GlassCountryPicker aria-label="Country" defaultValue="XX" /></div> }
export const Cloud = () => <GlassWordCloud aria-label="Words" data={Array.from({ length: 70 }, (_, i) => ({ label: `word${i}`, value: 70 - i }))} />
export const Room = () => { const [won, set] = useState(false); return <GlassSheet><GlassSheetTrigger>Timetable</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Timetable</GlassSheetTitle><GlassSheetBody><GlassConfetti active={won}><GlassButton onClick={() => set(!won)}>On time</GlassButton></GlassConfetti>{Array.from({ length: 50 }, (_, i) => <p key={i} className="py-2">{i}:00</p>)}<GlassBackToTop after={100} /></GlassSheetBody></GlassSheetContent></GlassSheet> }
