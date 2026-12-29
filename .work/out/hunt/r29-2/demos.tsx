import D0 from '@/docs/demos/glass-app-switcher-basic'
import D1 from '@/docs/demos/glass-app-switcher-navbar'
import D2 from '@/docs/demos/glass-confetti-basic'
import D3 from '@/docs/demos/glass-confetti-throw'
import D4 from '@/docs/demos/glass-json-viewer-basic'
import D5 from '@/docs/demos/glass-json-viewer-log'
import D6 from '@/docs/demos/glass-language-switcher-basic'
import D7 from '@/docs/demos/glass-language-switcher-footer'
import D8 from '@/docs/demos/glass-lock-screen-basic'
import D9 from '@/docs/demos/glass-lock-screen-code'
import D10 from '@/docs/demos/glass-poll-basic'
import D11 from '@/docs/demos/glass-poll-multiple'
import D12 from '@/docs/demos/glass-radial-menu-basic'
import D13 from '@/docs/demos/glass-radial-menu-corner'
import D14 from '@/docs/demos/glass-receipt-basic'
import D15 from '@/docs/demos/glass-receipt-dialog'
import D16 from '@/docs/demos/glass-tilt-card-basic'
import D17 from '@/docs/demos/glass-tilt-card-picture'
import D18 from '@/docs/demos/glass-transfer-list-basic'
import D19 from '@/docs/demos/glass-transfer-list-team'
import D20 from '@/docs/demos/glass-user-menu-accounts'
import D21 from '@/docs/demos/glass-user-menu-basic'
import D22 from '@/docs/demos/glass-user-menu-navbar'
import D23 from '@/docs/demos/glass-weather-card-basic'
import D24 from '@/docs/demos/glass-weather-card-glass'
import D25 from '@/docs/demos/glass-wheel-picker-basic'
import D26 from '@/docs/demos/glass-wheel-picker-form'
import D27 from '@/docs/demos/glass-wheel-picker-options'
import D28 from '@/docs/demos/glass-workspace-switcher-basic'
import D29 from '@/docs/demos/glass-workspace-switcher-sidebar'
import D30 from '@/docs/demos/glass-world-clock-basic'
import D31 from '@/docs/demos/glass-world-clock-meeting'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const all: any = {'glass-app-switcher-basic': D0,'glass-app-switcher-navbar': D1,'glass-confetti-basic': D2,'glass-confetti-throw': D3,'glass-json-viewer-basic': D4,'glass-json-viewer-log': D5,'glass-language-switcher-basic': D6,'glass-language-switcher-footer': D7,'glass-lock-screen-basic': D8,'glass-lock-screen-code': D9,'glass-poll-basic': D10,'glass-poll-multiple': D11,'glass-radial-menu-basic': D12,'glass-radial-menu-corner': D13,'glass-receipt-basic': D14,'glass-receipt-dialog': D15,'glass-tilt-card-basic': D16,'glass-tilt-card-picture': D17,'glass-transfer-list-basic': D18,'glass-transfer-list-team': D19,'glass-user-menu-accounts': D20,'glass-user-menu-basic': D21,'glass-user-menu-navbar': D22,'glass-weather-card-basic': D23,'glass-weather-card-glass': D24,'glass-wheel-picker-basic': D25,'glass-wheel-picker-form': D26,'glass-wheel-picker-options': D27,'glass-workspace-switcher-basic': D28,'glass-workspace-switcher-sidebar': D29,'glass-world-clock-basic': D30,'glass-world-clock-meeting': D31}
const q = new URLSearchParams(location.search)
export const Demo = () => {
  const D = all[q.get('part')!], f = q.get('f'), end = <GlassInput aria-label="After" className="w-full" />
  if (f === 'Dialog') return <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><D /></GlassDialogContent></GlassDialog>
  if (f === 'Sheet') return <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><D />{end}</GlassSheetBody></GlassSheetContent></GlassSheet>
  return <main className="p-4"><GlassForm onSubmit={() => { (window as any).sent = ((window as any).sent ?? 0) + 1 }}><D />{end}<GlassFormSubmit>Send all</GlassFormSubmit></GlassForm></main>
}
