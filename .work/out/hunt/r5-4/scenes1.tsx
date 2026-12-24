// @ts-nocheck
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
const events = [{ value: 'x', label: 'Dentist', start: '2026-10-14T09:00', end: '2026-10-14T10:30' }, { value: 'y', label: 'n', start: '2026-10-14T09:15', tone: 'neutral' }, { value: 'z', label: 'Off', start: '2026-10-15' }]
export const pic = () => <div className="flex h-[600px] w-full gap-4"><nav className="w-32 shrink-0 rounded-xl bg-current/5 p-4">Menu</nav><GlassEventCalendar className="flex-1" defaultEvents={events} defaultDate="2026-10-14" today="2026-10-14" /></div>
