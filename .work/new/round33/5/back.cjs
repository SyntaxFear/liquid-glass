// The page comes back out of the browser's cache (the event alone; pay.cjs does it with the real cache)
module.exports = async ({ open, ok, settle }) => {
  const p = await open('back/Pay&stay=1', { nogl: true }); const go = (n) => p.getByRole('button', { name: new RegExp('Choose ' + n) })
  await go('Team').click(); await settle(p, 500); ok('while it is asked for the others wait', (await go('Solo').getAttribute('aria-disabled')) === 'true')
  await p.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); await settle(p, 300)
  const s = await p.evaluate(() => ({ off: [...document.querySelectorAll('button[data-state]')].map((b) => b.dataset.state + ' ' + b.getAttribute('aria-disabled')), inert: document.querySelectorAll('[inert]').length }))
  ok('back: every plan and the period can be taken', !s.inert && s.off.every((x) => x === 'idle null'), JSON.stringify(s))
  await go('Solo').click(); await settle(p, 200); ok('another plan', (await p.evaluate(() => asked.join())) === 'team month,solo month', await p.evaluate(() => asked.join())); await p.done()
}
