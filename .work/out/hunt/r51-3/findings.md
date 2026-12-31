# r51-3
Apps: shop.tsx (a blanket shop), dash.tsx (a team's log), desk.tsx (a hotel's check-in). run.sh <app> <script>.
## B1 cascader: after Retry in the third list the focus is on the first row of the first list
A visitor with the keys (or the mouse, who goes on with them): For the house > Blankets > "Could not load" > Retry. The focus should wait on "Blankets" (docs: "While a list is fetched the focus waits on its row"); it is on "For the house", two lists back. glass-cascader.tsx:308, patches.cjs; s3.cjs (ONLY=1 prints it: "asked … For the house" now, "asked … Blankets" with it).
(s3.cjs with ONLY=1: 1 fails now, 0 with the repair.)
No A. Everything else kept: shop s1, s2, s4 (phone), s5 (cloud, glass); dash d1, d2, d3 (phone), j1; desk k1 (TOUCH=1: tablet); glass g1, g2, g3; development without a word in the console.
Seen, left: Treemap's colours go by place, so a group that is deleted changes the others' (`tone` on the group); GlassVirtualList asks for more while it is still empty; "Serif Two" as a bare font-family is no CSS (a test's own name).
