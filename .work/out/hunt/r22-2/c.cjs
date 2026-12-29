module.exports = async ({ open, ok, settle }) => {
  const js = (x) => JSON.stringify(x); let p, s
  const data = (p) => p.evaluate(() => { const o = {}; for (const [k, v] of new FormData(document.querySelector('form'))) (o[k] ??= []).push(v); return o })
  const out = (p) => p.locator('[data-out]').innerText()
  const box = (l) => l.boundingBox()
  const drag = async (p, l, [fx, fy], [tx, ty], steps = 6, up = true) => { await l.scrollIntoViewIfNeeded(); const b = await box(l); await p.mouse.move(b.x + b.width * fx, b.y + b.height * fy); await p.mouse.down(); await p.mouse.move(b.x + b.width * tx, b.y + b.height * ty, { steps }); if (up) await p.mouse.up() }
  const eq = (p) => p.locator('[data-drawer-no-drag]').first()
  p = await open('c/Sent', { nogl: true, height: 1300 }); const first = js(await data(p)); console.log('   first', first)
  await drag(p, p.locator('[data-drawer-no-drag]').nth(0), [0.08, 0.5], [0.08, 0.1]); await drag(p, p.locator('[data-drawer-no-drag]').nth(1), [0.5, 0.5], [0.9, 0.2]); await p.locator('[data-seat=C4]').click(); await p.locator('[data-seat=A3]').click({ force: true }); await settle(p, 200)
  await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 400); console.log('   sent', js(await p.evaluate(() => sent)))
  await settle(p, 300); await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 400); ok('reset: all as at first', js(await data(p)) === first, js(await data(p))); await p.done()

  p = await open('c/Undo', { nogl: true }); await drag(p, eq(p), [0.5, 0.5], [0.5, 0.1]); await drag(p, eq(p), [0.85, 0.5], [0.85, 0.9]); await settle(p, 100); s = await out(p); await p.getByRole('button', { name: 'Undo' }).click(); await settle(p, 100); const s1 = await out(p); await p.getByRole('button', { name: 'Undo' }).click(); await settle(p, 100); ok('undo: two steps', /^\[\[0,0,0\]/.test(await out(p)) && s1 !== s, [s, s1, await out(p)].join(' ')); console.log('   commits', js(await p.evaluate(() => window.commit)))
  await drag(p, p.locator('[data-drawer-no-drag]').nth(1), [0.5, 0.5], [0.73, 0.3], 9); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Shift+ArrowUp'); await settle(p, 100); console.log('   xy', js(await p.evaluate(() => window.xy)), await out(p)); await p.done()

  p = await open('c/Late', { nogl: true, height: 1200 }); await drag(p, eq(p), [0.5, 0.5], [0.5, 0.1]); await p.keyboard.press('ArrowDown'); await drag(p, p.locator('[data-drawer-no-drag]').nth(1), [0.5, 0.5], [0.8, 0.2]); await p.locator('[data-seat=A1]').click(); await p.locator('[data-seat=A2]').click(); await p.locator('[data-seat=B2]').click(); await settle(p, 1800); s = await data(p); ok('late: three seats', js(s.s) === '["A1","A2","B2"]', js(s)); await p.done()

  p = await open('c/Shows', { nogl: true }); await p.locator('[data-seat=C1]').click(); await p.locator('[data-seat=B1]').click(); await p.getByText('Other show').click(); await settle(p, 300); console.log('   another hall:', await out(p), js(await data(p)), 'told', js(await p.evaluate(() => told))); await p.locator('[data-seat=A1]').click(); await settle(p, 100); await p.locator('[data-seat=A2]').click(); await settle(p, 200); ok('another hall: nothing is sent that is not on the plan', js((await data(p)).s) === '["A1","A2"]', js(await data(p))); console.log('   two more pressed:', await out(p), js(await data(p)), 'seen', js(await p.evaluate(() => [...document.querySelectorAll('[aria-checked=true]')].map((e) => e.dataset.seat)))); await p.done()

  p = await open('c/Steer', { nogl: true }); const pad = p.getByRole('slider'); await drag(p, pad, [0.5, 0.5], [0.95, 0.5], 4, false); await settle(p, 500); s = await out(p); await p.mouse.up(); await settle(p, 100); const a = await out(p); await settle(p, 300); ok('stick: goes on while held, stands when let go', +s.split(',')[0] > 50 && a === await out(p), s + ' ' + a)
  await pad.focus(); await p.keyboard.down('ArrowUp'); await settle(p, 300); await p.getByText('Other', { exact: true }).first().click(); await settle(p, 200); const b = await out(p); await settle(p, 300); ok('stick: left in the middle', b === await out(p), b); s = await p.evaluate(() => v.at(-1)); ok('told 0, 0 at last', js(s) === '{"x":0,"y":0}', js(s)); await p.done()

  p = await open('c/Bands', { nogl: true }); await p.evaluate(() => bands(5)); await settle(p, 200); await drag(p, eq(p), [0.1, 0.5], [0.1, 0.1]); await settle(p, 100); s = await out(p); await p.evaluate(() => preset([1, 2, 3, 4, 5])); await settle(p, 100); await p.evaluate(() => bands(3)); await settle(p, 100); await drag(p, eq(p), [0.5, 0.5], [0.5, 0.9]); await settle(p, 100); console.log('   bands', s, await out(p)); await p.done()

  p = await open('c/Early', { nogl: true }); await p.evaluate(() => rows([{ label: 'B', seats: ['B1', 'B2'] }])); await settle(p, 300); ok('a value before its plan stays', js((await data(p)).s) === '["B1"]'); await p.done()
  p = await open('c/Big', { nogl: true, touch: true, width: 390, height: 900 }); s = await p.evaluate(() => document.documentElement.scrollWidth); ok('big: page no wider', s === 390, s); await p.screenshot({ path: __dirname + '/big.png' }); await p.done()
  for (const [theme, dir] of [['light', 'ltr'], ['dark', 'rtl']]) { p = await open('c/Beside', { theme, dir, width: 930, height: 760, wait: 2000 }); await drag(p, eq(p), [0.42, 0.6], [0.42, 0.3], 6, false); await settle(p, 500); await p.screenshot({ path: `${__dirname}/c-${theme}.png` }); await p.mouse.up(); await p.done() }
}
