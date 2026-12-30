module.exports = [
  // 1 lyrics: scrolled with the keys (Page Up on a line, any key where the lines are only read) it stays four seconds too
  ['glass-lyrics.tsx', "const hands = { onWheel: byHand,", "const hands = { onKeyDown: ({ key }: KeyboardEvent) => /^(Page|Arrow|Home|End| )/.test(key) && byHand(), onWheel: byHand,"],
  // 2 testimonial: Chromium has no marks of its own for these six languages, and gives English ones (values: CLDR)
  ['glass-testimonial.tsx', "wrap-anywhere ${marks ? 'before:content-[open-quote] after:content-[close-quote]' : ''}", "wrap-anywhere ${marks ? \"before:content-[open-quote] after:content-[close-quote] [&:lang(is,ka,mk)]:[quotes:'„'_'“'] [&:lang(be,hy,sq)]:[quotes:'«'_'»']\" : ''}"],
]
