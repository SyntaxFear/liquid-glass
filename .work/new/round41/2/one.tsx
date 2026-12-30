import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={d} /></svg>
const MAIL = 'M3 6h18v12H3zM3 7l9 6 9-6', NOTE = 'M6 3h12v18H6zM9 8h6M9 12h6', HELP = 'M12 17v.01M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2', CAL = 'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4'
/** a shop's order page: thirty posts, a dock at the foot, confetti as the goal is reached */
type Post = { id: string; name: string; planned: number; spent: number; owner?: string; children?: Post[] }
const big: Post[] = Array.from({ length: 6 }, (_, d) => ({ id: `d${d}`, name: ['Marketing', 'Engineering and research', 'People', 'Offices', 'Travel', 'Legal'][d], planned: 120000 * (d + 1), spent: 98000 * (d + 1), owner: ['Ana', 'Tomás', 'Mina', 'Emre', 'Jo', 'Li'][d], children: Array.from({ length: 5 }, (_, i) => ({ id: `d${d}p${i}`, name: `Project ${i + 1}`, planned: 24000, spent: 19600, owner: 'Ana', children: i % 2 ? [{ id: `d${d}p${i}x`, name: 'Licences', planned: 4000, spent: 4100 }] : undefined })) }))
const money = (v: number) => v.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const cols: GlassTreeTableColumn<Post>[] = [
  { accessor: 'name', header: 'Department' },
  { accessor: 'owner', header: 'Owner', width: 90 },
  { accessor: 'planned', header: 'Planned', align: 'end', width: 100, cell: (p) => money(p.planned) },
  { accessor: 'spent', header: 'Spent', align: 'end', width: 100, cell: (p) => money(p.spent) },
  { id: 'state', header: 'State', width: 110, cell: (p) => <GlassStatusDot tone={p.spent > p.planned ? 'red' : 'green'}>{p.spent > p.planned ? 'Over' : 'On plan'}</GlassStatusDot> } as any,
]
export function Budget() {
  const [saved, setSaved] = useState(80), [ends, setEnds] = useState(0), [app, setApp] = useState('mail'), [sel, setSel] = useState<string[]>([]), [log, setLog] = useState('')
  return (
    <div className="min-h-screen pb-32 text-neutral-900 dark:text-white">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Budget 2027</h1>
        <GlassConfetti active={saved >= 100} onEnd={() => setEnds((n) => n + 1)}><GlassButton onClick={() => setSaved(saved >= 100 ? 0 : saved + 20)}>{saved >= 100 ? 'Closed the year' : `Reviewed ${saved}%`}</GlassButton></GlassConfetti>
      </header>
      <p data-out="">{`${ends} ${app} ${sel.length} ${log}`}</p>
      <GlassTreeTable aria-label="Budget" columns={cols} data={big} defaultExpanded={['d0', 'd0p1']} selectable selected={sel} onSelectedChange={setSel} stickyHeader stickyColumn className="mt-4 max-h-[28rem] -mx-4 md:mx-0" />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <GlassPanel className="p-4"><h2 className="mb-2 text-[17px] font-semibold">In a panel</h2><GlassTreeTable variant="bare" density="compact" aria-label="Small" columns={cols.slice(0, 1).concat(cols[3])} data={big.slice(0, 3)} /></GlassPanel>
        <GlassTreeTable aria-label="None" columns={cols.slice(0, 1).concat(cols[3])} data={[]} empty="No posts yet" />
      </div>
      <GlassSoftButton onClick={(e) => void throwConfetti(e.currentTarget)}>Again</GlassSoftButton>
      <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)] z-40">
        <GlassDockItem label="Mail" icon={<I d={MAIL} />} badge={3} running onSelect={() => setApp('mail')} />
        <GlassDockItem label="Notes" icon={<I d={NOTE} />} running={app === 'notes'} onSelect={() => new Promise<void>((d) => setTimeout(() => { setApp('notes'); d() }, 400))} />
        <GlassDockItem label="Calendar" color="#df2530" icon={<I d={CAL} />} onSelect={() => setApp('cal')} />
        <GlassDockItem label="Off" icon={<I d={CAL} />} disabled onSelect={() => setApp('off')} />
        <GlassDockSeparator className="max-sm:hidden" />
        <GlassDockItem label="Help" icon={<I d={HELP} />} asChild className="max-sm:hidden"><a href="#help" /></GlassDockItem>
      </GlassDock>
    </div>
  )
}
