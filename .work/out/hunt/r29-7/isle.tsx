import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPopoverClose, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const w = globalThis as any; w.log = []; const say = (...a: unknown[]) => void w.log.push(a.join(' '))
/** Fixed over the page: a timer that ticks, a call that comes; answered in the pane, it asks, tells, writes. */
export const Isle = () => {
  const [left, setLeft] = useState(300), [call, setCall] = useState(false), [on, setOn] = useState(false), [ask, setAsk] = useState(false), [open, setOpen] = useState<string | null>(null), [timer, setTimer] = useState(true), [toast] = useState(() => createToaster())
  useEffect(() => { const t = setInterval(() => setLeft((n) => n - 1), 1000); return () => clearInterval(t) }, [])
  const activities: GlassActivity[] = []
  if (call) activities.push({ id: on ? 'talk' : 'ring', label: on ? 'On the phone' : 'Mina calls', leading: 'M', trailing: on ? 'Talking' : 'Mina', content: <><GlassPopoverTitle>Mina</GlassPopoverTitle>{on ? <GlassForm onSubmit={(v: any) => { say('note', JSON.stringify(v)); toast.success('Kept') }}><GlassInput name="note" aria-label="note" /><GlassFormSubmit>Keep</GlassFormSubmit></GlassForm> : <GlassSoftButton onClick={() => setOn(true)}>Answer</GlassSoftButton>}<GlassSoftButton onClick={() => { setCall(false); setOn(false) }}>Hang up</GlassSoftButton></> })
  if (timer) activities.push({ id: 'timer', label: 'Pasta', leading: 'P', trailing: `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`, content: <><GlassPopoverTitle>Pasta {left}</GlassPopoverTitle><GlassSoftButton onClick={() => setAsk(true)}>Stop it</GlassSoftButton><GlassPopoverClose>Shut</GlassPopoverClose></> })
  return <><GlassNavbar><GlassNavbarBrand href="#">Home</GlassNavbarBrand></GlassNavbar><GlassDynamicIsland className="fixed inset-x-0 top-4 z-50" activities={activities} expanded={open} onExpandedChange={(id) => { say('open', id); setOpen(id); if (id) toast.info('Opened ' + id) }} />
    <main className="p-10 pt-24"><GlassButton onClick={() => { setCall(true); setOpen('ring') }}>Ring</GlassButton><GlassInput aria-label="page" />{Array.from({ length: 60 }, (_, i) => <p key={i}>Line {i}</p>)}</main>
    <GlassDialog alert open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Stop the timer?</GlassDialogTitle><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setTimer(false)}>Stop</GlassDialogClose></GlassDialogContent></GlassDialog><GlassToaster toaster={toast} /></>
}
