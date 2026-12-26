module.exports = async ({ open, ok }) => {
  let p = await open('Dates', { nogl: true, height: 1000 }); p.setDefaultTimeout(6000); const k = p.keyboard, w = (n) => p.waitForTimeout(n)
  const f = (n) => p.locator(`[data-slot=field]`).filter({ has: p.locator(`label, [data-slot=field-label]`).filter({ hasText: new RegExp(`^${n}$`) }) }).first()
  const get = (n) => p.evaluate((n) => new FormData(document.querySelector('form')).getAll(n), n)
  const seg = (n) => f(n).evaluate((e) => [...e.querySelectorAll('input:not([type=hidden])')].map((i) => i.value).join('/'))
  const err = (n) => f(n).evaluate((e) => (e.hasAttribute('data-invalid') ? 'INVALID ' : 'ok ') + (e.querySelector('[data-slot=field-error]')?.textContent ?? ''))
  const type = async (n, t, clear = true) => { const i = f(n).locator('input:not([type=hidden])'); if (clear) { const c = await i.count(); for (let j = 0; j < c; j++) { await i.nth(j).click(); await k.press('Backspace'); await k.press('Backspace') } } await i.first().click(); await k.type(t, { delay: 15 }); await k.press('Tab'); await w(250); await p.locator('body').click({ position: { x: 1100, y: 700 } }); await w(300); console.log(n.padEnd(7), JSON.stringify(t), '->', await seg(n), '| form', JSON.stringify(await get(n.toLowerCase())), '|', await err(n)) }
  const T = async (...a) => { try { await type(...a) } catch (e) { console.log(a[0], a[1], 'BROKE', e.message.slice(0, 150)) } }
  await T('Birth', '12312008'); await T('Birth', '01012009'); await T('Birth', '02292007'); await T('Birth', '02292008'); await T('Birth', '1/1/30'); await T('Birth', '1231'); await T('Birth', '01010001')
  await T('Future', '01012030'); await T('Future', '12312030'); await T('Future', '12312029'); await T('Future', '1/1/30')
  await T('Late', '010120270930A'); await T('Late', '010120270929A'); await T('Late', '010120270500P'); await T('Late', '010120270501P'); await T('Late', '010120271430')
  await T('Range', '1231201901012020'); await T('Range', '0101202012312019'); await T('Range', '0101202001012020'); await T('Range', '1231201901022020')
  await T('Range2', '1231203001012031'); await T('Range2', '1231203012312030'); await T('Range2', '1231203001052031')
  await T('Time', '0910A'); await T('Time', '0909A'); await T('Time', '0600P'); await T('Time', '0601P'); await T('Time', '1200A'); await T('Cols', '1200P')
  await p.getByRole('button', { name: 'Send' }).click(); await w(500); console.log('out', await p.locator('[data-out]').textContent())
  await p.locator('button[type=reset]').click(); await w(500); console.log('reset', await p.evaluate(() => JSON.stringify([...new FormData(document.querySelector('form'))])))
  for (const n of ['Birth', 'Future', 'Late', 'Range', 'Range2', 'Time', 'Cols', 'Reel', 'Reelb']) console.log(' ', n, await seg(n), await err(n))
  // the reel: January 31, month up
  const m = f('Reel').locator('input:not([type=hidden])').first(); await m.focus(); await p.screenshot({ path: __dirname + '/reel.png' })
  for (const key of ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowDown']) { await k.press(key); await w(500); console.log('reel', key, await seg('Reel'), await get('reel'), await err('Reel')) }
  await p.context().close()
}
