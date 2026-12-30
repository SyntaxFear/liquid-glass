import { useEffect, useMemo, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
const w = window as any
function useScreen(first: any) { const [s, set] = useState<any>(() => w.S ?? first); const put = (x: any) => set((was: any) => ({ ...was, ...(typeof x === 'function' ? x(was) : x) })); useEffect(() => { w.S = s; w.put = put }, [s]); return [s, put] as const }

type Part = { id: string; label: string; value: number; children?: Part[] }
const walk = (n: number, k: number) => Array.from({ length: n }, (_, i) => { const at = (j: number) => 90 + 20 * Math.sin((j + k) / 4) + 6 * Math.sin((j + k) * 1.9); const [open, close] = [at(i), at(i + 1)]; return { day: `2026-${String(1 + (i % 12)).padStart(2, '0')}-0${1 + (i % 9)}`, open, close, high: Math.max(open, close) + 4, low: Math.min(open, close) - 4 } })
const all: Part[] = [
  { id: 'house', label: 'House', value: 1385, children: [{ id: 'rent', label: 'Rent', value: 1150 }, { id: 'power', label: 'Power', value: 140 }, { id: 'repairs', label: 'Repairs', value: 95 }] },
  { id: 'food', label: 'Food', value: 694, children: [{ id: 'market', label: 'Market', value: 420 }, { id: 'out', label: 'Eating out', value: 210 }, { id: 'coffee', label: 'Coffee', value: 64 }] },
  { id: 'travel', label: 'Travel', value: 485, children: [{ id: 'trains', label: 'Trains', value: 180 }, { id: 'batumi', label: 'A weekend in Batumi', value: 260 }, { id: 'bike', label: 'Bicycle', value: 45 }] },
]
const euro = (v: number) => new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v)
const columns: GlassTreeTableColumn<Part>[] = [{ accessor: 'label', header: 'What' }, { accessor: (r) => euro(r.value), header: 'Spent', align: 'end', width: 90, id: 'spent' }]
/** A dark section on a light page: prices, where the money went, and the same as a table whose ticks choose what is counted. */
export const Money = () => {
  const [s, put] = useScreen({ range: 24, picked: ['rent', 'power', 'repairs', 'market', 'out', 'coffee', 'trains', 'batumi', 'bike'], open: ['house'], ready: false, extra: false, alert: false, tone: false, k: 0 })
  useEffect(() => { if (!s.ready) { const t = setTimeout(() => put({ ready: true }), 600); return () => clearTimeout(t) } }, [s.ready])
  const data = useMemo(() => (s.extra ? [...all, { id: 'rest', label: 'Rest', value: 176, children: [{ id: 'books', label: 'Books', value: 52 }, { id: 'gifts', label: 'Gifts', value: 124 }] }] : all), [s.extra])
  const shown = useMemo(() => data.map((g) => ({ ...g, children: g.children!.filter((c) => s.picked.includes(c.id)) })).filter((g) => g.children.length), [data, s.picked])
  const total = shown.flatMap((g) => g.children).reduce((a, c) => a + c.value, 0)
  return <div className="bg-white p-5 text-neutral-900">
    <h1 className="mb-4 text-[20px] font-semibold">Our house</h1>
    {s.alert && <p className="mb-4 rounded-2xl bg-amber-200 p-4">The bank is slow today.</p>}
    <section data-theme="dark" className="rounded-3xl bg-[linear-gradient(140deg,#14213d,#3a0ca3,#0b525b)] p-5 text-white" style={{ colorScheme: 'dark' }}>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <GlassTabs aria-label="Range" value={String(s.range)} onValueChange={(v: string) => put({ range: +v })} options={[{ value: '12', label: 'Quarter' }, { value: '24', label: 'Half' }, { value: '60', label: 'Year' }]} />
        <GlassButton onClick={() => put({ extra: !s.extra, ...(s.extra ? { picked: s.picked.filter((x: string) => x !== 'books' && x !== 'gifts') } : { picked: [...s.picked, 'books', 'gifts'] }) })}>Rest</GlassButton>
        <GlassButton onClick={() => put({ alert: !s.alert })}>Notice</GlassButton>
        <GlassButton onClick={() => put({ tone: !s.tone })}>Colours</GlassButton>
        <GlassCard className="px-4 py-2 text-sm" role="status">{euro(total)} in all</GlassCard>
      </div>
      <GlassPanel className="mb-5 p-4"><GlassCandlestickChart aria-label="Price" data={s.ready ? walk(s.range, s.k) : []} x="day" height={220} upTone={s.tone ? 'blue' : undefined} downTone={s.tone ? 'orange' : undefined} /></GlassPanel>
      <div className="flex flex-wrap items-start gap-5">
        <div className="w-full min-w-0 md:w-[32rem]"><GlassTreemap aria-label="Spent" data={shown} height={260} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} /></div>
        <GlassTreeTable aria-label="Spent, as a table" columns={columns} data={data} selectable selected={s.picked} onSelectedChange={(picked) => put({ picked })} expanded={s.open} onExpandedChange={(open) => put({ open })} className="max-h-80 w-full md:w-96" />
      </div>
    </section>
  </div>
}
