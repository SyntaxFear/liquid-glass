module.exports = async ({ open, ok, settle }) => {
  for (const key of [false, true]) for (const left of [false, true]) {
  const p = await open('desk/Settings', { width: 900, height: 1000, nogl: true }); const g = p.getByRole('group', { name: 'Requests' }).first()
  await p.evaluate(() => { window.f = []; for (const t of ['focusin', 'focusout']) addEventListener(t, (e) => window.f.push([Math.round(performance.now()), t, e.target.getAttribute?.('aria-label') ?? e.target.textContent?.slice(0, 20), e.relatedTarget?.textContent?.slice(0, 20)].join(' ')), true) })
  const go = async (n) => { const b = g.getByRole('button', { name: n }); if (key) { await b.focus(); await p.keyboard.press('Enter') } else await b.click() }
  if (left) { await p.evaluate(() => window.come({ id: 'd', name: 'Zoe', ask: 'One week' })); await settle(p, 800); await p.getByRole('button', { name: 'Previous card' }).click(); await settle(p, 900) }
  for (const n of ['Accept', 'Decline', 'Decline']) { await p.evaluate(() => (window.f = [])); await go(n); await settle(p, 1500); const a = await p.evaluate(() => document.activeElement.tagName + (document.activeElement.getAttribute('aria-label') ?? '')); ok(`${key ? 'keys' : 'mouse'} left ${left} ${n}`, !a.startsWith('BODY'), a + JSON.stringify(await p.evaluate(() => window.f))) }
  await p.done() }
}
