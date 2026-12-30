import { useState } from 'react'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
const w = (typeof window === 'undefined' ? {} : window) as any
const said = ['Good morning and welcome to Harbour Talks.', 'Today we talk about what a pension is made of, who pays into it, and why it is worth a look long before you are sixty, even if you have only just begun to work.', 'A pension stands on three legs. The first comes from the state and is paid by everybody who works today, for everybody who worked before them. The second comes from your employer, who puts aside a small part of each month, and often adds something of their own if you ask for it.', 'The third is your own, and we come to it after the break.', 'So let us begin.', 'And that was it.', 'See you.']
/** A transcript, as the docs name it: a sentence or two for each time. */
export const Talk = () => { const [t, set] = useState(0); w.set = set; return <div className="max-w-md"><GlassLyrics label="Transcript" size={(new URLSearchParams(location.search).get('lang') === 'sm' ? 'sm' : 'md')} value={t} onValueChange={set} lines={said.map((text, i) => ({ time: i * 10, text }))} /></div> }
