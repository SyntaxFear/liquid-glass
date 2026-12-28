import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'

const tips = [
  { title: 'Pack the tent last', text: 'It is the first thing you want when it rains, so it goes on top of all the rest.' },
  { title: 'Eat before you are hungry', text: 'A handful of nuts every hour keeps the legs going. A large lunch does not.' },
  { title: 'Turn back at two', text: 'Whatever the top looks like by then. The way down takes longer than it seems.' },
  { title: 'Ask at the last house', text: 'They know if the bridge is still there. The map was drawn before the winter.' },
  { title: 'Dry one pair of socks', text: 'Keep them at the bottom of the sleeping bag, and never walk in them.' },
]

// Flick the top card to either side, or drag it slowly and let it come back: the cards behind rise with
// it. A card that comes back can be caught on its way. The buttons and the arrow keys go both ways, and a card that comes
// back comes from the side it left by.
export default function Demo() {
  return (
    <GlassCardStack aria-label="Tips for the hike" className="max-w-72">
      {tips.map(({ title, text }) => (
        <article key={title} className="flex h-36 flex-col gap-2">
          <h3 className="text-[17px] leading-6 font-semibold">{title}</h3>
          <p className="text-sm leading-6 opacity-70">{text}</p>
        </article>
      ))}
    </GlassCardStack>
  )
}
