import { GlassFlowDiagram, type GlassFlowNode } from '@/components/liquid-glass/glass-flow-diagram'

const steps: GlassFlowNode[] = [
  { id: 'ask', label: 'A guest asks', description: 'By letter, by phone or on the site.' },
  { id: 'free', label: 'Room free?', description: 'The calendar knows.' },
  { id: 'offer', label: 'Send an offer', description: 'With the price of every night, good for two days.' },
  { id: 'other', label: 'Offer other nights', description: 'The three nearest that are free.' },
  { id: 'answer', label: 'Accepted?', description: 'No answer in two days is a no.' },
  { id: 'booked', label: 'Booked', tone: 'green', description: 'The key is theirs from three o’clock on.' },
  { id: 'thanks', label: 'A kind goodbye', description: 'And a word on the next season.' },
]

const ways = [
  { from: 'ask', to: 'free' },
  { from: 'free', to: 'offer', label: 'Yes' },
  { from: 'free', to: 'other', label: 'No' },
  { from: 'other', to: 'free', label: 'Try these' },
  { from: 'offer', to: 'answer' },
  { from: 'answer', to: 'booked', label: 'Yes' },
  { from: 'answer', to: 'thanks', label: 'No' },
]

// Point at a step or tap it: clear glass lies over it, the ways to it and from it turn blue, and beside it
// stands what is said of it. Tab reaches the drawing, and the arrow keys go from step to step.
export default function Demo() {
  return (
    <div className="w-full max-w-lg">
      <GlassFlowDiagram aria-label="How a room is booked" nodes={steps} data={ways} />
    </div>
  )
}
