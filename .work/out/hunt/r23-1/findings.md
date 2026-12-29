# r23-1
A1 Theme Switcher: `options={['light','dark']}` on a first visit marks neither (value is `system`). glass-theme-switcher.tsx, the GlassTabs line. fix.cjs, patches.cjs.
B1 Scroll Progress: rows added at the end of a box that scrolls: the line says 100% until the next scroll. B2 charts (`real` in glass-chart.tsx, old Chart too): numbers as texts ("4.50") draw "Nothing here". B3 Flip Card: a long word runs out of the card and widens the page.
B4 Virtual Keyboard: at 200% text on a 390 px phone the letters are 34 px in keys of 22 and lie on one another. glass-keys.tsx:24, key.cjs.
