import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'

// Three in a row, each as tall as the tallest, with the names in one line at the foot. A long one is cut, and has
// a button for the rest.
export default function Demo() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-4">
      <GlassTestimonial name="Ana Beridze" description="Bakery owner, Tbilisi" rating={5}>
        The oven went at six in the morning. We were open again by noon.
      </GlassTestimonial>
      <GlassTestimonial name="Mateo Silva" description="Bike tours, Oaxaca" rating={5} lines={4}>
        I changed the date twice and never had to call anyone. The second time was half past eleven at night, from a bus
        with one bar of signal, and the new booking was in my mail before the next stop. My guests never noticed that
        anything had moved.
      </GlassTestimonial>
      <GlassTestimonial name="Hana Mori" description="Night porter, Kyoto" rating={4}>
        It says what it will cost, and then it costs that.
      </GlassTestimonial>
    </div>
  )
}
