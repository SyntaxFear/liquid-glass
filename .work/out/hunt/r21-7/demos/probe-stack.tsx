import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
const rows = [{ id: '1', order: '#1042', customer: 'Ana', placed: 'Oct 3', status: 'Paid', total: 120 }, { id: '2', order: '#1043', customer: 'Mei', placed: 'Oct 4', status: 'Due', total: 80 }]
const cols = ['order', 'customer', 'placed', 'status', 'total'].map((k) => ({ accessor: k, header: k[0].toUpperCase() + k.slice(1), sortable: true, align: k === 'total' ? 'end' : 'start' })) as any
export default function Demo() { return <div className="flex w-full flex-col gap-6"><GlassDataTable aria-label="S" columns={cols} data={rows} stack /><GlassDataTable aria-label="T" columns={cols} data={rows} stack selectable /></div> }
