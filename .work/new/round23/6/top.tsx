import { memo, useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const Long = ({ name }: { name: string }) => <div>{Array.from({ length: 60 }, (_, i) => <p key={i}>{name} line {i}</p>)}</div>
let go: (p: string) => void = () => {}
/** As a router's outlet: the layout around it does not draw anew. */
const Outlet = () => { const [page, set] = useState('Inbox'); go = set; return <main key={page} id="box" className="h-full overflow-y-auto"><Long name={page} /></main> }
const Layout = memo(() => <div className="fixed inset-0 flex flex-col bg-stage"><nav className="flex gap-2 p-2">{['Inbox', 'Sent'].map((n) => <GlassButton key={n} onClick={() => go(n)}>{n}</GlassButton>)}</nav><div className="relative min-h-0 flex-1"><Outlet /></div><GlassBackToTop /></div>)
export const Router = () => <Layout />
export const Hidden = () => { const [t, set] = useState('Inbox'); return <div className="fixed inset-0 flex flex-col bg-stage"><nav className="flex gap-2 p-2">{['Inbox', 'Sent'].map((n) => <GlassButton key={n} onClick={() => set(n)}>{n}</GlassButton>)}</nav><div className="min-h-0 flex-1">{['Inbox', 'Sent'].map((n) => <main key={n} id={n} hidden={n !== t} className="h-full overflow-y-auto"><Long name={n} /></main>)}</div><GlassBackToTop showProgress /></div> }
