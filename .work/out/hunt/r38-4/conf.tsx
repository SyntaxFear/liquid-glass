import { useState } from 'react'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const w = window as any
export const C = () => { const [a, set] = useState(false), [there, put] = useState(true), [d, dlg] = useState(false), [hid, hide] = useState(false); Object.assign(w, { set, put, dlg, hide, throwConfetti })
  return <div className="p-6"><div style={{ display: hid ? 'none' : undefined }} className="mt-40 ms-40">{there && <GlassConfetti active={a} onEnd={() => { w.ends = (w.ends ?? 0) + 1 }}><GlassButton>Done</GlassButton></GlassConfetti>}</div>
    <GlassDialog open={d} onOpenChange={dlg}><GlassDialogContent><GlassDialogTitle>Paid</GlassDialogTitle><GlassConfetti active={d}><GlassButton>Nice</GlassButton></GlassConfetti></GlassDialogContent></GlassDialog></div> }
export const Start = () => <div className="grid h-[500px] place-items-center"><GlassConfetti active onEnd={() => { w.ends = (w.ends ?? 0) + 1 }}><GlassButton>Done</GlassButton></GlassConfetti></div>
