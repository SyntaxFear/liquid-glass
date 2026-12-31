'use client'
import { useMemo, useState } from 'react'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuSeparator, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const w = globalThis as any; w.said = []; const say = (k: string) => (v: any) => void w.said.push(k + ':' + JSON.stringify(v))
type O = { id: string; customer: string; placed: Date; total: number; city: string | null }
const all: O[] = Array.from({ length: 24 }, (_, i) => ({ id: 'o' + (i + 1), customer: ['Ana', 'Émile', 'Zura', 'Bela', 'ana', 'Karl'][i % 6] + ' ' + (i + 1), placed: new Date(Date.UTC(2026, (i * 7) % 12, 1 + i)), total: (i * 37) % 100, city: i % 5 ? ['Oslo', 'Rome'][i % 2] : null }))
const [ask] = [createConfirm()]
export const Work = () => { const [data, set] = useState(all); const [tab, setTab] = useState('all'); const [page, setPage] = useState(1)
  const columns = useMemo<GlassDataTableColumn<O>[]>(() => [{ accessor: 'customer', header: 'Customer', sortable: true }, { accessor: 'placed', header: 'Placed', sortable: true, hideable: true }, { accessor: 'city', header: 'City', sortable: true, hideable: true }, { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: (o) => '$' + o.total },
    { id: 'more', header: 'Actions', accessor: 'id', cell: (o) => <GlassDropdownMenu><GlassDropdownMenuTrigger className="h-8!" aria-label={'More for ' + o.customer}>…</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={() => say('rename')(o.id)}>Rename</GlassDropdownMenuItem><GlassDropdownMenuItem disabled>Move</GlassDropdownMenuItem><GlassDropdownMenuSeparator /><GlassDropdownMenuItem destructive onSelect={async () => { const yes = await ask(); say('answer')(yes); if (!yes) return; set((d) => d.filter((x) => x.id !== o.id)); toast(o.customer + ' deleted', { action: { label: 'Undo', onAction: () => set(all) } }) }}>Delete</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu> }], [])
  return <main className="p-4"><GlassToaster gather={false} /><GlassTabs aria-label="Which" value={tab} onValueChange={(v: any) => { setTab(v); setPage(1) }} options={[{ value: 'all', label: 'All' }, { value: 'oslo', label: 'Oslo' }]} />
  <GlassDataTable aria-label="Orders" columns={columns} data={tab === 'all' ? data : data.filter((o) => o.city === 'Oslo')} filterable selectable pageSize={10} page={page} onPageChange={(p: number) => { say('page')(p); setPage(p) }} onSelectedChange={say('sel')} onSortChange={say('sort')} detail={(o) => <p>Notes of {o.customer}</p>} selectionActions={(ids, clear) => <GlassButtonGroupItem onClick={() => { set((d) => d.filter((o) => !ids.includes(o.id))); clear() }}>Archive</GlassButtonGroupItem>} />
  <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Delete this order?</GlassDialogTitle><GlassDialogDescription>It cannot be undone.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  <GlassPopover onOpenChange={say('pop')}><GlassPopoverTrigger>Remind me</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>When</GlassPopoverTitle><form method="dialog" onSubmit={(e) => say('form')(new FormData(e.currentTarget).get('n'))}><GlassInput name="n" required aria-label="Note" className="w-full" /><GlassPopoverClose type="submit" variant="solid">Save</GlassPopoverClose></form></GlassPopoverContent></GlassPopover></main> }
