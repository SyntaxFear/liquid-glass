import { useState } from 'react'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const log = (...a: any[]) => void ((window as any).log = [...((window as any).log ?? []), a.join(':')])
const acc = [{ value: 'a', name: 'Ana Beridze', email: 'ana@example.com' }, { value: 'b', name: 'Work', email: 'ana@work.example' }, { value: 'c', email: 'third@x.example' }]
export const Life = () => {
  const [at, set] = useState<string | null>('a'), [page, go] = useState(true), [n, setN] = useState(0), [k, setK] = useState(0), [list, setList] = useState(acc)
  Object.assign(window as any, { set, go, setN, setK, setList })
  const user = list.find((a) => a.value === at) ?? null
  return <div>{page ? <GlassUserMenu key={k} user={user} onOpenChange={(o) => log('open', o)} details={n % 2 === 1}>
    {user ? <><GlassUserMenuAccounts accounts={list} value={at ?? undefined} onValueChange={(v) => { log('acc', v); set(v) }} /><GlassMenuSeparator /><GlassMenuItem onSelect={() => log('settings')}>Settings</GlassMenuItem><GlassMenuItem onSelect={() => { log('out'); set(null) }}>Sign out</GlassMenuItem><GlassMenuItem onSelect={() => { log('leave'); go(false) }}>Leave</GlassMenuItem></> : <GlassMenuItem onSelect={() => { log('in'); set('a') }}>Sign in</GlassMenuItem>}
  </GlassUserMenu> : <button onClick={() => go(true)}>back</button>}</div>
}
export const List = () => { const [l, set] = useState(['Ana', 'Ben', 'Cleo', 'Dan', 'Eva']); (window as any).setL = set; return <ul>{l.map((x) => <li key={x} data-row={x} className="flex h-14 items-center gap-3">{x}<GlassUserMenu user={{ name: x, email: x + '@x.example' }} label="Member"><GlassMenuItem onSelect={() => log('del', x)}>Remove {x}</GlassMenuItem><GlassMenuItem onSelect={() => log('up', x)}>Raise</GlassMenuItem></GlassUserMenu></li>)}</ul> }
export const Over = () => <div><GlassUserMenu user={acc[0]}><GlassMenuItem>One</GlassMenuItem></GlassUserMenu><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle><GlassUserMenu user={acc[0]} details><GlassMenuItem onSelect={() => log('two')}>Two</GlassMenuItem></GlassUserMenu></GlassSheetContent></GlassSheet></div>
export const Inh = () => <div className="text-right text-3xl leading-loose tracking-widest break-all whitespace-pre italic"><GlassUserMenu user={{ ...acc[0], name: 'Ana Beridze of the very long name that goes on' }} align="start"><GlassUserMenuAccounts accounts={acc} value="a" /><GlassMenuSeparator /><GlassMenuItem>Settings</GlassMenuItem></GlassUserMenu></div>
