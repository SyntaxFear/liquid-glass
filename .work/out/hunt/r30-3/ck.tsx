import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const cats = [{ id: 'necessary', label: 'Necessary', description: 'Your basket.', required: true }, { id: 'statistics', label: 'Statistics', description: 'Which pages are read.' }]
const Said = () => <p>Answer: {JSON.stringify(useCookieConsent().choice)}</p>
const Again = () => { const { ask } = useCookieConsent(); return <GlassSoftButton size="lg" onClick={ask}>Cookies</GlassSoftButton> }
const Card = () => <GlassCookieConsent categories={cats} policy={<a href="#privacy">Read more</a>} onConsent={(v) => w.log.push(v)} />
const Lines = () => <>{Array.from({ length: 30 }, (_, i) => <p key={i} className="py-1.5">Line {i + 1}</p>)}</>
export const InDialog = () => <main className="p-6"><Card /><GlassDialog><GlassDialogTrigger>Settings</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><Said /><Again /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog><Lines /></main>
export const InSheet = () => <main className="p-6"><Card /><GlassSheet><GlassSheetTrigger>Settings</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Settings</GlassSheetTitle><GlassSheetBody><Said /><Again /></GlassSheetBody></GlassSheetContent></GlassSheet><Lines /></main>
export const InPopover = () => <main className="p-6"><Card /><GlassPopover><GlassPopoverTrigger>Settings</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Settings</GlassPopoverTitle><Said /><Again /></GlassPopoverContent></GlassPopover><Lines /></main>
export const InMenu = () => { const { ask } = useCookieConsent(); return <main className="p-6"><Card /><Said /><GlassMenu><GlassMenuTrigger>Settings</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => ask()}>Cookies</GlassMenuItem></GlassMenuContent></GlassMenu><Lines /></main> }
/** onConsent opens something. */
export const Opens = () => { const [open, set] = useState(false); return <main className="p-6"><GlassCookieConsent categories={cats} onConsent={() => set(true)} /><GlassDialog open={open} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>News</GlassDialogTitle><GlassDialogClose>Close it</GlassDialogClose></GlassDialogContent></GlassDialog><GlassButton>Else</GlassButton></main> }
/** Taken away in its own callback. */
export const Gone = () => { const [on, set] = useState(true); return <main className="p-6">{on && <GlassCookieConsent categories={cats} onConsent={() => { w.log.push(localStorage.getItem('cookie-consent') ? 'written' : 'not yet'); set(false) }} />}<GlassButton>Else</GlassButton></main> }
/** A dialog that is there as the page comes. */
export const Welcome = () => <main className="p-6"><Card /><Said /><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Welcome</GlassDialogTitle><GlassDialogClose>Go on</GlassDialogClose></GlassDialogContent></GlassDialog></main>
