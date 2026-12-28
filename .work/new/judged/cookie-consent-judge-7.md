# Cookie Consent at 05a427f3, judge-7: 98, passed, no A open
Parts 20 · surface and light 20 · sizes 15 · greys and contrast 15 · hover, press, focus 10 · motion 14 · demos and page 4.
Ran afresh: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and my keys again.
Both are gone. By Tab from the top: Privacy, Only necessary, Accept all, Choose, and then the page's first link. Its title is said once it has come. Answered by keys, the focus is on the link that had it before; asked for again and saved, on the button that asked; the line that was said is empty then. From the first link, Shift and Tab goes back into the card.
Nothing new to repair. (The card's place is now an empty `div` at the start of `body`: a page that styles `body > :first-child` would meet it. One clause on the page, if you like.)

---
The first time:

# Cookie Consent at 54861bb4, judge-7: 94, one A open
Parts 20 · surface and light 20 · sizes 15 · greys and contrast 15 · hover, press, focus 7 · motion 14 · demos and page 3.
Ran: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and scenes of my own (written first on a page of 1400 px with a link and a button after it: by Tab from the top, Escape, Choose, a switch, Save, asked for again, Escape; an answer kept by the page, right to left at 390 px with letters at 200%; with glass over three colours, light at 700 px, dark at 390 px, shut and open). Lines in `glass-cookie-consent.tsx`.
## A
1. **The keyboard comes to it last, and nobody is told that it is there.** Written first in the page, as your page and the head of the file ask, it is still put at the end of `body` (`container={body}`, 195). Tab from the top went: first link, Cookies, and only then Privacy, Only necessary, Accept all, Choose. On a real page that is behind every link there is, with the card lying over the foot of the window all the while; and who hears the page is not told of it either, since it takes no focus and says nothing. "So that the keyboard comes to it first" is not so today. Repair: a place of its own as the first thing in `body` (made once, `body.prepend`), and that as the `container`; the card is `fixed`, so nothing is seen to change. The case: written first or last, the first Tab from the top is on the card. With it one line said aloud as it comes by itself (its title, in a `role="status"` that is empty first) would tell who hears the page.
## B
2. Answered by keys where it came by itself, the focus falls on `body`. Right while the page has not been touched, and with 1 it then goes on with the first thing of the page; if the focus was somewhere before the card was reached, give it back there.
## Your choice
Right: yes and no weigh the same, and no demo asks by itself.
## Good
Nothing is on beforehand, Escape is no answer and shuts it once there is one, only `true` is a yes, and what is asked again shows what was chosen. The press that falls on a button that moved under it is a case few would have thought of. It is read on every ground I gave it, and at 200% it scrolls in the window.
## Not seen
Safari, Firefox, a real phone, a real screen reader.
