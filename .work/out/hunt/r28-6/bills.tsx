import { useState } from 'react'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassButton } from '@/components/liquid-glass/glass-button'

const say = (x: unknown) => {
  const w = window as any
  w.said = [...(w.said ?? []), x]
}
const later = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
type Post = { id: string; name: string; spent: number; children?: Post[] }
const columns: GlassTreeTableColumn<Post>[] = [
  { accessor: 'name', header: 'Name' },
  { accessor: 'spent', header: 'Spent', align: 'end', width: 90, cell: (post) => '$' + post.spent },
]
const posts: Post[] = [
  { id: 'travel', name: 'Travel', spent: 1080, children: [] },
  { id: 'food', name: 'Food', spent: 300, children: [] },
  { id: 'rent', name: 'Rent', spent: 2000 },
]
let tries = 0
const load = async (row: Post) => {
  await later(400)
  if (row.id === 'food' && !tries++) throw new Error('offline')
  return [1, 2, 3].map((i) => ({ id: row.id + i, name: row.name + ' ' + i, spent: row.spent / 3 }))
}

/** Bills: a budget whose rows are fetched, months from and to, and a sheet of payments that load as one goes on, each with its receipt. */
export const Bills = () => {
  const [from, setFrom] = useState<string | null>('2026-03')
  const [to, setTo] = useState<string | null>('2026-10')
  const [ticked, setTicked] = useState<string[]>(['travel'])
  const [open, setOpen] = useState(false)
  const [pays, setPays] = useState(() => Array.from({ length: 30 }, (_, i) => i))
  const more = async () => {
    await later(300)
    setPays((list) => [...list, ...Array.from({ length: 30 }, (_, i) => list.length + i)])
  }
  return (
    <main className="mx-auto grid max-w-xl grid-cols-[minmax(0,1fr)] gap-5 p-4">
      <div className="flex flex-wrap items-center gap-3">
        <GlassMonthPicker aria-label="From" value={from} onValueChange={setFrom} required max={to ?? undefined} className="w-44" />
        <GlassMonthPicker aria-label="To" value={to} onValueChange={setTo} required min={from ?? undefined} className="w-44" />
      </div>
      <GlassDownloadButton href={'data:text/csv,' + from + to} filename={from + ' to ' + to + '.csv'} label="Statement" successLabel="Saved" onDownloaded={() => say('statement')} />
      <GlassTreeTable aria-label="Budget" columns={columns} data={posts} selectable selected={ticked} onSelectedChange={setTicked} loadChildren={load} />
      <output>{ticked.join()}</output>
      <GlassButton onClick={() => setOpen(true)}>All payments</GlassButton>
      <GlassSheet open={open} onOpenChange={setOpen}>
        <GlassSheetContent>
          <GlassSheetTitle>Payments</GlassSheetTitle>
          <GlassSheetBody>
            <GlassVirtualList variant="bare" aria-label="Payments" className="h-80" items={pays} itemKey={(i) => i} onReachEnd={pays.length >= 90 ? undefined : more}>
              {(i) => (
                <GlassItem
                  title={'Payment ' + (i + 1)}
                  meta={'$' + (i * 3 + 9)}
                  actions={<GlassDownloadButton variant="soft" size="sm" iconOnly label={'Receipt ' + (i + 1)} href={'data:text/plain,' + i} filename={'r' + i + '.txt'} onDownloaded={() => say(i + 1)} />}
                />
              )}
            </GlassVirtualList>
          </GlassSheetBody>
        </GlassSheetContent>
      </GlassSheet>
    </main>
  )
}
