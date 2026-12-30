const R = require('../rig.cjs')
module.exports = async ({ open, ok }) => { for (const s of process.env.S.split(',')) { const p = await open('tick/' + s, { width: 800, height: 500, wait: 3000 }); await R.count(p); await p.waitForTimeout(3000); const d = await R.draws(p, 5000); console.log(s, 'draws in 5 s', d); await p.screenshot({ path: R.D + `/tick-${s}.png` }); await p.done() } }
