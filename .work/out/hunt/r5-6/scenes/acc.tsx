import { useState } from 'react'
import { GlassAccordion, GlassAccordionClose, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionNext, GlassAccordionPrevious, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
const T = 'Three days in the city, five elsewhere. We write to you the moment it leaves the warehouse, and once more on the morning it arrives.'
const LONG = ['How long does delivery take?', 'Can I change my order after I have paid for it and it has left?', 'What happens if nobody is at home when it arrives?', 'Kargom geciktiğinde veya adresim değiştiğinde kime, nasıl ve ne zaman ulaşabilirim?', 'Bus?']
export default function Acc() {
  const [n, set] = useState(LONG)
  return <main className="min-h-dvh bg-white p-4 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
    <div className="flex gap-2 text-xs"><button id="long" onClick={() => set((a) => a.map((x, i) => (i === 1 ? 'Can I change my order after I have paid for it, and it has left, and it is already on the lorry?' : x)))}>long</button><button id="short" onClick={() => set((a) => a.map((x, i) => (i === 1 ? 'Change?' : x)))}>short</button><button id="fewer" onClick={() => set((a) => a.filter((_, i) => i !== 0))}>fewer</button></div>
    <GlassAccordion className="flex max-w-xl items-center gap-4"><GlassAccordionList>{n.map((q, i) => <GlassAccordionItem key={LONG.indexOf(q) < 0 ? 'k1' : 'k' + LONG.indexOf(q)} value={'v' + (LONG.indexOf(q) < 0 ? 1 : LONG.indexOf(q))}><GlassAccordionTrigger>{q}</GlassAccordionTrigger><GlassAccordionContent>{T}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordionList><div className="flex flex-col gap-3"><GlassAccordionPrevious /><GlassAccordionNext /><GlassAccordionClose /></div></GlassAccordion></main>
}
