# Poll, judge-6: 98. Passed. No A.
Commit 26c8e72a. Parts 20, surface 20, sizes 14 of 15 (B2), colours 15, hover, press and focus 9 of 10 (B1), motion 15, demos 5.

Tried by hand, light at 720 px and dark, right to left, at 390 px: Tab and the arrows move and send nothing, Space votes, a click changes the vote, one that is off is off, a refused vote shows nothing; a form has the values and its reset puts them back; reduced motion has no moving bars; the results are said once. The dot before the note goes where the note has a line of its own (180 and 320 px, both directions). File and handoff read whole.

Run: scenes, edges, shoot (both demos), check, consistent: all pass.

## B
1. `glass-poll.tsx:210`, `move`: after two arrows down, Shift+Tab does not leave the answers but goes back to the first, for the place of Tab stays there while there is no vote. Repair: in `move`, before the arrows: on `Tab` with Shift, give the focus to `[data-poll-well][tabindex="0"]` of the group and let the key go on. A line in the scene.
2. `glass-poll.tsx:233`: with `voters` the number is of people, and the words say "51 votes" where 50 others and the visitor have voted with several answers each. Repair: with `multiple` and `voters`, `person` / `people` in place of `vote` / `votes` by default. The demo then needs no `votesLabel`.
