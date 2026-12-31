const fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  const f = process.env.F; const names = [...fs.readFileSync(`${__dirname}/${f}.tsx`, 'utf8').matchAll(/^export const (\w+) = \(\)/gm)].map((m) => m[1])
  for (const n of names) { const p = await open(`${f}/${n}`, { nogl: true, wait: 250 }); for (const b of (await p.getByRole('button').all()).slice(0, 4)) { await b.click({ timeout: 800 }).catch(() => {}); await settle(p, 150) } await p.keyboard.press('Escape'); await p.evaluate(() => window.mount?.(false)); await settle(p, 200); await p.evaluate(() => window.mount?.(true)); await settle(p, 200); ok(n, p.errs.length === 0); await p.done() }
}
