import { useState } from 'react'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const decks: Record<string, string[]> = { Animals: ['Dog', 'Cat', 'Owl'], Food: ['Bread', 'Salt', 'Tea'] }
/** A deck is chosen, and its cards come a moment later. */
export const Decks = () => {
  const [cards, set] = useState(decks.Animals)
  const choose = (deck: string) => { set([]); setTimeout(() => set(decks[deck]), 300) }
  return <div className="flex flex-col items-start gap-6">
    <div className="flex gap-2">{Object.keys(decks).map((d) => <GlassButton key={d} onClick={() => choose(d)}>{d}</GlassButton>)}</div>
    <GlassCardStack aria-label="Cards" className="h-56 w-72">{cards.map((c) => <p key={c} className="text-2xl">{c}</p>)}</GlassCardStack>
  </div>
}
