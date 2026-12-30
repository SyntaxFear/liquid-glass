const lint = require('/home/user/liquid-glass/.work/out/hunt/r32-4/lint.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const w of (process.env.W ?? '160,240,300,1600').split(',')) for (const c of 'abc') { const p = await open(`rooms/R${w}${c}`, { nogl: true, width: w === '1600' ? 1640 : 3 * w + 90, height: 900 }); const l = await lint(p, '[data-k]'); ok(`${w}${c}`, !l.length, l.join('\n    ')); await p.screenshot({ path: `${__dirname}/room-${w}${c}.png`, fullPage: true }); await p.done() }
}
