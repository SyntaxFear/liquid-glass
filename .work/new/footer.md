---
slug: footer
title: Footer
name: GlassFooter
file: glass-footer.tsx
kind: navigation
after: navbar
sdk: Collapsible
---
## decided
The end of a site: many links in groups, that lie side by side or fold, by the room there is. Navbar holds few links and one thing to do, and stays in sight.

| Piece | Part |
| --- | --- |
| the pane, `variant="glass"` | `GlassPanel` |
| a group where it folds | `GlassCollapsible`, its row and its panel |
| the line over the small print | `GlassSeparator` |
| name, `current`, `asChild`, the names of the parts | Navbar's |
| a link | `QUIET`, in the colour of the words under the pointer, as Breadcrumb's |

Open, and decided: whether a group is open from 42rem on is CSS alone (`UNFOLDED`), so the server's page is right at every width, nothing is measured, and without a script all is open. UI SDK goes on thinking that a group is folded; nobody sees it, for its button is out of the page then. In the glass variant the `<footer>` has no box (`contents`), since a GlassPanel is a `<div>`; all of your props but its name go to the panel.
## page
```ts
{
    slug: 'footer',
    group: 'components',
    title: 'Footer',
    name: 'GlassFooter',
    description: 'The end of a page: whose site it is, groups of links, and the small print. On a phone each group folds.',
    verb: 'End',
    signature: 'With room the groups lie side by side. Without it each is a row, and a press unfolds its links.',
    hero: 'glass-footer-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The last thing on every page of a site: all the places one can go, and the legal links.',
          'A single line of small print under an app.',
        ],
        avoid: [
          'The few links people need all the time: use Navbar.',
          'The sections of an app: use Sidebar or Tab Bar.',
          'Buttons that belong to a form or a dialog: they have a footer of their own.',
        ],
      },
      { type: 'install', item: 'footer' },
      {
        type: 'note',
        text: 'The groups fold with UI SDK\'s Collapsible, so Footer needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'

<main>…</main>
<GlassFooter>
  <GlassFooterBrand href="/" description="Slow travel, since 2014."><Logo /> Wayfare</GlassFooterBrand>
  <GlassFooterLinks>
    <GlassFooterGroup title="Company">
      <GlassFooterLink href="/about">About</GlassFooterLink>
      <GlassFooterLink asChild><Link to="/jobs">Jobs</Link></GlassFooterLink>
    </GlassFooterGroup>
  </GlassFooterLinks>
  <GlassFooterEnd>
    © 2026 Wayfare
    <GlassFooterLink href="/terms">Terms</GlassFooterLink>
  </GlassFooterEnd>
</GlassFooter>`,
      },
      {
        type: 'p',
        text: 'Every part is yours to leave out: `GlassFooterEnd` alone is a footer of one line. Put the footer beside `<main>` and not in it, or a screen reader does not know it for the page\'s own. To keep it at the foot of the window on a short page, give the page `flex min-h-dvh flex-col` and the footer `mt-auto`.',
      },
      {
        type: 'p',
        text: 'The groups fold by the room the footer has, not by the window: under 672 px each is a row. That is CSS alone, so a page from a server is right at once, and one whose script has not run shows every link.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-footer-glass', title: 'Over a picture' },
      {
        type: 'p',
        text: 'With `variant="glass"` all of it lies on one GlassPanel. `current` marks the page one is on, and `defaultOpen` unfolds a group on a phone from the start.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'GlassFooter variant', type: "'plain' | 'glass'", default: "'plain'", description: '`plain`: on the page, under a hairline. `glass`: on one GlassPanel, for over a picture.' },
          { name: 'GlassFooter className', type: 'string', description: 'On the whole of it: its room at the edges (16 px or more at the sides), its place, its corners.' },
          { name: 'GlassFooterBrand href', type: 'string', default: "'/'", description: 'Where the site\'s name goes.' },
          { name: 'GlassFooterBrand description', type: 'ReactNode', description: 'A line or two under the name.' },
          { name: 'GlassFooterBrand asChild', type: 'boolean', default: 'false', description: 'Puts it on the single child element, a router\'s link.' },
          { name: 'GlassFooterLinks aria-label', type: 'string', default: "'Footer'", description: 'What a screen reader calls all the links.' },
          { name: 'GlassFooterGroup title', type: 'ReactNode', description: 'What its links have in common, in a word.' },
          { name: 'GlassFooterGroup open', type: 'boolean', description: 'Whether it is unfolded where the groups fold, when that is yours to keep.' },
          { name: 'GlassFooterGroup defaultOpen', type: 'boolean', default: 'false', description: 'Whether it is unfolded there at first.' },
          { name: 'GlassFooterGroup onOpenChange', type: '(open: boolean) => void', description: 'Runs when it is unfolded or folded there.' },
          { name: 'GlassFooterLink current', type: 'boolean', default: 'false', description: 'It is the page one is on.' },
          { name: 'GlassFooterLink asChild', type: 'boolean', default: 'false', description: 'Puts it on the single child element, a router\'s link.' },
          { name: 'GlassFooterEnd children', type: 'ReactNode', description: 'The last line: the small print, and links beside it.' },
          { name: 'GlassFooterActions children', type: 'ReactNode', description: 'What stands at the end of that line: a language, your other places.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a `<footer>` with a `<nav>` in it, and every group is a list that is called by its title.',
          'Where a group folds, its row is a button: Enter and Space unfold it, and a screen reader says whether it is open. Folded links are no stop for Tab, and the browser\'s find opens the group that holds the word.',
          'Rows and links are 44 px tall where the groups fold.',
          'Under reduced motion a group is open at once and only fades in.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'footer', title: 'GlassFooter', description: 'Footer: the end of a page, with groups of links that lie side by side or fold by the room there is.', entries: [liquid('glass-footer.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'footer', text: 'Footer: whose site it is, groups of links and the small print. Where there is little room each group folds.' },
```
## task
Give my site a footer with its name, three groups of links, the legal links and a language picker, that folds on a phone.
## also
footer|site footer|sitemap|legal links|copyright line|bottom of the page
## skill
| End | all the places of a site and the small print, last in the page | `GlassFooter` | `footer` |
## imports
| `GlassFooter`, `GlassFooterBrand`, `GlassFooterLinks`, `GlassFooterGroup`, `GlassFooterLink`, `GlassFooterEnd`, `GlassFooterActions` | `glass-footer` | `variant`; `title`, `defaultOpen`; `current`, `asChild`; `description` |
## agents
- `glass-footer.tsx` (end): hand-written, on Collapsible and GlassPanel. Whether the groups fold is CSS alone, a container query of 42rem: `UNFOLDED` overrides what UI SDK writes on its panel (`hidden="until-found"`, the height, the fade) by its `data-slot`, so look at that after an update of UI SDK. The title stands twice, as the row and as the heading, and one of the two is always `display: none`. Words that step back in the last line are the bare ones only: a link in it has `QUIET` of its own, and twice on glass is 49%.
## index
export { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks, type GlassFooterProps, type GlassFooterGroupProps } from './glass-footer'
## shared
none
## edges
- Value: whether a group is open: kept by itself, by its parent, by one that refuses.
- Data: no group, fourteen of twelve links, groups that come; very long words, Arabic and Hebrew, one text of three pieces.
- In a form: does not apply, nothing in it is sent.
- Pointer and finger: a tap on a row; rows and links 44 px tall.
- Keyboard: Tab through links in their order, folded ones left out, Enter and Space, the focus stays on the row.
- Open and close: fast twice, open from the start, opened from outside.
- Where it stands: the nine places and eight looks of `edges.cjs`; 500 px of room in a wide window and back; 320 px; widths and room of the user's; right to left; one line alone.
- Glass and theme: light, dark, on glass over a picture, no WebGL2; words that step back once on glass.
- Motion: the height on its way over time, reduced motion.
- React and the server: `edges.cjs`; without a script on a phone all links are there; ref, id, data, style and elements of the user's arrive.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS (27 lines). edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at.
Seen in the pictures and changed: links in the last line stepped back twice on glass; the third group went to a row of its own though there was room.
Failed first and then repaired: a very long word among the actions widened the page at 320 px.
Broken on purpose, and caught: the panel's height with room, equal columns, the second hairline, the actions at the end, 44 px.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader.
