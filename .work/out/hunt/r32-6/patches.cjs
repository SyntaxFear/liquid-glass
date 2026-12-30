module.exports = [
  ['glass-magnifier.tsx', "root.addEventListener('load', changedNow, true)", "content.addEventListener('load', changedNow, true)"],
  ['glass-magnifier.tsx', "root.removeEventListener('load', changedNow, true)", "content.removeEventListener('load', changedNow, true)"],
  ['glass-magnifier.tsx', "    if (!detail) return changedNow()\n", "    if (!detail) return changedNow()\n    // (The window has another picture under it by now: not the larger one of the last.)\n    mirror()\n"],
  ['glass-rows.ts', "  const placeOf = (index: number, align: RowsAlign) => {\n    if (!box) return 0\n", "  const placeOf = (asked: number, align: RowsAlign) => {\n    if (!box) return 0\n    // (Gone to in the moment it is added: until it is among them, the last one.)\n    const index = Math.min(plan.keys.length - 1, asked)\n"],
  ['glass-rows.ts', "if (plan.keys.length && Number.isFinite(index)) go(Math.min(plan.keys.length - 1, Math.max(0, Math.round(index))), align)", "if (plan.keys.length && Number.isFinite(index)) go(Math.max(0, Math.round(index)), align)"],
  ['glass-cookie-consent.tsx', "asking.set(storageKey, (asking.get(storageKey) ?? 0) + 1)", "asking.set(storageKey, ++asks)"],
  ['glass-cookie-consent.tsx', "const asking = new Map<string, number>()", "const asking = new Map<string, number>()\nlet asks = 0"],
  ['src/components/liquid-glass/glass-scroll-area.tsx', "  if (!blur) return <span aria-hidden className={`${base} ${line} ${LINE}`} />", "  // (Upright it is cut out of a sheet as round as the area: a line laid across would stand out at round corners.)\n  if (!blur) return axis === 'y' ? <span aria-hidden className={`${base} h-full rounded-[inherit] ${LINE}`} style={{ clipPath: end ? 'inset(calc(100% - 1px) 0 0)' : 'inset(0 0 calc(100% - 1px))' }} /> : <span aria-hidden className={`${base} ${line} ${LINE}`} />"],
]
