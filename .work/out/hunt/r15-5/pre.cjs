// node -r ./pre.cjs <a standing test> main : the test, with patches.cjs in its build
const fs = require('fs'), w = fs.writeFileSync, P = JSON.stringify(require('./patches.cjs'))
fs.writeFileSync = (f, s, ...a) => w(f, /vite\.config\.ts$/.test(f) ? s.replace('plugins: [', `plugins: [{ name: 'patch', enforce: 'pre', transform(code: string, id: string) { let c = code; for (const [f, a, b] of ${P} as any) if (id.endsWith('/' + f)) { if (!c.includes(a)) throw new Error('patch ' + a); c = c.replace(a, () => b) } return c === code ? null : { code: c, map: null } } } as any, `) : s, ...a)
