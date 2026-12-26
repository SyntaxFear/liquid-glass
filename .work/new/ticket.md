---
slug: ticket
title: Ticket
name: GlassTicket
file: glass-ticket.tsx
kind: content
after: receipt
sdk: none
---
## decided
What lets somebody in, with the code that is read at the door. QR Code is the code alone; Coupon is copied or taken, not shown; Description List has names and values in rows.

| Piece | Part |
| --- | --- |
| the sheet with its notches | `glass-tear.tsx`, Coupon's |
| the code | `GlassQrCode`, 128 px beside, 176 px where it stands under the rest |
| the word over a code that is gone | `FROST_PILL` |
| names and values | a `dl` of its own: Description List has one column under 480 px, with hairlines, and a ticket has three short ones side by side in 300 |

Glass on glass: none. Plain has no canvas; on glass, buttons are soft.
Open, and decided: a ticket that is used has no code in the page at all, not a paler one, since a camera reads a pale one too. Three words for why (`used`, `expired`, `cancelled`) and not a date of its own: whether a ticket still counts is the server's to say. Dates are written by the caller, in the time of the place. No tearing off: the stub does not move.
## page
```ts
{
    slug: 'ticket',
    group: 'components',
    title: 'Ticket',
    name: 'GlassTicket',
    description: 'What lets somebody in: a show, a train, a match, with the code that is read at the door.',
    verb: 'Admit',
    signature: 'A stub with its code, large on a phone; once it is used, nothing is left to scan.',
    hero: 'glass-ticket-basic',
    blocks: [
      {
        type: 'when',
        use: ['A ticket or a boarding pass that is shown on a phone.', 'A booking with a number that is read out at a desk.'],
        avoid: ['A code for a discount: use Coupon.', 'What was paid for it: use Receipt.', 'A link for a camera and nothing else: use QR Code.'],
      },
      { type: 'install', item: 'ticket' },
      {
        type: 'note',
        text: 'Parts of the kit that it stands on are UI SDK\'s, so Ticket needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassTicket } from '@/components/liquid-glass/glass-ticket'

<GlassTicket
  title="Night of the Tides"
  description="Harbour Hall, main floor"
  details={[
    { label: 'Date', value: '14 Feb' },
    { label: 'Doors', value: '19:30' },
    { label: 'Seat', value: 'C 12' },
  ]}
  code="https://harbourhall.example/t/48213"
  number="NT-48213"
/>`,
      },
      {
        type: 'p',
        text: 'The code is dark on light on every page, and larger where it stands under the rest: on a phone at a door. Give a `number` too, to be read out where a camera fails. Keep the text of the code short: the shorter it is, the larger its squares.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-ticket-status', title: 'Once it is used' },
      {
        type: 'p',
        text: 'With `status` it is `used`, `expired` or `cancelled`: the code is gone from the page and a word says why. That is what is seen; whether a ticket still counts is for your server to say when it is read.',
      },
      { type: 'demo', id: 'glass-ticket-glass', title: 'Over a picture' },
      {
        type: 'p',
        text: 'With `variant="glass"` it is a card of glass, and the picture is seen in its notches. Buttons in it are soft ones, since it is glass already.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'title', type: 'ReactNode', description: 'What it is for: the name of the show, "Harbour to Hill".' },
          { name: 'description', type: 'ReactNode', description: 'A quieter line under it: where.' },
          { name: 'details', type: 'GlassTicketDetail[]', description: 'Short names and values (`label`, `value`): the day, the gate, the seat. One of more than ten letters, a name, has a line of its own; `wide` says it for each.' },
          { name: 'code', type: 'string', description: 'The text of its QR code. With neither it nor a `number` there is no stub.' },
          { name: 'number', type: 'string', description: 'Its number, to be read out where a camera fails.' },
          { name: 'status', type: "'valid' | 'used' | 'expired' | 'cancelled'", default: "'valid'", description: 'Whether it still lets somebody in. Else there is no code to scan, and a word says why.' },
          { name: 'children', type: 'ReactNode', description: 'Under the details: buttons of yours, a line about the way in.' },
          { name: 'variant', type: "'plain' | 'glass'", default: "'plain'", description: '`plain` is a plate, for many. `glass` is a card of glass, for one over a picture.' },
          { name: 'labels', type: 'Partial<GlassTicketLabels>', description: 'Its words, for another language: `used`, `expired`, `cancelled`, `code`, `number`.' },
          { name: 'className', type: 'string', description: 'On the ticket: its width (that of its place by default), its corners.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'An article with the name of the title, a list of names and values, the code as a picture with a name, and the number as text.',
          'A status that changes while it is on the screen is announced; the word stands over the code for everyone.',
          'The stitches and the notches are only seen.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'ticket', title: 'GlassTicket', description: 'Admit: what lets somebody in, its details and a stub with the code that is read at the door; once it is used, nothing is left to scan.', entries: [liquid('glass-ticket.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'ticket', text: 'Ticket: what lets somebody in, with the code that is read at the door on its stub.' },
```
## task
Show a ticket on a phone: what it is for, when and which seat, and the code that is scanned at the door.
## also
boarding pass|event ticket|admission|pass|entry pass|seat ticket
## skill
| Admit | a ticket with the code for the door | `GlassTicket` | `ticket` |
## imports
| `GlassTicket` | `glass-ticket` | `title`, `description`, `details`, `code`, `number`, `status`, `variant`, `labels` |
## agents
- `glass-ticket.tsx` (admit): Coupon's `glass-tear.tsx` with the stub at the end, and GlassQrCode on it. A `status` other than `valid` hands the code an empty text, which draws only its place: never a paler code, which a camera still reads. `Said` speaks only of a change, not of the status it came with. The code is `w-44` under the rest and `w-32` beside it, by the sheet's own container.
## index
export { GlassTicket, type GlassTicketProps, type GlassTicketStatus, type GlassTicketDetail, type GlassTicketLabels } from './glass-ticket'
## shared
- `glass-tear.tsx`: without a stub there are no stitches and no notches; the ring at a notch goes by the tone of the glass.
## edges
- The value: every status and back; one that comes used; without a code, without a number, without both.
- Data: nothing but a title, no details, 40 of them, words with no end, a code of 400 letters, a word for the status that is four lines long.
- Forms: a button of yours sends nothing.
- Where it stands: the places and looks of `edges.cjs`, 340 px, right to left, in a dialog; the notches lie on the stitches each time, also when a line comes later; a square of the code is four pixels at the least on a phone.
- Glass and theme: light, dark, dark glass on a light page, no WebGL2; looked at.
- Motion: the word fades in, the code ripples as QR Code's own does; reduced motion.
- Keyboard, open and close: does not apply.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes, edges and shoot: ALL PASS, pictures looked at.
Found by the judges and repaired: a title in another direction stood at the other end, a name was broken inside a word, a stub that came later built the rest anew.
Failed first and then repaired: with neither code nor number the word for the status was lost; without a stub there were stitches with nothing behind them; the ring at a notch was too bright on dark glass; a long word for the status was cut.
Broken on purpose, and caught: the code left in the page once used, the notches where the height changes, what is said of a change.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a camera, a real screen reader.
