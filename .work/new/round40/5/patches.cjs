module.exports = [
  // 1 org-chart: its own padding is no room for plates
  ['glass-chart.tsx', "      const width = el.clientWidth\n      if (!width) return\n      const { direction, fontFamily: font } = getComputedStyle(el)", "      const { direction, fontFamily: font, paddingLeft, paddingRight } = getComputedStyle(el)\n      const width = el.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight)\n      if (width <= 0) return"],
  // 2 `absolute`, `fixed` in className (with no weight, so that yours wins)
  ['glass-parts.tsx', "  'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full", "  '[:where(&)]:relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full"],
  ['glass-flip-card.tsx', "variant === 'bare' ? 'relative' : ''", "variant === 'bare' ? '[:where(&)]:relative' : ''"],
  ['glass-tilt-card.tsx', "variant === 'bare' ? 'relative' : ''", "variant === 'bare' ? '[:where(&)]:relative' : ''"],
  ['glass-word-cloud.tsx', '`not-prose relative min-w-0', '`not-prose [:where(&)]:relative min-w-0'],
  ['glass-treemap.tsx', '`not-prose relative min-w-0', '`not-prose [:where(&)]:relative min-w-0'],
  ['glass-gantt-chart.tsx', '`not-prose relative min-w-0', '`not-prose [:where(&)]:relative min-w-0'],
  // 3 `absolute inset-x-4`: as wide as from one edge to the other, and not as the place
  ['glass-parts.tsx', 'export const placed = (className: string) => `${ownWidth(className) ?', "/** Placed by both its sides (`absolute inset-x-4`): it is as wide as they say. */\nconst between = (className: string) => /(^|\\s)!?(absolute|fixed)(\\s|$)/.test(className) && (/(^|\\s)!?inset-(?!y-)/.test(className) || (/(^|\\s)!?(left|start)-/.test(className) && /(^|\\s)!?(right|end)-/.test(className)))\nexport const placed = (className: string) => `${ownWidth(className) || between(className) ?"],
  ['glass-parts.tsx', 'export const fills = (className: string) => `${ownWidth(className) ?', 'export const fills = (className: string) => `${ownWidth(className) || between(className) ?'],
  ['glass-pricing-table.tsx', "INK, ownWidth, PICKED, PLATE", "INK, PICKED, placed, PLATE"],
  ['glass-pricing-table.tsx', "${ownWidth(className) ? '' : 'w-full'}", '${placed(className)}'],
  // B1 activity-feed: a shared tooltip shuts when the row it is about is gone
  ['glass-tooltip.tsx', "  const [words, setWords] = useState<unknown>()\n", "  const [words, setWords] = useState<unknown>()\n  // (What it is about may leave the page under the pointer, and tells nobody.)\n  const about = useRef<EventTarget | null | undefined>(null)\n  useEffect(() => {\n    if (about.current instanceof Element && !about.current.isConnected && controller.isOpen()) controller.setOpen(false)\n  })\n"],
  ['glass-tooltip.tsx', 'type="description" onPayloadChange={setWords}>', 'type="description" onOpenChange={(_, { event }) => void (about.current = event?.target)} onPayloadChange={(next, { event }) => {\n      about.current = event?.target\n      setWords(next)\n    }}>'],
  ['glass-tooltip.tsx', "import { useState, type ComponentProps", "import { useEffect, useRef, useState, type ComponentProps"],
  // B2 masonry-grid: `col-span-2` on a tile lays it over the next column
  ['glass-masonry-grid.tsx', '[&>:is(.h-full,.size-full)]:h-auto', '[&>*]:col-end-auto! [&>:is(.h-full,.size-full)]:h-auto'],
]
