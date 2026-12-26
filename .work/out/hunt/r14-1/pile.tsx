import { useState } from 'react'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
const t = createToaster({ duration: Infinity })
export function Pile() { return <div className="h-[40rem] p-6"><button onClick={() => { t.warning('Your session ends soon', { description: 'Sign in again to keep your work.', cancel: { label: 'Not now' }, action: { label: 'Sign in' } }); setTimeout(() => t.success('Exported', { description: 'The file with all the numbers of the year is in your downloads.', action: { label: 'Show it in the folder' } }), 60); setTimeout(() => t('Saved'), 120) }}>say</button><GlassToaster toaster={t} gather={false} /></div> }
export function Cal() { const [w] = useState(0); return <div className="p-4" key={w}><GlassEventCalendar aria-label="Plan" defaultEvents={[]} className="h-[36rem]" /></div> }
