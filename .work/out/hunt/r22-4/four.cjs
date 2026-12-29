const act = (p) => p.evaluate(() => { const a = document.activeElement; return `${a.tagName}|${a.getAttribute('aria-label') ?? ''}|${a.closest('[role=dialog]') ? 'dialog' : ''}|${a.textContent.slice(0,30)}` })
module.exports = async ({ open, ok, settle }) => {
  let p; const said = () => p.evaluate(() => String(window.said ?? ''))
  if (!process.env.REST) {
  for (const s of ['HoldDialog', 'HoldSheet', 'HoldPopover']) for (const key of ['Enter', 'Space', 'mouse']) {
    p = await open('four/' + s, { nogl: true }); await p.getByRole('button', { name: 'Delete project' }).click(); await settle(p, 600); const h = p.getByRole('button', { name: 'Hold to delete' })
    if (key === 'mouse') { const b = await h.boundingBox(); await p.mouse.move(b.x + 20, b.y + 10); await p.mouse.down(); await settle(p, 1100); await p.mouse.up() }
    else { await h.focus(); await p.keyboard.down(key); await settle(p, 400); for (let i = 0; i < 30; i++) { await p.keyboard.down(key); await settle(p, 33) } await p.keyboard.up(key) }
    await settle(p, 900); ok(`${s} by ${key}: done once and shut`, (await said()) === 'deleted' && !(await h.isVisible().catch(() => false)), (await said()) + ' ' + (await act(p))); await p.done()
  }
  for (const key of ['Enter', 'Space', 'mouse']) { p = await open('four/HoldSwap', { nogl: true }); const h = p.getByRole('button', { name: 'Hold to stop' })
    if (key === 'mouse') { await h.hover(); await p.mouse.down(); await settle(p, 900); await p.mouse.up() } else { await h.focus(); await p.keyboard.down(key); await settle(p, 300); for (let i = 0; i < 15; i++) { await p.keyboard.down(key); await settle(p, 33) } await p.keyboard.up(key) }
    await settle(p, 400); ok('swap by ' + key, (await said()) === 'stopped', await said()); await p.done() }
  } else {
  p = await open('four/Posts', { nogl: true, quiet: true }); const b = (n) => p.getByRole('button', { name: new RegExp('^' + n) }), st = async (n) => `${await b(n).getAttribute('aria-pressed')} ${await b(n).evaluate((e) => [...e.querySelectorAll('.sr-only')].map((x) => x.textContent).join(' '))}`
  for (const n of ['Like 1', 'Like 2', 'Own 1', 'Own 2', 'Follow 1', 'Follow 2']) { const a = await st(n); await b(n).click(); await settle(p, 700); console.log(n, a, '->', await st(n)); await b(n).click(); await b(n).click(); await b(n).click(); await settle(p, 1000); console.log('   three more ->', await st(n)) }
  await p.done()
  p = await open('four/Themes', { nogl: true }); const th = () => p.evaluate(() => [document.documentElement.dataset.theme, localStorage.theme, [...document.querySelectorAll('[role=radio]')].filter((r) => r.getAttribute('aria-checked') === 'true').map((r) => r.getAttribute('aria-label') || r.textContent).join(), getComputedStyle(document.querySelector('p')).color].join(' '))
  console.log(await th()); await p.getByRole('radio', { name: 'Dark' }).first().click(); await settle(p, 700); console.log(await th()); await p.getByRole('button', { name: 'Switch to light' }).click(); await settle(p, 500); console.log(await th()); await p.emulateMedia({ colorScheme: 'dark' }); await settle(p, 400); console.log(await th()); await p.done()
  p = await open('four/Files', { nogl: true, quiet: true }); await p.route('**/files/*', (r) => r.request().url().includes('none') ? r.fulfill({ status: 404, body: 'no' }) : r.fulfill({ status: 200, contentType: 'application/pdf', body: 'x'.repeat(5000) }))
  let d = p.waitForEvent('download'); await p.getByRole('button', { name: 'Download' }).click(); ok('map.pdf', (await d).suggestedFilename() === 'map.pdf'); d = p.waitForEvent('download'); await p.getByRole('button', { name: 'Make' }).click(); await settle(p, 600); await p.screenshot({ path: __dirname + '/files.png', clip: { x: 0, y: 0, width: 700, height: 80 } }); ok('film', (await d).suggestedFilename() === 'Film.txt'); await p.getByRole('button', { name: 'Get missing' }).click(); await settle(p, 500); ok('failed said', await p.locator('[data-state=failed]').count() === 1); await p.done()
  p = await open('four/Tips', { nogl: true }); for (const n of ['like', 'follow', 'hold', 'down', 'theme', 'bell', 'apps', 'user', 'radial']) { await p.locator(`[data-t=${n}] button`).first().hover(); await settle(p, 900); ok('tooltip on ' + n, await p.getByText('tip ' + n).last().isVisible().catch(() => false)) } await p.done()
  p = await open('four/Long', { nogl: true }); ok('not there', await p.getByRole('button').count() === 0); await p.mouse.wheel(0, 1500); await settle(p, 500); await p.getByRole('button', { name: 'Back to top' }).click(); await settle(p, 1500); ok('up', await p.evaluate(() => scrollY === 0) && await p.getByRole('button').count() === 0); await p.keyboard.press('Tab'); ok('tab goes to the first', (await act(p)).includes('first'), await act(p)); await p.mouse.wheel(0, 1500); await settle(p, 500); await p.evaluate(() => window.setN(3)); await settle(p, 500); ok('gone with the page', await p.getByRole('button').count() === 0); await p.done()
  }
}
