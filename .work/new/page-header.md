---
slug: page-header
title: Page Header
name: GlassPageHeader
file: glass-page-header.tsx
kind: navigation
after: navbar
sdk: none
---
## decided
The top of one page: its name in large letters, that goes into a bar of glass as the page is scrolled, as Apple's large titles do. Navbar is the site's, with links, and always there.

| Piece | Part |
| --- | --- |
| the bar | `GlassCard`, frosted, with Navbar's edge, shadow, 56 px and `SLACK` |
| the name | `GlassHeading` of 32 px; in the bar 15 px `font-semibold`, Navbar's brand |
| back | `softButton('lg', 'quiet')` with the glyph `chevron-left` |
| the actions | the user's GlassSoftButtons of 40 px |
| the way of back, actions and name | `EASE`; the fades 150 ms |

Open, and decided: at the top there is no glass at all, the page is only read there. What is in the bar lies over its pane and not in it, because the pane comes and goes and the buttons must not (focus, an open menu); so the tone of the pane is written on them (`tells`). All of it is one box, `sticky` over the top of the window, with the bar `sticky` in it: a bar and a title side by side would take two places in a column with a gap.
## page
```ts
{
    slug: 'page-header',
    group: 'components',
    title: 'Page Header',
    name: 'GlassPageHeader',
    description: 'The top of a page: the way back, its name in large letters, and what can be done. Scrolled, it is a slim bar of glass.',
    verb: 'Head',
    signature: 'As the large name goes by under the top, a bar of glass comes and the name stands in it.',
    hero: 'glass-page-header-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A page of an app that has a name, a way back and a thing or two to do.',
          'A long page on a phone, where one wants to know where one is.',
        ],
        avoid: [
          'The links of a whole site: use Navbar.',
          'What is selected in a list and can be moved or deleted: use Action Bar.',
          'A dialog or a sheet: they have a title of their own.',
        ],
      },
      { type: 'install', item: 'page-header' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

<main className="px-4">
  <GlassPageHeader
    title="Svaneti"
    description="Six days on foot, from Mestia to Ushguli."
    back={<GlassPageHeaderBack href="/trips">Trips</GlassPageHeaderBack>}
    actions={<GlassSoftButton size="lg">Share</GlassSoftButton>}
  />
  …
</main>`,
      },
      {
        type: 'p',
        text: 'Put it first in the box that holds the page: the bar stays at the top of the window for as long as that box is there, so the headers of two parts follow each other. It also works in a box that scrolls. Under a Navbar, `className="top-20"` says how far from the top the bar stays.',
      },
      {
        type: 'p',
        text: 'Back and the actions are the same elements all the time, so a menu that is open or a button with the focus is not lost as the bar comes. Make them GlassSoftButtons of `size="lg"`: glass never lies on glass. Give the page `scroll-pt-20`, so that what is jumped to does not end up under the bar.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-page-header-plain', title: 'The heading of a part' },
      {
        type: 'p',
        text: 'With `sticky={false}` all of it goes with the page and there is no glass; without a way back the actions stand beside the name. `level` says which heading the name is, and what you put in it stands under the words.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'title', type: 'ReactNode', description: 'The page\'s name: its heading, and in the bar too once the page is scrolled.' },
          { name: 'description', type: 'ReactNode', description: 'A line or two under it.' },
          { name: 'back', type: 'ReactNode', description: 'The way back: a GlassPageHeaderBack.' },
          { name: 'actions', type: 'ReactNode', description: 'What can be done with the page: GlassSoftButtons of `size="lg"`. On a phone there is room for one or two with words; more are icons, or a menu.' },
          { name: 'children', type: 'ReactNode', description: 'Anything more under the words, that goes with the page: chips, tabs.' },
          { name: 'level', type: '1 | 2 | 3 | 4 | 5 | 6', default: '1', description: 'What the name is on the page, `h1` to `h6`. Its size stays.' },
          { name: 'sticky', type: 'boolean', default: 'true', description: 'The bar comes, and stays at the top of the window, as the page is scrolled.' },
          { name: 'surface', type: "'frosted' | 'clear' | 'liquid' | 'hybrid'", default: "'frosted'", description: 'Which glass the bar is, as on Card.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its room, its layer, and with `top-*` how far from the top the bar stays.' },
          { name: 'GlassPageHeaderBack children', type: 'ReactNode', description: 'The name of the page it goes to. In a header under 480 px only the chevron is seen.' },
          { name: 'GlassPageHeaderBack asChild', type: 'boolean', default: 'false', description: 'Puts it on the single child element: a router\'s link, or a button.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a `<header>` with one heading. The name in the bar is for the eye alone and is not read out a second time.',
          'Back always has its whole name, also where only the chevron is seen.',
          'Tab to something under the name that has gone by with the page, and the page scrolls back to it.',
          'Under reduced motion the bar and the name in it only fade.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'page-header', title: 'GlassPageHeader', description: 'Page Header: the top of a page, whose large name goes into a slim bar of glass as it is scrolled.', entries: [liquid('glass-page-header.tsx')] },
```
## change
```ts
{ kind: 'new', page: 'page-header', text: 'Page Header: the way back, a name in large letters and what can be done. As the page is scrolled the name goes into a slim bar of glass.' },
```
## task
Give the page of a trip a header with a way back, a large title and a Book button, that turns into a slim glass bar when I scroll.
## also
page header|large title|title bar|app bar|top app bar|page title|collapsing header|sticky header
## skill
| Head | the name of one page, the way back and its actions | `GlassPageHeader` | `page-header` |
## imports
| `GlassPageHeader`, `GlassPageHeaderBack` | `glass-page-header` | `title`, `description`, `back`, `actions`, `level`, `sticky`, `surface`; `asChild` |
## agents
- `glass-page-header.tsx` (head): hand-written, on GlassCard and Typography's heading. All of the header is `sticky` with a `top` under 0 (`--glass-page-header`, measured), so that at last only the bar's height is left, and the bar is `sticky` in it: change the bar's height or its margins and look at the sum in `place`. What is under the name stands still behind the bar then and is hidden by `data-gone`; no browser scrolls to it when it gets the focus, so `goBack` does. The pane is behind the buttons and not around them, and its `data-glass-tone` is copied to them.
## index
export { GlassPageHeader, GlassPageHeaderBack, type GlassPageHeaderProps, type GlassPageHeaderBackProps } from './glass-page-header'
## shared
`STAYS`, `STAYS_IN` and `useStays` in `glass-parts.tsx`, used by Navbar, Banner, Action Bar, Tab Bar, Sidebar and Table of Contents too: its own commit, "Shared: a focus in a bar that stays does not move the page". For AGENTS.md, with the parts: "`STAYS`, `useStays`: for every bar that stays while the page goes by. A page keeps room free at its ends (`scroll-pt-20`), and to Chromium a control stuck in that room is out of sight: at each focus it moves the page half a window. What is in the bar takes back exactly what the page keeps; `STAYS_IN` gives it back in a box of the bar that scrolls by itself. Cases: `.work/new/kit-bars.cjs`." For the changelog: "Navbar, Banner, Action Bar, Tab Bar, Sidebar, Table of Contents: Tab in a bar that stays no longer moves the page."
## edges
- Value: it has none and stands in no form.
- Data: a name alone; very long names, words and back; sixty sentences given while it is scrolled.
- Pointer: back and the actions pressed at the top and in the bar; under the bar the page is pressed.
- Keyboard: Tab to what has gone behind the bar brings the page back to it; the focus stays on the buttons as the bar comes.
- Open and close: down, up and down again fast.
- Where it stands: the nine places and eight looks of `edges.cjs`; in a box that scrolls, two on one page, `top-20`, 320 and 390 px, right to left; `sticky` taken away and given back.
- Glass and theme: light, dark, no WebGL2; the tone of the bar's glass on what lies over it, gone with it.
- Motion: reduced motion travels nowhere.
- React and the server: `edges.cjs`; ref, id, data, style and an element of the user's arrive. Without a script it goes with the page, and all of it is there.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS (28 lines). edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at, also scrolled, light, dark and on a phone.
Seen in the pictures and changed: the words under the name stood still behind the bar and showed at its round ends; without a bar the actions stood alone on a line of their own.
Failed first and then repaired: with a name alone the bar had come from the start and stood 16 px too low; Tab went to a chip behind the bar.
Broken on purpose, and caught: the way back to what has the focus, the place of the bar, what is hidden behind it, the tone given back, presses under the bar, the pane that goes too early, right to left, back as a disc.
Broken on purpose, and not caught: the name in the bar that rises 4 px, under reduced motion, before it is seen.
Found by a judge and repaired, each with a case that failed first (`kit-bars.cjs`): Tab in the bar moved a page that has `scroll-pt-20`; a trail as the way back made the page 327 px wide at 320; a long menu opened out of the bar lost its lit item; at 320 px the name in the bar was a stump of one letter.
The kit's older tests over the shared change: sizes, taps and ground ALL PASS.
Not tried, for it cannot be here: Safari (a `sticky` in a `sticky`), Firefox, a real phone, a real screen reader, smoothness on a real screen.
