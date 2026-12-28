---
slug: scroll-progress
title: Scroll Progress
name: GlassScrollProgress
file: glass-scroll-progress.tsx
kind: navigation
after: table-of-contents
sdk: none
---
## decided
How much of a long text has gone by: one line along the top. Top Loading Bar is about time and goes by itself; this is about place and goes with the page. Table of Contents says where one is by name and takes one there.

| Piece | Part |
| --- | --- |
| the line and the bead of glass | `LineAndBead` of `glass-top-loading-bar.tsx`, the same 3 px and 14 px |
| its place, its layer, the safe area | Top Loading Bar's classes and rules (`top-*`, `z-*`, `absolute`) |
| coming and going | opacity, 150 ms |

Open, and decided: no spring behind the page, since a line that lags says something untrue. No bead under reduced motion, as in Top Loading Bar. `aria-hidden` and no `progressbar`: a screen reader has its own place in the text, and a bar that changes with every line would be called out all the time. One without `from` finds by itself what scrolls, so an app whose page stands still needs no prop.
## page
```ts
{
    slug: 'scroll-progress',
    group: 'components',
    title: 'Scroll Progress',
    name: 'GlassScrollProgress',
    description: 'A thin line along the top that says how much of a long text has gone by, with a bead of clear glass at its head. For the page, for one article in it, or for a box that scrolls.',
    verb: 'Track',
    signature: 'The line is tied to the page: it goes exactly as far as you do, and the drop of glass bends what passes under it.',
    hero: 'glass-scroll-progress-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'An article, a story, a long set of terms: something read from its top to its end.',
          'A page that looks endless and is not.',
        ],
        avoid: [
          'A text with headings one jumps between: use Table of Contents.',
          'A page that is on its way: use Top Loading Bar.',
          'Work with an end, such as an upload: use Progress.',
        ],
      },
      { type: 'install', item: 'scroll-progress' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'

// The whole page
<GlassScrollProgress />

// The article alone, under a bar of 56 px
<GlassScrollProgress from="article" className="top-14" />

// A box that scrolls
<div className="relative">
  <div className="h-96 overflow-y-auto">…</div>
  <GlassScrollProgress className="absolute" />
</div>`,
      },
      {
        type: 'p',
        text: 'It finds what scrolls by itself: the box that it lies in or over, or else the page. At the top there is no line yet, and on a page that does not scroll there is none at all. Pictures that load, comments that are added: it measures again.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-scroll-progress-article', title: 'One text on the page' },
      {
        type: 'p',
        text: 'With `from` it goes by one text, and not by what stands above and under it: empty until the top of the text reaches the top, and full as its last line comes into view. `color` is any CSS colour.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'from', type: 'string | RefObject<HTMLElement | null>', description: 'Which text: a CSS selector or a ref. Without it, the whole of what scrolls.' },
          { name: 'color', type: 'string', description: 'The colour of the line and the bead, any CSS colour. Without it, the kit\'s blue.' },
          { name: 'className', type: 'string', description: 'Its place and its layer: `top-14` under a bar, `absolute` for the top of a box that is `relative`, `sticky top-0` inside of one that scrolls.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is for the eye alone and is not read out: a screen reader says by itself where in a text one is.',
          'It never takes a press, and is not printed.',
          'Under reduced motion there is the line without the bead.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'scroll-progress', title: 'GlassScrollProgress', description: 'Scroll Progress: a line along the top that says how much of a page, an article or a box has gone by, with a bead of glass at its head.', entries: [liquid('glass-scroll-progress.tsx')] },
```
## change
```ts
{ kind: 'new', page: 'scroll-progress', text: 'Scroll Progress: a thin line along the top that says how much of a page, an article or a box that scrolls has gone by, with a bead of glass at its head.' },
```
## task
Show at the top of my blog post how far the reader has come, counting the article alone and not the comments under it.
## also
reading progress|reading bar|scroll indicator|page progress|read progress|article progress
## skill
| Track | how much of a long text has gone by | `GlassScrollProgress` | `scroll-progress` |
## imports
| `GlassScrollProgress` | `glass-scroll-progress` | `from`, `color`, `className` (`absolute` for the top of a box, `top-14` under a bar) |
## agents
- `glass-scroll-progress.tsx` (track): hand-written, React and `LineAndBead` of Top Loading Bar. No state: the share is written on the element as `--glass-scroll-progress` on the scroll itself, and the bead is told with `glass-measure`. `boxOf` finds what scrolls: around the text of `from`, else a box in the same frame, else one it lies in, else what lies under it on the screen. One capturing listener hears every box; a ResizeObserver on the box and what is in it hears what comes later.
## index
export { GlassScrollProgress, type GlassScrollProgressProps } from './glass-scroll-progress'
## shared
`glass-top-loading-bar.tsx`: the line and the bead are taken out of GlassTopLoadingBar into `LineAndBead({ color, breathes, slack })`, exported from the same file; what is drawn is the same, element for element. It is in its own commit on this branch, "Shared: Top Loading Bar's line and bead are a part of their own". In AGENTS.md, at the end of the line of `glass-top-loading-bar.tsx`: "The line and the bead are `LineAndBead`, Scroll Progress' too."
## edges
- Value: it has none; at the top, half way, at the end, and on every frame between.
- Data: a page that gets longer, a text that is there later, goes and comes back, a selector that finds nothing, a text shorter than the window, a page that does not scroll.
- Pointer and keyboard: it takes neither.
- Where it stands: the places and looks of `edges.cjs`; over a box, in one, under the fold and scrolled before it was there, an app whose page stands still, two on one page, `top-14`, 320 and 500 px, right to left.
- Glass and theme: light, dark, no WebGL2, a colour of the user's.
- Motion: reduced motion has no bead.
- React and the server: `edges.cjs`; ref, id, data and style arrive.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS. edges: ALL PASS. shoot: ALL PASS for both demos and for Top Loading Bar's own, pictures looked at, also scrolled.
Broken on purpose, and caught: a spring on the way, right to left, what gets longer, a box under the fold, an app whose page stands still.
Broken on purpose, and not caught: `overflow-x-clip` (nothing here stands so close to the edge that the bead widens the page), the look at whether the text is still there (the ResizeObserver hears it too).
Not tried, for it cannot be here: Safari with its page that springs back at both ends (the share is kept between 0 and 1), Firefox, a real phone, a real screen reader, smoothness on a real screen.
