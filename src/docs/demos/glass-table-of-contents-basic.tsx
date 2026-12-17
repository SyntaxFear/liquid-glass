import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const PARTS = [
  { title: 'Getting there', text: ['The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning.', 'By car it is five hours, six with the stop for bread in Surami, which nobody has ever managed to skip.'] },
  { title: 'Where to sleep', text: ['Two parts of town, and they have little to do with each other. Choose by the hour you get up.'] },
  { title: 'In the old town', level: 3, text: ['Wooden balconies, cats, a bakery under every second window. It is quiet by eleven and awake by six.', 'Ask for a room at the back. The front ones look at the square, and the square looks back.'] },
  { title: 'By the sea', level: 3, text: ['New towers with lifts and a view to Turkey. The beach is stones, so bring shoes you can swim in.'] },
  { title: 'What to eat', text: ['A boat of bread with an egg in it, once. After that, fish: the market behind the port fries what you buy for a few coins.', 'The sour plum sauce goes with everything, coffee aside.'] },
  { title: 'When it rains', text: ['It will. The botanical garden is better in the rain, the cable car is not, and the museum of stones is warm.'] },
]

// Scroll the text: the blue bar slides along the list and stretches over every heading in view. Press a
// heading to go there; the focus goes with you, so Tab carries on from that part of the text.
// The headings are found: `from` says where the text is. On a phone the same list is a pill that floats
// over the text, says which part you are in, and opens into the list.
export default function Demo() {
  // A page, with the pill over its text
  return (
    <>
      <div className={`h-96 w-full max-w-2xl overflow-y-auto overscroll-contain rounded-[20px] border border-black/10 bg-white px-7 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`}>
        <div className="flex gap-8">
          <div className="min-w-0 flex-1">
            <GlassTableOfContents from="#batumi" variant="pill" hash={false} className="sm:hidden" />
            <article id="batumi" className="pt-2 pb-10 sm:pt-6 text-[15px] leading-6 text-pretty text-neutral-700 dark:text-neutral-300">
              {PARTS.map(({ title, level = 2, text }) => {
                const Heading = level === 2 ? 'h2' : 'h3'
                return (
                  <section key={title} className="mb-6">
                    <Heading className={`scroll-mt-16 font-semibold text-neutral-900 sm:scroll-mt-6 dark:text-white ${level === 2 ? 'text-xl leading-7' : 'text-[17px] leading-6'}`}>
                      {title}
                    </Heading>
                    {text.map((line) => (
                      <p key={line} className="mt-2">
                        {line}
                      </p>
                    ))}
                  </section>
                )
              })}
            </article>
          </div>
          <GlassTableOfContents from="#batumi" hash={false} className="w-44 max-sm:hidden" />
        </div>
      </div>
      <GlassScrollBar />
    </>
  )
}
