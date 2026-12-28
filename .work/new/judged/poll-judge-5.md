# Poll, judge-5: 99. Passed.
Judged at `2cc3eb0e` (`claude/project-thread-0ce1ia`; the poll as at `807e7f19`). A: none. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
1. **B** (a dot at the end of a line). `src/components/liquid-glass/glass-poll.tsx`, the line at the foot: a note that has no room beside the number goes to the next line, and the "·" stays behind at the end of the first ("4 votes ·"). Put the dot and the note in one `span` and cut what hangs over at the start, or let all of it be one run of text with the dot between.

## Run
- The builder's own: scenes, edges, shoot (two demos) ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.
- Of my own, with pictures: before and after the vote, ended, off, several answers; light, dark, without WebGL2 from right to left, forced colours; panels in dark, white, green and red places; 288, 180 and 120 px, very long and empty answers, a sign before one, none at all; on a panel.
- Arrows only move, Space votes, Enter sends the form, Tab goes on; the shares are said once; reset takes them away; the same answer pressed twice is one vote; one that is off takes none.
- A value of yours that stands still, `null`, one that is not there; required with nothing chosen; `voters` of 0; results always and only at the end; votes of 0, less than 0 and none; Arabic. Read out as a group with its question, "At the lake 1%, Your vote".

## Not seen
Safari, Firefox, a real phone, a screen reader.
