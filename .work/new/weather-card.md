---
slug: weather-card
title: Weather Card
name: GlassWeatherCard
file: glass-weather-card.tsx
kind: content
after: card
sdk: Scroll Area
---
## decided
The weather of one place, read at a glance: now, the hours, the days.

| Piece | Part |
| --- | --- |
| what it rests on | `GlassPanel`; `variant="glass"` a `GlassCard`, as Choice Card |
| the hours | `GlassScrollArea`, sideways |
| the number of now | `GlassCounter` with `follow` |
| hairlines, arrows, greys, 13 and 15 px | `LINE`, `Glyph`, `QUIET`, `INK` |
| dates and hours as words of the place's wall | as `glass-dates`; `partsOf` of `glass-clock` for the same spaces on server and browser |

Glass: the pane alone. Nothing on it is pressed.
Open, and decided: it asks no service. A time is what the wall of that place says (`2026-10-16T15:00`), so no time zone moves it; words of yours stand as they are. The numbers are written as they come; `unit` is what a screen reader hears. The nine skies are drawn as the kit's glyphs are, in one line and one colour, so they read on every glass. The bar of a day is the ink of the card, and is a sign beside two numbers, never alone; under 13rem there is no room for it and it goes. The card is never narrower than 11rem: there a name, a sky and two numbers have room side by side. A number that is missing is a dash. Reduced motion: the number is there at once. No WebGL2: a frosted panel.
## page
```ts
{
    slug: 'weather-card',
    group: 'components',
    title: 'Weather Card',
    name: 'GlassWeatherCard',
    description: 'The weather of one place on a card: how it is now, the hours that follow side by side, and the days with how cold and how warm they get.',
    verb: 'Forecast',
    signature: 'Choose another place and the number rolls to the one of there.',
    hero: 'glass-weather-card-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The weather beside a trip, an event or a place on a map.',
          'A widget on a dashboard or a home screen.',
          'Only how it is now, over a picture of the place.',
        ],
        avoid: [
          'How something went over time: use Chart.',
          'A single figure that is no weather: use Stat.',
          'A warning of a storm: use Alert or Banner, which say it out loud.',
        ],
      },
      { type: 'install', item: 'weather-card' },
      {
        type: 'note',
        text: 'The hours scroll by UI SDK\'s Scroll Area, so Weather Card needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'

<GlassWeatherCard
  place="Lisbon"
  temperature={16}
  condition="cloudy"
  high={19}
  low={12}
  hours={[{ time: '2026-10-16T15:00', temperature: 17, condition: 'rain', rain: 0.4 }]}
  days={[{ date: '2026-10-17', condition: 'clear', high: 21, low: 13 }]}
/>`,
      },
      {
        type: 'p',
        text: 'It asks no weather service: give it what yours sends. A `time` and a `date` are what the clocks and the calendar of that place say, so no time zone moves them. Words of yours, such as "Now" and "Today", stand as they are.',
      },
      {
        type: 'p',
        text: 'A `condition` is one of `clear`, `partly-cloudy`, `cloudy`, `fog`, `drizzle`, `rain`, `snow`, `storm` and `wind`. The numbers are written as they come: `unit` says what they are in and changes none.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-weather-card-glass', title: 'Over a picture' },
      {
        type: 'p',
        text: 'Leave out `hours` and `days` and it is a small card with the weather of now. `variant="glass"` lays it on a pane over what is behind it.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'place', type: 'ReactNode', required: true, description: 'Where it is. It names the card.' },
          { name: 'temperature', type: 'number | null', required: true, description: 'How warm it is now; `null` while that is not known.' },
          { name: 'condition', type: 'GlassWeather', required: true, description: 'What the sky does, one of nine words.' },
          { name: 'night', type: 'boolean', description: 'A moon in place of the sun.' },
          { name: 'high', type: 'number | null', description: 'The warmest of the day.' },
          { name: 'low', type: 'number | null', description: 'The coldest of the day.' },
          { name: 'hours', type: '{ time, temperature, condition, night?, rain? }[]', description: 'The hours that follow. `rain` is a share: 0.4 for 40%.' },
          { name: 'days', type: '{ date, condition, high, low, rain? }[]', description: 'The days that follow.' },
          { name: 'note', type: 'ReactNode', description: 'A line at the foot: when it was looked up, and by whom.' },
          { name: 'unit', type: "'celsius' | 'fahrenheit'", default: "'celsius'", description: 'What your numbers are in, for a screen reader.' },
          { name: 'hour12', type: 'boolean', description: 'By twelve or by twenty-four. By default as the language has it.' },
          { name: 'conditionLabels', type: 'Partial<Record<GlassWeather, string>>', description: 'Words of yours for what the sky does.' },
          { name: 'highLabel', type: 'string', default: "'High'", description: 'What a screen reader says before the warmest.' },
          { name: 'lowLabel', type: 'string', default: "'Low'", description: 'The same before the coldest.' },
          { name: 'rainLabel', type: 'string', default: "'Chance of rain'", description: 'The same before how likely rain is.' },
          { name: 'hoursLabel', type: 'string', default: "'Hour by hour'", description: 'What it calls the hours.' },
          { name: 'daysLabel', type: 'string', default: "'Day by day'", description: 'What it calls the days.' },
          { name: 'emptyLabel', type: 'string', default: "'No data'", description: 'What it says where a number is missing.' },
          { name: 'locale', type: 'string', description: 'The language of the numbers, hours and days. By default the page\'s.' },
          { name: 'variant', type: "'plain' | 'glass'", default: "'plain'", description: 'On a panel, or a pane of glass over a picture.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its width, by default that of its place up to 20rem, and never under 11rem.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the root: `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The card is a group with the name of the place. The hours and the days are lists.',
          'Every sky and every arrow is also said in words, and the degrees are said with their unit.',
          'Hours that do not fit can be reached with Tab and scrolled with the arrow keys.',
          'New weather is not announced by itself.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'weather-card', title: 'GlassWeatherCard', description: 'Forecast: the weather of one place on a card, how it is now, the hours that follow side by side, and the days with how cold and how warm they get.', entries: [liquid('glass-weather-card.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'weather-card', text: 'Weather Card: how it is now, the hours that follow, and the days with how cold and how warm they get.' },
```
## task
Show the weather at the destination of a trip: now, the next hours and three days, from the data our weather service sends.
## also
forecast|temperature|weather widget|climate
## skill
| Forecast | the weather of one place | `GlassWeatherCard` | `weather-card` |
## imports
| `GlassWeatherCard` | `glass-weather-card` | `place`, `temperature`, `condition`, `high`, `low`, `hours`, `days`, `unit`, `variant` |
## agents
- `glass-weather-card.tsx` (forecast): on GlassPanel, or GlassCard with `variant="glass"`. Times are strings of the place's own wall and are written as if in UTC: never make a local `Date` of them. The words for a screen reader stand in items that are `relative`, or they widen the page out of the strip. A sky's `SKY` path is one line on 24 px, as `Glyph`.
## index
export { GlassWeatherCard, type GlassWeather, type GlassWeatherCardProps, type GlassWeatherDay, type GlassWeatherHour } from './glass-weather-card'
## shared
Nothing changed. `partsOf` and `formatter` come from `glass-clock.ts`, which Analog Clock and Flip Clock bring.
## edges
- The value: `null`, `NaN`, nothing given, just under zero, low over high, one temperature for all days, a million degrees.
- Data: no hours, no days, one, 48 and 14; a day that is none; words in place of a time; an hour and a half; a sky it does not know; German, `en_US`, by twelve and by twenty-four.
- In a form, open and close: nothing here is touched.
- Pointer, keyboard: the hours scroll with a finger, the wheel and the arrow keys.
- Where it stands: by machine in nine places; 320 px, `w-44`, `w-24` (it is 11rem then), `w-full`, `w-fit`; in a dialog a fill and no second glass; right to left.
- Glass and theme: light, dark, over a picture.
- Motion: the number alone; reduced: there at once.
- React and the server: by machine; no clock and no time zone are read.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: nothing.
