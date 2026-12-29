import { useEffect, useMemo, useState } from 'react'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const names = ['Ana Beridze', 'Kwame Mensah', 'Yuki Ono', 'Priya Raman', 'Jonas Weber', 'Amara Osei', 'Mina Sato', 'Tomás Silva', 'Lena Fischer', 'Ingrid Dahl', 'Tariq Aziz', 'Joaquín Vidal']
/** A game that runs: scores change, one filters by team, times or points, opens somebody in a sheet. */
export const Race = () => {
  const [score, set] = useState(() => names.map((_, i) => 900 - i * 31)), [team, setTeam] = useState<'all' | 'red'>('all'), [kind, setKind] = useState<'points' | 'time'>('points'), [who, setWho] = useState<string | null>(null)
  useEffect(() => { (window as any).bump = (i: number, by: number) => set((all) => all.map((one, k) => (k === i ? one + by : one))) }, [])
  const items = useMemo(() => names.map((name, i) => ({ id: name, name, me: i === 9, score: kind === 'points' ? score[i] : 200 - score[i] / 9, change: (i % 5) - 2, onSelect: () => setWho(name) })).filter((_, i) => team === 'all' || i % 2), [score, team, kind])
  return <div className="mx-auto grid max-w-md gap-4 p-4">
    <div className="flex flex-wrap gap-3"><GlassTabs aria-label="Team" value={team} onValueChange={setTeam} options={[{ value: 'all', label: 'All' }, { value: 'red', label: 'Red' }]} /><GlassTabs aria-label="Kind" value={kind} onValueChange={setKind} options={[{ value: 'points', label: 'Points' }, { value: 'time', label: 'Times' }]} /></div>
    <GlassCard className="p-3"><GlassLeaderboard aria-label="Race" podium variant="bare" max={6} items={items} goodWhen={kind === 'points' ? 'up' : 'down'} format={kind === 'points' ? undefined : (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`} /></GlassCard>
    <GlassSheet open={!!who} onOpenChange={(o) => { if (!o) setWho(null) }}><GlassSheetContent><GlassSheetTitle>{who}</GlassSheetTitle><GlassSheetBody>Seven races this year.</GlassSheetBody></GlassSheetContent></GlassSheet>
  </div>
}
void GlassSearch
