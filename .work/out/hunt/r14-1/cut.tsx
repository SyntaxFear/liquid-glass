import { useState } from 'react'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const N = ['Overview', 'Integrations', 'Notifications', 'Billing'].map((x) => ({ value: x, label: x }))
const Mark = ({ children }: any) => <span className="relative">{children}<span className="absolute -top-1 -right-2 size-2 rounded-full bg-red-500" /></span>
const M = [{ value: 'a', label: <Mark>Inbox</Mark> }, { value: 'b', label: <Mark>Sent</Mark> }, { value: 'c', label: <Mark>A rather long name</Mark> }]
export function Cut() { const [v, s] = useState('Overview'), [m, sm] = useState('a'); return <div dir={new URLSearchParams(location.search).get('at') === 'rtl' ? 'rtl' : 'ltr'} className="flex w-[300px] flex-col items-start gap-10 p-6"><GlassTabs aria-label="cut" size="lg" options={N} value={v} onValueChange={s} /><GlassTabs aria-label="mark" size="lg" options={M} value={m} onValueChange={sm} /></div> }
