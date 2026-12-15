const L="((globalThis as any).__lit ??= new Map())"
module.exports=[
['engine.ts',"const held = s.press || s.key\n    const target = LIGHT.on",`const held = s.press || s.key\n    { const k = hostOf(v), o = ${L}.get(k) ?? [0, 0, 0]; o[0] = held ? 1 : 0; ${L}.set(k, o) }\n    const target = LIGHT.on`],
['engine.ts',"    const tune = flashTune(f.small, f.brief)\n    f.level =",`    { const o = ${L}.get(host) ?? [0, 0, 0]; o[1] = choice ? 0.5 : 1; ${L}.set(host, o) }\n    const tune = flashTune(f.small, f.brief)\n    f.level =`],
['engine.ts',"const glow = m.glow ?? flashOf(v)",`const glow = m.glow ?? flashOf(v)\n    if (m.glow && (m.glow as any).amount > 0.01) { const o = ${L}.get(hostOf(v)) ?? [0, 0, 0]; o[2] = 1; ${L}.set(hostOf(v), o) }`],
['runtime.ts',"const held = l.press || l.key",`const held = l.press || l.key\n    ;${L}.set(v.canvas ?? v, [held ? 1 : 0, 0, 0])`],
]
if(process.env.FIX) module.exports.push(...require(process.env.FIX))
