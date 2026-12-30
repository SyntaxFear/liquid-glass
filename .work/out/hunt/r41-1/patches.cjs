const F = 'glass-call-controls.tsx'
module.exports = [
  ['glass-parts.tsx', "/(^|\\s)!?m[xselr]?-(?!auto|0(\\s|$))/.test(className)\n", "/(^|[\\s:])!?-?m[xselr]?-(?!auto|0(\\s|$))|\\w:!?(inset|left|right|start|end)-(?!y-|auto)/.test(className)\n"],
  [F, "/** A disc, with its name under it or in a tooltip. */\nfunction Disc({ label, children, level }: { label: string; children: ReactElement; level?: number }) {", "/** Whether it is seen (`max-sm:hidden`, `hidden sm:flex`): that goes for its name and its place in the row too. */\nconst seen = (className: string) => className.split(/\\s+/).filter((one) => /(^|:)!?(hidden|block|inline-block|flex|inline-flex|grid|inline-grid)!?$/.test(one)).join(' ')\n\n/** A disc, with its name under it or in a tooltip. */\nfunction Disc({ label, children, level, className }: { label: string; children: ReactElement; level?: number; className: string }) {"],
  [F, "    <span className={`group/call flex flex-col items-center gap-1.5 ${showLabels ? 'w-20' : ''}`}>", "    <span className={`[:where(&)]:block ${seen(className)}`}><span className={`group/call flex flex-col items-center gap-1.5 ${showLabels ? 'w-20' : ''}`}>"],
  [F, "          {label}\n        </span>\n      )}\n    </span>\n", "          {label}\n        </span>\n      )}\n    </span></span>\n"],
  [F, "<Disc label={label} level={level}>", "<Disc label={label} level={level} className={className}>"],
  [F, "<Disc label={label}>", "<Disc label={label} className={className}>"],
  ['glass-page-header.tsx', "const own = all.filter((one) => !isTop(one)).join(' ')", "const own = sticky ? all.filter((one) => !isTop(one)).join(' ') : className"],
]
