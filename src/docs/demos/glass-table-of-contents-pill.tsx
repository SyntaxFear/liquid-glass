import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const STEPS = [
  { title: 'The dough', text: 'Flour, water, salt and a spoon of yoghurt. Knead it for ten minutes, until it stops arguing, and leave it under a cloth for an hour.', tone: 'bg-amber-200 dark:bg-amber-900' },
  { title: 'The filling', text: 'Beef and pork, an onion chopped finer than you think, caraway, black pepper. Then water, a little at a time: that is where the soup comes from.', tone: 'bg-rose-200 dark:bg-rose-900' },
  { title: 'Folding', text: 'A thin round, a spoon in the middle, and pleats all the way round. Nineteen is the number people quote. Eleven hold just as well.', tone: 'bg-sky-200 dark:bg-sky-900' },
  { title: 'Boiling', text: 'Eight at a time in a wide pot, stirred once so that none settles. They come up, and four minutes later they are ready.', tone: 'bg-teal-200 dark:bg-teal-900' },
  { title: 'Eating', text: 'With your hands, upside down, by the knot. Bite a corner, drink the soup, then the rest. The knot stays on the plate: it is how you count.', tone: 'bg-violet-200 dark:bg-violet-900' },
]

// The pill floats over a recipe on a phone. Scroll: it says which step you are at, and the ring fills as
// you read. Press it and it opens into the list; press a step and the page goes there, stopping
// clear of the pill (`scroll-mt-20` on the headings).
export default function Demo() {
  // A page, with the pill over its text
  return (
    <>
      <div className={`h-[30rem] w-full max-w-sm overflow-y-auto overscroll-contain rounded-[20px] border border-black/10 bg-white px-5 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`}>
        <GlassTableOfContents from="#khinkali" variant="pill" label="Steps" hash={false} />
        <article id="khinkali" className="pt-2 pb-16 text-[15px] leading-6 text-pretty text-neutral-700 dark:text-neutral-300">
          {STEPS.map(({ title, text, tone }) => (
            <section key={title} className="mb-8">
              <h2 className="scroll-mt-20 text-xl leading-7 font-semibold text-neutral-900 dark:text-white">{title}</h2>
              <div aria-hidden className={`mt-3 h-28 rounded-2xl ${tone}`} />
              <p className="mt-3">{text}</p>
            </section>
          ))}
        </article>
      </div>
      <GlassScrollBar />
    </>
  )
}
