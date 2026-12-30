# r34-3
code-editor: 31 promises (keys, every prop, a11y), all tried (code.cjs, 44 checks), none failed. Not changed in round 33.
drawing-canvas: 36 promises, all tried (draw.cjs, 37 checks); the 4 that "fail" are my counts (the sheet's own hairline of 1 px without WebGL; three bars, not four). None failed.
heatmap: 38 promises, all tried (hfs.cjs ONLY=heat), none failed.
footer: 24 promises, all tried (hfs.cjs ONLY=foot, slow.cjs, site.cjs); 2 failed:
## A footer: "a page from a server is right at once, and one whose script has not run shows every link": neither holds
Who: anybody on a desktop who comes to the foot of a server-rendered page before its script has run (a slow phone's hotspot, a short page), or with scripts off / a static page (Astro without `client:`): the groups are titles with no link under them; as the script runs the links come and the footer grows (214 -> 242 px). In the docs' own page of Footer at 1400 px: 0 of 10 links seen with scripts off, and while they are held back; 10 after.
Why: the server writes `hidden=""` (React knows no "until-found"); `[hidden]:where(:not([hidden=until-found])) { display: none !important }` in Tailwind's base layer and UI SDK's: important in an earlier layer beats UNFOLDED's `block!`. The standing test takes its HTML from a page whose script had run ("until-found" by then).
Repair: patches.cjs (glass-footer.tsx GlassFooterGroup, one type in glass-collapsible.tsx). Script: slow.cjs (3 of 12 fail, ALL PASS with it; hydrates without a word, folds and unfolds, find in page as before; the standing footer test passes).
## B footer (docs, content.ts:2716): "under 672 px each is a row": it is 672 px between its edges, so with its own room at the sides 720. -> "under 672 px between its edges each is a row".
seat-picker: 34 promises, all tried (hfs.cjs ONLY=seat); 1 failed:
## B seat-picker (docs, content.ts:10884): read is "B 4, Balcony, $32", the page quotes "B 4, Balcony $32".
battery: 27 promises, gauge: 31, follow-button: 29; all tried (bgf.cjs, ONLY=bat|gauge|follow, 91 checks), none failed. (The 4 "fails" are mine: 119.x px said as 120; a selector that reads a word twice.)
shopping-cart: 41 promises, all tried (crwf.cjs ONLY=cart), none failed (2 "fails" are my sums).
radar-chart: 28 promises, all tried (ONLY=charts); 1 failed:
## B radar-chart (docs, content.ts:7726): `min`: "The value in the middle ... never cuts the data": `min={5}` for marks from 6.3 to 9.2 does nothing, the middle stays 0 (rings 2, 4 .. 10). The part means it (glass-radar-chart.tsx:35, "takes in at least this"; a middle over nought makes small differences large). -> "The value in the middle, where that is to be under 0. By default 0, or less where there is less; one over 0 changes nothing."
funnel-chart: 25 promises, all tried (ONLY=charts), none failed.
wheel-picker: 34 promises, all tried (ONLY=wheel), none failed.
month-picker: 36 promises, all tried (month.cjs, 58 checks, ALL PASS; glass looked at open, light and dark), none failed.
theme-switcher: 33 promises, all tried (theme.cjs, 39 checks; ths.cjs with a server, 4; both ALL PASS; plain one looked at in light and dark); 1 failed (nt.cjs):
## B theme-switcher (content.ts:11287, glass-theme-switcher.tsx GlassThemeSwitcher): the page's next-themes example, server-rendered, hydrates with an error on each load
next-themes 0.4 (written after its source from memory, the package is not here): `theme` is undefined on the server and known in the browser's first render. The page's two lines then give React's "Hydration failed" (#418 in a production build), the three and the compact one; React builds the tree anew, and what is seen is right. The page says of just this moment that "none of the three is marked".
Repair: ntp.cjs (`useWritten()`: a value counts once the page is taken over). With it no error, Dark is marked, Light can be chosen.
comment-thread: 40 promises, all tried (com.cjs, 47 checks, ALL PASS; both demos looked at in light and dark), none failed.
Afterwards: funnel-chart (both themes), seat-picker, follow-button, wheel-picker (dark) looked at on real glass, all right; the cart row drawn aside by a finger shows Remove, and a press takes it (gap.cjs): the third 'fail' of crwf.cjs cart was my selector.
