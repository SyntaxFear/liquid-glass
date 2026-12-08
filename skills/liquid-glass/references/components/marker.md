<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassMarker

> A line in a conversation or a list that is not one of its items: a new day, where the unread ones begin, somebody who has joined.

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMarker, GlassMarkerAction } from '@/components/liquid-glass/glass-marker'
import { GlassMessage } from '@/components/liquid-glass/glass-message'

const lena = { name: 'Lena Fischer', avatar: <GlassAvatar name="Lena Fischer" aria-hidden /> }

// Three things that nobody said: a day, somebody who came, and where the unread ones begin. The first has
// lines on both sides, the second is words alone with something to press, the third is in a colour.
export default function Demo() {
  return (
    <div className="w-full max-w-md">
      <GlassMessage {...lena} time="21:12">
        The room by the harbour is free again
      </GlassMessage>
      <GlassMarker>Today</GlassMarker>
      <GlassMessage from="me" time="8:05" status="read">
        Take it, please.
      </GlassMessage>
      <GlassMarker variant="plain" action={<GlassMarkerAction>Say hello</GlassMarkerAction>}>
        Aylin joined the trip
      </GlassMarker>
      <GlassMarker tone="blue">2 new messages</GlassMarker>
      <GlassMessage {...lena}>It is ours until Sunday.</GlassMessage>
      <GlassMessage {...lena} time="8:20">
        Breakfast is in it
      </GlassMessage>
    </div>
  )
}
```

**Use it for**

- A day between messages, or in any list that has days.
- Where something begins: 3 new messages, Archived.
- What merely happened: somebody joined, another model answers now.

**Not for**

- A line between two parts of a page or a card: use Separator.
- News that has to be seen and dealt with: use Alert.
- Things that happened, one under the other, with their times: use Timeline.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/marker.json
```

The code on this page also uses Avatar and Message:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/avatar.json https://liquidglass.onemorethink.dev/r/message.json
```

> The lines are GlassSeparator, so Marker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassMarker, GlassMarkerAction } from '@/components/liquid-glass/glass-marker'

<GlassMarker>Yesterday</GlassMarker>
<GlassMarker tone="red">3 new messages</GlassMarker>
<GlassMarker variant="plain" action={<GlassMarkerAction onClick={undo}>Undo</GlassMarkerAction>}>
  Ana left the trip
</GlassMarker>

<section>
  <GlassMarker sticky>Today</GlassMarker>
  …
</section>
```

Between hairlines it divides: what is under it is another day, or not read yet. As words alone (`variant="plain"`) it only tells what happened. `tone` colours the words and the lines. It keeps 16 px of room over and under it; a margin of yours takes their place.

## Examples

### It stays while its day goes by

```tsx
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

const days = [
  { day: 'Friday', walks: ['Mestia to Zhabeshi, 16 km', 'Supper at Lali’s', 'Zhabeshi to the lift, 3 km', 'Last bus at 18:40'] },
  { day: 'Saturday', walks: ['Over the pass to Adishi, 11 km', 'The river: go before noon', 'Tea at the tower', 'Adishi to the glacier, 6 km'] },
  { day: 'Sunday', walks: ['Down to Iprali, 18 km', 'Lunch at the bridge', 'Iprali to Ushguli, 12 km', 'The jeep leaves at 17:00'] },
]

// Any list has days, letters, places. Each stands in a section of its own, so its pill stays at the top for
// as long as that section goes by, and leaves with it. Nothing here runs: it is CSS.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-sm overflow-clip text-[15px] leading-5">
      <GlassScrollArea aria-label="The walk" edges="none" className="h-72" contentClassName="px-5 pb-4">
        {days.map(({ day, walks }) => (
          <section key={day} aria-label={day}>
            <GlassMarker sticky className="my-3">
              {day}
            </GlassMarker>
            <ul>
              {walks.map((walk) => (
                <li key={walk} className="flex h-12 items-center border-t border-current/15 first:border-0">
                  {walk}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </GlassScrollArea>
    </GlassPanel>
  )
}
```

This example also uses Scroll Area:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/scroll-area.json
```

With `sticky` it is a pill that stays 8 px from the top of what scrolls (`top-*` says otherwise) for as long as the element it stands in is there: put each day in a `<section>` of its own. In a Message Scroller they may stand in one flat list with the messages, and each pushes the one before it out. The pill is frosted by CSS and runs no script.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | What it says: a day, a count, what happened. |
| `variant` | `'line' \| 'plain'` | `'line'` | The words between two hairlines, or alone. |
| `sticky` | `boolean` | `false` | A pill that stays at the top of what scrolls while the element it stands in goes by. |
| `tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'neutral'` | The colour of the words, and of the lines. |
| `icon` | `ReactNode` | — | A mark before the words. |
| `action` | `ReactNode` | — | What can be done about it: a `GlassMarkerAction`, a word that is pressed. It takes the props of a button. |
| `className` | `string` | — | On the whole of it: its margins, and for a pill how far from the top it stays (`top-*`). |

## Accessibility

- Between lines it is a `separator` with the words beside it as text: words written inside a separator are never read out.
- The words are 4.5:1 in every tone, and say what the colour means.
- In a Message Scroller one that comes while the conversation is open is read out, like a message.

Source: https://liquidglass.onemorethink.dev/docs/marker
