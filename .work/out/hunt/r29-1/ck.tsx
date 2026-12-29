import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDialog, GlassDialogContent, GlassDialogFooter, GlassDialogClose, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { toast, GlassToaster } from '@/components/liquid-glass/glass-toast'
const w = globalThis as any; w.log = []
export const Site = () => {
  const { choice, ask, forget } = useCookieConsent(), [k, setK] = useState(0), [lang, setLang] = useState('en')
  const cats = [{ id: 'necessary', label: lang === 'en' ? 'Necessary' : 'Notwendig', required: true, description: 'Your basket.' }, { id: 'statistics', label: lang === 'en' ? 'Statistics' : 'Statistik', description: 'Which pages.' }, { id: 'maps', label: 'Maps', description: 'Of another site.' }]
  return <>
    <GlassNavbar><GlassNavbarBrand href="#x">Wayfare</GlassNavbarBrand><GlassNavbarLinks><GlassNavbarLink href="#a">Trips</GlassNavbarLink><GlassNavbarLink href="#b">Places</GlassNavbarLink></GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction onClick={() => setLang('de')}>DE</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main key={k} className="flex flex-col items-start gap-3 p-4">
      <p id="state">{choice ? JSON.stringify(choice) : 'none'}</p>
      <GlassButton onClick={ask}>Cookies</GlassButton><GlassButton onClick={forget}>Forget</GlassButton>
      <GlassDialog><GlassDialogTrigger>Settings</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><GlassSoftButton onClick={ask}>Cookies here</GlassSoftButton><GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet><GlassSheetTrigger>Menu sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Menu</GlassSheetTitle><GlassSheetBody><GlassSoftButton onClick={ask}>Cookies here</GlassSoftButton></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassPopover><GlassPopoverTrigger>Pop</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Privacy</GlassPopoverTitle><GlassSoftButton onClick={ask}>Cookies here</GlassSoftButton></GlassPopoverContent></GlassPopover>
      <GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={ask}>Cookies here</GlassMenuItem></GlassMenuContent></GlassMenu>
      <div className="h-[900px]" /><GlassButton onClick={() => w.log.push('foot')}>Foot</GlassButton>
    </main>
    <GlassCookieConsent categories={cats} policy={<a href="#p">Read more</a>} onConsent={(c) => { w.log.push(JSON.stringify(c)); toast.success('Saved'); setK(k + 1) }} />
    <GlassToaster /></>
}
