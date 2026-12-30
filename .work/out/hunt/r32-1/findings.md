# Round 32, hunter 1
battery: rows 1 (sheet bottom/left, popover, dialog, tabs, collapsible, fixed, carousel), 2, 3 (value+max, null and back, charging+low), 5; 4 and 6 do not apply. Nothing.
storage-meter: rows 1, 2, 3 (data+max, more than six, none, over full, max 0 and back), 5; 4 and 6 do not apply. Nothing.
analog-clock: rows 1, 2, 3 (at+timeZone, no moment, seconds off and on, size), 5; 4 and 6 do not apply. Nothing.
B booking-slots: without `onMonthChange`, whoever has turned to November and then picks another dentist (new `slots`, all in October) keeps an empty, struck-out November, a month past the last time, with the times of October 21 beside it. pairs2.cjs (S=book), doc.cjs; patches.cjs 1.
transfer-list: rows 1, 2 (sm, lg), 3 (options+value longer, shorter, none, back; disabled+value), 4 (hold, late, refuse), 5; 6 nothing changed. Nothing.
equalizer: rows 1, 2, 3 (bands+value, limits+value, none and back, disabled+value), 4, 5; finger in sheets and carousel. Nothing.
xy-pad: the same. Nothing.
testimonial: rows 1 (also `lines` in a panel that was hidden), 2, 3 (words+lines, rating null), 5. Nothing.
leaderboard: rows 1, 2, 3 (items+max, podium, goodWhen, none, one score), 5, 6 (round 31's first step in the middle with one, two and three). Nothing.
org-chart: rows 1, 2, 3 (items+value+expanded, none, back), 4, 5. Seen, left: on a very busy machine the chosen plate stands without its words for up to half a second as the page wakes with a `defaultValue` (glass before its picture; lens4.cjs).
coupon: rows 1, 2, 3 (code+applied, expires), 4 (hold, refuse, own), 5. Nothing.
joystick: rows 1, 2, 3 (axis+directions, size+axis, disabled+axis, all while held), 4 has no value, 5. Nothing.
booking-slots: rows 1, 2, 3 (slots+value, slots+loading, min+value, disabled+value), 4, 5: the B above.
story-viewer: rows 1 (from a row in every place), 2 (390, 700 by 380, 1200, 1700), 3 (open+person, people+person, nobody, back, fewer stories, half way shut), 4 (own, page's), 5. Nothing.
B back-to-top: in a GlassSheet that comes from the top (`side="top"`, its text in a GlassSheetBody) it never comes, however far one reads: the handle is under the box, so the button's place ends 6 px past the box and it finds nothing to go by. toptop.cjs (3 fail, pass with patches.cjs 2; the standing tests of the component and of rounds 23, 29, 30, 31 pass with it).
back-to-top: rows 1 (page, box, fixed, sheets from all four sides, tabs), 2 (sizes, extended), 3 (content shorter and back), 5 (three places, ring), 6 (a pane that is itself what scrolls: whole). 4 does not apply.
