# Notification Center at 434024ae, judge-inputs: 96, one A open
| kit's parts | surface | sizes, type | colour | hover, focus, what it does | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 6 / 10 | 15 / 15 | 5 / 5 |

Lines are in `src/components/liquid-glass/glass-notification-center.tsx`.

## A
1. **What was cleared comes back when the parent answers late.** `items` yours, answered after 300 ms: "Clear Days", 60 ms later "Clear Code": both answers in, Days is there again (`abcde`, wanted `abde`); by keys with 80 ms between the same. The layout effect that writes `now.current = items` runs after every render, also the one that `near`, `within` or the minute causes, so the second change starts from the old list. Give it `[items]` and leave the `gone` loop in an effect of its own without a list (tried: right both ways). It is still short of three changes across two answers: `useAnswers` with the ids and `read` as its key would hold that too. The `Late` scene clears only one: add two within the wait.
   The bell has the same by reading, not tried: `latest.current = items` on each render, and closing before the answer sends the old list back, marked as read.

## B
1. `readOnClose` marks what nobody saw: one behind "1 more" is read after Escape (seen: `e` of five in Mail), and one below the edge too. The page says "what one has seen there is read once it closes". Either leave out those behind a fold, or write "everything in it is read once it closes".

## Ran
Demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: panel and glass over blue to red in both themes, the bell shut and open in both, the same list with and without marks, five quick presses on the bell, news from outside while it is open, inside a Dialog with a bell in it (the first Escape shuts the bell's pane alone), greys and sizes measured (17, 13 px; quiet text 70% of the ink).

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness. Its own swipe test was read, not repeated by hand.

## Again, at 91aa6cd5: 99
The A is closed: list and bell hold what was asked last (`useAnswers`, read; its scenes, `soon` among them, pass here). The B is closed: the page says it. No A open.
