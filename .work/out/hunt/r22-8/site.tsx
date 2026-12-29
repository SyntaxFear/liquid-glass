import { useState } from 'react'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassFooter, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

const I = () => <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M4 6h16v12H4zM4 7l8 6 8-6" /></svg>
const P = ({ n = 6 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-2">Up the valley and over the pass, with the towers of the village behind, and the river on the left hand all the way to the bridge.</p>)}</>

export function Site() {
  const [sel, setSel] = useState(0)
  return (
    <div className="min-h-screen bg-white text-black dark:bg-neutral-950 dark:text-white">
      <GlassBanner dismissible>Night trains to Batumi are back.</GlassBanner>
      <GlassNavbar>
        <GlassNavbarBrand href="#">Wayfare</GlassNavbarBrand>
        <GlassNavbarLinks>{['Trips', 'Houses', 'Maps'].map((n, i) => <GlassNavbarLink key={n} href={'#' + n} current={!i}>{n}</GlassNavbarLink>)}</GlassNavbarLinks>
        <GlassNavbarActions><GlassNavbarAction variant="solid">Book</GlassNavbarAction></GlassNavbarActions>
      </GlassNavbar>
      <GlassScrollProgress />
      <main className="mx-auto max-w-4xl px-4 pt-4 md:grid md:grid-cols-[1fr_12rem] md:gap-8">
        <article id="text">
          <GlassPageHeader sticky={false} title="Svaneti" description="Six days on foot." back={<GlassPageHeaderBack href="#t">Trips</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg" onClick={() => toast.success('Link copied')}>Share</GlassSoftButton>} />
          {['Mestia', 'Zhabeshi', 'Adishi', 'Ushguli'].map((h) => <section key={h}><h2 id={h} className="scroll-mt-24 pt-6 text-xl font-semibold">{h}</h2><P /><GlassSoftButton onClick={() => setSel(sel + 1)}>Pick {h}</GlassSoftButton></section>)}
        </article>
        <GlassTableOfContents from="#text" className="max-md:hidden md:sticky md:top-24 md:self-start" />
      </main>
      <GlassActionBar count={sel} onClear={() => setSel(0)}><GlassToolbarButton label="Archive" icon={<I />} onSelect={() => { toast.success('Archived'); setSel(0) }} /></GlassActionBar>
      <GlassFooter><GlassFooterLinks><GlassFooterGroup title="Company"><GlassFooterLink href="#a">About</GlassFooterLink><GlassFooterLink href="#j">Jobs</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Help"><GlassFooterLink href="#c">Contact</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026 Wayfare</GlassFooterEnd></GlassFooter>
      <GlassBackToTop position="bottom-start" />
      <GlassFloatingActionButton label="Add" actions={[{ label: 'Photo', icon: <I />, onSelect: () => toast('Photo') }, { label: 'Note', icon: <I />, onSelect: () => toast('Note') }]} />
      <GlassCookieConsent storageKey="r228" categories={[{ id: 'n', label: 'Necessary', required: true }, { id: 's', label: 'Statistics', description: 'Which pages are read.' }]} />
      <GlassToaster />
    </div>
  )
}

const places = [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal', children: [{ value: 'li', label: 'Lisbon' }, { value: 'po', label: 'Porto' }] }, { value: 'ge', label: 'Georgia' }] }, { value: 'as', label: 'Asia' }]
const icons = ['home', 'mail', 'star', 'moon', 'sun', 'boat'].map((name) => ({ name, icon: <I /> }))
const Fields = () => (
  <div className="flex flex-col gap-4">
    <GlassField name="place"><GlassFieldLabel>Place</GlassFieldLabel><GlassCascader options={places} /></GlassField>
    <GlassField name="month"><GlassFieldLabel>Month</GlassFieldLabel><GlassMonthPicker /></GlassField>
    <GlassField name="city"><GlassFieldLabel>City</GlassFieldLabel><GlassCombobox options={[{ value: 'a', label: 'Batumi' }, { value: 'b', label: 'Tbilisi' }]} /></GlassField>
    <GlassSelect label="Bed" options={[{ value: 'one', label: 'One' }, { value: 'two', label: 'Two' }]} />
    <GlassField name="blend"><GlassFieldLabel>Blend</GlassFieldLabel><GlassGradientPicker /></GlassField>
    <GlassField name="note"><GlassFieldLabel>Note</GlassFieldLabel><GlassInput /></GlassField>
    <GlassHoldButton variant="soft" successLabel="Deleted" onConfirm={() => toast.success('Gone')}>Hold to delete</GlassHoldButton>
    <GlassShareSheet><GlassShareSheetTrigger asChild><GlassSoftButton>Share</GlassSoftButton></GlassShareSheetTrigger><GlassShareSheetContent title="Harbour walk" url="/w"><GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction label="Print" icon={<I />} onSelect={() => { toast('Printed') }} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
    <GlassQuickLook files={[{ name: 'Costs.csv', src: new Blob(['a,b\n1,2']), size: 7 }, { name: 'Note.txt', src: new Blob(['Hello there']), size: 11 }]}><GlassQuickLookItem index={0} /></GlassQuickLook>
    <GlassPopover><GlassPopoverTrigger>More</GlassPopoverTrigger><GlassPopoverContent aria-label="More"><div className="p-3"><GlassMonthPicker aria-label="Inner month" /></div></GlassPopoverContent></GlassPopover>
  </div>
)
export function Layers() {
  const [lock, setLock] = useState(false)
  const [win, setWin] = useState(false)
  return (
    <div className="min-h-[1400px] bg-white p-6 text-black dark:bg-neutral-950 dark:text-white">
      <div className="flex flex-wrap gap-3">
        <GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>New trip</GlassDialogTitle><Fields /><GlassSoftButton onClick={() => setLock(true)}>Lock</GlassSoftButton></GlassDialogContent></GlassDialog>
        <GlassSheet><GlassSheetTrigger>Sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>New trip</GlassSheetTitle><GlassSheetBody><Fields /></GlassSheetBody></GlassSheetContent></GlassSheet>
        <GlassButton onClick={() => setWin(true)}>Window</GlassButton>
        <GlassRadialMenu label="Add" items={[{ label: 'Photo', icon: <I />, onSelect: () => toast('Photo') }, { label: 'Note', icon: <I />, onSelect: () => toast('Note') }]} />
      </div>
      <P n={3} />
      <GlassFloatingWindow open={win} onOpenChange={setWin} title="Notes"><div className="p-3"><GlassCascader aria-label="In window" options={places} /><GlassIconPicker aria-label="Icon" icons={icons} /></div></GlassFloatingWindow>
      <GlassLockScreen locked={lock} onLockedChange={setLock} />
      <GlassToaster />
    </div>
  )
}
export function Keys() {
  return <div className="min-h-screen bg-white p-6 text-black dark:bg-neutral-950 dark:text-white"><div className="flex max-w-md flex-col gap-3">
    <GlassCombobox aria-label="City" options={[{ value: 'a', label: 'batumi' }, { value: 'b', label: 'tbilisi' }]} /><GlassInput aria-label="Name" />
    <GlassMonthPicker aria-label="M" /></div><GlassVirtualKeyboard className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" /></div>
}
