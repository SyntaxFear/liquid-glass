---
slug: pricing-table
title: Pricing Table
name: GlassPricingTable
file: glass-pricing-table.tsx
kind: content
after: ticket
sdk: Tabs
---
## decided
Plans side by side with a price by the period and a button to take one. Choice Card chooses one of several in a form; Table has figures and no plans; Product Card is one thing for sale.

| Piece | Part |
| --- | --- |
| the switch of periods | `GlassTabs`, `lg` |
| a price, the old one, how it rolls | `GlassPrice` of `glass-money.tsx`, Product Card's |
| the button that waits and answers | `GlassAskButton`, Product Card's; with an `href` `GlassSoftButton asChild` |
| a plan | `PLATE`, corners of 28 as Product Card's; `variant="glass"` a `GlassCard {...SURFACE_CARD}` |
| the blue edge | Choice Card's 2 px in #0088ff |
| the comparison | `GlassTable stickyColumn` |

Glass on glass: none. Plain has one canvas for the switch and one for the table; on glass, buttons are soft.
Open, and decided: it does no sums (12 a month or 144 a year is yours to write, with its `unit`). One plan is asked for at a time, and the period cannot be changed by hand meanwhile. `currentPlan` without `currentPeriod` holds for every period. The rows of the grid are shared (`subgrid`), so prices and buttons stand in one line. A highlighted plan is not moved to the front on a phone: the order is yours.
## page
```ts
{
    slug: 'pricing-table',
    group: 'components',
    title: 'Pricing Table',
    name: 'GlassPricingTable',
    description: 'What a thing costs in its two or three sizes, side by side, by the month or by the year.',
    verb: 'Price',
    signature: 'The prices roll to another period, and one button at a time is asked.',
    hero: 'glass-pricing-table-basic',
    blocks: [
      {
        type: 'when',
        use: ['The plans of an app, a club or a paper, with a button to take one.', 'Changing the plan somebody has.'],
        avoid: ['One of several in a form that is sent later: use Choice Card.', 'A thing in a shop: use Product Card.', 'Figures in rows and columns: use Table.'],
      },
      { type: 'install', item: 'pricing-table' },
      {
        type: 'note',
        text: 'The switch is UI SDK\'s, so Pricing Table needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'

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
/>`,
      },
      {
        type: 'p',
        text: 'Return a Promise from `onChoose` and the button waits for it: it says so, then that it is done, or that it did not work where the Promise fails or gives `false`. Until then no other plan can be taken, and the period stays.',
      },
      {
        type: 'p',
        text: 'A price is one number, or one for each period by its `value`. It does no sums: write what is to be read, and what it is for in `unit`. With `price: null` a `priceLabel` of yours stands there, "Let\'s talk", and with an `href` the button is a link.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-pricing-table-compare', title: 'Line by line' },
      {
        type: 'p',
        text: 'With `compare` there is a table under the plans: words or numbers, `true` for a check and `false` for a dash. A line without `values` is a heading. The first column stays where the table scrolls sideways. `currentPlan` is the one somebody has.',
      },
      { type: 'demo', id: 'glass-pricing-table-glass', title: 'Over a picture' },
      {
        type: 'p',
        text: 'With `variant="glass"` each plan is a card of glass. Leave it plain on a page: glass shows what lies behind it, and there it has nothing to show.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'plans', type: 'GlassPricingPlan[]', description: 'The plans, in their order. What each takes is under `GlassPricingPlan` below.' },
          { name: 'periods', type: 'GlassPricingPeriod[]', description: 'How it can be paid: `value`, `label` and the `unit` under each price. With two or more there is a switch.' },
          { name: 'period', type: 'string', description: 'The period that is shown (controlled).' },
          { name: 'defaultPeriod', type: 'string', description: 'The one at first. Default: the first.' },
          { name: 'onPeriodChange', type: '(period: string) => void', description: 'Runs when another is chosen.' },
          { name: 'onChoose', type: '(plan: string, period: string | undefined) => unknown', description: 'Runs when a plan is taken. Return a Promise and the button waits for it. Without it only a plan with an `href` has a button.' },
          { name: 'currentPlan', type: 'string', description: 'The plan somebody has: its button says so and cannot be pressed.' },
          { name: 'currentPeriod', type: 'string', description: 'The period they pay it by: the same plan can then be taken for another.' },
          { name: 'compare', type: 'GlassPricingRow[]', description: 'What the plans have, line by line (`label`, and `values` by plan), in a table under them.' },
          { name: 'currency', type: 'string', default: "'USD'", description: 'The currency, by its code of three letters.' },
          { name: 'format', type: 'Intl.NumberFormatOptions', description: 'How a price is written. By default a whole number has nothing behind it.' },
          { name: 'locale', type: 'string', description: 'The language of the numbers. Default: the page\'s.' },
          { name: 'variant', type: "'plain' | 'glass'", default: "'plain'", description: '`plain` is plates. `glass` is cards of glass, over a picture.' },
          { name: 'labels', type: 'Partial<GlassPricingLabels>', description: 'Its words, for another language: `choose`, `pending`, `success`, `error`, `current`, `period`, `compare`, `feature`, `included`, `notIncluded`, `originalPrice`, `empty`.' },
          { name: 'className', type: 'string', description: 'On all of it: its width (that of its place by default).' },
          { name: 'GlassPricingPlan value', type: 'string', description: 'What `onChoose` is told.' },
          { name: 'GlassPricingPlan title', type: 'ReactNode', description: 'What it is called.' },
          { name: 'GlassPricingPlan description', type: 'ReactNode', description: 'A quieter line under it: who it is for.' },
          { name: 'GlassPricingPlan price', type: 'number | null | Record<string, number | null>', description: 'What it costs, in whole units of the currency, or one for each period. `null`: `priceLabel` stands there.' },
          { name: 'GlassPricingPlan originalPrice', type: 'number | null | Record<string, number | null>', description: 'What it cost before, struck through. Shown only where it is more.' },
          { name: 'GlassPricingPlan priceLabel', type: 'ReactNode', description: 'What stands there without a number.' },
          { name: 'GlassPricingPlan unit', type: 'ReactNode', description: 'Under its price, in place of the period\'s.' },
          { name: 'GlassPricingPlan features', type: '(string | GlassPricingFeature)[]', description: 'What is in it: words, or `{ label, included: false }` for what is not.' },
          { name: 'GlassPricingPlan featuresTitle', type: 'ReactNode', description: 'A line over those: "Everything in Solo, and".' },
          { name: 'GlassPricingPlan badge', type: 'ReactNode', description: 'A short word beside its name.' },
          { name: 'GlassPricingPlan highlighted', type: 'boolean', default: 'false', description: 'The one that is meant: a blue edge, and the one blue button. With none, all buttons are blue.' },
          { name: 'GlassPricingPlan actionLabel', type: 'string', description: 'What its button says.' },
          { name: 'GlassPricingPlan href', type: 'string | Record<string, string>', description: 'Its button is a link there, and `onChoose` is not asked.' },
          { name: 'GlassPricingPlan disabled', type: 'boolean', default: 'false', description: 'It cannot be taken now.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A list of articles, each with the name of its plan. Its button is read with that name: "Choose Team".',
          'The switch is one stop for Tab; the arrow keys change the period. The button keeps the focus while it waits, and what came of it is announced.',
          'What a plan does not have is said as "Not included", and the table reads its checks and dashes as words.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'pricing-table', title: 'GlassPricingTable', description: 'Price: plans side by side with a price by the month or the year, a button that waits for its answer, and a table that compares them.', entries: [liquid('glass-pricing-table.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'pricing-table', text: 'Pricing Table: plans side by side, with prices that roll from the month to the year and a table that compares them.' },
```
## task
Show the plans of an app side by side: a price by the month or the year, what is in each, and a button to take one.
## also
pricing|plans|subscription|tiers|price list|monthly yearly toggle|compare plans|billing plans
## skill
| Price | plans side by side with their prices | `GlassPricingTable` | `pricing-table` |
## imports
| `GlassPricingTable` | `glass-pricing-table` | `plans`, `periods`, `onChoose`, `currentPlan`, `compare`, `currency`, `variant`, `labels` |
## agents
- `glass-pricing-table.tsx` (price): GlassTabs over plates (or GlassCards) with `glass-money.tsx`'s prices and GlassAskButton, Product Card's parts. Each `li` and the card in it take the rows of the one grid (`subgrid`, `span` counts them), so prices, buttons and lists begin in one line; `gap-3` of the grid is therefore also the gap in a card, and a card must never be a size container, or it would lose the rows. `asking` holds the plan and period that is asked for: everything else is off until the Promise has settled, also when the period is changed from outside. In the table no words are out of sight (`sr-only`): they would make the page as wide as the table, so checks and dashes are pictures with a name; and a heading is two cells, because a first cell over all columns has its frost past the end.
## index
export { GlassPricingTable, type GlassPricingTableProps, type GlassPricingPlan, type GlassPricingPeriod, type GlassPricingFeature, type GlassPricingRow, type GlassPricingLabels, type GlassPerPeriod } from './glass-pricing-table'
## shared
None. (`glass-money.tsx` and `glass-ask-button.tsx` came with Product Card.)
## edges
- The value: controlled and not, a period there is none of, changed from outside while a plan is asked for, your own plan for one period or all.
- Data: no plans, one, 40; no price, `NaN`, a price missing for a period, an old price that is lower, a plan named `toString`; long words, Rp 124.900.000, another currency and language.
- The answer: twice pressed, late, for the period before, `false`, a second plan meanwhile; no form is sent.
- Where it stands: the places and looks of `edges.cjs`, 320 px, right to left, in a dialog; prices, buttons and lists in one line each time; the table scrolls and the page does not.
- Glass and theme: light, dark, dark glass on a light page, no WebGL2; looked at.
- Motion: the prices roll as Product Card's do; reduced motion.
- Keyboard: Tabs' and the buttons' own.
- Open and close: does not apply.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes, edges and shoot: ALL PASS, pictures looked at.
Failed first and then repaired: hidden words in the table made the page as wide as it; a heading over all columns made a table scroll that had room; the word beside the name was too faint on dark.
Broken on purpose, and caught: a second plan while one is asked for, the rows of the grid, a period there is none of.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader.
