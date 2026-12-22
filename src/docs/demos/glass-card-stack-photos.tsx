import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'

const views = [
  { place: 'Kazbegi', sky: 'bg-[#8ec5e8]', far: 'bg-[#5b87a6]', near: 'bg-[#2f5d46]' },
  { place: 'Vashlovani', sky: 'bg-[#f6d6a8]', far: 'bg-[#d99a5b]', near: 'bg-[#9c5a33]' },
  { place: 'Batumi', sky: 'bg-[#f2b5a7]', far: 'bg-[#4d7ea8]', near: 'bg-[#22405f]' },
  { place: 'Mestia', sky: 'bg-[#cfd8ea]', far: 'bg-[#8794b8]', near: 'bg-[#3d4a6b]' },
]

// With `variant="bare"` a picture is the whole card, and the edges of the next ones show under it. The
// pile goes round (`loop`): after the last card the first is there again, from the bottom of the pile.
export default function Demo() {
  return (
    <GlassCardStack variant="bare" loop aria-label="Places" className="h-88 max-w-60">
      {views.map(({ place, sky, far, near }) => (
        <figure key={place} className={`relative size-full overflow-hidden rounded-[28px] ${sky}`}>
          <span className={`absolute top-[38%] left-[8%] size-[90%] rotate-45 rounded-[28px] ${far}`} />
          <span className={`absolute top-[62%] -left-[30%] size-full rotate-45 rounded-[28px] ${near}`} />
          <figcaption className={`absolute inset-x-0 bottom-0 px-5 pt-3 pb-5 text-[17px] leading-6 font-semibold text-white ${near}`}>{place}</figcaption>
        </figure>
      ))}
    </GlassCardStack>
  )
}
