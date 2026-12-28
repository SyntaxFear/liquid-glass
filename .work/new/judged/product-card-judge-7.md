# Product Card at 69ed6931, judge-7: 96, one A open
Parts 20 · surface and light 20 · sizes 14 · greys and contrast 15 · hover, press, focus 9 · motion 14 · demos and page 4.
Ran: CHECK PASS, CONSISTENT (three files), tsc the 2 known, scenes ALL PASS, edges ALL PASS, shoot ALL PASS, and scenes of my own (states on plain, glass, dark glass, panel, dark card; 390 and 320 px in German; quick prices; Tab order; the ask button in four sizes). Pictures looked at.
## A
1. **`locale` reaches the price and not the stars.** `locale="de"` on an English page: "1.299,50 €" under "4.5 (1,284)", and read out the same. The page's row says "the language of the numbers". GlassRating takes none (`glass-rating.tsx:134`, `usePageLocale()`): shared, an optional `locale` prop there, `usePageLocale(locale)`; then `locale={locale}` on the `GlassRating` of `glass-product-card.tsx`.
## B
1. The heart comes **before** the name with Tab (measured: Keep, name, inside, Add), and the page says "Tab goes to the name … then to what is pressed in it, then to the button". Say it on the page, or put `mediaAction` after the words in the DOM.
2. The pill is 28 px and the `sm` toggle 32, both 6 px from the top, so their middles are 2 px apart: `items-start` → `items-center` on the row over the picture (the row without a picture too).
3. The ask button keeps room for `label` and `successLabel` only: at its own width "Apply" goes from 76 to 157 px at "Checking the code", 178 when it failed, in one frame, and pushes what is beside it. No matter here (`w-full`), it will be in Coupon. `[words.idle, words.done]` → with `words.busy` as well, and keep the words for a failure short or beside the button.
4. An old price that is written the same as the new one is shown: 24 and 24.001 give "$24 ~~$24~~". `glass-money.tsx`: also ask `write(original) !== write(value)`.
5. The header's example with `GlassItemAction` is 32 px beside 40, so its price stands 8 px off the others' line, which the same header promises: `<GlassSoftButton size="lg">Choose a size</GlassSoftButton>`. And where the old price wraps under the new one (four figures at 390 px, two across) the line is lost too: "stand in one line where they fit".
6. The page does not say that a failed Promise is still the caller's to catch (it is thrown on, as in Split Button): one sentence after "a word that it failed".
## Not seen
Safari, Firefox, a real phone, a real screen reader. The stars overlap and the button's word goes at 320 px, two across, with text at 200%: one across it holds, so no point off.
