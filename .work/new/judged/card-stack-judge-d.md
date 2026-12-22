# Card Stack, judge-d: 92
Lines in `glass-card-stack.tsx`.
## A
1. **The focus is lost when the card on top is taken out of the list**, in the kit's own review demo: focus on Accept, Enter, and `activeElement` is BODY. 259-262 asks whether the box holds the active element, which React has already removed. A `within` ref (`onFocusCapture`/`onBlurCapture`, not cleared by the removal); at 262 focus too when `within.current && document.activeElement === document.body`; with no card left the root (`tabIndex={-1}`). Case: Accept by keyboard.
2. **A parent that answers late is not carried**: at 80 ms five quick ArrowRight end on card 3 and not 6; after letting go of a slow drag the card first goes back (135 → 79 → 193 → 314; at 250 ms 135 → 2 → 312). 113-146: count from an own `asked`, `useAnswers(value, () => asked, () => setAsked(value))` puts it back. Cases: five keys at 80 ms end five further; after letting go x never falls.
## B
1. Focus moved by the keys has no ring: 448 `outline-none` → `rounded-[28px] ${FOCUS}`.
2. The verb is Flick: `## skill`, `## item`, `## agents` say Card Stack.
3. Unproven: `select-none` reaches a textarea in a card: `[&_:is(input,textarea,[contenteditable])]:select-text`.
