import { useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
/** The plainest use: a button, one's own state, a field that has the focus. */
export const Plain = () => {
  const [is, set] = useState('')
  const pane = (k: string, auto: boolean) => <GlassDialog key={k} open={is === k} onOpenChange={(o: boolean) => set(o ? k : '')}><GlassDialogContent><GlassDialogTitle>New project</GlassDialogTitle><GlassInput aria-label="Name" autoFocus={auto} /><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogContent></GlassDialog>
  return <main className="grid justify-items-start gap-4 p-8"><GlassButton>First</GlassButton><GlassButton onClick={() => set('auto')}>auto</GlassButton><GlassButton onClick={() => set('none')}>none</GlassButton><GlassButton onClick={() => set('sheet')}>sheet</GlassButton>
    <GlassDialog><GlassDialogTrigger>trigger</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>New project</GlassDialogTitle><GlassInput aria-label="Name" autoFocus /></GlassDialogContent></GlassDialog>
    <GlassButton>Last</GlassButton>
    {pane('auto', true)}{pane('none', false)}
    <GlassSheet open={is === 'sheet'} onOpenChange={(o: boolean) => set(o ? 'sheet' : '')}><GlassSheetContent><GlassSheetTitle>Filter</GlassSheetTitle><GlassInput aria-label="Name" autoFocus /></GlassSheetContent></GlassSheet></main>
}
