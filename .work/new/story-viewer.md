---
slug: story-viewer
title: Story Viewer
name: GlassStoryViewer
file: glass-story-viewer.tsx
kind: media
after: video-player
sdk: Dialog, Avatar, Button
---
## decided
Lightbox is for pictures one looks at closely, as long as one likes. This one tells: each picture for a few seconds, one person after another.

| Piece | Part |
| --- | --- |
| over the page | UI SDK's Dialog, with Lightbox's dark and its rules for a swipe |
| who has something new | GlassAvatar `xl` in a ring of its own, in a row with GlassScrollBar and `useRoving` |
| pause, sound, close, previous, next | GlassButton over the picture, as in Lightbox |
| the picture | GlassImage, `contain`: what it says when it does not come |
| a picture on its way | GlassSpinner after 400 ms; the one before stays till then |
| the reply | `actions`: a GlassInput, whatever you like |

Left open and decided. The line at the top is the clock (a Web Animation), so what is seen and what counts can never part; a film's line follows the film. A picture is never cut: what is of another shape has itself, out of focus, round it. Words lie on a dark frost, not on a gradient. It opens with the first story that is new, and a person who was looked at keeps their place while it is open. The ring keeps what was seen for as long as the page is there; `seen` and `onSeen` are for longer. With reduced motion nothing goes on by itself: it waits for Play or a press. A film begins without sound. `details.reason` after the last story is `action`, for UI SDK has no word for it. No part for making a story, nor for a count of who has seen it: that is a page's.
## page
```ts
{
    slug: 'story-viewer',
    group: 'components',
    title: 'Story Viewer',
    name: 'GlassStoryViewer',
    description: 'Stories: a row of people with a ring round each, and what they show, one picture after another over the whole screen, each for a few seconds.',
    verb: 'Flick',
    signature: 'Press somebody in the row: their story grows out of their picture, and the lines at the top fill as time goes by.',
    hero: 'glass-story-viewer-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'What people or shops show for a day: pictures and short films.',
          'What is new in an app, a few pictures long.',
          'A tour of a place, one picture after another.',
        ],
        avoid: [
          'Pictures to be looked at closely: use Lightbox, which zooms and does not hurry.',
          'A few pictures in the page itself: use Carousel.',
          'Steps that must be read: use Tour. A story goes on by itself.',
        ],
      },
      { type: 'install', item: 'story-viewer' },
      {
        type: 'note',
        text: 'It is built on UI SDK, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'stories.tsx',
        code: `import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'

<GlassStoryViewer
  people={[
    {
      id: 'ana',
      name: 'Ana',
      src: '/people/ana.jpg',
      stories: [
        { id: '1', src: '/bay.jpg', alt: 'A boat in a bay', caption: 'Batumi, in the evening', when: '2h' },
        { id: '2', src: '/still.jpg', video: '/walk.mp4', alt: 'A walk by the sea' },
      ],
    },
  ]}
  onSeen={(story, person) => save(person.id, story.id)}
/>`,
      },
      {
        type: 'p',
        text: 'A press on the picture goes on, one on its first third goes back. Held, it waits. A sweep to the side is the next person, a pull down closes it. The ring turns grey, piece by piece, as stories are seen: give `seen` to those that were seen on another day.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-story-viewer-reply', title: 'A reply, from a button of your own' },
      {
        type: 'p',
        text: '`actions` stand at the foot of the picture, and while somebody writes there the story waits; a press on the picture then only ends the writing. For the next person they are new: what was written to one is not sent to another. With `row={false}` nothing is on the page: open it with `open`, and say whose stories with `person`.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'people', type: 'GlassStoryPerson[]', description: '`{ id, name, src, stories }`, in the order of the row. `src` is their picture. Somebody without stories is left out.' },
          { name: 'stories', type: 'GlassStory[]', description: 'Of each of the `people`: `{ id, src, alt, video, duration, caption, when, seen }`, oldest first. With `video`, `src` is its still, and it stays as long as the film is.' },
          { name: 'row', type: 'boolean', default: 'true', description: 'The row of people on the page.' },
          { name: 'open / defaultOpen', type: 'boolean', default: 'false', description: 'Whether it is open.' },
          { name: 'onOpenChange', type: '(open, details) => void', description: '`details.reason` says why: `swipe`, `escape-key`, or `action` after the last story. `details.cancel()` stops it.' },
          { name: 'person / defaultPerson', type: 'string', description: 'Whose stories, by `id`. Default: the first in the row.' },
          { name: 'onPersonChange', type: '(id) => void', description: "Runs when somebody else's come." },
          { name: 'onSeen', type: '(story, person) => void', description: 'Runs once for each story, when it is shown.' },
          { name: 'duration', type: 'number', default: '5', description: 'How long a picture stays, in seconds. `Infinity`: until one goes on.' },
          { name: 'actions', type: 'ReactNode | ((person, story) => ReactNode)', description: 'At the foot of the picture: a field, a button.' },
          { name: 'labels', type: 'GlassStoryViewerLabels', description: 'The words of its buttons and what a screen reader says, in the language of the page.' },
          { name: 'className', type: 'string', description: 'On the row: its width, its place.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The row is one tab stop with arrow keys. Each person says how many of theirs are new.',
          '`←` and `→` go back and on, `Home` and `End` to the first and the last, `Page Up` and `Page Down` to another person. `Space` waits, `Escape` closes.',
          'Which story it is, and its `alt`, are read out as it changes. There is always a button to pause.',
          'With reduced motion a story stays until you go on or press Play, and it fades in place of growing.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'story-viewer',
    title: 'GlassStoryViewer',
    description: 'Flick: stories. A row of avatars with a ring of what is new, and a viewer over the whole screen: pictures and films one after another, with lines for the time, taps, a hold, sweeps, replies and keys. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-story-viewer.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'story-viewer', text: 'Story Viewer: a row of people with rings, and their stories one after another over the whole screen.' },
```
## task
Add stories to the top of my app, like on Instagram, with replies.
## also
stories|status|reels|story ring|instagram stories|whatsapp status|what's new|highlights|story bar
## skill
| Flick | Pictures of people that go on by themselves | `GlassStoryViewer` | `story-viewer` |
## imports
| `GlassStoryViewer` | `glass-story-viewer` | `people`, `onSeen`, `open`, `person`, `actions`, `duration`, `row` |
## agents
- `glass-story-viewer.tsx` (flick): the clock is the Web Animation of the line (`Clock`): pause it, never count beside it. A film's line is set to the film's own time whenever it begins to play, and the film's end goes on, not the line's. Where somebody's stories begin is looked up once each time it opens (`starts`), or a page that keeps what was seen would move them along. The buttons are still while the picture grows, so no glass is scaled. A press is measured from the frame: the track under it is moved by a frame's width for each person.
## index
export { GlassStoryViewer, type GlassStory, type GlassStoryPerson, type GlassStoryViewerLabels, type GlassStoryViewerProps } from './glass-story-viewer'
## shared
none
## edges
- The value: a parent that refuses the person, or to close (at the end too: asked once); one that is late; one that says at once what was seen.
- Data: nobody, also when it is to be open; 200 people with 0 to 29 stories; the order turned, the one that is shown taken off, all taken off; an earlier one taken off (the same picture, its time goes on); a `duration` of NaN, 0 and Infinity; a very long name, caption and time, Georgian, Arabic.
- In a form: sends nothing; a form of yours in `actions` is sent, and Escape, arrows and Space are the field's. A press while one writes or has a menu open only ends that; words for one person are not there for the next.
- Pointer and finger: press, first third, hold, sweep and back, less than a sweep, past the first person, pull a little and down; the tap that closes presses nothing behind it.
- Keyboard: all of it; the focus goes back to whom it was browsed to, or to a button of yours; on a phone the buttons at the sides are seen once they have the focus.
- Open and close: in a Dialog Escape closes it alone; opened again it begins with the first that is new.
- Time: goes on by itself to the end and closes; waits for Pause, a hold, a field, a menu, a hidden tab, a film that has not come; goes on while its parent draws 25 times a second.
- Pictures: one that does not come says so and is gone past; a wide one is not cut. Films: a film without sound made in the test; one that does not come has its still.
- Where it stands: by machine in nine places; 320 px and 390 px.
- Glass and theme: by machine, light and dark, with and without WebGL2.
- Motion: with reduced motion it waits for you.
- React and the server: by machine; unmounted while it plays: nothing more is told, no animation is left.
## results
check: CHECK PASS. consistent: CONSISTENT. tsc: the known error only. hooks: HOOKS PASS. shoot: ALL PASS (light, dark, phone, no WebGL). edges: ALL PASS. scenes: ALL PASS; four parts broken on purpose failed their own cases.
Not tried: Safari, Firefox, a real phone, a screen reader, a film with sound.
Unsure: how smoothly it opens on an old phone (the picture out of focus round one of another shape is a large blur; here only a software renderer).
