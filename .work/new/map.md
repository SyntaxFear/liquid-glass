---
slug: map
title: Map
name: GlassMap
file: glass-map.tsx
kind: content
after: qr-code
sdk: none
---
## decided
Where things are: a map to move and zoom by hand, with places on it. No other component pans over more than a picture.

| Piece | Part |
| --- | --- |
| buttons | GlassButtonGroup, vertical, picturing the map alone (`backdrop`) |
| card of a place | GlassCard, GlassScrollBar, GlassSoftButton |
| moving | the engine's frame and springs; the numbers of the hand, the wheel and the double press are Lightbox's |
| the wheel and the page | Image Cropper's rule: the page's until the map has the focus, in a dialog the map's |
| one stop for Tab | `useRoving` |
| tiles, lines, discs that join | written here |

No package. What Leaflet or MapLibre would bring beyond this (vector tiles, turning, tilting, projections) is not asked for; the arithmetic of picture tiles is about 40 lines, and a package would bring its own buttons, pop-ups and styles to be taken off again.
Glass: the buttons and the card, for they lie over what moves. The discs are plain: there may be hundreds.
Open, and decided: no tile server by default, so that no page calls out unasked, and the demos draw their ground themselves. The card stands at the foot and not over its disc: there it is never cut off and does not travel. The world is never narrower than the map, so that nothing is there twice. What is on the ground is one canvas, for an SVG would be drawn anew for the glass at every step. It does not turn and does not tilt.
Phone: a finger that goes sideways moves the map, one that goes up or down scrolls the page, until the map has been touched; two fingers always zoom. Reduced motion: at its new place at once, card and tiles fade. No WebGL2: the kit's plain panes.
## page
```ts
{
    slug: 'map',
    group: 'components',
    title: 'Map',
    name: 'GlassMap',
    description: 'A map to drag, throw and pinch, with places on it and glass on top: its buttons, and a card that says what is there. The ground comes from your own tile server, or is drawn from your own lines and areas.',
    verb: 'Roam',
    signature: 'The ground goes by under the glass, and is thrown on by hand like a thing with weight.',
    hero: 'glass-map-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Where things are, when that matters: shops, stops, places to stay.',
          'A list and a map side by side, with one choice between them.',
          'A way or an area, drawn from its points.',
        ],
        avoid: [
          'One address: write it down, with a link to the reader\'s own maps app.',
          'Numbers by region, to be compared: use Chart with bars.',
          'One picture to look at closely: use Lightbox.',
        ],
      },
      { type: 'install', item: 'map' },
      {
        type: 'note',
        text: 'The buttons are a Button Group, which is UI SDK\'s Toolbar, so Map needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them. It needs no map library, no key and no account.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassMap } from '@/components/liquid-glass/glass-map'

const places = [
  { id: 'old-town', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' },
  { id: 'station', label: 'Main Station', lat: 41.7215, lng: 44.7985, detail: 'Open day and night' },
]

<GlassMap
  aria-label="Our shops"
  tiles="https://tiles.example.com/{z}/{x}/{y}{r}.png"
  attribution={<a href="https://example.com/copyright">© Example Maps</a>}
  places={places}
  className="h-96"
/>`,
      },
      {
        type: 'p',
        text: 'The ground is laid out of square pictures, the tiles, as nearly every map server has them. `tiles` is their address, with `{z}`, `{x}` and `{y}` where the numbers go, or a function that gives the address of each. There is no server by default: until you name one, nothing is asked for. Read the terms of the one you choose. Most want a key and all want to be named, which is what `attribution` is for. For the glass to show the map that server must send CORS headers, as most do: without them the map is there, and the glass over it is plain.',
      },
      {
        type: 'p',
        text: 'With no `value` and no `defaultValue` it shows all its places. It has the width of its place, and a height of 20rem until you give it one.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-map-list', title: 'Beside a list' },
      {
        type: 'p',
        text: 'One state for both: the list sets it with `onValueChange`, the map with `onSelectedChange`. A place that is chosen elsewhere is brought to where it is seen, and no further than it has to be.',
      },
      { type: 'demo', id: 'glass-map-route', title: 'A way, on a plain ground' },
      {
        type: 'p',
        text: '`shapes` are lines and areas, each by its points as `[lat, lng]`. They lie over the tiles, or on a plain ground where there are none.',
      },
      h('Where it looks'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'

const map = useRef<GlassMapHandle>(null)
const [view, setView] = useState({ lat: 41.7, lng: 44.8, zoom: 13 })

<GlassMap ref={map} value={view} onValueChange={setView} />

map.current?.goTo({ lat: 48.2, lng: 16.37, zoom: 11 })
map.current?.fit(['old-town', 'station'])`,
      },
      {
        type: 'p',
        text: 'A view is its middle and its zoom. At zoom 0 the world is 256 px wide, and every step makes it twice as wide: 5 is a country, 11 a city, 16 a street. `goTo` and a new `value` fly there: out until both ends are in sight, along, and in again. `onValueChange` runs on every step of the way, `onValueCommit` once it has come to rest.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'tiles', type: 'string | (tile) => string', description: 'The address of the pictures, with `{z}`, `{x}`, `{y}`, and `{r}` for `@2x` on a sharp screen; or a function of `{ z, x, y, dark }`. None by default: the ground is plain.' },
          { name: 'darkTiles', type: 'string | (tile) => string', default: 'tiles', description: 'The same for a dark page.' },
          { name: 'tileSize, maxTileZoom', type: 'number', default: '256, 19', description: 'How wide a picture is, in px, and the last zoom there are pictures for. Nearer than that they are enlarged.' },
          { name: 'attribution', type: 'ReactNode', description: 'Whose the ground is, in the corner.' },
          { name: 'places', type: 'GlassMapPlace[]', description: 'Each with `lat`, `lng` and a `label`, and with `id`, `detail` (on its card), `color` and `icon` (on its disc) if you like.' },
          { name: 'shapes', type: 'GlassMapShape[]', description: 'Each with `points`, a `kind` (`line` or `area`), a `color`, a `width` in px, and a `label` for a screen reader.' },
          { name: 'selected', type: 'string | null', description: 'The `id` of the place whose card is open. `defaultSelected` for the first one, `onSelectedChange` to know. Without an `id` it is the number of the place in the list, from `0`, as text.' },
          { name: 'value', type: 'GlassMapView', description: 'Where it looks: `{ lat, lng, zoom }`. `defaultValue` to begin with; `onValueChange` as it moves, `onValueCommit` once it rests.' },
          { name: 'minZoom, maxZoom', type: 'number', default: '0, 19', description: 'How far out and how near it goes. The world is never narrower than the map.' },
          { name: 'cluster', type: 'boolean', default: 'true', description: 'Places too near each other are one disc with their number.' },
          { name: 'controls', type: 'boolean', default: 'true', description: 'The buttons that zoom.' },
          { name: 'actions', type: 'ReactNode', description: 'More GlassButtonGroupItems under them: where I am, all places.' },
          { name: 'fixed', type: 'boolean', default: 'false', description: 'No hand moves it. Its places can still be pressed.' },
          { name: 'labels', type: 'GlassMapLabels', description: 'Its words: `zoomIn`, `zoomOut`, `close`, `cluster`, `position`, `error`, `retry`.' },
          { name: 'locale', type: 'string', default: '<html lang>', description: 'The language of numbers.' },
          { name: 'ref', type: 'Ref<GlassMapHandle>', description: '`goTo(view)` and `fit(ids?)`.' },
          { name: 'className', type: 'string', description: 'On the whole: its width, its height (`h-80` by default) and its corners.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'Give it an `aria-label` that says what is on it. With a list of the same places beside it nobody has to use the map.',
          'It is one stop for Tab: the arrow keys move it (with Shift further), `+` and `-` zoom, `0` shows all of it. Where it is then is read out.',
          'The places are the next stop, with the arrow keys between them. One at the edge is brought in. Enter opens its card, Escape closes it, and the focus goes back to the place.',
          'The page keeps its wheel, and a finger that goes up or down, until the map has been pressed. With Ctrl or Cmd the wheel zooms at once, and two fingers always do. In a dialog, or where nothing scrolls, it has them from the start.',
          'With reduced motion it is at its new place at once, and is not thrown. Without WebGL2 buttons and card are plain frosted panes.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'map', title: 'GlassMap', description: 'Roam: a map to drag, throw and pinch, with places, lines and areas on it, glass buttons and a glass card for the place that is pressed. Tiles from any server you name, no map library. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-map.tsx')], dependencies: ['@ui-sdk/core', '@ui-sdk/react'] },
```
## change
```ts
{ kind: 'new', page: 'map', text: 'Map: places, ways and areas on a map to drag, throw and pinch, with a card of glass for the place that is pressed.' },
```
## task
Show our shops on a map beside a list of them, with one choice between the two, and tiles from our own server.
## also
maps|places|locations|markers|pins|slippy map|store finder|geo|route|directions
## skill
| Roam | places, ways and areas on a map | `GlassMap` | `map` |
## imports
| `GlassMap` | `glass-map` | `tiles`, `darkTiles`, `attribution`, `places`, `shapes`, `selected`, `value`, `minZoom`, `maxZoom`, `cluster`, `controls`, `actions`, `fixed`, `labels`, `locale`, `ref` (`goTo`, `fit`) |
## agents
- `glass-map.tsx` (roam): a map of picture tiles in Web Mercator, no library. Where things are is a number from 0 to 1 each way (`toWorld`); the view is `x`, `y`, `z` in `createMap`, which writes tiles, lines and discs itself on the engine's frame, and React only says which discs there are. Three ways to move (`slide`, `zoom` round a point that stays, `fly` along a way worked out before). No tile server by default, ever: a visitor's page asks nobody the app has not named, and the demos draw their tiles. The page keeps the wheel and a finger that goes up or down until the map has the focus. Its boxes are `overflow-clip`: a browser would scroll `hidden` ones to a disc that has the focus.
## index
export { GlassMap, type GlassMapHandle, type GlassMapLabels, type GlassMapPlace, type GlassMapProps, type GlassMapShape, type GlassMapTile, type GlassMapView } from './glass-map'
## shared
None.
## edges
- The value: a parent that refuses (it goes back), rounds, answers 80 ms late; a new one while it moves; told as it goes and once at rest; a selection that is refused: tested.
- Data: none, one, a thousand (none lost, none counted twice, the chosen one alone beside them), three in one spot, no place or wrong numbers, both sides of the date line, over the pole, words that change and places that go under an open card, long words: tested.
- In a form: does not apply, it sets nothing; its buttons are `type="button"`.
- Pointer and finger: drag, throw, let go outside, Escape in the middle, a second finger, pinch, double press, two taps, the wheel with and without Ctrl; the page's own scroll by wheel and by finger until the map is pressed; a drag that begins on a disc presses nothing: tested. A pen: not tried.
- Keyboard and screen reader: arrows, three quick ones, `+`, `-`, `0`, the places as one stop, one past the edge brought in, Enter, on into the card and back; where it is is read out: tested.
- Open and close: the card by Escape, its cross, the ground; the focus goes back; in a dialog Escape closes the card alone.
- Where it stands: `edges.cjs`, all nine places; 390 and 320 px, the card whole in a small map.
- Glass and theme: light, dark, turned while it is open (the ground is laid anew), no WebGL2, forced colours: pictures and tests.
- Motion: turned round on its way, at once with reduced motion, no work at rest, taken away on its way.
- React and the server: `edges.cjs`; a `tiles` function made anew at every render lays nothing anew.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for dialog-lab. scenes: ALL PASS. edges: ALL PASS. shoot: ALL PASS for the three demos, pictures looked at.
Fifteen breaks put in on purpose: thirteen make a line fail, two of them by lines that were added or made stricter for it (a parent that refuses, the chosen one of a crowd). The other two change nothing that can be seen here: the click after a drag, which Chromium already gives to the whole map and other browsers do not, and Escape on the card not going on to a listener of yours.
First judging: 94 and 91. A nought typed on the card, a place chosen from the start under its card, a flight of the parent's that is stopped and not told, and four small ones: repaired, each with a line in `map.cjs` that failed before.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, a real tile server, smoothness on a real screen.
