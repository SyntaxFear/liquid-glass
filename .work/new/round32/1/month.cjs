module.exports = async ({ open, ok }) => {
  const month = (p) => p.evaluate(() => [...document.querySelectorAll('button')].map((b) => b.innerText.split('\n')[0]).find((t) => /20\d\d/.test(t)))
  const p = await open('month/Live&c=booking-slots&mode=hold', { nogl: true }), put = async (n) => { await p.evaluate((n) => window.put(n), n); await p.waitForTimeout(600) }
  await put({ slots: ['2026-10-20T09:00', '2026-11-05T09:00', '2026-12-01T09:00'], value: null }); const next = p.getByRole('button', { name: 'Next', exact: true })
  await next.click(); await p.waitForTimeout(400); ok('turned', (await month(p)) === 'November 2026', await month(p))
  await put({ slots: [], loading: true }); ok('stays while they come', (await month(p)) === 'November 2026', await month(p))
  await put({ slots: ['2026-10-21T15:00', '2026-12-02T15:00'], loading: false }); ok('stays between', (await month(p)) === 'November 2026', await month(p))
  await put({ slots: ['2026-10-21T15:00', '2026-10-22T15:00'] }); ok('goes to where the times are', (await month(p)) === 'October 2026', await month(p))
  await p.getByText('22', { exact: true }).first().click(); await p.waitForTimeout(300); ok('and on', /October 22/.test(await p.evaluate(() => document.querySelector('[id$=-day]').innerText)))
  await put({ slots: ['2026-12-02T15:00'] }); ok('later ones alone', (await month(p)) === 'December 2026', await month(p)); await p.done()
}
