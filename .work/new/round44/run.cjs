// [VAR=x …] node .work/new/round44/run.cjs <tree> <n/scenes> [test]: the test `n/<test>.cjs` (else of the same name) on the scenes of `n/<scenes>.tsx`.
const path = require('path'), fs = require('fs'), [tree, what, test] = process.argv.slice(2), [n, name] = what.split('/')
process.env.DIR = path.join(__dirname, n); process.env.TREE = tree
if (fs.existsSync(path.join(process.env.DIR, 'lib5.cjs'))) process.env.LIB ??= path.join(process.env.DIR, 'lib5.cjs')
require('../../tools/scenes.cjs').run(tree, [name], require(path.join(process.env.DIR, (test ?? name) + '.cjs')))
