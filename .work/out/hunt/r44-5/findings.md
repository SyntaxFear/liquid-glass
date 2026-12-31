# Hunter 5, round 44
## A1 xy-pad, viewer-360 (all that use `useAnswers` under a move of the pointer): a page that sets the value one frame later
The page keeps `value` and sets it in `requestAnimationFrame` (as one does that is told 60 times a second). After one drag:
- XY Pad: `onValueCommit` does not run for any later press (5 of 5), so a page that saves there keeps an old value. Also on a fast machine.
- 360 Viewer: turned once by hand, "Turn by itself" stops by itself within a quarter of a second.
Why: glass-parts.tsx `useAnswers`: `prompt` is set where one render holds both the step and its answer. React draws a pointermove later, together with what was set in the frame after it. From then on each answer that comes a frame late is a refusal.
Repair (patches.cjs 1 to 3): that render is made at the end of the event. Script f.cjs (6 fail, 0 with it); clamp.cjs: a page that refuses at once is still followed at once.
## B1 viewer-360: value answered 200 ms late, arrow keys at an ordinary pace: one step is lost (150 for 180)
glass-viewer-360.tsx: `asked` was put back to the page's old value by the render in between. patches.cjs 4; c.cjs ONLY=view SET=late200.
## B2 json-viewer: `expanded` answered 200 ms late, two rows opened within that time: the first is shut again
patches.cjs 5 and 6; c.cjs ONLY=json SET=late200.
No A or B: the other twelve.
