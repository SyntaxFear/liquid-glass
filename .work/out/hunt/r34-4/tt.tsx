import { useMemo, useState } from 'react'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
type R = { id: string; name: string; n: string; children?: R[] }
const cols: GlassTreeTableColumn<R>[] = [{ accessor: 'name', header: 'Name' }, { accessor: 'n', header: 'N', align: 'end' }, { accessor: 'n', header: 'Long header here', id: 'm', width: 200 }]
// The page puts what comes into `data` itself, and gives nothing back.
export const Mine = () => {
  const [inside, set] = useState<Record<string, R[]>>({})
  const data = useMemo<R[]>(() => ['a', 'b'].map((id) => ({ id, name: id.toUpperCase(), n: '1', children: inside[id] ?? [] })), [inside])
  return <GlassTreeTable aria-label="Mine" columns={cols} data={data} selectable loadChildren={async ({ id }) => { await new Promise((r) => setTimeout(r, 300)); set((all) => ({ ...all, [id]: [{ id: id + '1', name: id + ' one', n: '2' }] })) }} />
}
export const Wide = () => <GlassTreeTable aria-label="Wide" stickyColumn stickyHeader className="max-h-48 w-72" density="compact" columns={cols} data={Array.from({ length: 20 }, (_, i) => ({ id: `${i}`, name: `Row ${i}`, n: '123456789' }))} />
export const Bare = () => <GlassTreeTable aria-label="Bare" variant="bare" columns={cols} data={[{ id: 'a', name: 'A', n: '1', children: [{ id: 'b', name: 'B', n: '2' }] }]} />
