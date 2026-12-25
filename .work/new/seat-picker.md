---
slug: seat-picker
title: Seat Picker
name: GlassSeatPicker
file: glass-seat-picker.tsx
kind: choosing
after: gradient-picker
sdk: field
---
## decided
Places on a plan, pressed. Choice Cards and Radio Group pick from a list; here where a thing stands is what is picked.

| Piece | Part |
| --- | --- |
| a free seat | `PLATE`, with `SHAPED` for forced colours; 26, 32 or 40 px |
| a picked one | `PICKED` |
| a taken one | the ground of an off control and Glyph's cross, in `QUIET` |
| tiers | `TONE`, as on Badge |
| press, focus, one too many | `PRESS`, `FOCUS`, `INPUT_SHAKE` |
| one stop for Tab, and the arrow keys | its own: as `useRoving`, but in four directions, and it begins with a seat that is not taken |
| wider than its room | `GlassScrollBar`, as in Table |
| late, refusing parents; the form | `useAsked` in `glass-asked.ts` |

Glass: none. There can be hundreds, so it lies on a card or a panel. Reduced motion: no shake, colours alone.
Open, and decided: the plan does not turn round in right to left, for a hall does not either. Seats are checkboxes, with `max={1}` too, for the one can be given back. A taken seat is passed over by the arrow keys and found by a screen reader. A picked seat that is taken later is let go, said, and told to `onValueChange`; read only it stays, for a ticket shows seats that are taken by its owner. No zoom: wider than its room it scrolls.
## page
```ts
{
    slug: 'seat-picker',
    group: 'components',
    title: 'Seat Picker',
    name: 'GlassSeatPicker',
    description: 'The seats of a hall, a train or a plane, seen from above. Press the ones you want, and press again to give them back.',
    verb: 'Reserve',
    signature: 'The plan is the control: rows, aisles and passages stand where they are in the place.',
    hero: 'glass-seat-picker-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Seats in a cinema, a theatre, a stadium block, a train or a plane.',
          'Tables, desks, lockers or parking places on a plan.',
          'When it matters what is next to what.',
        ],
        avoid: [
          'A choice whose place says nothing: use Choice Cards or Checkbox.',
          'A day or an hour: use Calendar or Time Picker.',
          'Thousands of seats at once: let people pick a block first.',
        ],
      },
      { type: 'install', item: 'seat-picker' },
      {
        type: 'note',
        text: 'Seat Picker draws no glass of its own, so it can lie on a card or a panel, with hundreds of seats. The kit owns its behaviour. The Field around it comes from UI SDK, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'

<GlassSeatPicker
  aria-label="Seats"
  rows={[
    { label: 'A', seats: ['A1', 'A2', null, 'A3', 'A4'] },
    { label: 'B', seats: ['B1', 'B2', null, 'B3', 'B4'] },
  ]}
  taken={['A3']}
  max={4}
  onValueChange={setSeats}
/>`,
      },
      {
        type: 'p',
        text: 'A row is a list of seats from left to right, `null` where there is none. A seat is its id, or `{ id, label, tier, icon, detail }`. The value is the list of ids, in the order they were picked.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-seat-picker-tiers', title: 'Tiers and prices' },
      {
        type: 'p',
        text: '`tiers` gives kinds of seats a name, a price and a colour, which the legend shows and a screen reader says. `gap` on a row leaves room for a passage before it.',
      },
      { type: 'demo', id: 'glass-seat-picker-plane', title: 'One seat' },
      {
        type: 'p',
        text: 'With `max={1}` another seat takes the place of the picked one. `size="lg"` gives a thumb more room.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'rows', type: '{ label, seats, gap }[]', required: true, description: 'The seats, row by row, the first one next to the stage. A seat is an id, `{ id, label, tier, icon, detail }`, or `null` for none.' },
          { name: 'value', type: 'string[]', description: 'The ids of the picked seats, when they are yours to keep.' },
          { name: 'defaultValue', type: 'string[]', default: '[]', description: 'The picked seats at first, and those a form\'s reset goes back to.' },
          { name: 'onValueChange', type: '(value: string[]) => void', description: 'Called with every picked seat, in the order they were picked.' },
          { name: 'taken', type: 'string[]', default: '[]', description: 'Seats somebody else has. A picked one that comes to be taken is let go.' },
          { name: 'max', type: 'number', description: 'The most that can be picked. With 1 another takes its place; with more, one too many gives a small shake.' },
          { name: 'tiers', type: '{ id, label, price, tone }[]', description: 'Kinds of seats. `tone` is `neutral`, `green`, `orange`, `red` or `blue`.' },
          { name: 'stage', type: 'string | false', default: "'Stage'", description: 'What everybody looks at, over the first row. `false` leaves it out.' },
          { name: 'legend', type: 'boolean', default: 'true', description: 'What the colours mean, under the plan.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Seats of 26, 32 or 40 pixels.' },
          { name: 'name', type: 'string', description: 'Sends each picked seat with a form under this name.' },
          { name: 'form', type: 'string', description: 'The id of a form elsewhere on the page.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Nothing can be picked, and it is dimmed. A disabled Field or fieldset does the same.' },
          { name: 'readOnly', type: 'boolean', default: 'false', description: 'It can be read and gone through, and not changed: for a ticket.' },
          { name: 'freeLabel, takenLabel, pickedLabel', type: 'string', default: "'Free', 'Taken', 'Yours'", description: 'The words of the legend, for another language.' },
          { name: 'maxLabel, goneLabel', type: 'string', default: "'You cannot pick more seats', 'is no longer free'", description: 'What a screen reader hears when there is one too many, and, after the name of the seat, when a picked one is taken.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its width and place. Wider than its room the plan scrolls sideways.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the whole of it: `id`, `ref`, `style`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'Tab stops once: first at a seat that is picked, or else at a free one. The arrow keys go in all four directions, past aisles and taken seats; Home and End to the ends of a row, with Ctrl to the first and the last seat. Space or Enter picks.',
          'Each seat is a checkbox with its row, its number, its tier, its price and whether it is taken: “B 4, Balcony $32”.',
          'A seat too many, and a picked seat that somebody else got, are said by themselves.',
          'Name the whole with an `aria-label` or a GlassField. A taken seat has a cross as well as another colour.',
          'The plan stays as the place is where the text runs from right to left. With reduced motion nothing shakes.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'seat-picker', title: 'GlassSeatPicker', description: 'Reserve: the seats of a hall, a train or a plane on a plan, to press the ones you want.', entries: [liquid('glass-seat-picker.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'seat-picker', text: 'Seat Picker: seats on a plan, with aisles, tiers, prices and a most. The arrow keys go in all four directions.' },
```
## task
Let people pick up to four seats for a show, with prices by tier.
## also
seat map|seating chart|seat selector|cinema seats|seatmap|seating plan|table picker
## skill
| Reserve | seats on a plan of a hall, a train or a plane | `GlassSeatPicker` | `seat-picker` |
## imports
| `GlassSeatPicker` | `glass-seat-picker` | `rows`, `value`, `defaultValue`, `onValueChange`, `taken`, `max`, `tiers`, `stage`, `legend`, `size`, `readOnly` |
## agents
- `glass-seat-picker.tsx` (reserve): hand-written, without glass, for there can be hundreds: put it on a card or a panel. Seats are `role="checkbox"` buttons in rows that stay `dir="ltr"`. The one Tab stop and the four arrows are its own (`useRoving` begins with the first, which may be taken): the seat that was left, else the first picked, else the first free; up and down to the nearest seat by its place. Seats are memoised, so a press draws two. A picked seat that turns up in `taken` is let go, said and told to `onValueChange`, but not in `readOnly`. Values go through `useAsked` (`glass-asked.ts`).
## index
export { GlassSeatPicker, type GlassSeat, type GlassSeatPickerProps, type GlassSeatPickerSize, type GlassSeatRow, type GlassSeatTier } from './glass-seat-picker'
## shared
none. (`glass-asked.ts` came with XY Pad.)
## edges
- The value: late, in a transition, refusing, taken away, moved from the outside; ids that are not there.
- Data: no rows, a row without seats, one id twice, 1,200 seats, `max` of 0 and NaN, very long names, an icon in place of a number.
- Taken: at first, while it is picked, while it has the focus, free again.
- In a form: each under its name, in order; reset in silence; Enter does not send it; label, hint, `disabled` of a Field, a fieldset.
- Pointer and finger: a tap picks, a finger that scrolls picks nothing.
- Keyboard: all four arrows, over aisles, taken seats and rows of another length, Home, End, Ctrl, Alt left alone, one Tab stop.
- Open and close: does not apply. In a Dialog Escape is the dialog's.
- Where it stands: the nine places and eight looks of `edges.cjs`; wider than its room, a phone.
- Glass and theme: on cards over green, red, white and black in both themes; picked, free and taken told apart.
- Right to left: the plan stays, and → goes to the right.
- Motion: no shake with reduced motion.
- React and the server: twenty times on and off, server against browser, ref, id, style, class and data.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for the two known. scenes: ALL PASS. edges: ALL PASS (Basic, Many, Empty, Long). shoot: ALL PASS for the three demos, pictures looked at in both themes, on a phone and on cards over four colours.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader.
