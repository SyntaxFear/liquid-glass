import { useEffect, useRef, useState } from 'react'
import { DndContext, DragOverlay, KeyboardSensor, PointerSensor, TouchSensor, MouseSensor, closestCenter, useDraggable, useDroppable, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { AnimatePresence, LayoutGroup, motion, Reorder } from 'motion/react'
import { useVirtualizer, useWindowVirtualizer } from '@tanstack/react-virtual'
import { createColumnHelper, flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from 'table8'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassItem, GlassItemAction, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

const W: any = window
const Ground = ({ children, className = '' }: any) => <div className={`relative isolate min-h-screen bg-[#cfe6f5] p-6 dark:bg-[#12324a] ${className}`}><span aria-hidden className="absolute top-10 left-40 -z-10 size-72 rounded-full bg-[#3f8f7a]" /><span aria-hidden className="absolute top-60 left-10 -z-10 size-40 bg-[#ffb03a]" />{children}</div>
const sel = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }]

function Card({ id, handle }: { id: string; handle: boolean }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id })
  const [on, setOn] = useState(false), [v, setV] = useState<string | null>('a')
  W.card = { ...W.card, [id]: { on, v } }
  const all = handle ? {} : { ...attributes, ...listeners }
  return (
    <div ref={setNodeRef} data-id={id} style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }} {...all} className="w-96">
      <GlassCard className="flex items-center gap-3 p-4">
        {handle && <GlassButton ref={setActivatorNodeRef} {...attributes} {...listeners} size="sm" className="touch-none" aria-label={`Move ${id}`}>=</GlassButton>}
        <span className="flex-1">{id}</span>
        <Switch label="" checked={on} onChange={setOn} />
        <GlassSelect label="" options={sel} value={v} onValueChange={setV} className="w-28" />
        <GlassButton size="sm" onClick={() => { W.pressed = id }}>Do</GlassButton>
      </GlassCard>
    </div>
  )
}
function Dnd({ handle }: { handle: boolean }) {
  const [items, setItems] = useState(['One', 'Two', 'Three', 'Four']); W.items = items
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }))
  return (
    <Ground><DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={({ active, over }) => { if (over && active.id !== over.id) setItems((i) => arrayMove(i, i.indexOf(String(active.id)), i.indexOf(String(over.id)))) }}>
      <SortableContext items={items} strategy={verticalListSortingStrategy}><div className="flex flex-col gap-3">{items.map((id) => <Card key={id} id={id} handle={handle} />)}</div></SortableContext>
    </DndContext></Ground>
  )
}
export const DndWhole = () => <Dnd handle={false} />
export const DndHandle = () => <Dnd handle />

const MotionButton = motion.create(GlassButton), MotionCard = motion.create(GlassCard as any)
export function Moves() {
  const [list, setList] = useState([1, 2, 3]), [tab, setTab] = useState('a'), [open, setOpen] = useState(false), [cards, setCards] = useState(true), [wide, setWide] = useState(false), [order, setOrder] = useState(['x', 'y', 'z'])
  W.order = order
  return (
    <Ground>
      <div className="flex gap-3">
        <GlassButton onClick={() => setList((l) => [Math.max(0, ...l) + 1, ...l])}>Add</GlassButton>
        <GlassButton onClick={() => setList((l) => l.slice(1))}>Remove</GlassButton>
        <GlassButton onClick={() => setCards((c) => !c)}>Toggle card</GlassButton>
        <GlassButton onClick={() => setWide((c) => !c)}>Widen</GlassButton>
        <GlassButton asChild><motion.button whileTap={{ scale: 0.9 }} onClick={() => { W.tap = (W.tap ?? 0) + 1 }}>Tap child</motion.button></GlassButton>
        <MotionButton whileHover={{ y: -2 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => { W.tap2 = (W.tap2 ?? 0) + 1 }}>Motion made</MotionButton>
      </div>
      <div className="mt-4 flex gap-6">
        <ul className="flex w-72 flex-col gap-2"><AnimatePresence initial={false} mode="popLayout">{list.map((n) => <motion.li key={n} data-n={n} layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}><GlassCard className="flex items-center justify-between p-3">Row {n}<GlassButton size="sm">Go</GlassButton></GlassCard></motion.li>)}</AnimatePresence></ul>
        <div className="w-80">
          <GlassTabs aria-label="t" options={sel} value={tab} onValueChange={(v: any) => setTab(v)} />
          <AnimatePresence mode="wait"><motion.div key={tab} data-tab={tab} className="mt-3" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}><GlassCard className="flex flex-col gap-3 p-4"><Switch label={`Switch ${tab}`} checked /><RangeSlider label="Vol" value={40} /><GlassInput aria-label="in" defaultValue={tab} className="w-full" /><Checkbox label="ok" checked /></GlassCard></motion.div></AnimatePresence>
          <AnimatePresence>{cards && <MotionCard key="c" data-c="" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} className="mt-3 p-4">Motion card</MotionCard>}</AnimatePresence>
          <motion.div layout className={`mt-3 ${wide ? 'w-80' : 'w-40'}`}><GlassButton className="w-full" data-wide="">Wide</GlassButton></motion.div>
        </div>
        <Reorder.Group axis="y" values={order} onReorder={setOrder} className="w-60">{order.map((o) => <Reorder.Item key={o} value={o} data-o={o} className="mb-2"><GlassCard className="flex justify-between p-3">Order {o}<GlassButton size="sm" onClick={() => { W.oo = o }}>B</GlassButton></GlassCard></Reorder.Item>)}</Reorder.Group>
      </div>
      <AnimatePresence>{open && <GlassDialog open onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Hi</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>}</AnimatePresence>
      <GlassButton onClick={() => setOpen(true)}>Open dialog</GlassButton>
    </Ground>
  )
}

export function Virtual() {
  const box = useRef<HTMLDivElement>(null), [sw, setSw] = useState<Record<number, boolean>>({}); W.sw = sw
  const v = useVirtualizer({ count: 5000, getScrollElement: () => box.current, estimateSize: () => 56, overscan: 4 })
  return (
    <Ground>
      <div ref={box} data-box="" className="h-96 w-96 overflow-auto rounded-3xl bg-white/40 dark:bg-black/30"><div style={{ height: v.getTotalSize(), position: 'relative' }}>{v.getVirtualItems().map((r) => <div key={r.key} data-index={r.index} ref={v.measureElement} style={{ position: 'absolute', top: 0, insetInline: 0, transform: `translateY(${r.start}px)` }}><GlassItem title={`Row ${r.index}`} description={r.index % 3 ? undefined : 'A second line'} actions={<><Switch label="" checked={!!sw[r.index]} onChange={(on) => setSw((s) => ({ ...s, [r.index]: on }))} /><GlassDropdownMenu><GlassDropdownMenuTrigger size="sm">More</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={() => { W.did = r.index }}>Open {r.index}</GlassDropdownMenuItem><GlassDropdownMenuItem>Delete</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu></>} /></div>)}</div></div>
    </Ground>
  )
}

type P = { id: number; name: string; city: string; paid: number }
const people: P[] = Array.from({ length: 34 }, (_, i) => ({ id: i, name: ['Mina', 'Ana', 'Leo', 'Zed'][i % 4] + ' ' + i, city: ['Lisbon', 'Tbilisi', 'Izmir'][i % 3], paid: (i * 37) % 100 }))
const h = createColumnHelper<P>()
const columns = [
  h.display({ id: 'pick', header: ({ table }) => <Checkbox label="" checked={table.getIsAllPageRowsSelected()} onChange={(v) => table.toggleAllPageRowsSelected(v)} />, cell: ({ row }) => <Checkbox label="" checked={row.getIsSelected()} onChange={(v) => row.toggleSelected(v)} /> }),
  h.accessor('name', { header: ({ column }) => <GlassButton size="sm" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>Name</GlassButton> }), h.accessor('city', { header: 'City' }), h.accessor('paid', { header: 'Paid' }),
]
export function Table() {
  const [rowSelection, setRowSelection] = useState({}), [sorting, setSorting] = useState<any>([]), [globalFilter, setGlobalFilter] = useState('')
  W.t = { rowSelection, sorting }
  const table = useReactTable({ data: people, columns, state: { rowSelection, sorting, globalFilter }, onRowSelectionChange: setRowSelection, onSortingChange: setSorting, onGlobalFilterChange: setGlobalFilter, getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel(), getFilteredRowModel: getFilteredRowModel(), getPaginationRowModel: getPaginationRowModel() })
  const { pageIndex, pageSize } = table.getState().pagination
  return (
    <Ground className="flex flex-col gap-3">
      <GlassInput aria-label="Filter" value={globalFilter} onValueChange={(v) => table.setGlobalFilter(v)} />
      <GlassTable aria-label="People"><GlassTableHeader>{table.getHeaderGroups().map((g) => <GlassTableRow key={g.id}>{g.headers.map((x) => <GlassTableHead key={x.id}>{flexRender(x.column.columnDef.header, x.getContext())}</GlassTableHead>)}</GlassTableRow>)}</GlassTableHeader>
        <GlassTableBody>{table.getRowModel().rows.map((r) => <GlassTableRow key={r.id} selected={r.getIsSelected()}>{r.getVisibleCells().map((c) => <GlassTableCell key={c.id}>{flexRender(c.column.columnDef.cell, c.getContext())}</GlassTableCell>)}</GlassTableRow>)}</GlassTableBody></GlassTable>
      <GlassPagination total={table.getFilteredRowModel().rows.length} pageSize={pageSize} page={pageIndex + 1} onPageChange={(p) => table.setPageIndex(p - 1)} />
    </Ground>
  )
}
