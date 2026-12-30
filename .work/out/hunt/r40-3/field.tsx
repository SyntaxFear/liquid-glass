import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
export const Middle = () => <div className="w-[900px]" data-b=""><GlassTimeZonePicker aria-label="Zone" className="w-full max-w-md mx-auto" /><GlassCardInput aria-label="Card" className="w-full max-w-md mx-auto" /><GlassInput aria-label="Name" className="w-full max-w-md mx-auto" /></div>
export const Over = () => <div className="relative h-[600px] w-[900px]" data-b=""><GlassTimeZonePicker aria-label="Zone" className="absolute top-4 right-4" /><GlassInput aria-label="Search" className="absolute top-4 left-4" /><GlassBookingSlots aria-label="Visit" className="absolute right-4 bottom-4" slots={['2026-10-16T09:00']} /></div>
