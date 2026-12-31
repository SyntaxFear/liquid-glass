const L = require('./lib.cjs'); const M = process.env.TOUCH, G = process.env.GL
module.exports = async ({ open, ok, settle }) => {
  const p = await open('gym/App', { nogl: !G, theme: process.env.DARK ? 'dark' : 'light', ...(M ? { width: 390, height: 780, touch: true } : { width: 1280, height: 860 }) }); let n = 0; const T = M ? 'm' : 'd'
  const press = async (r, name, o = {}) => { const l = (o.in ?? p).getByRole(r, { name, exact: o.exact }).first(); if (M) await l.tap(); else await l.click(); await settle(p, o.t ?? 900) }
  const shot = () => L.shot(p, `g${T}${++n}`), log = async (s) => console.log(s, '|', await L.said(p), '|', await L.foc(p), '| wide', await L.wide(p))
  await shot(); await press('textbox', 'Reps you made'); await p.keyboard.type('32'); await press('button', 'Done, 40 points', { t: 1300 }); await shot(); await log('done squat')
  await press('button', 'Undo', { t: 1200 }); await shot(); await log('undo'); await press('button','Previous card');console.log('reps kept', await p.getByRole('textbox', { name: 'Reps you made' }).first().inputValue())
  await press('button', 'Done, 40 points', { t: 1300 }); await press('button', 'Next card'); await press('button', 'Done, 30 points', { t: 1300 }); await log('done press'); await shot()
  await press('button', /^Rest/); await shot(); await log('rest open'); await press('button', '30 more', { t: 1500 }); await press('button', 'Skip', { t: 1200 }); await shot(); await log('skip')
  console.log(await L.tree(p, 'body'))
  await p.done()
}
