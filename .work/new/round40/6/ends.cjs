const only = (process.env.ONLY ?? '').split(',').filter(Boolean)
module.exports = async ({ open, ok }) => {
  const T = require('./cases.cjs')
  for (const k of only.length ? only : Object.keys(T)) { try { const go = (s, o = {}) => open('ends/' + s, { nogl: true, width: 900, height: 800, ...o }); await T[k]({ go, ok: (n, b, x) => ok(`${k}: ${n}`, b, x === undefined ? '' : JSON.stringify(x)) }) } catch (e) { ok(k + ' ran', false, e.message.slice(0, 300)) } }
}
