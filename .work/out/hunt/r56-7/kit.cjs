// node kit.cjs <first> <last>: the kit's own test of the PDF Viewer, only these lines of its sections (own copy; the original stays)
const fs = require('fs'), L = fs.readFileSync('/home/user/liquid-glass/.work/new/pdf-viewer.cjs', 'utf8').split('\n')
const s = L.findIndex((l) => l.startsWith('module.exports')), e = L.lastIndexOf('}')
const [a, b] = process.argv.slice(2).map(Number), body = L.slice(a - 1, b)
if (process.argv[2] === 'map') { L.forEach((l, i) => /^  (\/\/|p = await open|for )/.test(l) && console.log(i + 1, l.slice(0, 90))); process.exit() }
fs.writeFileSync(__dirname + '/kit/pdf-viewer.cjs', [...L.slice(0, s + 1), '  const quick = { nogl: true, wait: 500 }', "  var p, v, b, n", ...body.map((l) => l.replace(/\blet (p|v|b|n)( = )/g, (m, x, y, at) => l.startsWith("    ") ? m : "var " + x + y).replace(/let v = await look/g, "v = await look").replace(/, b = await sheet\(\)$/, "; b = await sheet()")), '}'].join('\n'))
