# r34-7
barcode-scanner: 41 promises, 38 tried here, rest in its standing test (torch, dialog, fieldset). None failed. a.cjs scan, d1.cjs
card-stack: 38 promises, all tried. None failed. a.cjs pile, d1.cjs
activity-feed: 36 promises, all tried. None failed. a.cjs feed, d1.cjs
B activity-feed (docs): the paragraph on `hold` says the `key` for a filter twice, the second time ("Showing another list, as with a filter? ...") in other words. Take the last two sentences out. (by reading; docs repair, not in patches.cjs)
cookie-consent: 41 promises, all tried (another tab too). One failed. b.cjs ONLY=cookie, d2.cjs
B cookie-consent: `className="w-96"` or `w-[30rem]` does nothing: the card stays 416 px ("On the card: its width"). `max-w-*` works. glass-cookie-consent.tsx, class of the card: `w-auto` comes after `w-96` in Tailwind's sheet, and `sm:max-w-[26rem]` holds. patches.cjs 1, 2; b.cjs ONLY=cookie: Wide, Wide3 fail now, pass with it; standing test passes with it
masked-input: 45 promises, 44 tried; one failed (docs)
B masked-input (docs): "`maskText(…)` writes it out the same way, also on a server": the page only names glass-masked-input, which begins with 'use client'; a server component that calls it from there gets an error in Next.js. glass-mask.ts has it without 'use client'. By reading, not run in Next.js
app-switcher: 42 promises, all tried. One failed. b.cjs ONLY=apps
B app-switcher: "Pressing the app that is open only closes the pane": with an `href`, as in its Usage, it also goes there (the page of the open app loads again). patches.cjs 3
word-cloud: 25 promises, all tried. None failed. c.cjs cloud, d3.cjs
sankey-chart: 37 promises, all tried. One failed (docs). c.cjs sankey, d3.cjs
B sankey-chart (docs): a flow whose source has no tone takes that of the thing it goes to (in the second demo Search is blue and Search to Left is grey). Page: only "all that flows out of that thing has it"; the demo's comment says "A band has the colour of what it comes from". The look is good: the words should say it.
calculator: 36 promises, all tried. None failed. c.cjs calc, d3.cjs
playlist: about 30 promises, all tried but sound heard; hold. Arrow keys go to the next WHOLE second (2.4 -> 3, back 2).
product-card: about 25, all tried; hold. weather-card: about 25, all tried; hold. call-controls: about 28, all tried; hold (`children` row says GlassCallControls for GlassCallControl's).
Standing test app-switcher with patch 3: ALL PASS. Real glass, light and dark, of these four looked at: fine.
B playlist (docs): "The arrow keys go a second on or back ... as in Audio Player" (content.ts:9818) is wrong for a song over a minute: five seconds (90 s: 0,5,10,5, twice; glass-audio-player.tsx:108 STEPS; Audio Player's own page, 9726, has it right). Sentence -> "go a second on or back, five in a song over a minute, and k plays and stops". e.cjs ONLY=long.
Five at most: activity-feed's sentence said twice is now "seen, left".
