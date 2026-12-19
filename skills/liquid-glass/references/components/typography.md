<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTypography

> Text as it should read: an article out of Markdown or a CMS on one rhythm, and the single parts of a page that is written by hand.

```tsx
import { GlassLink, GlassMark, GlassProse } from '@/components/liquid-glass/glass-typography'

// Plain h2, p, ul and blockquote inside a GlassProse: it sets them. The highlighter draws its stroke when
// it comes into view. Rest the pointer on the link: a full line draws itself in over the faint one, from
// the start.
export default function Demo() {
  return (
    <GlassProse className="max-w-md text-neutral-900 dark:text-white">
      <h2>The last ferry</h2>
      <p>
        From pier two it is twenty minutes to Cacilhas, and the city turns gold behind you. Go <GlassMark>an hour before sunset</GlassMark>, and look up the way back on <GlassLink href="#times">the timetable</GlassLink> first.
      </p>
      <ul>
        <li>Stand on the left going over.</li>
        <li>Eat at the lighthouse, not at the pier.</li>
      </ul>
      <blockquote>
        <p>We missed it twice, and were glad both times.</p>
      </blockquote>
    </GlassProse>
  )
}
```

**Use it for**

- HTML nobody gave a class: Markdown, a CMS, a changelog.
- Headings, quotes and links of a page you write yourself.

**Not for**

- HTML your visitors have written: `GlassRichText` of the Rich Text Editor cleans it first, and wears the same prose.
- Code of more than a word or two: use Code Block.
- A table to sort or scroll under its header: use Table.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/typography.json
```

## Usage

```tsx
import { GlassBlockquote, GlassHeading, GlassLink, GlassMark, GlassProse, GlassText } from '@/components/liquid-glass/glass-typography'

<GlassProse asChild>
  <article>
    <Markdown>{post.body}</Markdown>
  </article>
</GlassProse>

<GlassHeading level={1}>Three days in Lisbon</GlassHeading>
<GlassText size="lg" tone="quiet">What we ate, and where.</GlassText>
<GlassText>
  Leave <GlassMark>before noon</GlassMark>, says <GlassLink href="/map">the map</GlassLink>.
</GlassText>
<GlassBlockquote by="Lena Fischer">Take the last ferry.</GlassBlockquote>
```

`GlassProse` sets plain elements inside it: h1 to h4, paragraphs, lists in lists, tasks, quotes, code, tables, figures, links, rules and footnotes. All the space between them is a share of one step, `--glass-prose-gap` (set yours in `style`: a class can lose to the one of its size), and everything goes with the size of the text. A line is 65 letters long at most; a `max-w-*` of yours takes its place. `GlassTypography` is the same component under the name of this page.

A class of yours on any element inside it wins, without `!`. What is glass is left alone, and so is everything in an element with the class `not-prose`; Code Block brings that itself. The parts have the colour of the text around them, so they are right on the page, on a panel and on a card of glass.

## Examples

### What Markdown gives

```tsx
import { GlassProse } from '@/components/liquid-glass/glass-typography'

// What a Markdown renderer gives, with no class on any of it: headings, lists in lists, tasks, a table, a
// figure, code, a rule and footnotes. All the space is a share of one step, so it stays in rhythm.
export default function Demo() {
  return (
    <GlassProse asChild>
      <article className="text-neutral-900 dark:text-white">
        <h1>Three days in Svaneti</h1>
        <p>
          The road ends in <strong>Mestia</strong>, and the walking begins. Snow lies on the pass until June, so read this with a calendar beside you.<sup><a href="#note-1" id="ref-1" data-footnote-ref="" aria-label="Footnote 1">1</a></sup>
        </p>
        <h2>Before you go</h2>
        <ul className="contains-task-list">
          <li><input type="checkbox" defaultChecked disabled aria-label="Done" />Ask at the hut for a bed</li>
          <li><input type="checkbox" disabled aria-label="Not done" />Bring the small stove</li>
        </ul>
        <ol>
          <li>Take the marshrutka at seven.
            <ul>
              <li>Sit on the right for the towers.</li>
            </ul>
          </li>
          <li>Buy bread in Zugdidi.</li>
        </ol>
        <h3>The days</h3>
        <table>
          <thead>
            <tr><th>Day</th><th>From</th><th>To</th><th align="right">Hours</th></tr>
          </thead>
          <tbody>
            <tr><td>Friday</td><td>Mestia</td><td>Zhabeshi</td><td align="right">6</td></tr>
            <tr><td>Saturday</td><td>Zhabeshi</td><td>Adishi</td><td align="right">7</td></tr>
            <tr><td>Sunday</td><td>Adishi</td><td>Iprali</td><td align="right">8</td></tr>
          </tbody>
        </table>
        <figure>
          <div role="img" aria-label="A tower under a mountain" className="relative h-40 overflow-hidden rounded-[14px] bg-[#cfe3ee] dark:bg-[#1b3444]">
            <span className="absolute -bottom-24 left-1/4 size-56 rotate-45 bg-[#6f93a8] dark:bg-[#3a5b70]" />
            <span className="absolute bottom-0 left-2/3 h-24 w-9 bg-[#8a6f55] dark:bg-[#5f4a37]" />
          </div>
          <figcaption>One of the forty towers of Mestia. Each belongs to a family.</figcaption>
        </figure>
        <blockquote>
          <p>A guest is from God, and stays for three days.</p>
        </blockquote>
        <h4>The track</h4>
        <p>
          It is a file called <code>svaneti.gpx</code>. Put it on your phone:
        </p>
        <pre><code>cp svaneti.gpx /Volumes/PHONE/tracks</code></pre>
        <hr />
        <p>
          Written by Nino in <a href="#author">the hut at Adishi</a>.
        </p>
        <section data-footnotes="" aria-label="Footnotes">
          <ol>
            <li id="note-1">
              <p>
                In 2024 it was open on the 28th of May. <a href="#ref-1" data-footnote-backref="" aria-label="Back to the text">↩</a>
              </p>
            </li>
          </ol>
        </section>
      </article>
    </GlassProse>
  )
}
```

A table wider than the text scrolls in its place. For one with a caption, a header that stays or rows that become cards, map `table` to GlassTable in your Markdown renderer, and `pre` to GlassCodeBlock.

### The parts by themselves

```tsx
import { GlassBlockquote, GlassHeading, GlassLink, GlassMark, GlassText } from '@/components/liquid-glass/glass-typography'

// The parts by themselves. What a heading is (`level`) and how large it is (`size`) are two things: the
// second one here is an h3 of 17 px. The note is cut after two lines. The two pens and the two links are
// all there is of each kind.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 text-neutral-900 dark:text-white">
      <div className="flex flex-col gap-2">
        <GlassHeading level={2} size="xl">
          What the harbour keeps
        </GlassHeading>
        <GlassText size="lg" tone="quiet">
          Seven boats, four families and one very old dog.
        </GlassText>
      </div>
      <div className="flex flex-col gap-1">
        <GlassHeading level={3} size="sm">
          The Santa Rita
        </GlassHeading>
        <GlassText lines={2}>
          Built in 1961 by Amadou Diallo and his two brothers, who had never built a boat before and never built another. She has been painted blue eleven times, and once, for a wedding, white. Nobody remembers whose.
        </GlassText>
        <GlassText size="sm">
          She sails <GlassMark tone="green">on Saturdays</GlassMark>, but <GlassMark tone="orange">not in January</GlassMark>. Ask <GlassLink href="#amadou">Amadou</GlassLink>, or <GlassLink href="#office" tone="neutral">the office</GlassLink>.
        </GlassText>
      </div>
      <GlassBlockquote by="Amadou Diallo, 2024">A boat is a hole in the water that you pour paint into.</GlassBlockquote>
    </div>
  )
}
```

A heading's `level` says what it is on the page and `size` how large it is. `lines` cuts a text after so many lines, `truncate` after one. A mark goes from line to line in one stroke.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassProse size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Text of 14, 16 or 18 px, and everything with it. |
| `GlassProse asChild` | `boolean` | `false` | Sets the text in your own element, an `<article>`, instead of a `<div>` around it. |
| `GlassHeading level` | `1 – 6` | `2` | What it is: `h1` to `h6`. |
| `GlassHeading size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | — | 17, 20, 24, 32 or 44 px (`2xl` is 36 on a phone). Default: by its level, `xl`, `lg`, `md`, and `sm` from the fourth on. |
| `GlassText size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 13, 15 or 17 px. |
| `GlassText tone` | `'neutral' \| 'quiet' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'neutral'` | The colour of the text around it, a step back from it, or a colour of the kit. |
| `GlassText truncate` | `boolean` | `false` | One line, cut at its end. |
| `GlassText lines` | `number` | — | This many lines at most. |
| `GlassText asChild` | `boolean` | `false` | On your own element instead of a `<p>`. |
| `GlassBlockquote by` | `ReactNode` | — | Who said it, or where it stands: a quiet line under it. |
| `GlassBlockquote cite` | `string` | — | The address it was taken from, for machines. |
| `GlassMark tone` | `'yellow' \| 'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'yellow'` | The colour of the pen. |
| `GlassLink tone` | `'blue' \| 'neutral'` | `'blue'` | `neutral` is the colour of the text around it. |
| `GlassLink asChild` | `boolean` | `false` | On a router's link instead of an `<a>`. |
| `className` | `string` | — | On each of them. |
| `…` | `native props` | — | Every other prop goes to the element itself. |

## Accessibility

- The elements are what they say: headings, a `<blockquote>` in a `<figure>` with its source, a `<mark>`. Keep the levels of headings in order, whatever their size.
- A link in a text has a line at rest: colour is never the only sign. The full one comes with the keyboard's focus as with the pointer.
- Few screen readers say that a text is marked. What must not be missed belongs in the words.
- With reduced motion the stroke and the line are simply there. No WebGL2 is needed, and without a script the marks are drawn from the start.

Source: https://liquidglasskit.vercel.app/docs/typography
