# Analog Clock, judge-6: 97. Passed. No A.
Commit 0e3bd4fa. Parts 20 of 20, surface 20 of 20, sizes and type 15 of 15, colours 14 of 15 (B2), hover and focus 10 of 10 (nothing is touched), motion 13 of 15 (B1), demos 5 of 5.

## B (`glass-analog-clock.tsx`)
1. **The hands do not fade in.** `starting:opacity-0` in `Hand` does nothing, because only `rotate` has a transition: measured 1 from the first frame, so on a page from a server the hands jump in. The transition list has to name opacity too: `transition-[rotate,opacity]`, with 150 ms for opacity (`[transition-duration:…,150ms]`), and `motion-reduce:transition-[opacity]` in place of `transition-none`. The dot in the middle the same.
2. The second hand on a dark face: the rule's blue there is `#0091ff`, and `#0088ff` on a light one. As a default that follows the glass (`data-glass-tone`) and the theme; a `color` of yours stays.
3. `item`: all others name `['@ui-sdk/core']` alone; here `@ui-sdk/react` stands beside it.

## Ran
Its test, `edges`, `check`, `consistent`, `shoot`: all pass, pictures looked at. My own scenes: beside Knob and Progress Circle in all sizes, light and dark; in a Panel, on a Card, on a strong colour, bare; `w-full`, `flex-1`, `max-w-20`, `h-20 w-20` at 320 px; from now to a moment and back; forced colours; taken away and put back.
Not seen: Safari, Firefox, a real phone, a screen reader.
