import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassRating } from '@/components/liquid-glass/glass-rating'

const hotels = [
  { name: 'Hotel Aurora', place: 'By the old harbour', stars: 4.3, count: 128 },
  { name: 'The Linden', place: 'Two streets from the station', stars: 3.8, count: 2041 },
  { name: 'Casa Mirto', place: 'Up on the hill', stars: 4.9, count: 36 },
]

// `readOnly` shows any score to its last fraction, and is one image to a screen reader. `count` writes
// the figure and how many have rated after the stars, in the language of the page.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-md px-5">
      <ul className="divide-y divide-current/15">
        {hotels.map(({ name, place, stars, count }) => (
          <li key={name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-4">
            <span className="flex flex-col">
              <span className="text-[15px] font-medium">{name}</span>
              <span className="text-[13px] opacity-70">{place}</span>
            </span>
            <GlassRating readOnly size="sm" value={stars} count={count} />
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
