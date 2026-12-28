import { useState } from 'react'

import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const ana = { name: 'Ana Beridze', email: 'ana@example.com' }
const items = (
  <>
    <GlassMenuItem onSelect={() => log('did')('settings')}>Settings</GlassMenuItem>
    <GlassMenuSeparator />
    <GlassMenuItem onSelect={() => log('did')('out')}>Sign out</GlassMenuItem>
  </>
)
const long = { name: 'Wolfeschlegelsteinhausenbergerdorff the Elder of a Very Long Name', email: 'a.very.long.address.that.does.not.end@somewhere.far.away.example.com' }

export const Basic = () => <GlassUserMenu user={ana} onOpenChange={log('opened')}>{items}</GlassUserMenu>
export const Empty = () => <GlassUserMenu user={null}><GlassMenuItem>Sign in</GlassMenuItem></GlassUserMenu>
export const Long = () => <GlassUserMenu details user={long}>{items}</GlassUserMenu>
/** In a form that is a plain grid, whose column is as wide as the least of what is in it. */
export const Grid = () => <form className="grid gap-2">{(['sm', 'md', 'lg'] as const).flatMap((size) => (['glass', 'plain'] as const).map((variant) => <div key={size + variant} className="flex items-center gap-2"><GlassUserMenu details user={long} size={size} variant={variant}>{items}</GlassUserMenu><i data-beside="">x</i></div>))}</form>
export const Bare = () => <GlassUserMenu user={ana}>{false}{null}</GlassUserMenu>
export const Kinds = () => (
  <div className="flex gap-3">
    <GlassUserMenu user={{ email: 'only@example.com' }}>{items}</GlassUserMenu>
    <GlassUserMenu user={{ name: 'Only Name', status: 'busy' }} label="Konto">{items}</GlassUserMenu>
    <GlassUserMenu user={{}}>{items}</GlassUserMenu>
    <GlassUserMenu user={ana} disabled>{items}</GlassUserMenu>
    <GlassUserMenu user={ana} variant="plain" disabled>{items}</GlassUserMenu>
    <GlassUserMenu user={{ name: 'მარიამ', src: '/missing.jpg' }}>{items}</GlassUserMenu>
  </div>
)
export const Plain = () => <GlassUserMenu user={ana} variant="plain" details>{items}</GlassUserMenu>
export const Own = () => <GlassUserMenu ref={(el) => void (w.button = el)} id="mine" data-mine="" className="mt-2" onClick={() => log('clicks')(1)} user={ana}>{items}</GlassUserMenu>
export const Trigger = () => <GlassUserMenu user={ana} trigger={<button type="button" className="h-12 w-60">My row</button>}>{items}</GlassUserMenu>
export const Accounts = () => {
  const [at, set] = useState('a')
  const [n, setN] = useState(3)
  w.many = setN
  const all = [{ value: 'a', ...ana }, { value: 'b', name: 'Ana Beridze', email: 'ana@work.example' }, { value: 'c', name: 'Club', status: 'busy', statusLabel: 'in a call' } as const, ...Array.from({ length: 60 }, (_, i) => ({ value: `n${i}`, ...(i ? { name: `Person ${i}`, email: `p${i}@example.com`, disabled: i === 1 } : long) }))].slice(0, n)
  return (
    <GlassUserMenu user={all.find((one) => one.value === at)}>
      <GlassUserMenuAccounts accounts={all} value={at} onValueChange={(v) => { log('went')(v); if (v !== 'c') set(v) }} />
      {n > 0 && <GlassMenuSeparator />}
      {items}
    </GlassUserMenu>
  )
}
/** Signing out takes the user, and here the whole menu, away. */
export const Leaving = () => {
  const [user, set] = useState<typeof ana | null>(ana)
  const [there, setThere] = useState(true)
  w.there = setThere
  w.user = set
  return <><button id="before">Before</button>{there && <GlassUserMenu user={user}><GlassMenuItem onSelect={() => set(null)}>Sign out</GlassMenuItem></GlassUserMenu>}</>
}
export const InDialog = () => (
  <GlassDialog defaultOpen onOpenChange={log('dialog')}>
    <GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><GlassUserMenu user={ana}>{items}</GlassUserMenu></GlassDialogContent>
  </GlassDialog>
)
export const InForm = () => <form onSubmit={(e) => { e.preventDefault(); log('sent')(1) }}><GlassUserMenu user={ana}>{items}</GlassUserMenu><GlassUserMenu variant="plain" user={ana}>{items}</GlassUserMenu></form>
