// node apply.cjs <patches.cjs …>: tried repairs of a hunt go into the source. Stops before writing anything if one no longer fits.
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../../src/components/liquid-glass'), out = {}
for (const f of process.argv.slice(2)) for (const [file, a, b] of require(path.resolve(f))) {
  const p = path.join(root, file.replace(/.*liquid-glass\//, '')); out[p] ??= fs.readFileSync(p, 'utf8')
  const n = out[p].split(a).length - 1; if (n !== 1) { console.log(`${n} times: ${file} «${a.slice(0, 80)}»`); process.exitCode = 1; continue }
  out[p] = out[p].replace(a, () => b)
}
if (!process.exitCode) for (const p in out) { fs.writeFileSync(p, out[p]); console.log('written', path.basename(p)) }
