import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassNotificationBell, GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
const w = globalThis as any; w.log = []
const C: Record<string, any> = { country: GlassCountryPicker, download: GlassDownloadButton, heat: GlassHeatmap, days: GlassHeatmapDays, lyrics: GlassLyrics, month: GlassMonthPicker, bell: GlassNotificationBell, notif: GlassNotificationCenter, list: GlassPlaylist, receipt: GlassReceipt, seats: GlassSeatPicker, cart: GlassShoppingCart, wheel: GlassWheelPicker,
  tilt: ({ depth, ...p }: any) => <GlassTiltCard {...p}><GlassTiltLayer depth={depth}>Card</GlassTiltLayer></GlassTiltCard>,
  keys: (p: any) => <div className="flex flex-col gap-3"><GlassInput aria-label="Name" /><GlassVirtualKeyboard {...p} /></div> }
let key = 0
// One component whose props are the page's: `put` begins, `set` changes several in one render; `answers` names what the page keeps: { callback: prop }.
export const One = () => {
  const [{ n, p, answers }, go] = useState<any>({ n: 'tilt', p: {}, answers: {} }), ref = useRef<any>(null)
  w.put = (n: string, p: any, answers: any = {}) => { key++; w.log = []; flushSync(() => go({ n, p, answers })) }
  w.set = (more: any) => flushSync(() => go((s: any) => ({ ...s, p: { ...s.p, ...more } })))
  const X = C[n], on: any = {}
  for (const cb of ['onValueChange', 'onItemsChange', 'onOpenChange', 'onActiveChange', 'onShuffleChange', 'onRepeatChange', 'onQuantityChange', 'onDownloaded', 'onDownloadError'])
    if (cb in answers) on[cb] = (...a: any[]) => { w.log.push([cb, ...a.map((x) => (x instanceof Error ? x.message : x))]); const to = answers[cb]; if (to) go((s: any) => ({ ...s, p: { ...s.p, [to]: a[0] } })) }
  return <main className="p-6"><form id="f" ref={ref} onSubmit={(e) => { e.preventDefault(); w.sent = [...new FormData(e.currentTarget)] }}><X key={key} {...p} {...on} /><button data-send="">Send</button><button type="reset" data-reset="">Reset</button></form></main>
}
