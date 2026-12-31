// node .work/new/round43/run.cjs <tree> <n/case …>: a case with the scenes it opens, and those they are built on.
const fs = require('fs'), path = require('path'), cp = require('child_process'), [tree, ...cases] = process.argv.slice(2)
if (cases.length > 1) { for (const c of cases) cp.spawnSync('node', [__filename, tree, c], { stdio: 'inherit' }); process.exit() }
const [n, name] = cases[0].split('/'), dir = path.join(__dirname, n), file = path.join(dir, name + '.cjs'), text = fs.readFileSync(file, 'utf8')
process.env.DIR = dir; process.env.TREE = tree
if (/process\.env\.TREE/.test(text)) require(file)
else {
  const S = new Set([...text.matchAll(/open\([`']([\w-]+)\//g)].map((m) => m[1])); if (!S.size) S.add(name)
  for (const s of S) for (const m of fs.readFileSync(path.join(dir, s + '.tsx'), 'utf8').matchAll(/from '\.\/([\w-]+)'/g)) if (fs.existsSync(path.join(dir, m[1] + '.tsx'))) S.add(m[1])
  require('../../tools/scenes.cjs').run(tree, [...S], require(file), { ssr: process.env.SSR === '1' })
}
