import { useRef, useState } from 'react'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import T1 from '@/docs/demos/glass-tree-table-basic'
import T2 from '@/docs/demos/glass-tree-table-files'
import U1 from '@/docs/demos/glass-user-menu-basic'
import U2 from '@/docs/demos/glass-user-menu-accounts'
import U3 from '@/docs/demos/glass-user-menu-navbar'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (...v: unknown[]) => void (w[name] = [...(w[name] ?? []), v])
type R = { key: string; title: string; n?: number | null; day?: Date; kids?: R[] }
const rows: R[] = [
  { key: 'a', title: 'Alpha', n: 1200, day: new Date('2026-12-24'), kids: [{ key: 'a1', title: 'One', n: 0 }, { key: 'a2', title: 'Two', n: null, kids: [{ key: 'a21', title: 'Deep', n: -3 }] }] },
  { key: 'b', title: 'Beta with a rather long name that has to give way somewhere', n: 7, kids: [] }, { key: 'c', title: 'Gamma', n: NaN }]
const cols: GlassTreeTableColumn<R>[] = [{ accessor: 'title', header: 'Name' }, { accessor: (r) => r.n, header: 'Count', align: 'end', width: 90 }, { accessor: 'day', header: 'Day', align: 'center', width: 120 }, { id: 'x', header: 'State', align: 'center', cell: (r) => <button>{r.key}</button> }]
const load = (r: R, { signal }: any) => new Promise<R[] | void>((res, rej) => { w.res = res; w.rej = rej; log('load')(r.key); signal.addEventListener('abort', () => log('abort')(r.key)) })
export const Tree = () => { const [o, set] = useState<any>({}); w.set = set; const ref = useRef<any>(null); w.ref = ref
  return <GlassTreeTable<R> ref={ref} aria-label="T" id="tt" data-k="z" columns={cols} data={rows} childRows={(r) => r.kids} rowId={(r) => r.key} icon={(r, open) => <i>{open ? 'O' : 'S'}</i>} defaultExpanded={['a']} defaultSelected={['a1']} onExpandedChange={log('exp')} onSelectedChange={log('sel')} {...o} /> }
export const TreeVar = () => <div className="flex flex-col gap-3">{(['compact', 'relaxed'] as const).map((d) => <GlassTreeTable<R> key={d} density={d} aria-label={d} columns={cols} data={rows} childRows={(r) => r.kids} rowId={(r) => r.key} defaultExpanded={['a', 'b']} defaultSelected={['a1', 'c']} selectable stickyHeader stickyColumn className="h-60" />)}
  <GlassTreeTable<R> variant="bare" aria-label="bare" columns={cols} data={[]} empty="None yet" /></div>
export const TreePage = () => <div className="flex flex-col items-center gap-8"><T1 /><T2 /></div>
export const User = () => { const [o, set] = useState<any>({}); w.set = set; const ref = useRef<any>(null); w.ref = ref; const [acc, setAcc] = useState('one')
  return <div className="p-40"><GlassUserMenu ref={ref} user={{ name: 'Ana Beridze', email: 'ana@example.com', status: 'online' }} onOpenChange={log('oOpen')} data-k="z" {...o}>
    {o.bare ? null : <><GlassUserMenuAccounts accounts={o.accounts ?? [{ value: 'one', name: 'One' }, { value: 'two', email: 'two@x.y', status: 'away', statusLabel: 'Weg' }, { value: 'three', disabled: true }]} value={acc} onValueChange={(v) => { log('acc')(v); setAcc(v) }} label={o.accLabel} /><GlassMenuItem onSelect={log('item')}>Settings</GlassMenuItem></>}</GlassUserMenu></div> }
export const UserTrigger = () => <div className="p-10"><GlassUserMenu trigger={<GlassButton aria-label="Mine" className="w-40">Mine</GlassButton>} user={{ name: 'Ana', status: 'busy', statusLabel: 'Busy' }} defaultOpen side="right" align="start" tempo="quick" surface="frosted"><GlassMenuItem>Settings</GlassMenuItem></GlassUserMenu></div>
const ann = { name: 'Anastasia Beridze-Kvaratskhelia', email: 'anastasia.beridze@example.com', status: 'online' as const }
export const UserVar = () => <div className="flex flex-col items-start gap-3">{(['sm', 'md', 'lg'] as const).map((s) => <div key={s} className="flex max-w-full items-center gap-3"><GlassUserMenu size={s} user={ann} /><GlassUserMenu size={s} variant="plain" user={ann} /><GlassUserMenu size={s} details user={ann} className="w-52" /><GlassUserMenu size={s} user={null} /></div>)}
  <GlassUserMenu details variant="plain" user={{ name: 'Ana', email: 'a@b.c' }} /><GlassUserMenu details user={{ email: 'only@mail.example' }} disabled />
  <div className="h-80"><GlassUserMenu user={{ ...ann, src: '/none.jpg' }} align="start" defaultOpen><GlassUserMenuAccounts accounts={[{ value: '1', ...ann }, { value: '2', name: 'Club' }, { value: '3', email: 'x@y.z', disabled: true }]} value="1" /><GlassMenuSeparator /><GlassMenuItem>Sign out</GlassMenuItem></GlassUserMenu></div></div>
export const UserPage = () => <div className="flex flex-col items-center gap-8"><U1 /><U2 /><U3 /></div>
export const TreeLoad = () => <GlassTreeTable<R> aria-label="L" columns={cols} data={rows} childRows={(r) => r.kids} rowId={(r) => r.key} loadChildren={load} loadingLabel="Lädt" errorLabel="Fehler" empty={<em>Leer</em>} onExpandedChange={log('exp')} />
export const S = () => <div className="flex flex-col gap-3">{[{}, { stickyColumn: true }, { stickyHeader: true, className: 'h-60' }, { className: 'h-60' }, {data: rows.slice(0,1)}].map((o, i) => <GlassTreeTable<R> key={i} aria-label={'x' + i} columns={cols} data={rows} childRows={(r) => r.kids} rowId={(r) => r.key} defaultExpanded={['a', 'b']} {...o} />)}</div>
const short = rows.map((r) => ({ ...r, title: r.title.slice(0, 5) }))
const few = cols.slice(0, 3)
export const Wide = () => <div className="flex flex-col gap-3"><GlassTreeTable<R> aria-label="1" stickyColumn columns={few} data={short} childRows={(r) => r.kids} rowId={(r) => r.key} defaultExpanded={['b']} className="max-w-xl" /><GlassTreeTable<R> aria-label="2" stickyColumn columns={few} data={short} childRows={(r) => r.kids} rowId={(r) => r.key} className="max-w-xl" /></div>
