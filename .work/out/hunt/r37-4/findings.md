# Hunter 4, round 37
App: "Atelier Vera", a school for drawing and dance in Porto. Pupils and parents use it on the phone and the teachers on a computer: stories, first steps and votes on Today; take a plan and give the address on Join; draw homework, make a poster, find a room in Studio; the wall of works in Gallery; the teacher's lesson plan, fees and requests in Teach.

A hotspot: on a phone, a point in the right half of a picture that stands near the end of its page (the docs own code): the press makes the page jump up (338 px of 844) and the card opens out of the window, under its foot. First moment of the card: `relative` inside a box with `translate`, 256 px wide from the point: a phone lets the page out to 546 px, the window is 1182 high for that moment, the scroll is clamped. glass-hotspot.tsx:99 (place) and 123 (card). patches 1, 2. pg.cjs

A heatmap: `defaultActive` or `active` there from the start (docs API: "`defaultActive` for the first one"), real glass, light and dark: the cell that is read lies empty under its lens, as one without data ("28" and no colour), and stays so. The grid fades in after the lens has taken its picture. glass-heatmap.tsx svg: look again when it is there. hm.cjs, patch 3.
(heatmap: judged A; Funnel, Treemap, Word Cloud looked at: fine. The standing heatmap test passes with the repair.)
B popover (seen through Calculator's demo): `aria-label` on GlassPopoverContent is without effect, the dialog is called by its button. pop.cjs, patch 4.
B calculator, demo Field: "Work out" 48 px beside a field of 40. pop.cjs, patch 5.
