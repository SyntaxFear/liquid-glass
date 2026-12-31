# Round 54, hunter 1
Apps: air.tsx (airport: air1 mouse, air2 finger, air3 keys): nothing. Seen, left: a page that disables the pressed button in a Sheet: the next Tab touches the tab panel behind once.
gym.tsx (gym1 mouse, gym2 finger, gym3 keys, gymg glass): nothing.
sky.tsx (weather desk: sky1 mouse, sky2 finger, sky3 keys, skyg glass).
## A1 code-editor: on a phone (Android's keyboard) a bracket or a quote one types is lost
What a phone's keyboard hands over comes without a key; `put` runs inside that command, the browser holds `input` back until it is over, and React draws the old text over the new one first. `{`, `(`, `[`, `"`, `'` never arrive. glass-code-editor.tsx:369, patches.cjs; ed3.cjs over sky.tsx (Input.insertText = the way of commitText): 13 of 14 fail in each of 4, all pass with the repair.
## A2 sheet, dialog (met with scroll-progress as its page writes it): long words in a Sheet or a Dialog cannot be read with the keys
A sheet of rules with "No" and "I agree", or with words alone: Tab goes from button to button, Page Down does nothing, what is under the first screen is never seen. A browser stops at such a box by itself; UI SDK's pane keeps Tab and knows only [tabindex], buttons, fields. glass-sheet.tsx:287 GlassSheetBody, glass-dialog.tsx:340 useScrollingWords (both descriptions). patches.cjs; sheet.cjs over sheet.tsx: 5 of 7 fail, all pass with the repair (ring.cjs: a picture of it; top.cjs: UI SDK scrolls the box 16 px as it gets the focus, hence the listener).
claim.tsx (insurance: claim1 mouse, RTL=1 claim1 right to left, claim2 finger): nothing.
pod.tsx (podcast's back office: pod1 finger): nothing more.
