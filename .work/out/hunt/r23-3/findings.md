# r23-3
A lock-screen (and slide-to-confirm in any Dialog, Sheet, Popover that onConfirm shuts): opened by holding Enter or Space, which is its keyboard way: focus goes back to the button that locked it, the key still down presses it, the page is locked again. slide.cjs Lock, Inline, Pay (12 of 12 fail in main, all pass with patches.cjs 1-6)
B lock-screen: code, then Enter as people end a code: a server that answers within 0.1 s has opened it by then, Enter presses the button that locks: locked again. slide.cjs Code; patches.cjs 7
B activity-feed: the same id twice (a next page that overlaps, as new ones came meanwhile): React's key error, and an entry that is gone stays on the page. two.cjs FeedTwice
A map: `h-full`/`w-full` in a box that opens by its width or height (a side panel): the first view is reckoned for the first few px and never again: the whole world with one disc in place of the shops. late.cjs Side, Grow; patches.cjs 9-15. (In the kit's Accordion, Dialog, Sheet it is right.)
B activity-feed repair: patches.cjs 8, late.cjs Feed
B result-page (docs): a count of seconds in children ("Back in 5 s") is read out whole every second, aria-live + atomic. three.cjs Count. A sentence on its page: put a count in `details`.
Seen: map with an inline `tiles` that picks its server by chance ({s} by Math.random): since round 22 every tile is laid anew at each render of the parent (32 a second at ten renders). three.cjs MapRandom
Same as r23-8: chart x "2026-10-01T09:00:00" is a name (one.cjs CandleOdd).
