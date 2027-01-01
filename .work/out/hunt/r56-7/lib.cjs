// Steps with what one would look at after each: the focus, what the app logged, whether the page got wider, a picture.
module.exports = ({ ok, settle }, p, name) => {
  const fs = require('fs'), D = __dirname + '/pic'; fs.mkdirSync(D, { recursive: true })
  const pic = (n) => p.screenshot({ path: `${D}/${name}-${n}.png` })
  const foc = () => p.evaluate(() => { const a = document.activeElement; return a === document.body ? 'BODY' : `${a.tagName}${a.getAttribute('role') ? '/' + a.getAttribute('role') : ''} ${(a.getAttribute('aria-label') || a.labels?.[0]?.textContent || a.textContent || '').trim().slice(0, 40)}` })
  const L = () => p.evaluate(() => (window.L ?? []).splice(0).join('|'))
  const wide = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  const step = async (n, f, ms = 600, shot) => { try { await f() } catch (e) { ok(`${name}: ${n}`, false, e.message.slice(0, 600)); await pic('err-' + n.replace(/\W+/g, '_')) } await settle(p, ms); const w = await wide(); console.log(`${n} => ${await foc()} | ${await L()}${w > 0 ? ' | WIDER ' + w : ''}`); if (shot) await pic(shot) }
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...(typeof n === 'string' ? { exact: true } : {}), ...o })
  /** Tab until the focus is on something with this name; then one's keys. */
  const tab = async (re, back) => { for (let i = 0; i < 45; i++) { await p.keyboard.press(back ? 'Shift+Tab' : 'Tab'); await settle(p, 30); if (re.test(await foc())) return } throw new Error('never reached ' + re) }
  const key = async (...k) => { for (const x of k) { await p.keyboard.press(x); await settle(p, 120) } }
  const P = process.env.PHONE, hit = (l) => (P ? l.tap() : l.click())
  return { pic, foc, L, step, b, hit, tab, key }
}
module.exports.start = async ({ open, ok, settle }, scene, name, more = {}) => {
  const P = process.env.PHONE
  const p = await open(scene, { nogl: !process.env.GL, width: P ? 390 : 1280, height: P ? 800 : 860, touch: !!P, theme: process.env.DARK ? 'dark' : 'light', ...more })
  return { p, ...module.exports({ ok, settle }, p, name + (P ? 'p' : '')) }
}
