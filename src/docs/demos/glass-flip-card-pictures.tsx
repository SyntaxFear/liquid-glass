import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'

const postcards = [
  { place: 'Batumi', from: 'Nino', text: 'The sea was warm until ten at night. Come in September.', sky: 'bg-[#f2b5a7]', far: 'bg-[#4d7ea8]', near: 'bg-[#22405f]' },
  { place: 'Kazbegi', from: 'Mateo', text: 'We walked up before breakfast and had the hill to ourselves.', sky: 'bg-[#8ec5e8]', far: 'bg-[#5b87a6]', near: 'bg-[#2f5d46]' },
]

// Postcards: with `variant="bare"` each side is a whole card, a picture here and what is written on it there.
// `controls={false}` leaves the picture alone. Tab still reaches the card, and Enter turns it.
export default function Demo() {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {postcards.map(({ place, from, text, sky, far, near }) => (
        <GlassFlipCard
          key={place}
          variant="bare"
          controls={false}
          aria-label={`Postcard from ${place}`}
          className="h-44 w-66"
          front={
            <div className={`relative size-full overflow-hidden rounded-[28px] ${sky}`}>
              <span className={`absolute top-[30%] left-[30%] size-full rotate-45 rounded-[28px] ${far}`} />
              <span className={`absolute top-[62%] -left-[20%] size-full rotate-45 rounded-[28px] ${near}`} />
              <p className={`absolute inset-x-0 bottom-0 px-5 pt-3 pb-4 text-[17px] leading-6 font-semibold text-white ${near}`}>{place}</p>
            </div>
          }
          back={
            <div className={`flex size-full flex-col justify-between rounded-[28px] p-5 text-white ${near}`}>
              <p className="text-[15px] leading-6">{text}</p>
              <p className="text-sm font-medium">{from}</p>
            </div>
          }
        />
      ))}
    </div>
  )
}
