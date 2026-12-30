import { useState } from 'react'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
export const Q = () => { const [n, set] = useState(0), [v, go] = useState(100); (window as any).n = n; (window as any).go = go
  return <main className="p-6">{['he-IL', 'ar-EG', 'fa-IR', 'hi-IN', 'th-TH', 'en-US'].map((l) => <p key={l} data-l={l}><GlassCounter follow value={v} locales={l} format={{ style: 'currency', currency: 'EUR' }} /></p>)}
    <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Step {n}</GlassDialogTitle><button onClick={() => set((x) => x + 1)}>Further</button><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></main> }
