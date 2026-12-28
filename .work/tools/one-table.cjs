// node one-table.cjs <file …>   Puts every further props table of a page into its first one, as all pages of the kit have it: the rows of `h('GlassDockItem'), { type: 'props', rows: [ { name: 'label' …` become `name: 'GlassDockItem label'` there.
const fs = require('fs')
const NEXT = /\n[ \t]*\] ?\},\n[ \t]*h\('(\w+)'\),\n[ \t]*\{ type: 'props', rows: \[\n([\s\S]*?)(?=\n[ \t]*\] ?\},)/
for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8'), n = 0, m
  while ((m = NEXT.exec(s))) { s = s.slice(0, m.index) + '\n' + m[2].replace(/(\{\s*name: ')/g, `$1${m[1]} `) + s.slice(m.index + m[0].length); n++ }
  if (n) fs.writeFileSync(f, s); console.log(`${f}: ${n} tables joined`)
}
