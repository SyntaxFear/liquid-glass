// for each class and place: which parts differ from the plain element
const o = JSON.parse(require('fs').readFileSync(__dirname + `/cls-${process.argv[2] ?? 'a'}.json`)); const only = process.argv[3]
for (const k in o) { const [w, place, c] = k.split('|'); const bad = []
  for (const n in o[k]) { const { kind, a, b } = o[k][n]; const e = []
    if (a.vis !== b.vis) e.push(`vis ${a.vis}/${b.vis}`)
    if (!b.vis) { if (e.length) bad.push(n + ':' + e); continue }
    if (a.p !== b.p && b.p !== 'static') e.push(`pos ${a.p}/${b.p}`)
    const edge = Math.abs((a.x + a.w / 2) - (b.x + b.w / 2)) > 3 && Math.abs((a.x + a.w) - (b.x + b.w)) > 2 && Math.abs(a.x - b.x) > 2; if (/absolute|fixed|sticky/.test(c) && Math.abs(a.y - b.y) > 2 && Math.abs(a.y + a.h - b.y - b.h) > 2 && Math.abs(a.y + a.h / 2 - b.y - b.h / 2) > 2) e.push(`y${a.y} h${a.h}/y${b.y} h${b.h}`); if (kind === 'fill' || kind === 'div') { if (Math.abs(a.w - b.w) > 1 || Math.abs(a.x - b.x) > 1) e.push(`x${a.x} w${a.w}/x${b.x} w${b.w}`) }
    else { if (a.r > +w + 1 && b.r <= +w + 1) e.push(`out r${a.r} x${a.x} w${a.w}/x${b.x} w${b.w}`); if (edge || (kind !== 'hug' && Math.abs(a.w - b.w) > 2)) e.push(`at x${a.x} w${a.w}/x${b.x} w${b.w}`) }
    if (e.length) bad.push(n + ':' + e) }
  if (bad.length) console.log(`${w} ${place} "${c}"\n    ` + bad.join('\n    ')) }
