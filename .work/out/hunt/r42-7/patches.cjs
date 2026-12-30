module.exports = [
  ['glass-table.tsx', "${numeric ? 'text-end tabular-nums' : 'text-start'}", "${numeric ? 'text-end tabular-nums' : '[:where(&)]:text-start'}"],
  ['glass-layer.tsx', "drawAround(around, (backdrop ? host.closest(backdrop) : null) ?? document.body", "drawAround(around, host.closest(backdrop ?? '[data-glass-story-viewer]') ?? document.body"],
  ['glass-layer.tsx', "const root = (backdrop ? host.closest(backdrop) : null) ?? document.body", "const root = host.closest(backdrop ?? '[data-glass-story-viewer]') ?? document.body"],
  ['glass-popup.tsx', "drawDom(page.ctx, document.body, {", "drawDom(page.ctx, host?.closest('[data-glass-story-viewer]') ?? document.body, {"],
  ['glass-popup.tsx', "drawAround(around, document.body, {", "drawAround(around, host?.closest('[data-glass-story-viewer]') ?? document.body, {"],
]
