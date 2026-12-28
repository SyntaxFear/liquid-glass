import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'

// The one that matters, large and over a picture. The name is a link to the page on which they said it.
export default function Demo() {
  return (
    <div className="relative flex min-h-80 w-full max-w-2xl items-end overflow-hidden rounded-[28px] bg-[#7dd3fc] p-3 pt-20">
      <div aria-hidden className="absolute top-8 right-20 size-20 rounded-full bg-[#fde68a]" />
      <div aria-hidden className="absolute -bottom-44 -left-10 size-96 rounded-full bg-[#0f766e]" />
      <div aria-hidden className="absolute -right-16 -bottom-56 size-[28rem] rounded-full bg-[#134e4a]" />
      <GlassTestimonial size="lg" variant="glass" name="Kwame Boateng" description="Mountain guide, Accra" href="#kwame" trailing="May 2026" className="relative">
        My mother booked the whole trip herself. She is eighty-one, and she asked me why I still use the telephone.
      </GlassTestimonial>
    </div>
  )
}
