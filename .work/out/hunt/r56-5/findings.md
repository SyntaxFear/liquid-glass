# Hunter 5, round 56
B1. cookie-consent: a first visitor presses "Choose" on a film or map that waits for a yes (the docs' own pattern), or "Cookies" in the footer, while the first card is still up: the card stays shut as it is, and to the eye nothing happens. glass-cookie-consent.tsx:272 `useState(again)` -> `useState(!!asked)`. small.cjs (Cookie).
B2. booking-slots: `min` in a later month and no times yet (they are fetched) or none left: it stands in the month of today, before `min`, all struck out; "‹" is off; it jumps to the right month once times come. glass-booking-slots.tsx ~207. small.cjs (Later, Full).

## What was done
- Apps: donor (give blood), booth (cinema projection room), street (give-away board); 1280 mouse, keys, 390 finger, dark and light, real glass pictures, DEV StrictMode, de/ar rtl.
- masked-input, like-button, dynamic-island, confetti, product-card, masonry-grid, virtual-list, result-page, page-header, joystick, xy-pad, shortcut-recorder, month-picker: used in the apps and in small, bits, more, leave, leave2, wheel, rtl; nothing to report (A=0 B=0).
## Seen, left
- Stale error text in the SDK's live region after correction; "0047 ..." pasted into a +47 mask; focus on body when the page removes the pressed button; Result in a Dialog: dialog's first focus wins; Add pressed while it runs is ignored for another size at the same title/price; mask ghost hidden in rtl (by design); live-changed min in Booking Slots keeps the month; island status keeps its last news.
