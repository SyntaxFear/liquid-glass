// node patch.cjs [--dry] <patches.cjs …>   Puts in the repairs of a hunter: [path from the root, old, new]. Each `old` must be there exactly once, in order.
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../..'), dry = process.argv.includes('--dry'), now = {}; let bad = 0, n = 0
for (const f of process.argv.slice(2).filter((x) => x !== '--dry')) for (const [p, a, b] of require(path.resolve(f))) { const s = (now[p] ??= fs.readFileSync(path.join(root, p), 'utf8')), c = s.split(a).length - 1; if (c !== 1) { bad++; console.log(`${c} times`, p, JSON.stringify(a.slice(0, 90))) } else { now[p] = s.replace(a, () => b); n++ } }
if (!dry) for (const p in now) fs.writeFileSync(path.join(root, p), now[p])
console.log(dry ? 'dry:' : 'done:', n, 'fit,', bad, 'do not'); process.exitCode = bad ? 1 : 0
