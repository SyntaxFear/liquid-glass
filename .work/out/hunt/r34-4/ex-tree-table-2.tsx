import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'

const columns: GlassTreeTableColumn<Post>[] = [
  { accessor: 'name', header: 'Name' },
  { accessor: 'spent', header: 'Spent', align: 'end', cell: (post) => money(post.spent) },
]

export default function X() { return (<>
<GlassTreeTable
  aria-label="Budget"
  columns={columns}
  data={[{ id: 'travel', name: 'Travel', spent: 1080, children: [{ id: 'trains', name: 'Trains', spent: 284 }] }]}
  defaultExpanded={['travel']}
/>

</>) }
