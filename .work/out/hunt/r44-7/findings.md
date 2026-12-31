# Hunter 7, round 44
## booking-slots: A1
A1 (from round 43's `tabIndex={-1}` on the list). Somebody on a phone taps a time that is taken (struck through), or a word or a gap between two times: the page jumps to the first free time (592 -> 34 px); on a wide screen the list jumps to its top (220 -> 0). A press on a disabled button gives the focus to the list, and the list hands it to a time out of sight.
glass-booking-slots.tsx:363 `optionOf(stop)?.focus()` -> `optionOf(stop)?.focus({ preventScroll: true })`. t/booking.cjs (late.tsx); fails 2, passes with patches.cjs.
## coupon: no A, no B
## playlist: no A, no B
Quick nexts are lost only where the page's answer takes more than 300 ms (deferred or 150 ms late at 4x on a loaded machine): the kit's rule. pltime.cjs shows the times.
## masonry-grid: B1
B1. A thing in the grid whose height changes by its own padding or border alone (`py-2` -> `py-6` on the chosen one) lies over the one under it by that much (66 px): the observer reads the content box, which has not changed. glass-masonry-grid.tsx:98 `sizes.observe(item)` -> `sizes.observe(item, { box: 'border-box' })`. t/masonry.cjs "one that grows under the hand": fails now, passes with patch-b.cjs.
## equalizer: B1
B1. A page that sets its value in `requestAnimationFrame` (to spare work while one drags): once the band has been dragged, a step of a key or a press that comes in the same frame as the one before is lost (six quick steps give 4), and on a 6x slower machine a short press now and then runs no `onValueCommit`. `useAnswers` takes the answer that was drawn together with its own turn for "answers at once", and from then on every answer of the next frame for a refusal. glass-parts.tsx:636, 654, 658 (all users of useAnswers: XY Pad, Gradient Picker, Number Keypad's held delete too): patch-b1.cjs. t/eqframe.cjs "six keys are six steps": fails 1x and 4x, passes with it.
## page-header: no A, no B
## number-keypad: no A, no B
## world-clock: no A, no B
## comment-thread: no A, no B
## address-input: no A; a second place of equalizer's B1
After an address was filled in by a Promise, a page that sets its value in requestAnimationFrame loses letters typed within one frame ("Batumi" -> "Btui"): the same `prompt` in useAnswers. t/address.cjs, HOW=frame.
## virtual-keyboard: no A, no B
Where the page keeps the text late (transition, deferred, a frame) letters and the caret are lost as with a real keyboard in the same textarea.
## heatmap: no A, no B
Seen, left: arrow keys at 120 ms a press on a page that sets `active` 150 ms late go 3 cells of 6 (a transition or useDeferredValue: 6 of 6). No small repair holds: every render puts the place back to yours.
## gauge: no A, no B
