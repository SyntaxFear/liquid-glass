module.exports = async ({ open, ok }) => {
  const named = (p) => p.evaluate(() => [...document.querySelectorAll('[data-mark]')].map((e) => e.getAttribute('aria-label') + ':' + e.hasAttribute('data-named')).join(' '))
  const all = 'Café:true Library:true Hotel:true'
  const p = await open('act/Kept', { nogl: true, width: 520, height: 440 }); await p.getByText('turn').click(); await p.waitForTimeout(300); await p.getByText('turn').click(); await p.waitForTimeout(900); ok('kept by Activity and shown again: every place has its name', (await named(p)) === all, await named(p)); await p.done()
  for (let i = 0; i < 6; i++) { const q = await open('act/Plain', { nogl: i % 2 > 0, width: 520, height: 440 }); ok('loaded, ' + i, (await named(q)) === all, await named(q)); await q.done() }
}
