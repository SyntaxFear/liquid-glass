import { useEffect, useState } from 'react'
import { Page, long } from './parts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetDescription, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
export default function Scene() {
  const [t, setT] = useState(0); useEffect(() => { const i = setInterval(() => setT((n) => n + 1), 200); return () => clearInterval(i) }, [])
  const [copied, setCopied] = useState(false)
  const [turn, setTurn] = useState(0)
  return (
    <><div className="absolute top-4 end-4 z-20 flex gap-2">
      <GlassCommandDialog items={[{ value: 'a', label: 'New trip' }, { value: 'b', label: 'Invite' }]}><GlassDialogTrigger>Search</GlassDialogTrigger></GlassCommandDialog>
      <GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Terms</GlassDialogTitle><GlassDialogDescription>{t} {long.repeat(20)}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid">Agree</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet><GlassSheetTrigger>Sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle><GlassSheetDescription>{t} {long.repeat(20)}</GlassSheetDescription></GlassSheetContent></GlassSheet>
    </div>
    <div className="mx-auto max-w-3xl p-6 pt-24">
      <div className="flex flex-wrap gap-3">
      <GlassTooltip type="label"><GlassTooltipTrigger asChild><GlassSoftButton onClick={() => setCopied(!copied)}>Copy</GlassSoftButton></GlassTooltipTrigger><GlassTooltipContent>{copied ? 'Copied' : 'Copy the link'}</GlassTooltipContent></GlassTooltip>
      <GlassButton onClick={() => toast.success('Saved', { description: long.repeat(22), action: { label: 'Undo' }, duration: Infinity } as never)}>LongToast</GlassButton>
      <GlassButton onClick={() => toast('Trip saved', { description: 'All of it.' })}>Toast</GlassButton>
      <GlassHoverCard><GlassHoverCardTrigger href="#x">Ana Beridze</GlassHoverCardTrigger><GlassHoverCardContent><p>Guide in Svaneti</p></GlassHoverCardContent></GlassHoverCard>
      <GlassButton onClick={() => setTurn(turn + 1)}>Turn</GlassButton></div>
      <div className="mt-6 grid gap-3">{(['neutral', 'blue', 'green', 'orange', 'red'] as const).map((tone, i) => <GlassAlert key={tone} tone={tone} title={'Title ' + tone} dismissible actions={i % 2 ? <GlassAlertAction>Do it</GlassAlertAction> : undefined}>{turn % 2 ? long.repeat(2) : 'Short words.'}</GlassAlert>)}</div><p>under them</p>
    </div><GlassToaster /></>
  )
}
