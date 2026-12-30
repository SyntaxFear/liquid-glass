import { useEffect, useState } from 'react'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSankeyChart, type GlassSankeyFlow } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Period = 'month' | 'quarter' | 'year'
const flows = (k: number): GlassSankeyFlow[] => [
  { from: 'Rooms', to: 'Income', value: 18400 * k },
  { from: 'Breakfast', to: 'Income', value: 4200 * k },
  { from: 'Boat trips', to: 'Income', value: 2600 * k },
  { from: 'Income', to: 'Wages', value: 11200 * k },
  { from: 'Income', to: 'Rent and rates', value: 5200 * k },
  { from: 'Income', to: 'Food', value: 3100 * k },
  { from: 'Income', to: 'Kept', value: 5700 * k },
  { from: 'Wages', to: 'Kitchen', value: 6100 * k },
  { from: 'Wages', to: 'Reception', value: 5100 * k },
]
let calls = 0
/** The server: a second late; the second period fails the first time; the year has nothing yet. */
const fetchFlows = (period: Period) => new Promise<GlassSankeyFlow[]>((done, fail) => setTimeout(() => { calls++; if (period === 'quarter' && !(window as any).fixed) { (window as any).fixed = 1; fail(new Error('Offline')) } else done(period === 'year' ? [] : flows(period === 'month' ? 1 : 3.1)) }, 1000))

const staff: GlassOrgItem[] = [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [
  { value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'yuki', label: 'Yuki Tanaka', description: 'Bread' }, { value: 'omar', label: 'Omar Haddad', description: 'Wine' }] },
  { value: 'lena', label: 'Lena Vogt', description: 'Rooms', children: [{ value: 'ines', label: 'Ines Duarte', description: 'Upper floor' }, { value: 'paul', label: 'Paul Meyer', description: 'Garden house' }] },
] }]
const add = (items: GlassOrgItem[], under: string, one: GlassOrgItem): GlassOrgItem[] => items.map((i) => (i.value === under ? { ...i, children: [...(i.children ?? []), one] } : { ...i, children: i.children && add(i.children, under, one) }))
const drop = (items: GlassOrgItem[], id: string): GlassOrgItem[] => items.filter((i) => i.value !== id).map((i) => ({ ...i, children: i.children && drop(i.children, id) }))
const money = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } as const

export function House() {
  const [period, setPeriod] = useState<Period>('month')
  const [data, setData] = useState<GlassSankeyFlow[] | null>(null)
  const [error, setError] = useState(false)
  const [tries, setTries] = useState(0)
  const [read, setRead] = useState<string | number | null>(null)
  const [price, setPrice] = useState<number | null>(1290)
  const [people, setPeople] = useState(staff)
  const [who, setWho] = useState<string | null>('lena')
  const [name, setName] = useState('')
  const [open, setOpen] = useState(false)
  const [spent, setSpent] = useState(5025000)
  const [log, setLog] = useState('')
  useEffect(() => {
    let on = true
    setError(false)
    fetchFlows(period).then((next) => on && setData(next), () => on && setError(true))
    return () => void (on = false)
  }, [period, tries])
  const hire = () => {
    const id = name.toLowerCase()
    setPeople(add(people, who ?? 'ana', { value: id, label: name, description: 'New' }))
    setWho(id); setName(''); setOpen(false)
  }
  return (
    <div className="mx-auto max-w-5xl pb-16 text-neutral-900 dark:text-white">
      <GlassPageHeader title="The house" description="What came in, what went out, and who does what." actions={<GlassSoftButton size="lg">Share</GlassSoftButton>}>
        <GlassTabs aria-label="Period" options={[{ value: 'month', label: 'Month' }, { value: 'quarter', label: 'Quarter' }, { value: 'year', label: 'Year' }]} value={period} onValueChange={setPeriod} />
      </GlassPageHeader>
      <p data-out="" className="text-xs break-all">{JSON.stringify({ read, price, who, spent, log })}</p>
      <GlassBentoGrid columns={3} className="mt-4">
        <GlassBentoTile across={3} title={<h2>Where the money goes</h2>} description={data?.length ? 'Press a band to read it' : 'From the books'}>
          {error ? <GlassEmptyState kind="error" size="sm" title="Could not load" actions={<GlassEmptyStateAction onClick={() => setTries(tries + 1)}>Try again</GlassEmptyStateAction>} /> : !data ? <GlassSkeleton className="h-70 w-full" /> : <GlassSankeyChart aria-label="Where the money goes" data={data} nodes={[{ id: 'Kept', tone: 'green' }, { id: 'Income', label: 'All income' }]} format={money} active={read} onActiveChange={setRead} empty="No books for this year yet" />}
        </GlassBentoTile>
        <GlassBentoTile title={<h2>Guests</h2>}><GlassStat label="This month" value={212} /></GlassBentoTile>
        <GlassBentoTile title={<h2>Price</h2>}>
          <GlassField>
            <GlassFieldLabel>Per week</GlassFieldLabel>
            <div className="flex items-center gap-2">
              <GlassNumberInput value={price} onValueChange={setPrice} min={0} className="min-w-0 flex-1" />
              <GlassPopover>
                <GlassPopoverTrigger>Sum</GlassPopoverTrigger>
                <GlassPopoverContent aria-label="Work out the price"><GlassCalculator size="sm" className="w-full" defaultValue={price ?? 0} onResult={(r, s) => { setPrice(Math.max(0, r)); setLog(s) }} /></GlassPopoverContent>
              </GlassPopover>
            </div>
          </GlassField>
        </GlassBentoTile>
        <GlassBentoTile title={<h2>Time on the books</h2>} description={`${Math.floor(spent / 60000)} minutes so far`}>
          <GlassStopwatch variant="plain" size="sm" precision={0} lappable={false} aria-label="Time on the books" defaultValue={spent} onRunningChange={(running, ms) => running || setSpent(ms)} onReset={() => setSpent(0)} className="w-full" />
        </GlassBentoTile>
        <GlassBentoTile across={3} title={<h2>People</h2>}>
          <div className="mb-3 flex flex-wrap gap-2">
            <GlassDialog open={open} onOpenChange={setOpen}>
              <GlassDialogTrigger asChild><GlassSoftButton>Add under {who ?? 'Ana'}</GlassSoftButton></GlassDialogTrigger>
              <GlassDialogContent><GlassDialogTitle>Somebody new</GlassDialogTitle><form onSubmit={(e) => { e.preventDefault(); hire() }}><GlassField className="py-3"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput value={name} onValueChange={setName} /></GlassField><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassSoftButton size="xl" variant="solid" type="submit">Add</GlassSoftButton></GlassDialogFooter></form></GlassDialogContent>
            </GlassDialog>
            <GlassSoftButton disabled={!who || who === 'ana'} onClick={() => { setPeople(drop(people, who!)); setWho(null) }}>Remove</GlassSoftButton>
          </div>
          <GlassOrgChart aria-label="People" items={people} value={who} onValueChange={setWho} />
        </GlassBentoTile>
      </GlassBentoGrid>
    </div>
  )
}
