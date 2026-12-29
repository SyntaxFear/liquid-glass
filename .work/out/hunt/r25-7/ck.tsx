import { useEffect, useState } from 'react'
import { GlassCookieConsent, useCookieConsent, type GlassCookieChoice } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const cats = [{ id: 'need', label: 'Necessary', required: true }, { id: 'stat', label: 'Statistics', description: 'Pages read.' }, { id: 'ads', label: 'Adverts' }]
export const Shop = () => {
  const { choice, ask } = useCookieConsent({ storageKey: 'shop', version: 2 })
  const [log, set] = useState<string[]>([])
  return <main className="p-4 h-[1800px]">
    <GlassCookieConsent storageKey="shop" version={2} categories={cats} onConsent={(c) => set((l) => [...l, JSON.stringify(c)])} />
    <GlassSheet><GlassSheetTrigger>Menu</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Menu of the shop</GlassSheetTitle><p>One</p><p>Two</p><p>Three</p><GlassSoftButton onClick={() => set((l) => [...l, 'cart'])}>Cart</GlassSoftButton></GlassSheetContent></GlassSheet>
    <GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><GlassSoftButton onClick={ask}>Cookies in dialog</GlassSoftButton></GlassDialogContent></GlassDialog>
    <GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={ask}>Cookie settings</GlassMenuItem></GlassMenuContent></GlassMenu>
    <button type="button" onClick={ask}>Ask</button>
    <output data-log>{log.join(' ')}</output><output data-choice>{JSON.stringify(choice)}</output>
  </main>
}
// The server keeps the answer; it comes late and the save is late.
export const Server = () => {
  const [choice, setChoice] = useState<GlassCookieChoice | null | undefined>(undefined)
  const [n, setN] = useState(0)
  useEffect(() => { const t = setTimeout(() => setChoice(null), 600); return () => clearTimeout(t) }, [])
  return <main className="p-4">{choice !== undefined && <GlassCookieConsent categories={cats} choice={choice} onConsent={(c) => { setN((x) => x + 1); setTimeout(() => setChoice(c), 400) }} />}<output data-log>{n + JSON.stringify(choice)}</output></main>
}
