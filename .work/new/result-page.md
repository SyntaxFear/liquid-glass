---
slug: result-page
title: Result Page
name: GlassResultPage
file: glass-result-page.tsx
kind: news
after: empty-state
sdk: Button (inside GlassButton)
---
## decided
How something went that a person has just done: paid, booked, sent, refused. Empty State says why there is nothing in a place; here something has happened, and it has facts to keep (a number, a sum), it may not be known yet when the page comes, and it takes the place of the form it came from.

| Piece | Part |
| --- | --- |
| the disc of a page | `GlassCard` of 80 px in Alert's coloured glass, with `Glyph` |
| not known yet | `GlassSpinner variant="drop"`, 80 px; the strokes in `md` |
| the check | drawn by the kit's own `data-glass-draw` |
| the disc in a panel | 64 px, `TONE`'s wash, no glass |
| the facts | the user's `GlassDescriptionList` |
| the buttons | `GlassButton` of 48 px, `GlassSoftButton` of 40 in a panel |
| words that change | fade in 200 ms, as Alert's |

Open, and decided: no confetti and no way on by itself after some seconds, nobody asked for either. The title is a real heading, `h1` on a page. `autoFocus` is asked for and not guessed: a page that loads with the result has no need of it. Error pages of a site (not found, no access) are `kind="error"` or `"warning"` with an `art` of the user's.
## page
```ts
{
    slug: 'result-page',
    group: 'components',
    title: 'Result Page',
    name: 'GlassResultPage',
    description: 'How it went, after something was paid, booked or sent: a mark, what it came to, the facts to keep and where to go from here. It may still be on its way as the page comes.',
    verb: 'Conclude',
    signature: 'A drop of glass runs round its ring until it is known, and then a check draws itself on glass of its colour.',
    hero: 'glass-result-page-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The page after an order, a payment, a booking or a form.',
          'The last step in a dialog or a panel.',
        ],
        avoid: [
          'Nothing here yet, or nothing found: use Empty State.',
          'Good news about something small, while one goes on working: use Toast.',
          'A line about the page one is on: use Alert.',
        ],
      },
      { type: 'install', item: 'result-page' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'

<GlassResultPage
  kind={order.paid ? 'done' : 'pending'}
  title={order.paid ? 'You are going to Svaneti' : 'Waiting for your bank'}
  details={
    <GlassDescriptionList>
      <GlassDescriptionItem label="Booking" copy>{order.number}</GlassDescriptionItem>
      <GlassDescriptionItem label="Paid">{order.sum}</GlassDescriptionItem>
    </GlassDescriptionList>
  }
  actions={<GlassResultPageAction asChild><a href="/trips">To my trips</a></GlassResultPageAction>}
>
  The tickets are on their way to your mail.
</GlassResultPage>`,
      },
      {
        type: 'p',
        text: 'Leave it where it is and give it another `kind` when the answer comes: the mark changes, the words come in, and a screen reader is told. If it takes the place of a form on the same page, `autoFocus` puts the focus on its title, or it would be lost with the button that was pressed.',
      },
      {
        type: 'note',
        text: 'The buttons are UI SDK\'s underneath, so Result Page needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-result-page-panel', title: 'In a panel' },
      {
        type: 'p',
        text: '`size="md"` is for a dialog, a panel or a card. Those are glass, so it has none of its own, and its list of facts is `variant="bare"`. If something went wrong, say what did not happen ("Nothing was paid") and let the first button be the way out.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'kind', type: "'done' | 'pending' | 'warning' | 'error'", default: "'done'", description: 'How it went. It brings the mark and its colour.' },
          { name: 'title', type: 'ReactNode', description: 'What it came to, in a few words: a heading.' },
          { name: 'children', type: 'ReactNode', description: 'One or two lines more: what happens next, or what to do.' },
          { name: 'details', type: 'ReactNode', description: 'The facts to keep: a GlassDescriptionList.' },
          { name: 'actions', type: 'ReactNode', description: 'Where to go from here: one GlassResultPageAction, and a `quiet` one beside it.' },
          { name: 'size', type: "'md' | 'lg'", default: "'lg'", description: '`lg` for a page, `md` in a dialog, a panel or a card.' },
          { name: 'icon', type: 'ReactNode', description: 'An icon of yours on the disc.' },
          { name: 'art', type: 'ReactNode', description: 'A picture of yours in place of the disc.' },
          { name: 'level', type: '1 | 2 | 3 | 4 | 5 | 6', default: '1', description: 'What the title is on the page, `h1` to `h6`; 2 in `md`. Its size stays.' },
          { name: 'autoFocus', type: 'boolean', default: 'false', description: 'Puts the focus on the title as it comes.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its room (`py-*`), its height, its width.' },
          { name: 'GlassResultPageAction variant', type: "'solid' | 'quiet'", default: "'solid'", description: 'The main one, in blue, or another way.' },
          { name: 'GlassResultPageAction onClick', type: '(event) => void', description: 'Runs on a press.' },
          { name: 'GlassResultPageAction asChild', type: 'boolean', default: 'false', description: 'Puts it on the single child element: a link.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'What is there from the start is read with the page. What it becomes later is said: an error at once, the rest when there is a pause.',
          'The mark and its colour are for the eye. Say in the title how it went.',
          'On paper there are the facts, and no buttons.',
          'Under reduced motion the check is there at once and the words only fade.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'result-page', title: 'GlassResultPage', description: 'Result Page: how a payment, a booking or a form went, with the facts to keep and where to go from here.', entries: [liquid('glass-result-page.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'result-page', text: 'Result Page: how a payment, a booking or a form went, with the facts to keep and where to go from here. It may come while that is not known yet, and turns into the answer.' },
```
## task
After checkout show a page that waits for the bank and then says that the trip is booked, with the booking number to copy and a button to my trips.
## also
success page|confirmation page|order confirmation|thank you page|payment failed|receipt|status page|outcome
## skill
| Conclude | how something went that was just paid, booked or sent | `GlassResultPage` | `result-page` |
## imports
| `GlassResultPage`, `GlassResultPageAction` | `glass-result-page` | `kind` (`done`, `pending`, `warning`, `error`), `title`, `details`, `actions`, `size` (`md` on glass), `autoFocus`; `variant`, `asChild` |
## agents
- `glass-result-page.tsx` (conclude): hand-written, on GlassCard and GlassButton; Empty State's shape, one step larger in its title. The title and the words stay the same elements as `kind` changes, in a box that is `aria-live`: with a `key` there nobody would hear it. The mark has the key, so that it comes anew and the check draws itself. `md` has no glass, for it lies on some.
## index
export { GlassResultPage, GlassResultPageAction, type GlassResultPageActionProps, type GlassResultPageKind, type GlassResultPageProps } from './glass-result-page'
## shared
none
## edges
- Value: `kind` from outside, five of them in 200 ms; each prop given and taken away.
- Data: a title alone, very long words and lines, nothing for `false` and `null`.
- In a form: it takes the place of one of 3200 px, and the focus goes to its title, which is seen.
- Focus: a button that goes with the change hands it to the title; one that is elsewhere is left alone.
- Pointer and keyboard: its buttons by mouse and Enter, one as a link.
- Where it stands: the places and looks of `edges.cjs`; in a panel.
- Glass and theme: each kind in both themes, on the page and on a panel, no WebGL2.
- Motion: reduced motion has the check at once.
- React and the server: `edges.cjs`; ref and id arrive; the title is the same element before and after. On paper no buttons.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS. edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at, and the four kinds in both themes.
Seen in the pictures and changed: in the demo the facts came only with the answer, and all of the page jumped.
Broken on purpose, and caught: the focus on the title, the page that goes up to it, the words that fade, how urgent it is said, the buttons on paper, glass on glass.
Broken on purpose, and not caught: the mark without its key (the check is another element than the drop and draws itself all the same; only from `warning` to `error` it would not come in anew).
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader (whether it says the change well), a real printer.
