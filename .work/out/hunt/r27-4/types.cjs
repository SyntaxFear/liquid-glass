const ts = require('/opt/node22/lib/node_modules/typescript'), P = require('./patches.cjs'), R = '/home/user/liquid-glass/'
const c = ts.parseJsonConfigFileContent(ts.readConfigFile(R + 'tsconfig.json', ts.sys.readFile).config, ts.sys, R), o = c.options
const h = ts.createCompilerHost(o), rd = h.readFile, D = R + 'src/components/liquid-glass/'
const text = (f) => { let s = rd(f); for (const [n, a, b] of P) if (f === D + n) { if (!s.includes(a)) throw f; s = s.replace(a, () => b) } return s }
h.getSourceFile = (f, v) => { const s = text(f); return s === undefined ? undefined : ts.createSourceFile(f, s, v) }
const files = P.map((p) => D + p[0]), g = ts.createProgram([...files, R + 'node_modules/vite/client.d.ts'], o, h)
let n = 0; for (const f of files) for (const d of g.getSemanticDiagnostics(g.getSourceFile(f))) { n++; console.log(f.slice(D.length), ts.flattenDiagnosticMessageText(d.messageText, ' ').slice(0, 300)) }
console.log('type errors', n)
