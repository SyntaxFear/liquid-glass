# r45-8, the glass itself
## A: engine.ts:4347. A class (or data-state, aria-selected) that changes under pinned glass is never heard while a script writes a style on every frame anywhere in the page
busy.tsx/busy.cjs, a rAF news line and a pinned card. FewTicker (two sections, `hidden` by class) and ColourTicker (a section recoloured by class): main 36278 px off (26331 in dark, 390 px), also in the production build; docs3 0 px. Main passes now and then when the machine drops frames (heavy scenes): the timer slips in.
Why: once `pushed` holds the class change, every later style record passes `if (!pushed.size && !stretched.size) return` and starts restTimer (80 ms) anew. Round 44 let style records into this observer.
Repair: patches.cjs. With it 0 px in FewTicker, ColourTicker, TabsTicker, FilterTicker, NavTicker, TabsPlayer, TabsQuiet; the table (18 changes) 0 to 3 px.
## B: cost of style written now and then, real.cjs, main against docs3
Video (time and bar 4 times a second under two pinned glasses): 14-16 uploads a second against 0; no long task in most seconds once the machine was quiet. Prices (500 rows by style each second): 5-10 uploads against 0, long tasks 218-384 ms a second against 109-347. Carousel one picture a turn against 0. Drag one picture once let go. Rest, Clock, Marquee 0. Virtual, Chart as docs3.
## Left: inline style changes stay unheard while such a script runs (docs3 never heard them).
## False: Dialog (round42/app) 12339 px at 6 s, 0 at 20 s, docs3 the same; Details, Wrapped, Theme, Shell, GrowBeside, KitTabs, Words, Filter, LoadMore failed under load only.
