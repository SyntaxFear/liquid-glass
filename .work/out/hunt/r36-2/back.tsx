// Done, left by a link, back by Back: the browser fills the fields of the page again as they were.
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (k: string, v?: unknown) => (w.log ??= []).push(v === undefined ? k : `${k} ${JSON.stringify(v)}`)
const o = [{ value: 'sv', label: 'Svaneti', votes: 12 }, { value: 'tu', label: 'Tusheti', votes: 7 }]
export const All = () => <form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }} className="grid w-80 gap-4">
  <GlassPoll question="One" name="one" options={o} onValueChange={(x) => log('one', x)} /><GlassPoll question="Many" name="many" multiple options={o} onValueChange={(x) => log('many', x)} />
  <GlassLikeButton label="Like" count={3} onPressedChange={(x) => log('like', x)} /><GlassNumberKeypad name="pin" onValueChange={(x) => log('pin', x)} />
  <GlassCascader aria-label="Way" name="way" options={[{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal' }] }, { value: 'as', label: 'Asia' }]} onValueChange={(x) => log('way', x)} />
  <GlassTimeZonePicker aria-label="Zone" name="zone" onValueChange={(x) => log('zone', x)} /><GlassBookingSlots name="slot" today="2026-10-15" slots={['2026-10-16T09:00', '2026-10-16T10:00']} onValueChange={(x) => log('slot', x)} className="w-full" />
  <GlassBarcodeScanner onScan={(c) => log('scan', c.value)} /><button>Send</button><a href="about:blank">away</a></form>
