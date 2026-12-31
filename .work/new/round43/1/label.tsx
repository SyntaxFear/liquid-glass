import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldLabel, GlassFieldError, GlassFieldHint } from '@/components/liquid-glass/glass-field'
const slots = ['2026-10-16T09:00', '2026-10-16T09:30', '2026-10-20T08:00']
const S = (p: any) => <GlassForm onSubmit={() => ({ errors: { slot: 'Gone' } }) as any}><GlassField name="slot"><GlassFieldLabel>Visit</GlassFieldLabel><GlassBookingSlots slots={slots} today="2026-10-10" {...p} /><GlassFieldHint>Lisbon</GlassFieldHint><GlassFieldError match="valueMissing">Choose one</GlassFieldError></GlassField><button>Send</button></GlassForm>
export const One = () => <main className="p-4"><S required /></main>
export const Two = () => <main className="p-4"><S variant="plain" defaultValue="2026-10-16T09:30" /></main>
export const Three = () => <main className="p-4"><S slots={[]} /></main>
