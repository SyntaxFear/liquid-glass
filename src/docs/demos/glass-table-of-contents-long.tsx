import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'

const DAYS = ['Tbilisi', 'Mtskheta', 'Gori', 'Kutaisi', 'Mestia', 'Ushguli', 'Zugdidi', 'Batumi', 'Akhaltsikhe', 'Vardzia', 'Borjomi', 'Telavi']
const HOURS = ['Morning', 'Evening']
const chapters = DAYS.flatMap((town, day) => [
  { id: `day-${day + 1}`, label: `Day ${day + 1}, ${town}`, level: 2 },
  ...HOURS.map((hour) => ({ id: `day-${day + 1}-${hour.toLowerCase()}`, label: hour, level: 3 })),
])

// A list longer than its place (`max-h-*`) scrolls by itself and keeps the part you are reading in
// sight. Here the headings are given (`items`), so they are in the page a server sends, and the ring
// beside the name says how much of the page is behind you (`progress`).
export default function Demo() {
  return (
    <div className="h-96 w-full max-w-2xl overflow-y-auto overscroll-contain rounded-[20px] border border-black/10 bg-white px-5 sm:px-7 dark:border-white/12 dark:bg-[#1c1d20]">
      <div className="flex gap-6 sm:gap-8">
        <article id="itinerary" className="min-w-0 flex-1 pt-6 pb-10">
          {chapters.map(({ id, label, level }, i) => {
            const Heading = level === 2 ? 'h2' : 'h3'
            return (
              <section key={id} className="mb-6">
                <Heading id={id} className={`scroll-mt-6 text-pretty text-neutral-900 dark:text-white ${level === 2 ? 'text-lg leading-6 font-semibold' : 'text-[15px] leading-5 font-medium'}`}>
                  {label}
                </Heading>
                {/* (Lines in place of the words.) */}
                <div aria-hidden className="mt-3 space-y-2.5">
                  {[100, 92, 97, 60].slice(0, 2 + (i % 3)).map((width, line) => (
                    <span key={line} className="block h-2 rounded-full bg-black/8 dark:bg-white/10" style={{ width: `${width}%` }} />
                  ))}
                </div>
              </section>
            )
          })}
        </article>
        <GlassTableOfContents items={chapters} from="#itinerary" label="The trip" progress size="sm" hash={false} className="max-h-[21rem] w-36 sm:w-44" />
      </div>
    </div>
  )
}
