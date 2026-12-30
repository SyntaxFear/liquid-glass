import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassNotificationBell, useToastNotifications, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const w = window as any
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
type Post = { id: string; name: string; planned: number; spent: number; children?: Post[] }
const sum = (id: string, name: string, children: Post[]): Post => ({ id, name, children, planned: children.reduce((a, b) => a + b.planned, 0), spent: children.reduce((a, b) => a + b.spent, 0) })
const make = (k: string, f: number): Post[] => [
  sum(k + 'travel', 'Travel', [sum(k + 'fl', 'Flights', [{ id: k + 'a', name: 'Tbilisi to Lisbon', planned: 1240 * f, spent: 1190 * f }, { id: k + 'b', name: 'Lisbon to Tbilisi', planned: 1160 * f, spent: 1190 }]), { id: k + 'tr', name: 'Trains', planned: 320, spent: 284 }]),
  sum(k + 'stay', 'Stay', [{ id: k + 'li', name: 'Four nights in Lisbon', planned: 880, spent: 880 * f }, { id: k + 'po', name: 'Two nights in Porto', planned: 390, spent: 415 }]),
  { id: k + 'gifts', name: 'Gifts', planned: 200, spent: 45 },
]
const SERVER: any = { harbour: make('', 1), studio: make('', 3), empty: [] }
const drop = (rows: Post[], id: string): Post[] => rows.filter((r) => r.id !== id).map((r) => (r.children ? { ...r, children: drop(r.children, id) } : r))
const filter = (rows: Post[], q: string): Post[] => rows.flatMap((r) => { const c = r.children && filter(r.children, q); return r.name.toLowerCase().includes(q) ? [r] : c?.length ? [{ ...r, children: c }] : [] })
const steps = (n: number) => [['Draft', 'Review'], ['Review', 'Signed?'], ['Signed?', 'Paid', 'Yes'], ['Signed?', 'Draft', 'No'], ...(n ? [['Paid', 'Archive'], ['Paid', 'Refund', 'Late']] : [])].map(([from, to, label]) => ({ from, to, label }))
export const Team = () => {
  const [spaces, setSpaces] = useState<any[]>([])
  const [space, setSpace] = useState<string | null>(null)
  const [account, setAccount] = useState('ana')
  const [creating, setCreating] = useState(false)
  const [name, setName] = useState('')
  const [news, setNews] = useToastNotifications()
  const [rows, setRows] = useState<Post[] | null>(null)
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<string[]>(['travel'])
  const [picked, setPicked] = useState<string[]>([])
  const fails = useRef(true)
  useEffect(() => { void wait(500).then(() => { setSpaces([{ value: 'harbour', name: 'Harbour', detail: '24 members' }, { value: 'studio', name: 'North Studio', detail: '6 members' }, { value: 'empty', name: 'Empty Place', detail: 'Just you' }]); setSpace('harbour') }) }, [])
  useEffect(() => { let on = true; if (space) void wait(400).then(() => on && setRows(SERVER[space] ?? [])); return () => { on = false } }, [space])
  Object.assign(w, { space, picked, open, rows, setRows, news, toast })
  const columns = useMemo<GlassTreeTableColumn<Post>[]>(() => [
    { accessor: 'name', header: 'Trip' },
    { accessor: 'planned', header: 'Planned', align: 'end', width: 80, cell: (r) => '$' + r.planned },
    { accessor: 'spent', header: 'Spent', align: 'end', width: 80, cell: (r) => '$' + r.spent },
    { header: 'More', id: 'more', align: 'end', width: 44, cell: (r) => <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="sm" variant="bare" iconOnly aria-label={`More ${r.name}`}>…</GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => { setRows((all) => drop(all!, r.id)); toast(`${r.name} removed`) }}>Remove</GlassMenuItem></GlassMenuContent></GlassMenu> },
  ], [])
  const go = async (next: string) => { await wait(900); if (next === 'studio' && fails.current) { fails.current = false; toast.error('Studio does not answer'); throw new Error('x') } setSpace(next) }
  const shown = rows && filter(rows, q.toLowerCase())
  const words = (rows ?? []).flatMap((r) => [r, ...(r.children ?? [])]).map((r) => ({ label: r.name, value: r.spent }))
  return <main className="min-h-dvh pb-24">
    <GlassNavbar><GlassNavbarBrand href="#top">Ledger</GlassNavbarBrand><GlassNavbarActions>
      <GlassWorkspaceSwitcher variant="plain" workspaces={spaces} value={space} onValueChange={go} onAdd={() => setCreating(true)} className="max-sm:w-32" />
      <GlassNotificationBell variant="plain" items={news} onItemsChange={setNews} />
      <GlassUserMenu variant="plain" user={{ name: account === 'ana' ? 'Ana Beridze' : 'Studio Ana', email: account + '@example.com', status: 'online' }}><GlassUserMenuAccounts accounts={[{ value: 'ana', name: 'Ana Beridze', email: 'ana@example.com' }, { value: 'work', name: 'Studio Ana', email: 'work@example.com' }]} value={account} onValueChange={setAccount} /><GlassMenuSeparator /><GlassMenuItem onSelect={() => setCreating(true)}>New place</GlassMenuItem></GlassUserMenu>
    </GlassNavbarActions></GlassNavbar>
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 p-4 md:grid-cols-[minmax(0,1fr)_18rem]">
      <section className="flex min-w-0 flex-col gap-3"><h1 className="text-2xl font-semibold">{spaces.find((s) => s.value === space)?.name ?? 'Loading'}</h1>
        <GlassInput aria-label="Find" value={q} onValueChange={(v: string) => setQ(v)} placeholder="Find a trip" />
        {rows ? <GlassTreeTable aria-label="Budget" columns={columns} data={shown!} expanded={open} onExpandedChange={setOpen} selectable selected={picked} onSelectedChange={setPicked} stickyHeader className="max-h-96" empty="No trips" /> : <p>Loading…</p>}
        <p className="text-sm">{picked.length} chosen</p>
        <GlassFlowDiagram aria-label="How it is paid" data={steps(space === 'harbour' ? 0 : 1)} />
      </section>
      <aside className="flex min-w-0 flex-col gap-4"><GlassPanel className="grid grid-cols-2 gap-4 p-4">{(rows ?? []).slice(0, 2).map((r) => <GlassGauge key={r.id} label={r.name} value={r.spent} max={r.planned * 1.3} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} zones={[{ from: 0, label: 'Within' }, { from: r.planned, label: 'Over', tone: 'red' }]} target={r.planned} />)}<GlassGauge label="Third" value={null} /></GlassPanel>
        <GlassWordCloud aria-label="Words" height={200} data={words} format={(n) => '$' + n} /></aside>
    </div>
    <GlassDialog open={creating} onOpenChange={setCreating}><GlassDialogContent><GlassDialogTitle>New place</GlassDialogTitle>
      <form className="flex flex-col gap-4" onSubmit={async (e) => { e.preventDefault(); await wait(600); setSpaces((all) => [...all, { value: name, name, detail: 'Just you' }]); setSpace(name); setName(''); setCreating(false) }}><GlassInput aria-label="Name" value={name} onValueChange={(v: string) => setName(v)} required autoFocus /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassButton type="submit">Make</GlassButton></GlassDialogFooter></form></GlassDialogContent></GlassDialog>
    <GlassToaster side="bottom" />
  </main>
}
