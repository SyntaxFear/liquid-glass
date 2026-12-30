<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassPricingTable

> What a thing costs in its two or three sizes, side by side, by the month or by the year.

```tsx
'use client'

import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

const periods = [
  { value: 'month', label: 'Monthly', unit: 'a month' },
  { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' },
]

const plans = [
  {
    value: 'solo',
    title: 'Solo',
    description: 'For one person and their notes.',
    price: 0,
    unit: 'for good',
    features: ['1 seat', '3 notebooks', { label: 'Shared pages', included: false }],
  },
  {
    value: 'team',
    title: 'Team',
    description: 'For people who write together.',
    price: { month: 15, year: 12 },
    originalPrice: { year: 15 },
    highlighted: true,
    badge: 'Most taken',
    features: ['10 seats', 'As many notebooks as you like', 'Shared pages'],
  },
  {
    value: 'studio',
    title: 'Studio',
    description: 'For a whole company.',
    price: { month: 45, year: 36 },
    originalPrice: { year: 45 },
    features: ['50 seats', 'Everything in Team', 'Your own address'],
  },
]

// Choose another period and the prices roll to it. The button waits for the Promise it is given,
// and no other plan can be taken until it has its answer.
export default function Demo() {
  return <GlassPricingTable plans={plans} periods={periods} defaultPeriod="month" onChoose={() => wait(1200)} className="max-w-3xl" />
}
```

**Use it for**

- The plans of an app, a club or a paper, with a button to take one.
- Changing the plan somebody has.

**Not for**

- One of several in a form that is sent later: use Choice Card.
- A thing in a shop: use Product Card.
- Figures in rows and columns: use Table.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/pricing-table.json
```

> The switch is UI SDK's, so Pricing Table needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'

<GlassPricingTable
  periods={[
    { value: 'month', label: 'Monthly', unit: 'a month' },
    { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' },
  ]}
  plans={[
    { value: 'solo', title: 'Solo', price: 0, unit: 'for good', features: ['1 seat'] },
    { value: 'team', title: 'Team', price: { month: 15, year: 12 }, highlighted: true, features: ['10 seats', 'Shared pages'] },
  ]}
  onChoose={(plan, period) => startCheckout(plan, period)}
/>
```

Return a Promise from `onChoose` and the button waits for it: it says so, then that it is done, or that it did not work where the Promise fails or gives `false`. Where somebody thought better of it, as in a question you ask first, throw `new DOMException('', 'AbortError')` in it, and the button says nothing. Until then no other plan can be taken, and the period stays.

A price is one number, or one for each period by its `value`. It does no sums: write what is to be read, and what it is for in `unit`. With `price: null` a `priceLabel` of yours stands there, "Let's talk", and with an `href` the button is a link.

## Examples

### Line by line

```tsx
'use client'

import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'

const plans = [
  { value: 'hobby', title: 'Hobby', price: 4, unit: 'a month' },
  { value: 'shop', title: 'Shop', price: 19, unit: 'a month', highlighted: true },
  { value: 'chain', title: 'Chain', price: null, priceLabel: "Let's talk", href: '#contact', actionLabel: 'Write to us' },
]

const compare = [
  { label: 'Products', values: { hobby: 25, shop: '1,000', chain: 'No limit' } },
  { label: 'Shops', values: { hobby: 1, shop: 3, chain: 'No limit' } },
  { label: 'Selling' },
  { label: 'Coupons', values: { hobby: false, shop: true, chain: true } },
  { label: 'Your own receipts', values: { hobby: false, shop: true, chain: true } },
  { label: 'A till for each shop', values: { hobby: false, shop: false, chain: true } },
]

// What each plan has, line by line, in a GlassTable under them. `currentPlan` is the one somebody has.
export default function Demo() {
  return <GlassPricingTable plans={plans} compare={compare} currentPlan="hobby" onChoose={() => {}} className="max-w-3xl" />
}
```

With `compare` there is a table under the plans: words or numbers, `true` for a check and `false` for a dash. A line without `values` is a heading. The first column stays where the table scrolls sideways. `currentPlan` is the one somebody has.

### Over a picture

```tsx
'use client'

import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'

const plans = [
  { value: 'day', title: 'Day pass', description: 'The wall and the showers.', price: 14, unit: 'a day', features: ['Shoes to borrow', 'Open until ten'] },
  { value: 'member', title: 'Member', description: 'Come as often as you like.', price: 49, unit: 'a month', highlighted: true, features: ['Shoes to borrow', 'A locker of your own', 'Two friends a month'] },
]

// Over a picture of yours each plan is a card of glass.
export default function Demo() {
  return (
    <div className="relative flex w-full max-w-2xl justify-center overflow-clip rounded-[20px] bg-[#2b7a99] px-4 py-8">
      <span aria-hidden className="absolute -start-12 top-6 size-60 rounded-full bg-[#f2c14e]" />
      <span aria-hidden className="absolute -end-10 -bottom-14 size-64 rounded-full bg-[#e4573d]" />
      <span aria-hidden className="absolute start-1/2 -top-12 size-40 rounded-full bg-[#5b3f86]" />
      <GlassPricingTable variant="glass" plans={plans} onChoose={() => {}} className="relative max-w-lg" />
    </div>
  )
}
```

With `variant="glass"` each plan is a card of glass. Leave it plain on a page: glass shows what lies behind it, and there it has nothing to show.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `plans` | `GlassPricingPlan[]` | — | The plans, in their order. What each takes is under `GlassPricingPlan` below. |
| `periods` | `GlassPricingPeriod[]` | — | How it can be paid: `value`, `label` and the `unit` under each price. With two or more there is a switch. |
| `period` | `string` | — | The period that is shown (controlled). |
| `defaultPeriod` | `string` | — | The one at first. Default: the first. |
| `onPeriodChange` | `(period: string) => void` | — | Runs when another is chosen. |
| `onChoose` | `(plan: string, period: string \| undefined) => unknown` | — | Runs when a plan is taken. Return a Promise and the button waits for it. Without it only a plan with an `href` has a button. |
| `currentPlan` | `string` | — | The plan somebody has: its button says so and cannot be pressed. |
| `currentPeriod` | `string` | — | The period they pay it by: the same plan can then be taken for another. |
| `compare` | `GlassPricingRow[]` | — | What the plans have, line by line (`label`, and `values` by plan), in a table under them. |
| `currency` | `string` | `'USD'` | The currency, by its code of three letters. |
| `format` | `Intl.NumberFormatOptions` | — | How a price is written. By default a whole number has nothing behind it. |
| `locale` | `string` | — | The language of the numbers. Default: the page's. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | `plain` is plates. `glass` is cards of glass, over a picture. |
| `labels` | `Partial<GlassPricingLabels>` | — | Its words, for another language: `choose`, `pending`, `success`, `error`, `current`, `period`, `compare`, `feature`, `included`, `notIncluded`, `originalPrice`, `empty`. |
| `className` | `string` | — | On all of it: its width (that of its place by default). |
| `GlassPricingPlan value` | `string` | — | What `onChoose` is told. |
| `GlassPricingPlan title` | `ReactNode` | — | What it is called. |
| `GlassPricingPlan description` | `ReactNode` | — | A quieter line under it: who it is for. |
| `GlassPricingPlan price` | `number \| null \| Record<string, number \| null>` | — | What it costs, in whole units of the currency, or one for each period. `null`: `priceLabel` stands there. |
| `GlassPricingPlan originalPrice` | `number \| null \| Record<string, number \| null>` | — | What it cost before, struck through. Shown only where it is more. |
| `GlassPricingPlan priceLabel` | `ReactNode` | — | What stands there without a number. |
| `GlassPricingPlan unit` | `ReactNode` | — | Under its price, in place of the period's. |
| `GlassPricingPlan features` | `(string \| GlassPricingFeature)[]` | — | What is in it: words, or `{ label, included: false }` for what is not. |
| `GlassPricingPlan featuresTitle` | `ReactNode` | — | A line over those: "Everything in Solo, and". |
| `GlassPricingPlan badge` | `ReactNode` | — | A short word beside its name. |
| `GlassPricingPlan highlighted` | `boolean` | `false` | The one that is meant: a blue edge, and the one blue button. With none, all buttons are blue. |
| `GlassPricingPlan actionLabel` | `string` | — | What its button says. |
| `GlassPricingPlan href` | `string \| Record<string, string>` | — | Its button is a link there, and `onChoose` is not asked. |
| `GlassPricingPlan disabled` | `boolean` | `false` | It cannot be taken now. |

## Accessibility

- A list of articles, each with the name of its plan. Its button is read with that name: "Choose Team".
- The switch is one stop for Tab; the arrow keys change the period. The button keeps the focus while it waits, and what came of it is announced.
- What a plan does not have is said as "Not included", and the table reads its checks and dashes as words.

Source: https://liquidglasskit.vercel.app/docs/pricing-table
