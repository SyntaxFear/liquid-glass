import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'

const views = [
  { place: 'Kazbegi', sky: 'bg-[#8ec5e8]', sun: 'bg-[#fff3c4]', far: 'bg-[#5b87a6]', near: 'bg-[#2f5d46]' },
  { place: 'Vashlovani', sky: 'bg-[#f6d6a8]', sun: 'bg-[#e8633a]', far: 'bg-[#d99a5b]', near: 'bg-[#8a4f2d]' },
]

// With `variant="bare"` the picture is the whole card, without glass. Its parts are layers at different depths:
// the hills in front stand above the card, the sun lies far under it, so the picture is deep as it leans.
export default function Demo() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {views.map(({ place, sky, sun, far, near }) => (
        <GlassTiltCard key={place} variant="bare" tilt={14} className={`h-72 w-56 overflow-hidden ${sky}`}>
          <GlassTiltLayer depth={-90} className={`absolute top-12 right-10 size-16 rounded-full ${sun}`} />
          <GlassTiltLayer depth={-30} className="absolute inset-0">
            <span className={`absolute top-[42%] left-[14%] size-full rotate-45 rounded-[28px] ${far}`} />
          </GlassTiltLayer>
          <GlassTiltLayer depth={40} className="absolute inset-0">
            <span className={`absolute top-[62%] -left-[34%] size-[130%] rotate-45 rounded-[28px] ${near}`} />
            <p className={`absolute -inset-x-5 -bottom-5 px-10 pt-3 pb-10 text-[17px] leading-6 font-semibold text-white ${near}`}>{place}</p>
          </GlassTiltLayer>
        </GlassTiltCard>
      ))}
    </div>
  )
}
