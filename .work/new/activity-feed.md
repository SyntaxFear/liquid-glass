---
slug: activity-feed
title: Activity Feed
name: GlassActivityFeed
file: glass-activity-feed.tsx
kind: lists
after: timeline
sdk: Collapsible
---
## decided
Read, not pressed: it stands in the colours of the text around it, like Timeline. Timeline is the way of one thing, with a line; this is what many people do, in sentences. What it alone does: it tells the same thing done by many once, and it lets what is new wait.

| Piece | Part |
| --- | --- |
| who | `GlassAvatar`, its `badge` for the kind of thing |
| when | `GlassAgo`, days and hours in Timeline's own words |
| the others | `GlassCollapsible` |
| what is new | `GlassButton` `sm`: it floats over what is read, so it is glass |
| Load more | `GlassLoadMore`, Comment Thread's |

Left open and decided: what belongs together is the app's to say (`group`), and only entries next to each other are joined, so that the order stays true. The names are joined as the language does it (Intl.ListFormat); `action` may be a function for a sentence that goes another way. What waits has no height and moves nothing. No filter and no pressing of a whole row: the links in the sentence are what one goes to.
## page
```ts
{
    slug: 'activity-feed',
    group: 'components',
    title: 'Activity Feed',
    name: 'GlassActivityFeed',
    description: 'Who did what, the newest first, under the days it was on. The same thing done by many is told once, and what arrives while one reads can wait behind a button.',
    verb: 'Recap',
    signature: 'Five people like one plan: one line, with the others behind a number.',
    hero: 'glass-activity-feed-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'What people do in a project, a team or a shared folder.',
          'Things keep arriving while somebody reads.',
        ],
        avoid: [
          'The steps of one thing, an order or a plan: use Timeline.',
          'People who answer each other: use Comment Thread.',
          'Rows that are sorted and compared: use Data Table.',
        ],
      },
      { type: 'install', item: 'activity-feed' },
      {
        type: 'note',
        text: 'The unfolding and the tooltip come from UI SDK, so Activity Feed needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'

<GlassActivityFeed
  aria-label="Activity"
  items={[
    {
      id: '2',
      people: [{ name: 'Yuki Ono', src: '/people/yuki.jpg', href: '/people/yuki' }],
      action: <>moved <a href="/boats">Boat list</a> to Done</>,
      time: '2026-12-24T08:02',
    },
    { id: '1', people: [{ name: 'Ana Beridze' }], action: 'liked Harbour plan', group: 'like harbour', time: '2026-12-24T07:40' },
  ]}
/>`,
      },
      {
        type: 'p',
        text: 'Give the entries with the newest first. `time` is an ISO string, milliseconds or a Date. Days and hours are said in the language of the page, and the whole date is in a tooltip.',
      },
      {
        type: 'p',
        text: 'Entries next to each other with the same `group` are told as one, in the words of the newest, with everybody who did it. Up to three are named; of more, two are, and the others are a number that unfolds them all.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-activity-feed-hold', title: 'What is new waits' },
      {
        type: 'p',
        text: 'With `hold` what arrives on top does not push away what one is reading. A button says how many there are, stays in sight while the page scrolls, and brings them. Older ones that `onLoadMore` adds at the end are simply there. `groupByDay={false}` leaves out the days, and each entry says how long ago it was.',
      },
      h('Languages'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `<GlassActivityFeed
  labels={{ fresh: (n) => \`\${n} neu\`, others: (n) => \`\${n} weitere\`, unread: 'Neu', empty: 'Noch nichts passiert.', loadMore: 'Mehr laden' }}
  items={items.map((item) => ({ ...item, action: ({ who, count }) => <>{who} haben {count} Fotos hinzugefügt</> }))}
/>`,
      },
      {
        type: 'p',
        text: 'Where a sentence does not begin with the names, `action` is a function: it gets them as `who`, joined as the language does it, and in how many entries it was done as `count`.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'items', type: 'GlassActivityEntry[]', description: 'The entries, newest first. Of each: `id`, `people` (`name`, `src`, `href`) and `action`; `time`, `icon` and its `tone`, `body` (more, under the sentence), `unread` (a blue dot), `group`.' },
          { name: 'hold', type: 'boolean', default: 'false', description: 'What arrives on top waits behind a button that counts it.' },
          { name: 'groupByDay', type: 'boolean', default: 'true', description: 'The entries stand under their days, and say the hour.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Text of 13, 15 or 17 px beside pictures of 24, 32 or 40.' },
          { name: 'onLoadMore', type: '() => unknown', description: 'Puts a button under the entries that asks for more. A Promise is waited for. Leave it out when there is no more.' },
          { name: 'labels', type: 'Partial<GlassActivityLabels>', description: 'The words it brings itself: `fresh`, `others`, `unread`, `empty`, `loadMore`.' },
          { name: 'locale', type: 'string', description: 'The language of the times and of the names\' list. Default the page\'s (`<html lang>`).' },
          { name: 'className', type: 'string', description: 'Its width and margins. By default it is as wide as what it stands in.' },
          { name: '…', type: 'section props', description: 'Every other native prop goes to the `<section>`: `aria-label`, `id`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A list for each day, named by it; each entry is an `<article>` named by its sentence.',
          'That something new waits is announced. Pressing the button takes the focus to the newest entry.',
          'The number of others is a button that says whether they are unfolded.',
          'An unread entry says New, not only by its dot.',
          'With reduced motion the others are there and gone at once; without WebGL2 the button is a plain frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'activity-feed',
    title: 'GlassActivityFeed',
    description: 'Recap: who did what, newest first, under the days it was on. The same thing done by many is told once, with the others behind a number, and what arrives can wait behind a button. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-activity-feed.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'activity-feed', text: 'Activity Feed: who did what, under the days it was on. The same thing done by many is told once, and what is new waits behind a button while you read.' },
```
## task
Show my team what happened in the project, newest first, without moving what they are reading.
## also
activity log|audit log|news feed|recent activity|event feed|changelog feed
## skill
| Recap | Who did what, by day, with many doing the same told once | `GlassActivityFeed` | `activity-feed` |
## imports
| `GlassActivityFeed` | `glass-activity-feed` | `items` (`{ id, people: [{ name, src, href }], action, time, icon, tone, body, unread, group }`), `hold`, `groupByDay`, `size`, `onLoadMore`, `labels` |
## agents
- `glass-activity-feed.tsx` (recap): entries in the colours of the text around them. `tell` joins neighbours of one `group`; the key is the oldest of them, so that one more on top leaves it unfolded. `known` is what has been shown: with `hold`, what stands before the first known entry waits; it has no height, so nothing moves. Days and hours are `glass-ago.tsx`'s.
## index
export { GlassActivityFeed, type GlassActivityEntry, type GlassActivityFeedProps, type GlassActivityFeedSize, type GlassActivityLabels, type GlassActivityPerson } from './glass-activity-feed'
## shared
- `glass-ago.tsx` (this branch's, see Comment Thread) has one more prop, `hour`: the hour alone, under a heading that says the day.
## edges
- Data: none, eighty, nobody, one person twice, three and four people, the longest names, ids with spaces, an entry without a time, a day alone, a time that is none, a day that comes twice.
- Told as one: the names, the number, the hour, unread by one of them, one more on top while it is unfolded.
- Waiting: several arrivals, brought, the newest deleted, taken back unseen, another list altogether, the first of an empty list, older ones at the end.
- Pointer, finger, keyboard; another language; right to left, 320 px, themes, no WebGL2, reduced motion, StrictMode: by machine.
- The server: ten scenes, server against browser.
## results
check: PASS (on the joined files). props: PASS. consistent: CONSISTENT. tsc: the known errors of dialog-lab. hooks: PASS. shoot: both demos, 8 of 8. edges: ALL PASS. scenes: ALL PASS; four things taken out one at a time, each failed its own case.
Not tried: Safari, Firefox, a real phone, a screen reader.
