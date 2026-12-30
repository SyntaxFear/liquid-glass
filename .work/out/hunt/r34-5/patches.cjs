module.exports = [
  ['glass-bento-grid.tsx', 'className="text-[17px] leading-6 font-semibold text-balance wrap-anywhere">{title}', 'className="text-[17px] leading-6 font-semibold text-balance wrap-anywhere [&_a::after]:z-1">{title}'],
  ['glass-json-viewer.tsx', '(found.ways.has(path) ? !folded?.has(path) : own(path, level, true))', '(found.ways.has(path) || own(path, level, true)) !== !!folded?.has(path)'],
  ['glass-json-viewer.tsx', 'if (found?.ways.has(them[0])) {', 'if (found) {'],
  ['glass-json-viewer.tsx', "for (const path of them) paths[to ? 'delete' : 'add'](path)", 'for (const path of them) paths.delete(path) || paths.add(path)'],
  ['glass-storage-meter.tsx', '    const free = [0, 1, 2, 3, 4, 5].filter((at) => !taken.has(at))\n', '    // (One that has been given by hand goes last: two pieces of one colour would be one.)\n    const free = [0, 1, 2, 3, 4, 5].filter((at) => !taken.has(at)).sort((a, b) => +given(a) - +given(b))\n'],
  ['glass-storage-meter.tsx', "  const stay = plain.filter((key) => here.has(key))\n", "  const stay = plain.filter((key) => here.has(key))\n  const given = (at: number) => all.some(({ ink }) => ink && !ink.style && ink.className === inkOf({}, at).className)\n"],
]
