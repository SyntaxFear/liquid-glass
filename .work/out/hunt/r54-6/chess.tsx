// A chess club's evening: who is ahead and how strong they are, one shows the other; sign up at the screen by the door; tonight's games clock; prizes looked through and taken.
import { useEffect, useMemo, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon } from '@hugeicons/core-free-icons'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
type P = { id: string; name: string; points: number; elo: number; games: number; from: string; team: string }
const PLAYERS: P[] = ['Nona', 'Maia', 'Gustav', 'Hiro', 'Ada', 'Piet', 'Zoe', 'Omar'].map((name, i) => ({ id: name.toLowerCase(), name, points: 8 - i * 0.5, elo: 1500 + ((i * 137) % 700), games: 10 + ((i * 7) % 9), from: ['GE', 'GE', 'SE', 'JP', 'GB', 'NL', 'FR', 'EG'][i], team: i % 2 ? 'Rooks' : 'Knights' }))
type Row = { id: string; name: string; points: number; children?: Row[] }
const columns: GlassTreeTableColumn<Row>[] = [{ accessor: 'name', header: 'Team' }, { accessor: 'points', header: 'Points', align: 'end', width: 80 }]
export function App() {
  const [ps, setPs] = useState(PLAYERS), [act, setAct] = useState<number | null>(null), [team, setTeam] = useState('all'), [join, setJoin] = useState(false), [name, setName] = useState(''), [elo, setElo] = useState<number | null>(null), [from, setFrom] = useState<string | null>(null), [born, setBorn] = useState<string | null>(null)
  const [secs, setSecs] = useState(300), [on, setOn] = useState(true), [open, setOpen] = useState<string | null>(null), [note, setNote] = useState(''), [prizes, setPrizes] = useState(['book', 'board', 'coupon', 'mug']), [took, setTook] = useState<string[]>([]), [style, setStyle] = useState([3, 7, 5])
  useEffect(() => { const t = setInterval(() => setSecs((s) => s - 1), 1000); return () => clearInterval(t) }, [])
  const seen = useMemo(() => ps.filter((p) => team === 'all' || p.team === team), [ps, team]), one = act === null ? null : seen[act]
  const board = seen.map((p) => ({ id: p.id, name: p.name, score: p.points, description: p.id === one?.id ? `${p.elo}, looked at` : undefined, me: p.id === 'you', onSelect: () => { const i = seen.indexOf(p); say('row ' + i); setAct((a) => a === i ? null : i) } }))
  const tree: Row[] = ['Knights', 'Rooks'].map((t) => ({ id: t, name: t, points: ps.filter((p) => p.team === t).reduce((a, p) => a + p.points, 0), children: ps.filter((p) => p.team === t).sort((a, b) => b.points - a.points).map((p) => ({ id: p.id, name: p.name, points: p.points })) }))
  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 pb-10 text-neutral-900 dark:text-white">
      <GlassCookieConsent choice={{ necessary: true }} categories={[{ id: 'necessary', label: 'Necessary', required: true }]} />
      <GlassDynamicIsland className="fixed inset-x-0 top-3 z-40" expanded={open} onExpandedChange={(o) => { say('island ' + o); setOpen(o) }} activities={on ? [{ id: 'game', label: 'Nona against Hiro', leading: <HugeiconsIcon icon={Clock01Icon} />, trailing: `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`, content: <div className="flex flex-col gap-3"><p>Nona against Hiro, {secs} seconds left</p><GlassInput aria-label="Move" className="w-full" value={note} onValueChange={setNote} placeholder="Nf3" /><GlassCountryPicker aria-label="Plays for" className="w-full" value={from} onValueChange={setFrom} /><GlassMonthPicker aria-label="Season" className="w-full" value={born} onValueChange={setBorn} /><GlassSoftButton onClick={() => { setPs((x) => x.map((p) => p.id === 'hiro' ? { ...p, points: p.points + 3 } : p)); setOn(false) }}>Hiro wins</GlassSoftButton></div> }] : []} />
      <GlassPageHeader title="League night" actions={<GlassSoftButton size="lg" onClick={() => setJoin(true)}>Sign up</GlassSoftButton>}><GlassTabs aria-label="Team" size="sm" value={team} onValueChange={(t) => { setTeam(t); setAct(null) }} options={[{ value: 'all', label: 'All' }, { value: 'Knights', label: 'Knights' }, { value: 'Rooks', label: 'Rooks' }]} /></GlassPageHeader>
      <div className="mt-6 grid items-start gap-6 md:grid-cols-2">
        <GlassLeaderboard aria-label="Points" podium items={board} format={{ minimumFractionDigits: 1 }} />
        <div className="flex min-w-0 flex-col gap-5"><GlassPanel className="p-4"><GlassScatterPlot aria-label="Players by strength and points" data={seen} x="elo" xLabel="Strength" y="points" yLabel="Points" size="games" sizeLabel="Games" label="name" group="team" groups={[{ key: 'Knights' }, { key: 'Rooks' }]} active={act} onActiveChange={(i) => { say('act ' + i); setAct(i) }} /></GlassPanel>
          <GlassTreeTable aria-label="Teams" columns={columns} data={tree} defaultExpanded={['Rooks']} />
          <GlassCardStack aria-label="Prizes" className="mx-auto w-full max-w-72" empty="All prizes are taken">{prizes.map((z) => z === 'coupon' ? <GlassCoupon key={z} variant="glass" className="h-full" offer="Free" title="A month in the club" code="ROOK" onApply={async () => { await wait(400) }} onAppliedChange={() => { setTook((t) => [...t, z]); wait(900).then(() => setPrizes((p) => p.filter((q) => q !== z))) }} /> : <GlassProductCard key={z} title={`A ${z}`} price={z === 'mug' ? null : 12} currency="EUR" ratio="2 / 1" media={<div className="bg-linear-to-br from-sky-400 to-indigo-600" />} addLabel="Take it" successLabel="Yours" onAdd={async () => { await wait(600); setTook((t) => [...t, z]); setPrizes((p) => p.filter((q) => q !== z)) }} />)}</GlassCardStack><p data-took>{took.join()}</p>
          <GlassTiltCard className="p-5"><GlassTiltLayer depth={30}><h2 className="text-lg font-semibold">How you play</h2></GlassTiltLayer><GlassEqualizer aria-label="Style" className="w-full" bands={['Attack', 'Defence', 'Speed']} min={0} max={10} format={(v) => String(v)} value={style} onValueChange={setStyle} onValueCommit={(v) => say('style ' + v)} /></GlassTiltCard></div>
      </div>
      <GlassSheet open={join} onOpenChange={setJoin}><GlassSheetContent className="w-[min(46rem,calc(100%-1rem))]"><GlassSheetTitle>Sign up</GlassSheetTitle><GlassSheetBody><form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)); say(JSON.stringify(f)); setPs((x) => [...x.filter((p) => p.id !== 'you'), { id: 'you', name, points: 6.2, elo: elo ?? 1200, games: 12, from: from ?? 'GE', team: 'Rooks' }]); setJoin(false); toast.success(`Welcome, ${name}`) }}>
        <div className="grid gap-3 sm:grid-cols-2"><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required inputMode="none" className="w-full" value={name} onValueChange={setName} /><GlassFieldError /></GlassField><GlassField name="elo"><GlassFieldLabel>Strength</GlassFieldLabel><GlassNumberInput inputMode="none" className="w-full" value={elo} onValueChange={setElo} min={100} max={2900} /><GlassFieldError /></GlassField><GlassField name="from"><GlassFieldLabel>Plays for</GlassFieldLabel><GlassCountryPicker inputMode="none" className="w-full" value={from} onValueChange={setFrom} /></GlassField><GlassField name="born"><GlassFieldLabel>Born</GlassFieldLabel><GlassMonthPicker className="w-full" value={born} onValueChange={setBorn} max="2020-12" /></GlassField></div>
        <GlassVirtualKeyboard size="sm" className="w-full" labels={{ enter: 'join' }} /><GlassSoftButton type="submit" size="lg" variant="solid">Join now</GlassSoftButton></form></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassToaster />
    </div>
  )
}
