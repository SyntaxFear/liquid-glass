# r42-1

## A masked-input: all of it chosen and written over, what the mask begins with is taken for the text (a wrong value that is "complete")
Who: a visitor who corrects a value that is there: Tab into the field (the browser chooses all of it) or Ctrl+A, then types the new one whole. With a mask that begins with characters which could stand in its places, both of the docs page's own examples: `20##` (2025 → types 2031 → gets `2020`) and `['+1 ### ### ####', '+44 #### ######']` with `literals` (+44… → types +12025550123 → gets `+44 1202 555012`; +1… → types +447911123456 → gets `+1 447 911 1234`). The value is whole, no error, and is saved.
The page: "Whoever types what the mask begins with means that: in `20##` the keys 2, 0 are the mask's own … For 2020 write all four." From an empty field it holds, and with a paste too.
Why: `typed` (the keys since the field was empty) is `null` or the old keys as all is replaced; it has to begin anew.
Repair: patches.cjs 1 (glass-masked-input.tsx, after `let to = …`): `if (written && !begin && !after) typed = ''`. f.cjs (4 fail now, all pass with it), standing test of masked-input whole.

## A duration-picker, and every part that uses `inline`/`inlineFit` (Wheel Picker, Avatar Group, Battery, Knob, Gauge, Progress Circle, Tabs, Theme Switcher, Spinner, …): `mx-auto` takes its layout to pieces (new since round 41)
Who: a developer who puts it in the middle, `className="mx-auto"` (or `md:mx-auto`), in a plain block.
What: the Duration Picker's wheels stand one under the other, 73 x 623 px and not 136 x 242, the band empty; Avatar Group's faces and Battery's figure go under each other; the words under Knob and Progress Circle go to the left; Spinner and Theme Switcher (spans) are `inline` and stay at the left. In docs3 they were whole, only not in the middle. Fields (Input, Input Group, Masked Input, zones, fonts) are `block` in main and in docs3, and look right in the picture.
Why: glass-parts.tsx:216 `inline` writes the class as a template, `[:where(&)]:${kind}`. Tailwind reads the source as text and finds only whole classes, so `[:where(&)]:flex` and `[:where(&)]:grid` are in no stylesheet (d.cjs asks the stylesheet). A test whose own scene or patch has the class written out hides it.
Repair: patches.cjs 4: `(kind === 'flex' ? '[:where(&)]:flex' : '[:where(&)]:grid')`. The grep over the kit's classes shows no other template of this kind. d.cjs: 11 fail now, all pass with it but Number Ticker (see left).

## B confetti: `mx-auto` in a plain block leaves it at the left
`className`: "On the box around children: its place, its width". It was left out as round 41 gave the others `inlineFit`: `mx-auto` 0/899, `w-full max-w-md mx-auto` 0/520. patches.cjs 2, 3 (needs 4). c.cjs (3 fail now, all pass with 2 to 4), standing test of confetti whole.

## Seen, left
Card Input (28rem) in a grid without columns makes a 360 px page 120 px wider (left on purpose for such grids; `w-full` is right). Number Ticker (not on this list) with `mx-auto` stays at the left, `inline-block`, in docs3 too. A Masked Input whose `mask` changes under a `value` of yours shows what fits in the new mask, while your state keeps the old text until somebody types.
