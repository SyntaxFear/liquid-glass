import { useState } from 'react'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetClose, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
const kinds = ['dialog', 'sheet', 'popconfirm', 'alert']
export function Gone() {
  const [rows, set] = useState(kinds.flatMap((k) => [1, 2].map((n) => k + ' ' + n)))
  return <div className="min-h-screen bg-white dark:bg-black"><GlassNavbar><GlassNavbarBrand href="#">Acme Rooms</GlassNavbarBrand><GlassNavbarLinks><GlassNavbarLink href="#a" current>Orders</GlassNavbarLink><GlassNavbarLink href="#b">Guests</GlassNavbarLink></GlassNavbarLinks></GlassNavbar>
    <main id="main" className="flex flex-wrap gap-3 p-6">{rows.map((r) => { const gone = () => set((x) => x.filter((y) => y !== r)); const k = r.split(' ')[0]
      if (k === 'sheet') return <GlassSheet key={r}><GlassSheetTrigger>{r}</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Sure?</GlassSheetTitle><GlassSheetClose onClick={gone}>Delete</GlassSheetClose></GlassSheetContent></GlassSheet>
      if (k === 'popconfirm') return <GlassPopconfirm key={r} title="Sure?" confirmLabel="Delete" onConfirm={gone}>{r}</GlassPopconfirm>
      return <GlassDialog key={r} alert={k === 'alert'}><GlassDialogTrigger>{r}</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sure?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose variant="destructive" onClick={gone}>Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog> })}</main></div>
}
