const T='src/components/liquid-glass/glass-treemap.tsx', S='src/components/liquid-glass/glass-chart-scale.ts', C='src/components/liquid-glass/glass-chart.tsx'
module.exports = [
 [T, "const inks = groups.length ? data.map(inkOf) : [inkOf({ tone }, 0)]", "const own = !groups.length && data.some((node) => node.tone || node.color)\n  const inks = groups.length ? data.map(inkOf) : own ? data.map((node) => inkOf(node.tone || node.color ? node : { tone }, 0)) : [inkOf({ tone }, 0)]"],
 [T, "groups.length ? tiles[i].group : 0", "groups.length || own ? tiles[i].group : 0"],
 [S, "typeof x === 'string' && WRITTEN.test(x) ? Date.parse(x.length > 10 ? `${x}:00Z` : x) : null", "typeof x === 'string' && WRITTEN.test(x) ? Date.parse(x.length > 10 ? `${x}:00Z` : x) : isMoment(x) ? Date.parse(x as string) : null"],
 [S, "/** A place along the axis as a number:", "/** A moment with its zone, as an API writes it: \"2026-10-16T09:00:00Z\". */\nexport const isMoment = (x: unknown) => x instanceof Date || (typeof x === 'string' && /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}(:\\d{2}(\\.\\d+)?)?(Z|[+-]\\d{2}:?\\d{2})$/.test(x))\n\n/** A place along the axis as a number:"],
 [C, "raw.some((at) => at instanceof Date)", "raw.some(isMoment)"],
 [C, "heightAt, linePath, niceTicks", "heightAt, isMoment, linePath, niceTicks"],
 [T, '}, [layout, tiles, groups])', '}, [layout, tiles, groups, own])'],
 ['src/components/liquid-glass/glass-leaderboard.tsx', 'score !== null && !Number.isNaN(score)', "typeof score === 'number' && !Number.isNaN(score)"],
]
