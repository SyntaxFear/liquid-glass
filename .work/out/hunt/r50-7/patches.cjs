module.exports = [
  // B1 scroll-progress, top-loading-bar: `color="var(--accent)"` whose variable is set below <html>/<body>: the bead is grey, the line right. (`--glass-tint` is read on the host itself.)
  ['glass-top-loading-bar.tsx', "(color ? { ...BEAD, tintColor: color, dark: { tintColor: color } } : BEAD)", "(color ? { ...BEAD, tintColor: undefined, dark: undefined } : BEAD)"],
  ['glass-top-loading-bar.tsx', `<span data-glass-host="" className="absolute! -end-2 top-0 size-3.5 rounded-full motion-reduce:hidden">`, `<span data-glass-host="" className="absolute! -end-2 top-0 size-3.5 rounded-full motion-reduce:hidden" style={{ '--glass-tint': color } as CSSProperties}>`],
  ['glass-top-loading-bar.tsx', "type HTMLAttributes } from 'react'", "type CSSProperties, type HTMLAttributes } from 'react'"],
  // B2 masonry-grid: a page that takes the DOM out itself (Turbo, a cached view): RangeError "Invalid array length" from the ResizeObserver.
  ['glass-masonry-grid.tsx', "const lay = (keep: boolean) => {\n", "const lay = (keep: boolean) => {\n      if (!grid.isConnected) return\n"],
]
