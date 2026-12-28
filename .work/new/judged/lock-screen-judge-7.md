# Lock Screen at ed5c4e37, judge-7: 98, still passed, no A open
Changed after the pass: a refused code is taken out of the field. I had missed that a press on a cell after a wrong code made the right one fail; the hunter found it.
Ran: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and the code demo with a mouse and with a finger: a wrong one, the same wrong one at once, a press on the third cell, the right one. Each wrong one leaves four empty cells in red, the words and the focus; the right one opens after the press; the focus is on "Lock the page", and locked a second time the field is empty and says nothing.

---
The time before:

# Lock Screen at dfbfae8b, judge-7: 98, passed, no A open
Parts 20 · surface and light 19 · sizes 15 · greys and contrast 15 · hover, press, focus 10 · motion 15 · demos and page 4.
Ran afresh: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and the hero with glass on a light page, a dark one and with reduced motion, locked and opened by keys twice.
Both are gone. The messages lie on the same dark glass on both pages, with the picture seen through it. End opens and the focus is on Lock; Enter there locks and the slide has it; End, and Lock has it again, in all three.
## B
1. Once in six, on this slow machine with three runs going, the group had its plain black ground and not yet the picture through it four seconds after the page came; in three more, with less going on, it was right within two. It is read either way (better, if anything), so nothing to repair now. If somebody meets it on a real one: glass that comes after the fade has ended is not told to look.
## Not seen
Safari, Firefox, a real phone and its keyboard, a real screen reader.

---
The first time:

# Lock Screen at d7088e90, judge-7: 93, two A open
Parts 20 · surface and light 18 · sizes 15 · greys and contrast 13 · hover, press, focus 8 · motion 15 · demos and page 4.
Ran: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and scenes of my own (the hero with glass on a light and on a dark page; a white wallpaper at 700 px with a button on either side; the window without a wallpaper, with a wrong code and then the right one; text at 200% right to left; by keys alone from Lock to open and back). Lines in `glass-lock-screen.tsx`.
## A
1. **On a light page the messages of the hero are grey glass, and their quiet line cannot be read well enough.** With glass drawn, after four seconds: the ground under "The jeep leaves" is rgb(98 98 98) with words of (208 207 207), 3.92:1; the same demo on a dark page has (9 9 9) and 9.6:1. The lock is meant to be dark on both. Its `data-theme="dark"` turns the words, the glass still comes out by the light page (I have not found where; `engine.ts:1034` reads the colour of the page's root, and would be my first look). Repair: the glass inside looks the same whatever the page is, or it has a darker ground there. The case: the hero in both themes, quiet words 4.5:1 on what is drawn under them.
2. **With `inline` the focus is lost, both ways.** In the hero, by keys: Enter on Lock leaves the focus on `body`, since its button has become inert; End on the slide opens it, and the focus is on `body` again. Who hears the page begins at its top each time. The page says it "takes no focus as it comes", which is right for one that comes locked, but not where the focus was in the box it covers. Repair in `useCovers`: if the active element is in what is made inert, remember it and give the focus to the slide; as it lets go, if the focus is in the cover or on `body` through it, give it back to that one, and where there is none to the first that can have it in the box. The case: Lock by Enter, the slide has it; End, Lock has it.
## Your two choices
Both right. The words of the slide have 7.4:1 on the picture, and the two buttons over the slide keep its way at 340 px and at 200%.
## Good
It says plainly that it protects nothing. A wrong code can be typed over at once; nothing of the page is read through it without a wallpaper; the clock takes the size of its place.
## Not seen
Safari, Firefox, a real phone and its keyboard under the code, a real screen reader.
