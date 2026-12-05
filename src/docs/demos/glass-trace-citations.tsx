import type { ReactNode } from 'react'

import { GlassCitation, GlassCitations, GlassTraceSources, type GlassSource } from '@/components/liquid-glass/glass-trace'

/** Yours is an `<img>` of the page's favicon. */
const icon = (letter: string, colour: string): ReactNode => <span className={`grid size-full place-items-center text-[10px] leading-none font-bold text-white ${colour}`}>{letter}</span>

const sources: GlassSource[] = [
  { title: 'State of the Georgian Military Road', url: 'https://example.com/georoad', site: 'georoad.ge', icon: icon('G', 'bg-red-700'), excerpt: 'Jvari pass: open for all vehicles. Winter tyres are required above Pasanauri from the first of November.' },
  { title: 'Forecast for Gudauri and Stepantsminda', url: 'https://example.com/meteo', site: 'meteo.gov.ge', icon: icon('M', 'bg-sky-700'), excerpt: 'Friday: clear, −2° at sunrise, 9° at noon. Light wind from the north.' },
  { title: 'Kazbek in October, a week by week guide', url: 'https://example.com/caucasus', icon: icon('C', 'bg-emerald-700'), excerpt: 'The last week is quiet: the huts are shut, the village is not. Bring something warm for the evening.' },
]

// Rest the pointer on a number: a card says what stands on that page, and goes along to the next number, or
// to the chips under the answer. A press opens the page. From the keyboard, Tab does the same.
export default function Demo() {
  return (
    <div className="flex min-h-[24rem] w-full max-w-md flex-col gap-4 text-[15px] leading-6 text-neutral-900 dark:text-white">
      <GlassCitations sources={sources}>
        <p>
          Yes, but not early. The road is open <GlassCitation n={1} />, and the pass is below zero until nine <GlassCitation n={2} />. Leave Tbilisi at eight and you cross it in the sun. The huts are shut by then <GlassCitation n={3} />, so book a room in the village.
        </p>
        <GlassTraceSources />
      </GlassCitations>
    </div>
  )
}
