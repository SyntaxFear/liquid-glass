import { useState } from 'react'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
const pic = (i: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="hsl(${i * 30} 60% 60%)"/><text x="60" y="120" font-size="60">${i}</text></svg>`)}`
const images = Array.from({ length: 36 }, (_, i) => pic(i))
const say = (x: unknown) => void ((window as any).said ??= []).push(x)
export const One = () => <div className="p-4"><GlassViewer360 alt="A chair" images={images} className="max-w-xs" onValueChange={(v) => say(v)} onValueCommit={(v) => say('!' + v)} /></div>
export const Forms = () => { const [on, s] = useState(false); return <form onSubmit={(e) => { e.preventDefault(); say('sent') }} className="p-4"><button type="button" onClick={() => s(!on)}>off</button><fieldset disabled={on}><GlassViewer360 alt="" images={images} className="max-w-xs" onValueChange={say} /></fieldset></form> }
