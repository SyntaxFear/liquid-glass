<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTableOfContents

> The headings of a long page beside its text, with a bar of blue that covers every one in view. On a phone it is a floating pill of glass that says where you are and opens into the list.

```tsx
'use client'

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
      <div className={`h-96 w-full max-w-2xl overflow-y-auto rounded-[20px] border border-black/10 bg-white px-7 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`}>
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
```

**Use it for**

- A long text that people look things up in: documentation, a guide, terms, a recipe.
- Three headings or more, further apart than one screen.

**Not for**

- Going between pages: use Breadcrumb, Sidebar or Navigation Menu.
- Parts of which only one is shown at a time: use Tabs or Accordion.
- Steps that are done in order: use Stepper.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/table-of-contents.json
```

> The list, the reading and the jump are the kit's own. The pill is Popover, so Table of Contents needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'

<div className="flex gap-12">
  <div className="min-w-0 flex-1">
    {/* On a phone: a pill that floats over the text. */}
    <GlassTableOfContents variant="pill" className="lg:hidden" />
    <article>
      {/* The jump stops this far under the top: clear of a header, or of the pill. */}
      <h2 className="scroll-mt-20">Getting there</h2>
      …
    </article>
  </div>
  {/* On a wide screen: the list beside it. */}
  <GlassTableOfContents className="top-24 w-56 max-lg:hidden" />
</div>
```

The h2 and h3 of the `article` are found in the browser, get an `id` if they have none, and are followed as they change. What is `aria-hidden` in a heading (the `#` of a link to itself) is left out. `from` is another place to look, `levels` other headings. To have the list in the page a server sends, give it the headings: `items={[{ id: 'sea', label: 'By the sea', level: 3 }]}`.

A press goes there smoothly, stops where the heading's `scroll-margin-top` says, puts the heading in the address and moves the focus to it. The heading that is being read is blue. Near the end of the page, where the last ones can no longer reach the top, they still take their turn. It follows a text that scrolls in a box of its own as well as the page.

## Examples

### On a phone

```tsx
'use client'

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
      <div className={`h-[30rem] w-full max-w-sm overflow-y-auto rounded-[20px] border border-black/10 bg-white px-5 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`}>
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
```

The pill keeps its width whatever the heading, so it is calm while the page goes by. The ring fills as the text is read (`progress`).

### Longer than its place

```tsx
'use client'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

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
    <GlassPanel className="h-96 w-full max-w-2xl overflow-clip">
      <div className={`flex h-full gap-6 overflow-y-auto px-5 sm:gap-8 sm:px-7 ${NO_BARS}`}>
        <article id="itinerary" className="min-w-0 flex-1 pt-6 pb-10">
          {chapters.map(({ id, label, level }, i) => {
            const Heading = level === 2 ? 'h2' : 'h3'
            return (
              <section key={id} className="mb-6">
                <Heading id={id} className={`scroll-mt-6 text-pretty ${level === 2 ? 'text-lg leading-6 font-semibold' : 'text-[15px] leading-5 font-medium'}`}>
                  {label}
                </Heading>
                {/* (Lines in place of the words.) */}
                <div aria-hidden className="mt-3 space-y-2.5">
                  {[100, 92, 97, 60].slice(0, 2 + (i % 3)).map((width, line) => (
                    <span key={line} className="block h-2 rounded-full bg-current/10" style={{ width: `${width}%` }} />
                  ))}
                </div>
              </section>
            )
          })}
        </article>
        <GlassTableOfContents items={chapters} from="#itinerary" label="The trip" progress size="sm" hash={false} className="max-h-[21rem] w-36 sm:w-44" />
      </div>
      <GlassScrollBar />
    </GlassPanel>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json
```

With a `max-h-*` a long list scrolls by itself, and the heading being read stays in sight.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `string \| RefObject<HTMLElement>` | `'article'` | Where the text is: a CSS selector or a ref. Its headings are found there, and `progress` goes by it. |
| `levels` | `number[]` | `[2, 3]` | Which headings are found. Keep the array the same between renders. |
| `items` | `{ id: string; label: string; level?: number }[]` | — | The headings, in order, instead of finding them. `level` is 2 for an h2; a deeper one stands under the one before it. |
| `variant` | `'rail' \| 'pill'` | `'rail'` | A list beside the text, or one floating pill of glass that opens into it. |
| `label` | `string` | `'On this page'` | Its name, over the list and for a screen reader. |
| `progress` | `boolean` | — | A ring that fills as the text is read. Default: in the pill. |
| `hash` | `boolean` | `true` | Puts the heading you go to in the address, as a link does. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The text of the list (13, 14 or 15 px), and the pill's height: 32, 40 or 48 px. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the pill is; its list is always frosted. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On its place: it is `sticky`, so `top-24` is how far from the top it stays; its width (the pill's is `w-64`); or `fixed`, `static`. With a `max-h-*` a long list scrolls. |

## Accessibility

- A `nav` with lists in lists, as deep as the headings are; each is a real link, so it can be opened in a new tab or copied. The one being read has `aria-current="location"`.
- After a jump the focus is on the heading: a screen reader reads on from there, and so does Tab.
- The pill says its name and the heading, and opens a dialog with the list, the focus on the heading being read. Escape closes it and puts the focus back.
- With reduced motion the page and the bar are there at once; without WebGL2 the pill is a plain frosted one.

Source: https://liquidglass.onemorethink.dev/docs/table-of-contents
