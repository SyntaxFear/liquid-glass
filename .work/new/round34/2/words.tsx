import { useState } from 'react'

import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'

const L = Array.from({ length: 40 }, (_, i) => ({ time: i * 4, text: `Line number ${i + 1} of the song` }))
/** Only read: no `onValueChange`, so the box itself has the focus. */
export function Read() {
  const [t, set] = useState(48)
  ;(window as never as { time: (t: number) => void }).time = set
  return <GlassLyrics value={t} lines={L} className="h-96 max-w-sm" />
}
export function Song() {
  const [t, set] = useState(48)
  ;(window as never as { time: (t: number) => void }).time = set
  return <GlassLyrics value={t} onValueChange={() => {}} lines={L} className="h-96 max-w-sm" />
}
export const Langs = () => <div>{'ka is mk be hy sq de'.split(' ').map((l) => <div key={l} lang={l} id={l}><GlassTestimonial name={l} variant="plate" avatar={null}>Aa</GlassTestimonial></div>)}</div>
