import { useEffect, useRef, useState } from 'react'

import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassTestimonial, type GlassTestimonialProps } from '@/components/liquid-glass/glass-testimonial'

const W = () => window as Window & Record<string, unknown>
const LONG = Array.from({ length: 12 }, () => 'I changed the date twice and never had to call anyone.').join(' ')

export const Basic = () => (
  <GlassTestimonial name="Ana Beridze" description="Bakery owner, Tbilisi" rating={5}>
    We were open again by noon.
  </GlassTestimonial>
)
export const Many = () => (
  <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-4">
    {Array.from({ length: 60 }, (_, i) => (
      <GlassTestimonial key={i} variant="plate" name={`Guest ${i}`} description="Somewhere" rating={i % 6} lines={i % 5 ? undefined : 3}>
        {i % 3 ? 'Good.' : LONG.slice(0, 200)}
      </GlassTestimonial>
    ))}
  </div>
)
export const Empty = () => <GlassTestimonial name="">{''}</GlassTestimonial>
export const Long = () => (
  <GlassTestimonial name="Wolfeschlegelsteinhausenbergerdorff the Younger" description="Donaudampfschifffahrtselektrizitätenhauptbetriebswerkbauunterbeamtengesellschaft" trailing="The seventeenth of September" href="#a" rating={3.5}>
    {LONG} Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch
  </GlassTestimonial>
)
/** Everything can be changed from the outside. */
export function Driven() {
  const [{ lang, ...props }, use] = useState<Partial<GlassTestimonialProps> & { lang?: string }>({ children: 'We were open again by noon.' })
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    W().use = (more: object) => use((was) => ({ ...was, ...more }))
    W().ref = ref
  }, [])
  return (
    <div lang={lang} className="w-96 max-w-full">
      <GlassTestimonial ref={ref} id="mine" data-mine="1" style={{ marginTop: 7 }} name="Ana Beridze" {...props}>
        {props.children}
      </GlassTestimonial>
    </div>
  )
}
export const Narrow = () => (
  <div className="flex flex-wrap items-start gap-4">
    {[160, 180, 200, 224, 240, 340].map((width) => (
      <div key={width} style={{ width }} data-narrow={width}>
        <GlassTestimonial name="Ana Beridze" description="Bakery owner, Tbilisi" trailing="12 May 2026" rating={5}>
          We were open again by noon.
        </GlassTestimonial>
      </div>
    ))}
  </div>
)
export const Row = () => (
  <div className="grid w-full grid-cols-3 gap-4" data-row="">
    <GlassTestimonial name="A">Good.</GlassTestimonial>
    <GlassTestimonial name="B" variant="plate">
      {LONG.slice(0, 180)}
    </GlassTestimonial>
    <GlassTestimonial name="C" variant="glass">
      Good.
    </GlassTestimonial>
  </div>
)
export const Runs = () => (
  <GlassMarquee aria-label="What guests say" contentClassName="gap-3 items-stretch">
    {['A', 'B', 'C'].map((name) => (
      <GlassTestimonial key={name} variant="plate" name={name} className="w-64">
        Good.
      </GlassTestimonial>
    ))}
  </GlassMarquee>
)
export const Looks = () => (
  <div className="flex flex-col gap-4 bg-[#0ea5e9] p-4">
    <GlassTestimonial size="lg" variant="glass" name="Kwame Boateng" description="Mountain guide" trailing="May 2026" rating={4.5} href="#a">
      {LONG.slice(0, 100)}
    </GlassTestimonial>
    <GlassTestimonial name="Ana Beridze" avatar={null} marks={false} description="Bakery owner">
      {LONG.slice(0, 100)}
    </GlassTestimonial>
    <GlassTestimonial name="Ana Beridze" variant="plate" description="Bakery owner">
      {LONG.slice(0, 100)}
    </GlassTestimonial>
  </div>
)
