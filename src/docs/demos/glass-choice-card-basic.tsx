import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

// Press anywhere on a card: its well swells, and the blue edge goes over to it from the card that was
// chosen before. The arrow keys do the same, one after the other.
export default function Demo() {
  return (
    <GlassChoiceCardGroup aria-label="Delivery" defaultValue="standard" className="max-w-2xl">
      <GlassChoiceCard value="standard" title="Standard" trailing="Free" description="With you on Thursday or Friday." />
      <GlassChoiceCard value="express" title="Express" trailing="$12" description="Tomorrow before noon, with a text on the way." />
      <GlassChoiceCard value="pickup" title="Pick up" trailing="Free" description="Today from five, at the shop on Kiacheli Street." />
    </GlassChoiceCardGroup>
  )
}
