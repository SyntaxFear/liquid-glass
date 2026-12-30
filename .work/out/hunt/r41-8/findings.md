# r41-8
Oracle: a picture two seconds after the step, and again once every glass was told to look anew (`resize`), as in rounds 39 and 40.
## A? engine.ts: glass that stays (a pane, bar fixed at the foot; one over a box that scrolls) goes on showing what the page had there before it moved
pin.cjs, main, light, px off: Faq (kit's Accordion opens above) 23171; Details 12557; Notice (a line at the top is closed) 18228; Panels (`hidden` on settings' panels) 24132; ShopFoot (rows filtered out) 11253; Late (picture without a size comes) 24429; Shell, ShellShop (the same in a box that scrolls) 23308, 10459.
Beside: Wrapped (photo in a box of its own behind a section that grows) 8533; Keyed, KeyedPhoto, KeyedFade (another absolute element behind) 24166, 24395, 4577; Cover (an absolute cover taken away) 24168.
Right in main: Shop (navbar at the top), RouterFade, Theme (transition).
With patches.cjs: Faq, Details, Notice, Panels, ShopFoot, Late, Shell, Wrapped, Keyed, KeyedFade, KeyedPhoto 0 px.
Cost (due.cjs, 100 parts and a pinned one): Lines main 12 pictures / 73 draws, patched 18/70; Tick 0/0, patched 21/15.
At 5 s of rest in main still: Faq 15371, Notice, ShopFoot, Panels as above. Dark main: Faq 21865, ShopFoot 12346, Notice 18584. Patched dark: Faq, Shell, Wrapped, KeyedFade, Notice, ShopFoot, KeyedPhoto, Late 0 px. Cover is NOT healed by the patch (24168).
Patched right.cjs Router, RouterDeep, GrowPhoto, BgPos: 0 px. over.cjs: the same in main and patched. A dialog of the page over 100 parts: 0/0 main, 2/1 patched. Quotes, Chat: no dearer.
## A glass-layer.tsx:966: `fixed inset-x-4 bottom-4 md:static` (or any `md:static`): from the breakpoint on the glass is drawn in the top left corner of the page, the words stand bare (static.*). Card, Input, Textarea, Button; docs3 too (Card). Patch 7.
## A glass-parts.tsx (round 40): the same classes: Textarea 35 px wide on a desktop (115 with a placeholder), Input 253, Stepper and Table 0 in a row; docs3 288 (place.*, parts.*). Patch 6.
## B dom-snapshot.ts:203: an inline SVG that changes (a chart's new data, another fill) is never pictured again, also when the glass is told (svg.*). Patch 5.
## Seen, left
`mx-4` on Input, Combobox, Date Picker, Textarea in a grid: 16 px out on the right (docs3 the same). `w-full mx-4` on Button, Button Group, Toggle Group in a flex row: the same. Lost context: old glass stays plain CSS, new glass is drawn. Accordion's pill shows a ghost of the heading at 2 s on this slow machine, gone at 5 s.
