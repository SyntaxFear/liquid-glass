const { look } = require('./h.cjs'), fs = require('fs')
module.exports = async ({ open, ok }) => {
  const S = process.env.S.split(',')
  const all = fs.readdirSync('/home/user/liquid-glass/src/docs/demos').map((f) => f.slice(0, -4)).filter((f) => S.some((s) => f.startsWith('glass-' + s + '-')))
  for (const phone of [false, true]) for (const d of all) {
    const p = await open(d, { phone, theme: phone ? 'dark' : 'light', nogl: !process.env.GL }); const e = []; p.on('console', (m) => ['error', 'warning'].includes(m.type()) && e.push(m.text().slice(0, 200)))
    await p.waitForTimeout(700); const l = await look(p); console.log(d, phone ? 'phone' : 'desk', l.length ? l : 'clean', e.filter((x) => !/WebGL|GPU|404/.test(x)))
    await p.screenshot({ path: `${__dirname}/d-${d.replace('glass-', '')}-${phone ? 'p' : 'd'}.png` }); await p.context().close()
  }
}
