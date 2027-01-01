const S = require('./step.cjs'), L = require('./lib.cjs'), PART = process.env.PART ?? 'a'
module.exports = async ({ open, ok }) => {
  const app = process.env.APP; const p = await open(app + '/App', { nogl: !process.env.GL, theme: process.env.DARK ? 'dark' : 'light', width: 1280, height: 860 })
  const st = S(p, 'k' + app.slice(0, 2) + PART), K = async (...k) => { for (const x of k) { await p.keyboard.press(x); await p.waitForTimeout(90) } }, T = (s) => p.keyboard.type(s, { delay: 30 })
  // Tab until the focus has this name
  const to = async (re, back) => { for (let i = 0; i < 60; i++) { await p.keyboard.press(back ? 'Shift+Tab' : 'Tab'); await p.waitForTimeout(25); if (re.test(await L.foc(p))) return } throw new Error('never reached ' + re + ' at ' + await L.foc(p)) }
  await require('./keys-' + app + '.cjs')({ p, st, K, T, to, PART })
  await p.done()
}
