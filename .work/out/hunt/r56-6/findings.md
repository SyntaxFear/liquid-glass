# r56-6
Apps: lost.tsx (a city's lost property), others below. `./run.sh <tsx> <cjs>`, TOUCH=1, PROD=0, FIX=patches.cjs.
## B1 virtual-keyboard: one that comes with a press on a button "Keyboard" writes nowhere until the field is pressed again
Who: a visitor at a counter or kiosk whose page shows the keyboard only when asked for: in the field, press "Show the keyboard", press letters: the keys go down, nothing is written (mouse, finger, keys). The page says it writes in the field that "had it last"; it only listens once it is there (glass-virtual-keyboard.tsx:217-225). Nothing is lost, a press on the field helps: a B.
patches.cjs (2 edits, glass-virtual-keyboard.tsx). kb.tsx/.cjs: 3 fail twice, 0 with it (and a keyboard in a dialog still does not write behind it).
- treemap: lost (what was lost by place: months, an empty one, the largest shown by a button, dark in the middle; mouse, finger, keys, glass): right.
- tree-table: lost (rooms and shelves: a room fetched, failed first, ticked, sold in an alert, undone; mouse, finger, keys, StrictMode): right.
room.tsx (an escape room: book, play, times, words)
- coupon: room (refused, then taken, taken back by the page, one expired, kept over pages; mouse, finger, keys, glass): right.
- leaderboard: room (the team put in by the lock, its time changed on wheels in a sheet while it moves from a step into the list, two rooms, one alone, one without a time): right.
- word-cloud: room (comes late, one's own word added on the screen's keyboard, read by mouse, finger, keys; dark by the sweep while one is read, glass): right.
- flip-card: room (three hints that cost time, turned by press, button and keys, kept over pages, glass in mid turn): right.
- wheel-picker: room (how many, in a form beside a duration, one entry off in another room, reset; a lock of three wheels: flicked, typed, arrows from wheel to wheel): right.
desk.tsx (a translator's desk on a phone)
- barcode-scanner: lost (a tag in a dialog's form, scanned, typed, Escape while it reads, again), desk (books one after the other on a tab that is left and come back to, stopped by key; glass): right.
- icon-picker: lost (required in a form, searched, suggested, reset), desk (on a button of one's own in a sheet, the bin, the panel as a page's setting; mouse, finger, keys, glass): right.
- duration-picker: room (in a form, half an hour to two, minutes and seconds in a sheet that change a board), desk (in a sheet per job, typed 12, End, drag): right.
- card-stack: lost (claims answered and given back), room (looped), desk (bare, each a Flip Card: turned, swiped, taken out, all gone, filled again; glass light and dark): right.
## B2 virtual-keyboard: after the field has gone out of sight, a key still writes in it, unseen
Who: at a counter where questions stand on a Card Stack, a Flip Card or a tab kept in the page: one goes on ("Previous card", "Turn over", another tab) and presses a key before pressing the new field: nothing is seen, and the letter is in the answer before (hut: "9 nights" became 91 on the card under the pile).
glass-virtual-keyboard.tsx:90 `el.isConnected && ` -> `el.getClientRects().length > 0 && !el.closest('[inert]') && ` (patches.cjs 3). kb.tsx, kb2.cjs: 2 fail twice, 0 with it; virtual-keyboard's own tests pass with all three.
hut.tsx (a mountain hut), kb.tsx, news.tsx (small)
## B3 notification-center: the row one is at folds away as news comes into its group; the focus goes to the page, an open menu shuts
Who: somebody with the bell open in a live app: at the last row that shows (or with its "..." menu open) two more of Mail come, and the row goes behind "2 more" under the hand. The page says that while the pointer or the focus is in it groups keep their places, "so nothing moves away from under a hand". Nothing is lost: a B.
glass-notification-center.tsx, Group (:375-382) and its use (:543), patches.cjs 4 to 6. news.cjs: 7 fail, 0 with it.

## A1 font-picker (and every Combobox, Country Picker, Time Zone Picker): a choice made from an empty field cannot be emptied; the field looks empty, the old value stays and is sent
Who: anyone who chooses a row in a field that began empty, without typing, then selects the name and deletes it (mouse, keys, finger; glass or not; `value` or not; in a form too). Nothing is told, the list does not open, Escape does not bring the name back, leaving changes nothing, the form sends the old one.
Why: `typedInput` (glass-field-list.tsx:146) gives the name as `defaultValue`; an input nobody has typed in shows it, but React's own note of the value stays ''. Emptied is then nothing new to React, and no change event comes. (With a `defaultValue` at first, or after a typed letter, it works.) The cross works.
Repair tried: glass-combobox.tsx, patches.cjs 7 and 8. clear.tsx, clear7.cjs: 21 fail, 0 with it, StrictMode too; clear8.cjs (glass, finger): 2 fail, 0 with it. Own tests of font-picker, country-picker, time-zone-picker, address-input pass with all patches.
- virtual-keyboard: qwertz in a form, in a dialog, under a card stack: B1, B2
- notification-center: toasts with undo, a sheet with swipe and menu, live arrivals: B3
- theme-switcher: compact in two bars, three words in a settings row, two with one storage, system and back: all right
- font-picker: a font that fails, a form refused by the server, another taken: A1, emptied it keeps the old font
