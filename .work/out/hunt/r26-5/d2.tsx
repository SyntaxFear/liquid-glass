import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogFooter } from '@/components/liquid-glass/glass-dialog'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
const accounts = [{ value: 'a', name: 'Ana Beridze', email: 'ana.beridze@studio-north.example', status: 'online' as const }, { value: 'b', name: 'Studio North', email: 'office@studio-north.example' }]
export const Studio = () => {
  const [user, setUser] = useState<string | null>(null), [ask, setAsk] = useState(false), [dark, setDark] = useState(false)
  const [tone, setTone] = useState(() => JSON.parse(localStorage.getItem('tone') ?? '{"x":1200,"y":0.4}'))
  const [done, setDone] = useState(0), [ended, end] = useState(0)
  useEffect(() => { const t = setTimeout(() => setUser('a'), 400); return () => clearTimeout(t) }, [])
  return (
    <div className="-m-4 min-h-[130vh]" data-dark={dark}>
      <GlassNavbar><GlassNavbarBrand href="#h">Synth</GlassNavbarBrand><GlassNavbarActions>
        <GlassUserMenu variant="plain" user={accounts.find((a) => a.value === user) ?? null}>
          <GlassUserMenuAccounts accounts={accounts} value={user ?? undefined} onValueChange={setUser} />
          <GlassMenuSeparator />
          <GlassMenuSub><GlassMenuSubTrigger>Theme</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={() => setDark(false)}>Light</GlassMenuItem><GlassMenuItem onSelect={() => setDark(true)}>Dark</GlassMenuItem></GlassMenuSubContent></GlassMenuSub>
          <GlassMenuItem onSelect={() => setAsk(true)}>Sign out</GlassMenuItem>
        </GlassUserMenu></GlassNavbarActions></GlassNavbar>
      <main className="mx-auto flex max-w-2xl flex-col gap-5 p-6">
        <h1 className="text-2xl font-semibold">Night bass</h1>
        <GlassPanel className="grid gap-6 p-5 sm:grid-cols-2">
          <GlassXYPad aria-label="Filter" className="w-full" value={tone} defaultValue={{ x: 1000, y: 0.5 }} onValueChange={setTone} onValueCommit={(v) => localStorage.setItem('tone', JSON.stringify(v))} x={{ label: 'Cutoff', min: 20, max: 20000, step: 10, format: (v: number) => `${v} Hz` }} y={{ label: 'Resonance', min: 0, max: 1, step: 0.01, format: { style: 'percent' } }} />
          <form onSubmit={(e) => { e.preventDefault(); setDone(1); document.querySelector('[data-form]')!.textContent = [...new FormData(e.currentTarget)].join(' ') }} className="flex flex-col gap-3"><GlassXYPad aria-label="Space" className="aspect-square w-40" x={{ name: 'left', label: 'Left', min: -1, max: 1, step: 0.1 }} y={{ name: 'front', label: 'Front', min: -1, max: 1, step: 0.1 }} /><GlassButton type="submit">Export</GlassButton><GlassButton type="reset">Reset</GlassButton></form>
        </GlassPanel>
        <GlassConfetti active={done === 1} onEnd={() => end((n) => n + 1)}><GlassPanel className="p-4">{done ? 'Your track is ready.' : 'Not exported yet.'}</GlassPanel></GlassConfetti>
        <output data-form="" /><output data-end="">{ended}</output>
        <GlassButton onClick={(e) => void throwConfetti(e.currentTarget)}>Again</GlassButton>
      </main>
      <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Sign out?</GlassDialogTitle><GlassDialogDescription>Your work is saved.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Stay</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setUser(null)}>Sign out</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </div>
  )
}
