import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'

/** A flat picture where you would have a photo. */
const tent = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><path fill="#24406b" d="M0 0h320v200H0z"/><circle cx="254" cy="46" r="17" fill="#fbe9b7"/><path fill="#1a3054" d="m0 138 70-62 56 44 60-66 134 96v50H0z"/><path fill="#12233f" d="M0 156h320v44H0z"/><path fill="#f08a4b" d="m160 72 76 100H84z"/><path fill="#c9602a" d="m160 72 24 100h-48z"/><path fill="#fbe9b7" d="m160 104 14 68h-28z"/></svg>',
)}`

// Over a picture of yours the card is glass: it takes the colours that lie behind it, and its words stay
// readable on them.
export default function Demo() {
  return (
    <div className="relative flex w-full max-w-xl justify-center overflow-clip rounded-[20px] bg-[#f2c14e] py-8">
      <span aria-hidden className="absolute -start-10 top-10 size-56 rounded-full bg-[#e4573d]" />
      <span aria-hidden className="absolute -end-8 -bottom-12 size-64 rounded-full bg-[#2b7a99]" />
      <span aria-hidden className="absolute end-1/4 -top-10 size-32 rounded-full bg-[#5b3f86]" />
      <GlassProductCard
        variant="glass"
        title="Two-person tent"
        description="1.9 kg, up in four minutes"
        media={<GlassImage src={tent} alt="An orange tent at night, under the moon" placeholder="#24406b" />}
        ratio={8 / 5}
        price={249}
        rating={4.8}
        ratingCount={62}
        onAdd={() => {}}
        className="mx-4 max-w-72"
      />
    </div>
  )
}
