# Weather Card, judge-6: 99. Passed. No A.
Commit 11ec69e9. Parts 20, surface 20, sizes 14 of 15 (B1), colours 15, hover and focus 10 (the hours alone take the focus, from Scroll Area), motion 15, demos 5.

Run: scenes, edges, shoot (both demos), check and consistent all pass. My own, light and dark: a name of 58 letters with a long sky and a long day; all nine skies in the hours; a number that is missing now, and a high that is missing; low and high the same; on a Card over night blue, red to orange, white, green to yellow; from `w-24` to `w-56`, also right to left in Arabic. Read whole: times are those of the place's wall, nothing reads a clock.

## B
1. The large number does not stand under the name of the place: "16°" begins 4 px and "-14°" 5 px further in than "Lisbon", since every sign in the counter is as wide as the widest. At 44 px it shows. `glass-weather-card.tsx`, the `<p>` with `text-[44px]`: add `ltr:-ms-[3px]` (right to left the ° stands at the edge, there it is right). No second judging.
