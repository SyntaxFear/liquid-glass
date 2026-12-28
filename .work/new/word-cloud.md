---
slug: word-cloud
title: Word Cloud
name: GlassWordCloud
file: glass-word-cloud.tsx
kind: lists
after: gantt-chart
sdk: none
---
## decided
Many words at one glance, and which of them count. A Bar Chart is truer for ten names; for thirty answers of guests nobody reads bars.

| Piece | Part |
| --- | --- |
| the way of reading, the glass over a word and its pane | Chart (`useReading`, `ReadingGlass`, `RIM`, `Value`), `useRide` keeps it on a word that goes |
| new places and sizes | Chart's `useMoves` |
| numbers in words, the table, the empty state | Chart's `useNumbers` and `Sheet`, `GlassEmptyState` |
| colours of the words | the kit's `TONE` for words, which are strong enough for small ones; Chart's inks are for marks |

Glass: over the word that is read, and its pane. The words are plain text.
Open, and decided: all lie level. A word is as tall as the root of its number, so the room it takes is its number; none is under 12 px. The same words are always in the same places: nothing is thrown. Without a `tone` a word has the colour of the text, for colour in a cloud says nothing by itself. Where there are more than have room the least are left out of the drawing, before the largest gets so small that all are alike. A word is read and not pressed.
## page
```ts
{
    slug: 'word-cloud',
    group: 'components',
    title: 'Word Cloud',
    name: 'GlassWordCloud',
    description: 'Words, each as large as it is often said, close around the largest. Clear glass lies over the one you read.',
    verb: 'Echo',
    signature: 'Give it other words, and those that stay go to their new places and sizes, with the glass on them.',
    hero: 'glass-word-cloud-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'What many people wrote in their own words: answers, reviews, a guest book.',
          'A first look at a text: which words come again.',
        ],
        avoid: [
          'Numbers to compare: use Bar Chart.',
          'Words to press, to filter by them: use Chip or Filters.',
        ],
      },
      { type: 'install', item: 'word-cloud' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

<GlassWordCloud
  aria-label="What guests wrote"
  data={[
    { label: 'quiet', value: 64 },
    { label: 'breakfast', value: 41, tone: 'orange' },
    { label: 'garden', value: 27, tone: 'green' },
  ]}
/>`,
      },
      {
        type: 'p',
        text: 'Count the words yourself, and leave out the small ones ("and", "the"). A word that was said four times as often is twice as tall. Where there are more words than have room, those that count least are only in the table a screen reader has. Needs UI SDK\'s packages (`@ui-sdk/core` and `@ui-sdk/react`).',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-word-cloud-seasons', title: 'Other words' },
      {
        type: 'p',
        text: 'With other `data` a word with the same `label` is the same word: it goes to where it stands now. What is new fades in.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'data', type: 'GlassWord[]', description: 'The words, in any order: `label`, `value` (how often), and a `tone` for a kind of word. What is nothing, or less, is not drawn.' },
          { name: 'height', type: 'number', default: '280', description: 'How tall it is, in px. The words are as large as this and the width let them be.' },
          { name: 'format', type: 'Intl.NumberFormatOptions | (value: number) => string', description: 'How the numbers are written.' },
          { name: 'locale', type: 'string', default: '<html lang>', description: 'The language of the numbers.' },
          { name: 'active', type: 'number | null', description: 'The word that is read, by its place in `data`. `defaultActive` for the first one, `onActiveChange` to know.' },
          { name: 'wordLabel', type: 'string', default: "'Word'", description: 'Over the words, in the table a screen reader has.' },
          { name: 'valueLabel', type: 'string', default: "'Value'", description: 'Over the numbers there.' },
          { name: 'empty', type: 'ReactNode', default: "'Nothing here'", description: 'What is said when there are no words.' },
          { name: 'className', type: 'string', description: 'On the whole: its width.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is one stop for Tab. The arrow keys go from the word that counts most to the least, Home and End to the first and the last, and each is read out with its number. Give it an `aria-label`.',
          'A table of all the words is there for screen readers, also of those that had no room.',
          'No word is smaller than 12 px, and all of them lie level.',
          'With reduced motion the words are at their new places at once. Without WebGL2 the glass is a plain ring.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'word-cloud', title: 'GlassWordCloud', description: 'Echo: words, each as large as it is often said, read with clear glass. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-word-cloud.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'word-cloud', text: 'Word Cloud: words, each as large as it is often said, always in the same places for the same words.' },
```
## task
Show the words our guests use most in their reviews as a word cloud, with food in orange.
## also
tag cloud|wordle|text cloud|most used words
## skill
| Echo | which words are said most | `GlassWordCloud` | `word-cloud` |
## imports
| `GlassWordCloud` | `glass-word-cloud` | `data` (`label`, `value`, `tone`), `height`, `format` |
## agents
- `glass-word-cloud.tsx` (echo): `lay` puts the words on squares of `STEP` px, from the middle outwards, with no chance in it: the same words always stand in the same places. The size of the largest goes down by `SMALLER` until all have room, but not under `SIZE.largest`; from there on the least are left out. Words are measured at 600, the weight they have. A word is moved and scaled by one `transform`, and its glass rides on it (`useRide`).
## index
export { GlassWordCloud, type GlassWord, type GlassWordCloudProps } from './glass-word-cloud'
## shared
none of its own; it uses `useRide` in `glass-chart.tsx`, which came with Flow Diagram.
## edges
- The value: refused, given from outside, one that is not there, words written anew in every render: tested.
- A phrase nearly as wide as the cloud, at 330, 360 and 640 px: its pane goes under it: tested.
- Data: none, one, all the same, nothing, less than nothing, no number, no words, the same word twice, `__proto__`, 1e300 beside 1e-300, a word wider than its place, a sentence, 80 and 420 words, a tone that is none, Arabic, Thai, Japanese, an emoji, others while one is read: tested, each for none on another and none past the edge.
- In a form: does not apply.
- Pointer and finger: mouse, tap, beside the words: tested. The rest is Chart's.
- Keyboard and screen reader: every key, Escape, what is said, the table: tested.
- Open and close: the glass alone.
- Where it stands: `edges.cjs`; 390 and 320 px, right to left; a height of 40 and of nothing: tested.
- Glass and theme: light, dark, no WebGL2: pictures.
- Motion: a word and its glass together in every frame; at once with reduced motion.
- React and the server: `edges.cjs`. Before a script there is the empty room, as with every chart.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for dialog-lab. scenes, edges and shoot of both demos: ALL PASS, pictures looked at.
Seven breaks put in on purpose, all seen: a size by the number itself, words on words, giving up when crowded, all alike in a crowd, glass that does not ride, words without a name, a word that does not grow on its way.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
