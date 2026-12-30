const L = require('./lib39.cjs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.T ?? 'light', o = { theme, width: 390, height: 844, touch: true }
  const p = await open('cook/Bank&seed=' + encodeURIComponent(JSON.stringify({ open: true })), { ...o, wait: 2000 }); await L.count(p)
  const k = (n) => p.getByRole('button', { name: n, exact: true }).tap()
  await k('5'); await k('0'); await p.getByRole('button', { name: 'Send' }).tap(); await settle(p, 3000); console.log('  idle', await L.idle(p))
  await L.compare(open, p, 'cook/Bank', o, { open: true, sent: ['$50'] }, `bank-${theme}`); await p.done()
}
