const { count } = require('./lib7.cjs')
module.exports = async ({ open }) => { const p = await open('cost/Beside', { width: 700, height: 300, wait: 2500 }); await count(p); for (const act of ['hover', 'click']) { if (act === 'hover') await p.getByRole('button').hover(); else await p.getByRole('button').click()
  console.log(act, JSON.stringify(await p.evaluate(async () => { const s = []; for (let i = 0; i < 12; i++) { const a = D.d; await new Promise((r) => setTimeout(r, 500)); s.push(D.d - a) } return s }))) } await p.done() }
