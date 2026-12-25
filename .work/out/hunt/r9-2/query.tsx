import { useEffect, useState } from 'react'
import { QueryClient, QueryClientProvider, keepPreviousData, useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { create } from 'zustand'
import { atom, useAtom, useSetAtom } from 'jotai'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

const W: any = window
const wait = (n: number) => new Promise((r) => setTimeout(r, n))
const names = Array.from({ length: 60 }, (_, i) => `Person ${String(i + 1).padStart(2, '0')}`)
const client = new QueryClient()
const Q = ({ children }: any) => <QueryClientProvider client={client}>{children}</QueryClientProvider>

/** Data that is asked for again every 300 ms (refetchInterval), options mapped inline as everybody writes it. */
function PollIn() {
  const { data } = useQuery({ queryKey: ['people'], queryFn: async () => { await wait(30); return names.map((n, i) => ({ id: String(i), name: n, seen: Date.now() })) }, refetchInterval: 300, structuralSharing: false })
  const [a, setA] = useState<string | null>('30'), [b, setB] = useState<string | null>(null), [c, setC] = useState<string[]>(['2']), [d, setD] = useState<string | null>('30')
  W.poll = { a, b, c, d, n: (W.poll?.n ?? 0) + 1 }
  const options = data?.map((p) => ({ value: p.id, label: p.name })) ?? []
  return (
    <div className="grid grid-cols-2 items-start gap-4 p-6">
      <GlassSelect label="Owner" options={options} value={a} onValueChange={setA} />
      <GlassSelect label="Searched" search="Find" options={options} value={a} onValueChange={setA} />
      <GlassCombobox aria-label="Combo" options={options} value={b} onValueChange={setB} />
      <GlassMultiSelect aria-label="Multi" options={options} value={c} onValueChange={setC} />
      <GlassListbox aria-label="List" className="h-60" options={data?.map((p) => ({ value: p.id, label: p.name, trailing: String(p.seen % 1000) })) ?? []} value={d} onValueChange={setD} />
      <GlassDropdownMenu><GlassDropdownMenuTrigger>Actions</GlassDropdownMenuTrigger><GlassDropdownMenuContent>{data?.slice(0, 5).map((p) => <GlassDropdownMenuItem key={p.id} onSelect={() => { W.did = p.name }}>{p.name}</GlassDropdownMenuItem>)}</GlassDropdownMenuContent></GlassDropdownMenu>
      <GlassDialog><GlassDialogTrigger>Rename</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Rename {data?.[0].seen}</GlassDialogTitle><GlassDialogDescription>Seen {data?.[0].seen}</GlassDialogDescription><GlassInput aria-label="New name" defaultValue={data?.[0].name} /><GlassSelect label="In" options={options} defaultValue="3" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassDatePicker aria-label="When" unavailable={[(d: string) => d.endsWith('-13')] as any} />
      <GlassAccordion defaultValue={['x']}><GlassAccordionItem value="x"><GlassAccordionTrigger>More</GlassAccordionTrigger><GlassAccordionContent>{data?.[0].seen}</GlassAccordionContent></GlassAccordionItem></GlassAccordion>
    </div>
  )
}
export const Poll = () => <Q><PollIn /></Q>

/** The docs' paginated query, a role that comes before its options, and mutations. */
const db = { rows: Array.from({ length: 47 }, (_, i) => ({ id: i, name: `Order ${i + 1}`, paid: i % 2 === 0 })) }
function ListIn() {
  const [page, setPage] = useState(1)
  const qc = useQueryClient()
  const q = useQuery({ queryKey: ['orders', page], queryFn: async () => { await wait(500); return { total: 47, rows: db.rows.slice((page - 1) * 8, page * 8).map((r) => ({ ...r })) } }, placeholderData: keepPreviousData })
  const user = useQuery({ queryKey: ['me'], queryFn: async () => { await wait(300); return { role: 'ed', city: 'tb', langs: ['ka'], born: '1990-05-01', vol: 30, on: true, name: 'Mina', n: 4 } } })
  const roles = useQuery({ queryKey: ['roles'], queryFn: async () => { await wait(1200); return [{ value: 'ad', label: 'Admin' }, { value: 'ed', label: 'Editor' }, { value: 'tb', label: 'Tbilisi' }, { value: 'ka', label: 'Georgian' }] } })
  const pay = useMutation({
    mutationFn: async ({ id, paid }: { id: number; paid: boolean }) => { await wait(600); if (id === 3) throw new Error('No'); db.rows[id].paid = paid },
    onMutate: async ({ id, paid }) => { await qc.cancelQueries({ queryKey: ['orders'] }); const was = qc.getQueryData(['orders', page]); qc.setQueryData(['orders', page], (o: any) => ({ ...o, rows: o.rows.map((r: any) => (r.id === id ? { ...r, paid } : r)) })); return { was } },
    onError: (_e, _v, ctx: any) => { qc.setQueryData(['orders', page], ctx.was); toast.error('Not saved') },
    onSettled: () => qc.invalidateQueries({ queryKey: ['orders'] }),
  })
  const save = useMutation({ mutationFn: async () => { await wait(500); if (W.bad) throw new Error('x') } })
  return (
    <div className="flex flex-col gap-4 p-6">
      <GlassSkeleton loading={q.isPending} lines={3}>
      <GlassTable aria-label="Orders" className={q.isPlaceholderData ? 'opacity-50' : ''}>
        <GlassTableHeader><GlassTableRow><GlassTableHead>Order</GlassTableHead><GlassTableHead>Paid</GlassTableHead></GlassTableRow></GlassTableHeader>
        <GlassTableBody>{q.data?.rows.map((r) => <GlassTableRow key={r.id}><GlassTableCell>{r.name}</GlassTableCell><GlassTableCell><Switch label="" checked={r.paid} onChange={(paid) => pay.mutate({ id: r.id, paid })} /></GlassTableCell></GlassTableRow>)}</GlassTableBody>
      </GlassTable>
      </GlassSkeleton>
      <GlassPagination total={q.data?.total} pageSize={8} page={page} onPageChange={setPage} />
      <div className="flex flex-wrap gap-4">
        <GlassSelect label="Role" options={roles.data ?? []} value={user.data?.role ?? null} />
        <GlassCombobox aria-label="City" options={roles.data ?? []} value={user.data?.city ?? null} onValueChange={(v) => { W.city = v }} />
        <GlassMultiSelect aria-label="Langs" options={roles.data ?? []} value={user.data?.langs ?? []} onValueChange={(v) => { W.langs = v }} />
        <GlassInput aria-label="Name" value={user.data?.name ?? ''} onValueChange={() => {}} />
        <GlassNumberInput aria-label="Num" value={user.data?.n ?? null} onValueChange={() => {}} />
        <GlassDatePicker aria-label="Born" value={user.data?.born ?? null} onValueChange={(v) => { W.born = v }} />
        <div className="w-60"><RangeSlider label="Vol" value={user.data?.vol} /></div>
        <GlassActionButton onAction={() => save.mutateAsync()} pendingLabel="Saving" successLabel="Saved" errorLabel="Try again" resetAfter={1500}>Save</GlassActionButton>
      </div>
      <GlassToaster />
    </div>
  )
}
export const List = () => <Q><ListIn /></Q>

/** An infinite query upwards: older messages, and one's own by an optimistic mutation. */
function ChatIn() {
  const q = useInfiniteQuery({ queryKey: ['chat'], initialPageParam: 0, queryFn: async ({ pageParam }) => { await wait(400); return Array.from({ length: 20 }, (_, i) => ({ id: pageParam * 20 - i, text: `Message ${pageParam * 20 - i}` })).reverse() }, getNextPageParam: () => undefined, getPreviousPageParam: (_f, _p, first: number) => (first > -3 ? first - 1 : undefined) })
  return (
    <GlassMessageScroller aria-label="Chat" className="m-6 h-96" onReachStart={q.hasPreviousPage ? q.fetchPreviousPage : undefined}>
      {q.data?.pages.flat().map((m) => <GlassMessage key={m.id} from={m.id % 3 ? 'them' : 'me'}>{m.text}</GlassMessage>)}
    </GlassMessageScroller>
  )
}
export const Chat = () => <Q><ChatIn /></Q>

/** zustand and jotai: the setters handed over as they are. */
const useStore = create<any>((set) => ({ name: 'Mina', tab: 'a', on: true, n: 2, day: null, tags: [], setName: (name: string) => set({ name }), set }))
const nameAtom = atom('Mina'), tabAtom = atom('a'), upper = atom((g) => g(nameAtom).toUpperCase(), (_g, s, v: string) => s(nameAtom, v.toLowerCase())), selAtom = atom<string | null>(null)
const o = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }]
export function Stores() {
  const s = useStore(), [name, setName] = useAtom(nameAtom), [up, setUp] = useAtom(upper), setTab = useSetAtom(tabAtom), [tab] = useAtom(tabAtom), [sel, setSel] = useAtom(selAtom)
  W.st = { z: { name: s.name, tab: s.tab, n: s.n }, name, tab, sel }
  return (
    <div className="flex flex-col items-start gap-4 p-6">
      <GlassInput aria-label="z" value={s.name} onValueChange={s.setName} />
      <GlassInput aria-label="j" value={name} onValueChange={setName} />
      <GlassInput aria-label="up" value={up} onValueChange={setUp} />
      <GlassTabs aria-label="t" options={o} value={tab} onValueChange={setTab} />
      <GlassSelect label="sel" options={o} value={sel} onValueChange={setSel} />
      <GlassNumberInput aria-label="n" value={s.n} onValueChange={(n) => s.set({ n })} />
    </div>
  )
}
