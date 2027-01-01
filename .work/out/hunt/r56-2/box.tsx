import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
const w = globalThis as any; w.heard = []
const say = (n: string) => (v: unknown) => w.heard.push(n + ' ' + v)
export const Scene = () => <form onSubmit={(e) => { e.preventDefault(); w.heard.push('sent') }} className="flex flex-col gap-4"><GlassTimeZonePicker aria-label="Zone" defaultValue="America/Tijuana" onValueChange={say('zone')} /><GlassCombobox aria-label="City" options={['Porto', 'Lisbon', 'Faro'].map((v) => ({ value: v, label: v }))} defaultValue="Lisbon" onValueChange={say('city')} /><GlassCountryPicker aria-label="Country" defaultValue="PT" onValueChange={say('country')} /><button>Send</button></form>
