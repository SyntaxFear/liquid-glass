# Hunter 2, round 39
## A1 onboarding-checklist: with `max-w-*` in `className` it is wider than its place on a phone
Who: an app that puts the checklist in its page or in a panel with `className="max-w-md"` (the props say: "its width, its place"), and everybody who opens that on a phone: at 360 px with 16 px of padding the page scrolls sideways (card 352, place 328), at 390 px in a panel it sticks out by 34 px.
Why: glass-onboarding-checklist.tsx:176 has `w-88 max-w-full`; `max-w-md` comes after `max-w-full` in Tailwind's sheet and takes its place, `w-88` stays. Playlist, Audio Player, Icon Picker, Color Picker have `onlyMost(className) ? 'w-[min(…,100%)]'` for this.
Repair: patches.cjs (2 lines). most.cjs: 6 of 27 fail now, all pass with it.
No other finding in the 14 (shop, dash, studio, home, found: tsx + cjs).
