# Round 54, hunter 6
## B1 virtual-keyboard (docs): `send` does nothing in a form with two fields and no button
Who: a developer who takes the demo "An address" (a form with one field, no button, `labels={{ enter: 'send' }}`) and adds a second field. The key is dead. It is the browser's own rule, which `strike` keeps (glass-virtual-keyboard.tsx:134), but neither the page nor the demo says it. Script num.cjs.
Repair: one sentence in content.ts under the example glass-virtual-keyboard-email.

## Seen, left
- Country Picker's open list covers the keys of a Virtual Keyboard right under it (fest1, both builds): on HUNT54's list already.
- Return / the last key with two fields and no submit button: browser's rule (B1 is only the sentence).
- Scatter Plot: reach of 48 px; `active` is null once another control is pressed; a 0/100/200 scale uses half the width on a phone.
- Tree Table: scrolls sideways at 326 px. Page Header: name half under its back button at a small scroll. Card Stack: "1 of 1" said twice with one card left.
- A toast over the header and the island; focus on the body where the page takes the pressed control away.
## Not tried
- Keys alone on pod and chess; Select in fest's header; the episode page of pod with a finger; Month Picker's pane in dark over colour judged after 10 s, not at 2.5 s (software graphics).
