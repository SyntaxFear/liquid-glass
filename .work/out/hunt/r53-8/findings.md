# Hunter 8, round 53
A: none.
B1 glass-month-picker.tsx 283, 299-300: `w-fit`/`w-auto` cuts long months and placeholders (regression of e33358e3). Script d1 (ONLY=1).
B2 dom-snapshot.ts 227: SVG that takes from elsewhere on the page is not drawn under clear glass; the opacity of the svg counts twice. Script s1.
Repairs: patches.cjs (tried on d1, s1, wed, lab).
Seen, left: Flow Diagram `active` changed while hidden is out of sight when shown (d1, "hidden"); a repair was tried and did not help.
Apps: fire, wed, lab (.tsx; .cjs mouse, others keys, finger by TOUCH=1).
