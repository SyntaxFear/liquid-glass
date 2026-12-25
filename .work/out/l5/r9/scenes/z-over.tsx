import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const t = createToaster()
export default function S() {
  const [d, setD] = useState(false)
  const [s, setS] = useState(false)
  const [a, setA] = useState(false)
  Object.assign(window as any, { d: setD, s: setS, a: setA, toast: (x: string) => t(x, { description: 'About ' + x }), clear: () => t.dismiss() })
  return (
    <div className="flex flex-col gap-4 p-6 text-black dark:text-white">
      <GlassButton>Page button</GlassButton>
      <GlassAlert open={a} tone="green" title="Saved">It is done.</GlassAlert>
      <p id="after">After the alert</p>
      <GlassDialog open={d} onOpenChange={setD}><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><GlassDialogDescription>Words of it</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet open={s} onOpenChange={setS}><GlassSheetContent><GlassSheetTitle>Sheet</GlassSheetTitle><p>Words</p></GlassSheetContent></GlassSheet>
      <GlassToaster toaster={t} title="News" />
    </div>
  )
}
