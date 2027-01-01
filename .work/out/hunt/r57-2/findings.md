# r57-2
## B1 shortcut-recorder (its docs): Space, as its page's own example holds it for "Play and pause", takes Space away from every button
Who: a page that binds `space` with `useShortcut(keys, play)` as Usage says. With the keyboard on "Next song", a Switch or the recorder itself, Space plays and nothing is pressed (Enter still presses a button, but not a Switch). UI SDK's useShortcut only spares fields one types in.
Repair (docs, src/docs/content.ts, text under "Single keys"): bind a bare Space with `when: () => !document.activeElement?.matches('button, [role=button], summary, input, select')`.
space.tsx + sp.cjs: Plain fails 3 of 4, Careful passes all.
## A1 control-center, and every glass button through GlassSwap: words with a running figure are blank for as long as it runs
Who: a visitor who pulls a lamp's slider in Control Center's own example "Out of a button" ("Each lamp's slider and its switch are one value"): the tile's "80%" is gone during the whole pull and comes back 0.3 s after the hand has let go. The same with a filter: a slider over a GlassButton "Show 95 homes" leaves an empty button while it is pulled. Mouse and finger.
Why: each new text begins the letters' 0.4 s anew at nothing.
Repair: glass-layer.tsx GlassSwap: where only the figures changed, less than 300 ms after the change before, the new text is simply there (patches.cjs, 3 edits). The first step and every change after a rest play as before.
pull.tsx: pull.cjs (Lamp: fails now 22 of 22 looks unseen, passes), filt.cjs (Filter, prints); demo.cjs (the docs' demo itself, pictures). Development under StrictMode clean.
## Seen, left
- duration-picker: a `max` that gets smaller under a chosen value (another hall): the longer time stays, faint, and the form sends it (as `min` given later, round 38). hall.tsx, h2.cjs step 6.
- drawing-canvas: a refusal by the server puts the focus on "Pen" (the group says the message), an empty one on the sheet (serv.cjs).
- UI SDK's unseen announcer keeps "Enter the security code of the card." after the card is whole (c1.cjs).
## Apps
tailor (t1, t2 keys, g1 glass), hall (h1, h2, g2), sound (s1, s2, g3), power (p1, p2, g4); T=1 is the phone with a finger. Small: card, space, serv, desc, pull.
