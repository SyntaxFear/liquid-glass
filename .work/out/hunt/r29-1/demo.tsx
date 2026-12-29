import { Suspense, lazy } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const all = import.meta.glob(['@/docs/demos/glass-{flip-card,bento-grid,onboarding-checklist,scatter-plot,joystick,country-picker,story-viewer,flow-diagram,cookie-consent,booking-slots,share-sheet,virtual-list,tree-table,ticket,follow-button}-*.tsx'])
const q = new URLSearchParams(globalThis.location?.search ?? ''), id = q.get('demo') ?? '', frame = q.get('frame') ?? 'plain', w = globalThis as any; w.sent = 0
const key = Object.keys(all).find((k) => k.endsWith(`glass-${id}.tsx`)), D = lazy(all[key ?? Object.keys(all)[0]] as any)
const It = () => <Suspense fallback="…"><D /></Suspense>, B = ({ n }: { n: string }) => <GlassButton type="button" id={n}>{n}</GlassButton>
export const One = () => <main className="flex min-h-screen flex-col items-start gap-4 p-4">{frame === 'dialog' ? <GlassDialog><GlassDialogTrigger>open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><B n="before" /><It /><B n="after" /></GlassDialogContent></GlassDialog> : frame === 'sheet' ? <GlassSheet><GlassSheetTrigger>open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><B n="before" /><It /><B n="after" /></GlassSheetBody></GlassSheetContent></GlassSheet> : frame === 'form' ? <GlassForm onSubmit={() => { w.sent++ }}><GlassField name="a"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput defaultValue="x" /></GlassField><B n="before" /><It /><B n="after" /><GlassFormSubmit>Submit it</GlassFormSubmit></GlassForm> : <><B n="before" /><It /><B n="after" /></>}</main>
