---
slug: testimonial
title: Testimonial
name: GlassTestimonial
file: glass-testimonial.tsx
kind: content
after: weather-card
sdk: Avatar, Rating
---
## decided
What somebody says about it, with the face, the name and the stars.

| Piece | Part |
| --- | --- |
| what it rests on | `GlassPanel`; `glass` a `GlassCard`; `plate` the kit's `PLATE`, as the quotes in Marquee's demo |
| the person | `GlassAvatar`, 40 px, `aria-hidden` beside the name |
| the stars | `GlassRating readOnly size="sm"` |
| a long one | `GlassReadMore` |
| the name as a link | `GlassLink tone="neutral"` |

Glass: the pane alone. What is pressed (the link, the button for the rest) is the kit's.
Open, and decided: the quotation marks come from the language of the page (`open-quote`), so nobody writes them, and `marks={false}` leaves them out. It fills its place and its foot lies at the bottom, so a row of them has its names in one line. `plate` is for many of them and for a Marquee: no canvas at all. No star (0) is a verdict and is shown; `null` shows none. Motion: that of Read More alone. No WebGL2: a frosted panel.
## page
```ts
{
    slug: 'testimonial',
    group: 'components',
    title: 'Testimonial',
    name: 'GlassTestimonial',
    description: 'What somebody says about it, in the quotation marks of the page\'s language, with their picture, their name and the stars they gave.',
    verb: 'Vouch',
    signature: 'Side by side the cards are as tall as the tallest, and the names stand in one line at the foot.',
    hero: 'glass-testimonial-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Words of a customer on a landing page, a price page or a page about a product.',
          'A wall of them, or a row that runs by in a Marquee.',
          'One that matters most, large and over a picture.',
        ],
        avoid: [
          'A quotation inside an article: use Typography\'s Blockquote.',
          'Asking for a verdict: use Rating.',
          'A conversation: use Message.',
        ],
      },
      { type: 'install', item: 'testimonial' },
      {
        type: 'note',
        text: 'The picture and the stars stand on UI SDK\'s Avatar and Rating, so Testimonial needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'

<GlassTestimonial name="Ana Beridze" description="Bakery owner, Tbilisi" src="/people/ana.jpg" rating={5}>
  The oven went at six in the morning. We were open again by noon.
</GlassTestimonial>`,
      },
      {
        type: 'p',
        text: 'Leave the quotation marks out of your text: it has those of the page\'s language. Without a picture there are initials on a colour. In a grid each card fills its cell.',
      },
      {
        type: 'p',
        text: 'Many of them, or ones that move in a Marquee, take `variant="plate"`: it looks the same and draws no glass. With `lines` a long one is cut and has a button for the rest.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-testimonial-glass', title: 'Large, over a picture' },
      {
        type: 'p',
        text: 'Show only real words of real people, with their leave. `href` is the page they said it on: the name becomes a link to it.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'children', type: 'ReactNode', required: true, description: 'What is said: one paragraph, without quotation marks.' },
          { name: 'name', type: 'string', required: true, description: 'Who says it.' },
          { name: 'description', type: 'ReactNode', description: 'What they do, and where.' },
          { name: 'src', type: 'string', description: 'Their picture. Without one, their initials.' },
          { name: 'avatar', type: 'ReactNode', description: 'In place of the picture; `null` for none.' },
          { name: 'href', type: 'string', description: 'Where they said it: the name becomes a link.' },
          { name: 'rating', type: 'number | null', description: 'How many stars of five they gave.' },
          { name: 'ratingLabel', type: '(value, max) => string', description: 'What a screen reader says for them. By default "4 of 5 stars".' },
          { name: 'trailing', type: 'ReactNode', description: 'At the end of the line with the name, or under it where both have no room: a date, the mark of their firm.' },
          { name: 'lines', type: 'number', description: 'Cut after so many lines, with a button for the rest.' },
          { name: 'moreLabel', type: 'string', default: "'Read more'", description: 'What that button says.' },
          { name: 'lessLabel', type: 'string', default: "'Show less'", description: 'What it says once all of it shows.' },
          { name: 'size', type: "'md' | 'lg'", default: "'md'", description: 'The words at 15 or 20 px.' },
          { name: 'variant', type: "'plain' | 'plate' | 'glass'", default: "'plain'", description: 'On a panel, on a plate that draws no glass, or on a pane over a picture.' },
          { name: 'marks', type: 'boolean', default: 'true', description: 'The quotation marks.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its width, by default all of its place.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the root: `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a `figure`: a `blockquote`, and a caption that says whose words they are.',
          'The name is said once, and the picture beside it is passed over.',
          'The stars are one image with its words, "4 of 5 stars".',
          'A text that is cut is still read whole.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'testimonial', title: 'GlassTestimonial', description: 'Vouch: what somebody says about it, in the quotation marks of the page\'s language, with their picture, their name and the stars they gave.', entries: [liquid('glass-testimonial.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'testimonial', text: 'Testimonial: what somebody says about it, with their picture, their name and the stars they gave.' },
```
## task
Put three quotes of customers in a row on the price page, each with name, picture and stars.
## also
review|customer quote|social proof|recommendation
## skill
| Vouch | words of a customer | `GlassTestimonial` | `testimonial` |
## imports
| `GlassTestimonial` | `glass-testimonial` | `name`, `description`, `src`, `href`, `rating`, `trailing`, `lines`, `size`, `variant` |
## agents
- `glass-testimonial.tsx` (vouch): a figure in a GlassPanel, a GlassCard or a plate, all of it from parts of the kit. The marks are `open-quote` and `close-quote`: never write them into the text. The figure is `h-full` and its caption `mt-auto`, which keeps the names of a row in one line.
## index
export { GlassTestimonial, type GlassTestimonialProps } from './glass-testimonial'
## shared
Nothing changed.
## edges
- The value: no text, no name; stars none, 0, half, `NaN`.
- Data: sixty of them, a word that is too long, one that is cut and becomes short.
- In a form: does not apply.
- Pointer, keyboard: the link and the button are the kit's own.
- Open and close: the rest of a text, by a press.
- Where it stands: by machine in nine places; three in a row, in a Marquee, 320 px, and from 160 to 340 px with a date.
- Glass and theme: the three grounds in light and dark over a colour; sixty plates have no canvas.
- Motion: that of Read More.
- React and the server: by machine; `ref` on all three grounds.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: nothing.
