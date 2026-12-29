module.exports = async ({ open, ok, settle }) => {
  const p = await open('charts/Dash', { nogl: true, width: 1200, height: 1500, wait: 1600 })
  for (const n of ['heat', 'days', 'radar', 'funnel', 'candle', 'scatter']) { const s = p.locator(`#${n} [role=slider]`); await s.focus(); const o = []; for (const k of ['Home', 'ArrowRight', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'ArrowLeft', 'PageDown', 'End', 'ArrowRight', 'Escape', 'ArrowLeft']) { await p.keyboard.press(k); await settle(p, 60); o.push(k.replace('Arrow', '') + '=' + (await s.getAttribute('aria-valuetext')).split(':')[0] + (await p.locator(`#${n} [data-glass-reading]`).count() ? '' : '(shut)')) } await settle(p, 300); console.log(n + ': ' + o.join(' | ')) }
  await p.mouse.move(600, 1450); ok('no page error', !p.errs.length); 
  await p.getByRole('radio', { name: 'Second' }).focus(); await p.keyboard.press('ArrowRight'); await settle(p, 900); await p.done()
  const q = await open('rest/SignIn', { nogl: true, height: 640 }); await q.getByText('Sign in').first().click(); await settle(q, 700); for (let i = 0; i < 2; i++) { await q.getByRole('button', { name: 'passkey' }).click(); await settle(q, 800) } ok('signed in', await q.getByText('You are in').isVisible(), await q.evaluate(() => document.activeElement.textContent)); await q.done()
}
