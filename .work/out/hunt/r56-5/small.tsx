import { useEffect, useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const C = [{ id: 'n', label: 'Necessary', required: true }, { id: 'films', label: 'Films' }]
/** A film that waits for a yes, pressed while the first card is still there. */
export function Cookie() { const { choice, ask } = useCookieConsent(); return <div className="p-10"><GlassSoftButton onClick={ask}>Choose for the film</GlassSoftButton><p data-s="">{JSON.stringify(choice)}</p><GlassCookieConsent categories={C} /></div> }
/** Booked from next month on, its times fetched. */
export function Later() { const [s, set] = useState<string[]>([]); const [l, setL] = useState(true); useEffect(() => { const t = setTimeout(() => { set(['2026-11-03T08:30']); setL(false) }, 2500); return () => clearTimeout(t) }, []); return <div className="p-10"><GlassBookingSlots aria-label="Visit" today="2026-10-16" min="2026-11-02" slots={s} loading={l} onMonthChange={() => {}} /></div> }
/** The same, and none is free there. */
export function Full() { return <div className="p-10"><GlassBookingSlots aria-label="Visit" today="2026-10-16" min="2026-11-02" slots={[]} onMonthChange={() => {}} /></div> }
