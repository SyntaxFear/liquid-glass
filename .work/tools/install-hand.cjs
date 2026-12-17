// (For install.sh with HAND=1.) node install-hand.cjs <registry dir> <project> <item …>: the files and packages of the items as the registry gives them, without the CLI.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), [, , R, P, ...items] = process.argv
const src = fs.existsSync(path.join(P, 'src')) ? path.join(P, 'src') : P, needs = new Set()
for (const n of items) { const item = JSON.parse(fs.readFileSync(path.join(R, `${n}.json`), 'utf8')); for (const d of item.dependencies ?? []) needs.add(d)
  for (const f of item.files) { const to = path.join(src, f.target.replace(/^@/, '')); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, f.content) } }
execFileSync('npm', ['install', ...needs], { cwd: P, stdio: 'inherit' })
