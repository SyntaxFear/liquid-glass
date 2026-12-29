// A step whose action is a Dialog, a Sheet or a Popover with its own trigger, in which the step gets done.
import { useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const wait = (ms: number) => new Promise<void>((y) => setTimeout(y, ms))
const Page = ({ action, more }: { action: (finish: () => void) => ReactNode; more?: ReactNode }) => {
  const [done, setDone] = useState<string[]>(['a'])
  return <main className="flex min-h-[1400px] flex-col items-start gap-4 p-4"><GlassOnboardingChecklist title="Get started" value={done} onValueChange={setDone} steps={[{ value: 'a', label: 'Make an account' }, { value: 'b', label: 'Bring your friends', description: 'Better with them.', action: action(() => setDone((x) => [...new Set([...x, 'b'])])) }, { value: 'c', label: 'Plan a trip', description: 'Two days are enough.', action: <GlassSoftButton>New trip</GlassSoftButton> }]} />{more}<GlassButton id="after">after</GlassButton></main>
}
/** Several can be invited: the form says "Invited" and stays until one closes it. */
export const Stays = () => <Page action={(finish) => <GlassDialog><GlassDialogTrigger asChild><GlassSoftButton>Invite</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Bring your friends</GlassDialogTitle><GlassForm onSubmit={async () => { await wait(200); finish() }}><GlassField name="mail"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput required className="w-full" /></GlassField><GlassFormMessage sent="Your friend has a letter." /><GlassFormSubmit>Send</GlassFormSubmit></GlassForm><GlassDialogFooter><GlassDialogClose>Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>} />
export const Sheet = () => <Page action={(finish) => <GlassSheet><GlassSheetTrigger asChild><GlassSoftButton>Invite</GlassSoftButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Bring your friends</GlassSheetTitle><GlassSheetBody><GlassSoftButton onClick={finish}>Send</GlassSoftButton><p>Your friend has a letter.</p></GlassSheetBody><GlassSheetClose>Close it</GlassSheetClose></GlassSheetContent></GlassSheet>} />
export const Pop = () => <Page action={(finish) => <GlassPopover><GlassPopoverTrigger>Invite</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Bring your friends</GlassPopoverTitle><GlassSoftButton onClick={finish}>Send</GlassSoftButton><p>Your friend has a letter.</p><GlassPopoverClose>Close it</GlassPopoverClose></GlassPopoverContent></GlassPopover>} />
/** It closes with the press that does it. */
export const Goes = () => <Page action={(finish) => <GlassDialog><GlassDialogTrigger asChild><GlassSoftButton>Invite</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Bring your friends</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={finish}>Send</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>} />
/** Without one: as before. */
export const Plain = () => <Page action={(finish) => <GlassSoftButton onClick={finish}>Invite</GlassSoftButton>} />
