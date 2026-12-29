# r26-3
No A in these 15.
B leaderboard: scores that come as text ("980", as a database gives decimals): everybody is "–", "No score yet", no place. TypeScript refuses it, plain JavaScript or an untyped fetch does not; the charts read such figures since round 22. Before round 24 they were shown, but in the order of letters. glass-leaderboard.tsx:122, patches.cjs 1, text.cjs
B storage-meter: the same with `max` or `value` as text: "No data", an empty bar. glass-storage-meter.tsx:87, 263, 282, patches.cjs 2-4, text.cjs
Seen, left: code-editor and textarea with `value`: Ctrl+Z takes back one letter at a time; a bare React <textarea value> does the same (u.cjs). A demo with the 13-column grid makes a phone's page 455 px wide when copied, as the original's demos do. A reload in real glass took 10 to 16 s here (software GL, no glass: 0.1 s), in two scenes, one without the editor: not judged.
