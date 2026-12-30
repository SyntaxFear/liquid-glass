# Hunter 2, round 33

Repairs: `patches.cjs`. Scripts run with `T=<name> ./run.sh` or `F=flips ./run.sh`; add `PATCH=.work/out/hunt/r33-2/patches.cjs` for the repaired run.

## A
A1 flip-card, `glass-flip-card.tsx:62`: PRESSED does not know the kit's own dragged controls. Pressing or dragging a Range Slider, Knob, Equalizer, XY Pad, Viewer 360's ring, Compare Slider, colour or gradient panel, Slide to Confirm or a Map's buttons on a card turns the card over. The page promises "Links, buttons and fields on a card keep their own press" and names "A widget with its settings on the back". Add `[data-drawer-no-drag]`. Script: `F=flips`.

## B
B1 ask button (coupon, also Product Card, Shopping Cart, Pricing Table), `glass-ask-button.tsx:101-108`: hidden by React's Activity while the answer is on its way, it says "Checking" for good when shown again. `setSaid('idle')` in the `[of]` cleanup. Script: `T=act`.
B2 map, `glass-map.tsx:1096`: without `value`, hidden by Activity and shown again, the visitor's pan and zoom are lost. Script: `T=act`.
B3 viewer-360, `glass-viewer-360.tsx:549` (throws on blur when hidden by Activity with the focus in it) and `:480` (`disabled` during a flick does not stop it, onValueChange goes on). Scripts: `T=act`, `T=mid`.
B4 radial-menu, `glass-radial-menu.tsx:403`: `disabled` while it is held or pulled still opens or chooses. Script: `T=mid`.

## Numbers (5 s at rest: frames/timers/changes/requests/calls; then listeners, observers, nodes after 30 times coming and going)
equalizer 0/0/0/0/0; as before
coupon 0/0/0/0/0; as before
flip-card 0/0/0/0/0; as before
activity-feed 0/0/0/0/0; as before
viewer-360 0/0/0/0/0; autoPlay in view about 60 frames a second, out of sight 0; as before
page-header 0/0/0/0/0; as before
tree-table 0/0/0/0/0; as before, a fetch on its way is aborted
map 0/0/0/0/0, with real glass after about 5 s in software GL; as before
bento-grid 0/0/0/0/0; as before
radial-menu 0/0/0/0/0; as before
cookie-consent 0/0/0/0/0; as before (314 listeners after 5, 35, 65 and 95 times, `T=leak`)
dock 0/0/0/0/0; as before
footer 0/0/0/0/0; as before
seat-picker 0/0/0/0/0; as before
