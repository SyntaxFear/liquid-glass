// @ts-nocheck
import { useMemo, useState } from 'react'
import { wait, log, page } from './shared'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { applyFilters, GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const start = Array.from({ length: 23 }, (_, i) => ({ id: 'r' + i, name: ['Oak table', 'Pine shelf', 'Ash stool', 'Beech bench', 'Elm desk'][i % 5] + ' ' + (i + 1), stock: (i * 7) % 40, status: ['live', 'draft', 'gone'][i % 3], price: 40 + i * 13, due: `2027-0${1 + (i % 9)}-15`, on: i % 2 === 0 }))
const fields = [{ id: 'name', label: 'Name' }, { id: 'status', label: 'Status', type: 'options', options: [{ value: 'live', label: 'Live' }, { value: 'draft', label: 'Draft' }, { value: 'gone', label: 'Gone' }] }, { id: 'price', label: 'Price', type: 'number' }]
export function Edit() {
  const [rows, setRows] = useState(start), [filters, setFilters] = useState([]), [open, setOpen] = useState(false)
  const set = (id, part) => { log('set', id, part); setRows((r) => r.map((x) => x.id === id ? { ...x, ...part } : x)) }
  const columns = useMemo(() => [
    { accessor: 'name', header: 'Name', sortable: true, width: 200, cell: (r) => <GlassEditableText label="Name" required value={r.name} onSave={async (v) => { await wait(200); set(r.id, { name: v }) }} /> },
    { accessor: 'status', header: 'Status', sortable: true, cell: (r) => <GlassSelect size="sm" label="Status" className="w-32" value={r.status} onValueChange={(v) => set(r.id, { status: v })} options={fields[1].options} /> },
    { accessor: 'stock', header: 'In stock', sortable: true, align: 'end', cell: (r) => <GlassNumberInput size="sm" aria-label="In stock" min={0} max={99} value={r.stock} onValueChange={(v) => set(r.id, { stock: v })} /> },
    { accessor: 'due', header: 'Due', hideable: true, cell: (r) => <GlassDatePicker size="sm" aria-label="Due" value={r.due} onValueChange={(v) => set(r.id, { due: v })} className="w-44" /> },
    { accessor: 'price', header: 'Price', sortable: true, align: 'end', hideable: true, cell: (r) => `$${r.price}` },
    { accessor: 'on', header: 'Shown', cell: (r) => <Switch label="" size="sm" checked={r.on} onChange={(v) => set(r.id, { on: v })} /> },
    { id: 'more', accessor: () => '', header: 'Actions', cell: (r) => <GlassMenu><GlassMenuTrigger aria-label={'More for ' + r.name} size="sm">···</GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => setRows((l) => { const i = l.findIndex((x) => x.id === r.id); return [...l.slice(0, i + 1), { ...r, id: r.id + 'c', name: r.name + ' copy' }, ...l.slice(i + 1)] })}>Duplicate</GlassMenuItem><GlassMenuItem destructive onSelect={() => { setRows((l) => l.filter((x) => x.id !== r.id)); toast('Deleted ' + r.name, { action: { label: 'Undo', onAction: () => setRows((l) => [r, ...l]) } }) }}>Delete</GlassMenuItem></GlassMenuContent></GlassMenu> },
  ], [])
  const shown = useMemo(() => applyFilters(rows, filters, fields), [rows, filters])
  return <div className={page + ' p-8'}><GlassToaster />
    <div className="mb-6 flex items-center justify-between"><h1 className="text-2xl font-semibold">Stock</h1>
      <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Add a piece</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Add a Piece</GlassDialogTitle>
        <GlassForm onSubmit={async (v) => { log('new', v); await wait(300); setRows((r) => [{ id: 'n' + r.length, status: 'draft', on: false, price: 10, name: v.name, stock: Number(v.stock), due: v.due }, ...r]); setOpen(false); toast.success('Added') }}>
          <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Give it a name.</GlassFieldError></GlassField>
          <GlassField name="stock"><GlassFieldLabel>In stock</GlassFieldLabel><GlassNumberInput defaultValue={1} min={0} /></GlassField>
          <GlassField name="due"><GlassFieldLabel>Due</GlassFieldLabel><GlassDatePicker required className="w-full" /><GlassFieldError match="valueMissing">Choose a date.</GlassFieldError></GlassField>
          <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose type="submit" variant="solid">Add</GlassDialogClose></GlassDialogFooter>
        </GlassForm></GlassDialogContent></GlassDialog></div>
    <GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={rows.length} className="mb-4" />
    <GlassDataTable aria-label="Stock" columns={columns} data={shown} filterable selectable pageSize={10} selectionActions={(ids, clear) => <GlassButtonGroupItem onClick={() => { log('archive', ids); setRows((r) => r.filter((x) => !ids.includes(x.id))); clear() }}>Archive</GlassButtonGroupItem>} />
  </div>
}
