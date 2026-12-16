import { useState } from 'react'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
export default function S() {
  const [v, set] = useState<any>([])
  ;(window as any).acc = (x: any) => set(x ? [x] : [])
  return (
    <div className="w-full">
      <GlassAccordion value={v} onValueChange={set as any} >
        <GlassAccordionList>
        {[['a', 'Short one'], ['b', 'How long does it take until a parcel that was sent from the other end of the world is at my door?'], ['c', 'What does it cost to send it back?']].map(([k, t]) => (
          <GlassAccordionItem key={k} value={k}><GlassAccordionTrigger>{t}</GlassAccordionTrigger><GlassAccordionContent><p>About {k}: some words that say a little more, and then a good deal more than that so that it takes two or three lines of the page in here.</p></GlassAccordionContent></GlassAccordionItem>
        ))}
        </GlassAccordionList>
      </GlassAccordion>
      <p id="after">After</p>
    </div>
  )
}
