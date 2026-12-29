# r22-3
- B treemap: flat data with `tone`/`color` on a part (row `data` of the page: "At the first level also a tone or a color") is all blue. glass-treemap.tsx inks.
- B candlestick-chart (and Chart itself): `x` as an API's ISO moment ("2026-10-01T09:00:00Z", `toISOString()`) counts as a name: raw text under the axis and in the table. glass-chart-scale.ts placeOf / WRITTEN.
- B leaderboard: a score that is missing (`undefined`) stands FIRST with "NaN"; `null` is last without a place. glass-leaderboard.tsx:116.
Repairs of all three: patches.cjs. Shown by g.cjs (Tree, Iso) and k.cjs (All).
