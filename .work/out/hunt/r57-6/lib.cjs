// Steps with what one would look at after each: the focus, what the app logged, a picture.
module.exports = ({ ok, settle }, p, name) => {
  const D = __dirname
  const pic = (n) => p.screenshot({ path: `${D}/pic/${name}-${n}.png` })
  const foc = () => p.evaluate(() => { const a = document.activeElement; return a === document.body ? 'BODY' : `${a.tagName}${a.getAttribute('role') ? '/' + a.getAttribute('role') : ''} ${(a.getAttribute('aria-label') || a.labels?.[0]?.textContent || a.textContent || '').trim().slice(0, 40)}` })
  const L = () => p.evaluate(() => (window.L ?? []).splice(0).join('|'))
  const wide = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  const step = async (n, f, ms = 600) => { try { await f() } catch (e) { ok(`${name}: ${n}`, false, e.message.slice(0, 700)); await pic('err-' + n.replace(/\W+/g, '_')) } await settle(p, ms); const w = await wide(); console.log(`${n} => ${await foc()} | ${await L()}${w > 0 ? ' | WIDER ' + w : ''}`) }
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...(typeof n === 'string' ? { exact: true } : {}), ...o })
  return { pic, foc, L, step, b }
}
