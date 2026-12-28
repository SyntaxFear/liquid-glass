# Radial Menu at acaae04b, judge-7: 98, passed, no A open
Parts 20 · surface and light 20 · sizes 15 · greys and contrast 15 · hover, press, focus 10 · motion 14 · demos and page 4.
Ran afresh: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and the corner again in both themes, with glass and without, and a tinted one on a dark page without glass.
Both are gone. The icons are read on the blue and on the yellow; the tint, the light page and the glass are as they were. The page says what to do in a small box.
Nothing new to repair.

---
The first time:

# Radial Menu at 5b1f3c24, judge-7: 95, one A open
Parts 20 · surface and light 18 · sizes 15 · greys and contrast 12 · hover, press, focus 10 · motion 15 · demos and page 5.
Ran: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and scenes of my own (the hero with glass, light, and dark right to left; the corner in both themes, with glass and without; a tinted one; fourteen; eight in a box of 160 px; the page scrolled while they are out; pulled with a mouse; Space, End, Space; opened with the mouse and gone on by keys). Lines in `glass-radial-menu.tsx`.
## A
1. **Without WebGL2 on a dark page the icons cannot be read over what is bright.** In your corner demo "Text" is white on (241 207 118), 1.5:1, and "Draw" on the blue 2.8:1; an icon needs 3. With glass both are right, on a light page too. GlassButton's frost for a dark page is 10% white, made for a dark page behind it, and this menu is for "a canvas, a map or a picture". Repair at 477 and 483: the ground that Input and Search have there, `dark:bg-neutral-900/70`, only where there is no glass and only for the clear one, so that a tint and a colour of the caller's own stay. (I found the same in Hotspot; one repair for both is best.) The case: the corner demo, dark, `nogl`, 3:1 for each icon.
## B
2. More actions than there is room for: in a box of 160 px that cuts, eight stand as if there were no box, and four are cut in half. Nothing can hold them there, and the page says to give it room; it could say that the box has to be let out (`overflow-visible`) or a GlassMenu taken.
## Good
Pulled up and let go, the one on top is chosen and the ring is gone; opened by a mouse, the arrows go on from the first. The names stand on the outer side. Fourteen are one even ring. In the corner the arc keeps inside, and the page scrolls with it. A ring that is turned round half way comes to rest where it should.
## Not seen
Safari, Firefox, a real phone, a real screen reader, real smoothness.
