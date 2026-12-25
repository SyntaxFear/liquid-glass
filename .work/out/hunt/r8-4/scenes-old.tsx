import { useState } from 'react'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'


import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'

const Page = ({ children }: any) => <div className="flex min-h-[1500px] flex-col items-start gap-6 p-6">{children}</div>
export const SCENES = {
  dialogForm: () => <Page><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Invite</GlassDialogTitle><GlassDialogDescription>They get a letter.</GlassDialogDescription><form method="dialog" className="flex flex-col gap-4"><GlassInput name="a" /><GlassInput name="b" /><GlassInput name="c" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose type="submit" variant="solid">Save</GlassDialogClose></GlassDialogFooter></form></GlassDialogContent></GlassDialog></Page>,
}
