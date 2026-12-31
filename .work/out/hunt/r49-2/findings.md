# r49-2
## B1 back-to-top: a finger laid on the page to stop its way up does not stop it
The header says "a wheel or a finger stops" it. A finger that moves does; one that only rests (the usual way to stop a gliding page) does not: it goes on under it from 2025 to 0. glass-back-to-top.tsx rise(), stop(): patches.cjs 1. Shown by b.cjs (2 fail, 0 with it).
## A1 map: on a phone, the press on a place soon after the map was pushed does nothing
Who: anybody who pushes the map aside with a finger to see a place better and presses that place. For about 1.2 s after the finger has left, the press is swallowed (no card, no `onSelectedChange`), though the map stands to the eye (within 2 px of its end) after 0.7 to 0.8 s: its glide has a long end that is not seen, and a press while a glide runs "picks nothing". One has to press again. In a page and in a sheet.
glass-map.tsx:690, down(): patches.cjs 2 (a press only counts as a catch while it goes faster than THROW.least, 60 px/s). Shown by ms.cjs.
## Right
back-to-top a, b, pl; lock-screen c; battery and analog-clock d; card-stack e; transfer-list t; activity-feed n; user-menu m; xy-pad and poll xy; dock dk; map mp, ms; leaderboard and footer rk; every demo in Sheet, Dialog, Popover w. Scenes: a.tsx, run by run.sh <script> (H=Sheet and the like).
