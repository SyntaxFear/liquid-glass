# r50-6
No A so far.
B1 theme-switcher: `target` (a part of the page) with the default storageKey is remembered as "theme", the page's own name (and GlassThemeScript's): light page + part turned dark, reload: the whole page is dark, and so are other open tabs. find.cjs, patches.cjs 1. Docs row `storageKey`: default "'theme', with a `target` one of its own".
B2 browser-tabs: two "Untitled" (the usage code's own) closed one after the other: the status keeps the same words, a screen reader hears only the first. find.cjs, patches.cjs 2.
All 15 seen; no A. StrictMode run (dev, rtl, 390) of the scenes without a warning.
