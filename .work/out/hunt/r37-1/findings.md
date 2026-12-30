# r37-1
App: "Harbour Rowing", the app and site of a rowing club of 3 200 members and its café. The coach (keyboard), the woman at the café's till (mouse, in a hurry) and a member on her phone (thumb)
use it for sign in with a PIN, members, joining, the till with receipts, timing a run on the course, the season's numbers and the settings.
Seen working so far (club.cjs mouse, keys, thumb; more.cjs): all fourteen in a screen, three people from start to end.
## A1 gauge: with `format={{ style: 'percent' }}` a value past its end is written as 100% (or 0%)
Who: a developer who shows a share of a goal, a budget or a quota as the first line of the docs' own example does: 1300 of a season's budget of 1000 stands there as "100%", also for a screen reader ("100%, Overspent"); 8 on a scale from 10 to 20 as "0%".
The page: "A value past an end fills the ring that far and is still written as it is" (true for every other format: £1,300). The number is false, and nothing says so.
glass-gauge.tsx, `const say = useWords(format, locale, partOf)` -> the way not cut at the ends. patches.cjs 1; over.cjs (fails on main, twice; passes with it), standing gauge test whole with it, glass looked at.
## B1 stopwatch (docs): "`running`: yours to keep", "onRunningChange: called at Start and at Stop, with the time on it"
Two crews and one "Stop both" of the page's own that sets `running` to false: both stop, nobody is told the time, and there is no way to ask for it (`{}` in more.cjs ONLY=race). Say it on the page: content.ts, props of Stopwatch, onRunningChange: + "Of its own buttons: where your code sets `running`, take the time yourself."
## B2 virtual-list and scroll-area with `edges="blur"` on anything round (the list's own pane too): the frosts are square
Their corners smear over the pane's: in the dark its rim is gone at all four corners and a grey square stands out, in the light the corners are washed square. Round 32's B3 was the same for `line`.
glass-scroll-area.tsx SIDES: `rounded-t-[inherit]`, `-b-`, `-s-`, `-e-` on the four `band`s. patches.cjs 2-5; blur.cjs (fails now, passes with it; seen in glass, light and dark, both ways).
## B3 wheel-picker: several wheels in a GlassField: the first loses its own name
`<GlassField><GlassFieldLabel>At</…><GlassWheelPicker><GlassWheel aria-label="Hour"/><GlassWheel aria-label="Minute"/>`: a screen reader hears "At, At, Minute", and the first wheel has the same id as the group. UI SDK's Field gives its label to the first control it finds; Duration Picker guards its wheels against that, Wheel Picker does not.
glass-wheel-picker.tsx, GlassWheel's root after `{...rest}`: `id` and `aria-labelledby` pointing at itself where it has an `aria-label`. patches.cjs 6; named.cjs (2 fail now, all pass with it), standing tests of wheel-picker and duration-picker whole.
Seen working: day.cjs (a watch over tabs and a reload, booking form with reset, refusal and result under a bar that sticks, tip in a dialog, slips, theme in two browser tabs, plot hidden and turned).
Seen working: last.cjs (stopwatch by keys and by thumb, lens and pad in a scaled box in glass, cloud, radar and footer in a section with uppercase, italic, wide spacing, centred: round 36's changes are whole).
