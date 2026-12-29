import { useEffect, useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${c}" d="M0 0h90v160H0z"/></svg>`)}`
const people = [{ id: 'n', name: 'Nino', stories: Array.from({ length: 6 }, (_, i) => ({ id: String(i), src: pic('#c8' + i), alt: 'picture ' + i })) }]
const Lines = ({ n = 90 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-1.5">Line {i + 1}</p>)}</>
const S = (o: any) => <GlassStoryViewer people={people as any} duration={1.5} {...o} />
/** The dialog leaves the tree the moment it is shut. */
export const Abrupt = () => { const [o, set] = useState(false); return <main className="p-4"><S actions={<><GlassSoftButton onClick={() => set(true)}>Report</GlassSoftButton>{o && <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Report</GlassDialogTitle><GlassInput aria-label="Why" /><GlassButton onClick={() => set(false)}>Send</GlassButton></GlassDialogContent></GlassDialog>}</>} /></main> }
export const Toasty = () => <main className="p-4"><S actions={<GlassSoftButton onClick={() => toast('Link copied', { action: { label: 'Undo' } })}>Share</GlassSoftButton>} /><GlassToaster /></main>
/** With the cookie card on the page, not answered yet. */
export const Cookies = () => <main className="p-4"><S /><GlassCookieConsent categories={[{ id: 'a', label: 'Needed', required: true }, { id: 'b', label: 'Statistics' }]} /></main>
/** The stories opened from within a dialog of the page. */
export const Profile = () => <main className="p-4"><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Nino</GlassDialogTitle><S /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></main>
/** The page behind is held, as an overlay of one's own mostly does. */
export const Held = () => { useEffect(() => { document.body.style.overflow = 'hidden' }, []); return <main className="p-6"><Lines /><div data-pane="" className="fixed inset-0 z-10 overflow-y-auto bg-white p-6 text-black"><Lines /><GlassBackToTop /></div></main> }
/** The shells where it was right: a bar that is fixed and scrolls sideways, a chat beside. */
export const Page = () => <main className="p-6"><Lines /><div className="fixed end-4 bottom-4 flex h-20 w-72 items-end justify-end overflow-x-auto"><GlassBackToTop className="static" /></div></main>
export const Wheels = () => <main className="flex flex-col gap-6 p-6"><GlassWheelPicker aria-label="Minutes" options={[5, 10, 15, 20, 30, 45]} defaultValue={15} /><GlassDurationPicker aria-label="Lasts" /></main>
/** Typed, then a press to put it right. */
export const Typed = () => { const [v, set] = useState<string | null>('pear'); return <div className="flex flex-col gap-6 p-10"><GlassButton>Before</GlassButton><GlassCombobox aria-label="Field" options={['Apple', 'Pear', 'Quince'].map((v) => ({ value: v.toLowerCase(), label: v }))} value={v} onValueChange={set} className="w-64" /></div> }
