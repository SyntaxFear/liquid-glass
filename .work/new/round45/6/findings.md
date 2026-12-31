# Round 45, hunter 6
## B1 viewer-360: photos and angle that come together from the server: the first drag jumps back to the front
`images={thing.images}` is [] at first, then 36 photos with `value` 90. A drag to the right tells 0, 10, 20 and not 100, 110. Round 44's `given === undefined` (line 358) no longer brings `at` along, and the branch for another set (line 355) sets only `asked`, so useAnswers sees nothing to put right. a.cjs ONLY=fetched. Repair in patches.cjs.
