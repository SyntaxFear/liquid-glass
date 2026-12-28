import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const letters = [
  { from: 'Nino, Tbilisi', text: 'We came for two nights and stayed for six. Nobody asked why.' },
  { from: 'Mateo, Porto', text: 'Quiet, clean, and the coffee is better than at home.' },
  { from: 'Aiko, Kyoto', text: 'The room looks onto the water. In the morning the fishermen come in, and from the balcony you can see what will be on the table in the evening.' },
  { from: 'Jonas, Bergen', text: 'It rained all week. We did not mind.' },
  { from: 'Leila, Tunis', text: 'They remembered that my son does not eat fish. We had told them once, a year ago.' },
  { from: 'Tomás, Lima', text: 'The stairs are steep. Ask for a room on the first floor if your knees are like mine.' },
  { from: 'Ida, Gdańsk', text: 'Go up to the roof.' },
]

// Each letter goes under the column that is shortest. Make the window narrower: there are fewer columns, by the
// room the grid has, and never a gap.
export default function Demo() {
  return (
    <GlassMasonryGrid aria-label="Letters from guests" role="list">
      {letters.map(({ from, text }) => (
        <GlassPanel key={from} role="listitem" className="p-5">
          <p className="text-[15px] leading-6">{text}</p>
          <p className="mt-3 text-sm opacity-70">{from}</p>
        </GlassPanel>
      ))}
    </GlassMasonryGrid>
  )
}
