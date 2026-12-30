import { useState } from 'react'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
const w = window as any
export const R = () => { const [p, set] = useState<any>({}), [v, sv] = useState('mod+k'); Object.assign(w, { set, sv, v })
  return <div className="p-6"><GlassShortcutRecorder aria-label="S" className="w-60" value={v} onValueChange={(x) => { (w.told ??= []).push(x); sv(x) }} refuse={(k) => k === 'mod+s' && 'Used by Save'} {...p} /></div> }
