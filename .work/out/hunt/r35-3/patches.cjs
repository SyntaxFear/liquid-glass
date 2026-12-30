module.exports = [
  ['glass-viewer-360.tsx', "    if (!playing) return false\n", "    if (!playing) return false\n    if (locked()) {\n      setPlaying(false)\n      return false\n    }\n"],
  // Word Cloud: measured as the page writes it (`uppercase`), and without a page's `tracking-*`, which is a number of px whatever the size of a word.
  ['glass-word-cloud.tsx', "    const widths = widthsOf(drawn.map((i) => words[i].text), place.font)\n", "    // (As large letters take more room than small ones: in the case the page gives them.)\n    const cased = room.current ? getComputedStyle(room.current).textTransform : 'none'\n    const widths = widthsOf(drawn.map((i) => (cased === 'uppercase' ? words[i].text.toLocaleUpperCase(locale) : cased === 'capitalize' ? words[i].text.replace(/(^|\\s)\\S/g, (letter) => letter.toLocaleUpperCase(locale)) : words[i].text)), place.font)\n"],
  ['glass-word-cloud.tsx', "[place, some, words, order, height])", "[place, some, words, order, height, locale])"],
  ['glass-word-cloud.tsx', "absolute top-0 left-0 truncate font-semibold whitespace-nowrap", "absolute top-0 left-0 truncate font-semibold tracking-normal whitespace-nowrap"],
  // Gantt: before it has been measured it is as high as it will be, by CSS alone (TOP and ROW).
  ['glass-gantt-chart.tsx', "style={{ height: some ? high : undefined }}>\n", "style={{ height: some && scale ? high : undefined }}>\n        {some && !scale && (\n          <div className=\"@container\">\n            <div className=\"h-[calc(26px+var(--rows)*50px)] @min-[480px]:h-[calc(26px+var(--rows)*36px)]\" style={{ '--rows': tasks.length } as object} />\n          </div>\n        )}\n"],
  // Tree Table: an `empty` of yours stands in the middle, as the kit's own does, and not in the round corner.
  ['glass-tree-table.tsx', "<div className=\"sticky start-0 w-full max-w-[100cqi] whitespace-normal\">", "<div className={`sticky start-0 w-full max-w-[100cqi] whitespace-normal ${typeof empty === 'string' ? '' : 'grid place-items-center p-3'}`}>"],
  // Org Chart: a press beside a plate is nobody's, and not their boss's. (A screen reader's own press has `detail` 0.)
  ['glass-org-chart.tsx', "            expandOnPress={false}\n", "            expandOnPress={false}\n            // (Beside a plate there is nobody: it is no press on the one they all report to. A screen reader's own press has no `detail`.)\n            onClickCapture={(event: MouseEvent) => event.detail > 0 && !(event.target as Element).closest('[data-card]') && event.stopPropagation()}\n"],
  ['glass-org-chart.tsx', "type HTMLAttributes, type ReactNode } from 'react'", "type HTMLAttributes, type MouseEvent, type ReactNode } from 'react'"],
]
