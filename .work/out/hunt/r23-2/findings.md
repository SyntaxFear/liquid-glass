# Round 23, list 2
A sign-in-buttons: `error` that is cleared as a button is pressed (`setError(null)` in `onSignIn`, or the address is cleaned) and a promise that then fails: nothing is said at all, the button is just ready again. glass-sign-in-buttons.tsx `end`: `over: error` is the `error` of the press, so what is said is thrown away in the next render. b/SignCleared, b/SignOwn, patches.cjs. Also in docs3.
B comment-thread: `onSend` that gives back a query which runs only once awaited (Supabase's builder): never sent, the field is emptied. b/TalkLazy.
B comment-thread: toCommentTree with one id twice (overlapping pages): both stand there, React warns of the key. b/TalkOdd.
B gantt-chart: tasks made in place + the parent draws anew while it saves: the bar goes back to its old days, then on. b/LateGantt.
B funnel-chart, gantt-chart: browser text at 24 px or more ("Very large"): the drawing measures its words at 12 px (`widthOf`) and writes them in rem: 12,480 lies on 100 % (9 px at 24, 30 px at 32), Gantt's names on their bars. f/Charts. By reading the same: heatmap, radar-chart, sankey-chart, treemap, chart.tsx:1062.
B like-button (docs): `pressed` that comes later than `count` counts the visitor twice (128 becomes 129). b/LikeLater.
Seen, left: Booking Slots in a box under 304 px on a wide window cuts the month at both sides (Calendar has a width of its own); numeric ids in Gantt's `after` draw no arrow (types forbid them); `value="local"` of Time Zone Picker shows "local" (only defaultValue takes it).
