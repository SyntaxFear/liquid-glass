import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
const D = [{ id: 'f', name: 'In the field', days: 20, cost: '€23,700', children: [{ id: 'a', name: 'Pruning', days: 5, cost: '€1,500' }, { id: 'b', name: 'Tying the vines', days: 5, cost: '€1,200' }] }, { id: 'c', name: 'In the cellar', days: 3, cost: '€2,200' }]
const C = [{ accessor: 'name', header: 'Work' }, { accessor: 'days', header: 'Days', align: 'end', width: 64 }, { accessor: 'cost', header: 'Cost', align: 'end', width: 92 }] as any
export const Sel = () => <GlassTreeTable aria-label="Costs" columns={C} data={D} defaultExpanded={['f']} selectable />
export const Plain = () => <GlassTreeTable aria-label="Costs" columns={C} data={D} defaultExpanded={['f']} />
