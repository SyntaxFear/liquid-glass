import { useState } from 'react'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassField } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
const Fields = ({ n = 3 }) => <>{['Name', 'Email', 'Town', 'Street', 'Company', 'Phone', 'Note'].slice(0, n).map((l) => <GlassField key={l} label={l}><GlassInput name={l} /></GlassField>)}</>
const Page = ({ children }: any) => <div className="flex min-h-[1500px] flex-col items-start gap-6 p-6">{children}</div>
export const SCENES = {
  dialogForm: () => <Page><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Invite</GlassDialogTitle><GlassDialogDescription>They get a letter.</GlassDialogDescription><form method="dialog" className="flex flex-col gap-4"><Fields /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose type="submit" variant="solid">Save</GlassDialogClose></GlassDialogFooter></form></GlassDialogContent></GlassDialog></Page>,
  sheetForm: () => <Page><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Invite</GlassSheetTitle><form method="dialog" className="flex flex-col gap-4"><Fields /><GlassButton type="submit">Save</GlassButton></form></GlassSheetContent></GlassSheet></Page>,
  sheetLong: () => <Page><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Invite</GlassSheetTitle><form method="dialog" className="flex min-h-0 flex-col gap-4 overflow-y-auto"><Fields n={7} /><GlassButton type="submit">Save</GlassButton></form></GlassSheetContent></GlassSheet></Page>,
}
