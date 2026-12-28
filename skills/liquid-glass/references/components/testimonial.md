<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTestimonial

> What somebody says about it, in the quotation marks of the page's language, with their picture, their name and the stars they gave.

```tsx
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'

// Three in a row, each as tall as the tallest, with the names in one line at the foot. A long one is cut, and has
// a button for the rest.
export default function Demo() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-4">
      <GlassTestimonial name="Ana Beridze" description="Bakery owner, Tbilisi" rating={5}>
        The oven went at six in the morning. We were open again by noon.
      </GlassTestimonial>
      <GlassTestimonial name="Mateo Silva" description="Bike tours, Oaxaca" rating={5} lines={4}>
        I changed the date twice and never had to call anyone. The second time was half past eleven at night, from a bus
        with one bar of signal, and the new booking was in my mail before the next stop. My guests never noticed that
        anything had moved.
      </GlassTestimonial>
      <GlassTestimonial name="Hana Mori" description="Night porter, Kyoto" rating={4}>
        It says what it will cost, and then it costs that.
      </GlassTestimonial>
    </div>
  )
}
```

**Use it for**

- Words of a customer on a landing page, a price page or a page about a product.
- A wall of them, or a row that runs by in a Marquee.
- One that matters most, large and over a picture.

**Not for**

- A quotation inside an article: use Typography's Blockquote.
- Asking for a verdict: use Rating.
- A conversation: use Message.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/testimonial.json
```

> The picture and the stars stand on UI SDK's Avatar and Rating, so Testimonial needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'

<GlassTestimonial name="Ana Beridze" description="Bakery owner, Tbilisi" src="/people/ana.jpg" rating={5}>
  The oven went at six in the morning. We were open again by noon.
</GlassTestimonial>
```

Leave the quotation marks out of your text: it has those of the page's language. Without a picture there are initials on a colour. In a grid each card fills its cell.

Many of them, or ones that move in a Marquee, take `variant="plate"`: it looks the same and draws no glass. With `lines` a long one is cut and has a button for the rest.

## Examples

### Large, over a picture

```tsx
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'

// The one that matters, large and over a picture. The name is a link to the page on which they said it.
export default function Demo() {
  return (
    <div className="relative flex min-h-80 w-full max-w-2xl items-end overflow-hidden rounded-[28px] bg-[#7dd3fc] p-3 pt-20">
      <div aria-hidden className="absolute top-8 right-20 size-20 rounded-full bg-[#fde68a]" />
      <div aria-hidden className="absolute -bottom-44 -left-10 size-96 rounded-full bg-[#0f766e]" />
      <div aria-hidden className="absolute -right-16 -bottom-56 size-[28rem] rounded-full bg-[#134e4a]" />
      <GlassTestimonial size="lg" variant="glass" name="Kwame Boateng" description="Mountain guide, Accra" href="#kwame" trailing="May 2026" className="relative">
        My mother booked the whole trip herself. She is eighty-one, and she asked me why I still use the telephone.
      </GlassTestimonial>
    </div>
  )
}
```

Show only real words of real people, with their leave. `href` is the page they said it on: the name becomes a link to it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | What is said: one paragraph, without quotation marks. |
| `name` | `string` | — | Who says it. |
| `description` | `ReactNode` | — | What they do, and where. |
| `src` | `string` | — | Their picture. Without one, their initials. |
| `avatar` | `ReactNode` | — | In place of the picture; `null` for none. |
| `href` | `string` | — | Where they said it: the name becomes a link. |
| `rating` | `number \| null` | — | How many stars of five they gave. |
| `ratingLabel` | `(value, max) => string` | — | What a screen reader says for them. By default "4 of 5 stars". |
| `trailing` | `ReactNode` | — | At the end of the line with the name, or under it where both have no room: a date, the mark of their firm. |
| `lines` | `number` | — | Cut after so many lines, with a button for the rest. |
| `moreLabel` | `string` | `'Read more'` | What that button says. |
| `lessLabel` | `string` | `'Show less'` | What it says once all of it shows. |
| `size` | `'md' \| 'lg'` | `'md'` | The words at 15 or 20 px. |
| `variant` | `'plain' \| 'plate' \| 'glass'` | `'plain'` | On a panel, on a plate that draws no glass, or on a pane over a picture. |
| `marks` | `boolean` | `true` | The quotation marks. |
| `className` | `string` | — | On the whole of it: its width, by default all of its place. |
| `…` | `div props` | — | Every other native prop goes to the root: `id`, `data-*`… |

## Accessibility

- It is a `figure`: a `blockquote`, and a caption that says whose words they are.
- The name is said once, and the picture beside it is passed over.
- The stars are one image with its words, "4 of 5 stars".
- A text that is cut is still read whole.

Source: https://liquidglasskit.vercel.app/docs/testimonial
