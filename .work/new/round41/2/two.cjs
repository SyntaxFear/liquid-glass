module.exports = async (x) => {
  const { open, ok, settle } = x, S = (process.env.S ?? 'pic').split(',')
  if (S.includes('pic')) return require('./shots.cjs')(x, 'two', (process.env.P ?? 'Spots').split(','))
  if (S.includes('spot')) {
    const p = await open('two/Spots', { width: 1280, height: 900, nogl: true }), n = () => p.textContent('[data-out]')
    for (let i = 0; i < 6; i++) await p.getByRole('button', { name: 'Read more' }).nth(i).click(); ok('six', (await n()) === '6', await n())
    const lit = () => p.evaluate(() => document.querySelectorAll('[data-lit]').length)
    console.log('lit', await lit()); await p.mouse.move(5, 5); await settle(p, 600); console.log('out', await lit())
    await p.getByRole('button', { name: 'more', exact: true }).click(); const c = p.getByText('Extra'); await c.hover(); await settle(p, 400); console.log('extra', await lit())
    for (let i = 0; i < 50; i++) await p.mouse.move(200 + i * 17, 300 + (i % 7) * 40); await p.setViewportSize({ width: 600, height: 900 }); await settle(p, 300); console.log('narrow', await lit(), await p.evaluate(() => document.documentElement.scrollWidth)); await p.done()
  }
  if (S.includes('set')) {
    const p = await open('two/Settings', { width: 1000, height: 900, nogl: true }), out = () => p.textContent('[data-out]'), log = () => p.textContent('[data-log]')
    await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 300); ok('says it', await p.getByText('Choose a country.').last().isVisible().catch(() => false)); const c = p.getByRole('combobox', { name: 'Country' }); ok('focus there', await c.evaluate((e) => e === document.activeElement))
    await p.keyboard.type('holl'); await settle(p, 200); await p.keyboard.press('Enter'); await settle(p, 400); ok('error gone', !(await p.getByText('Choose a country.').last().isVisible().catch(() => false))); await p.keyboard.press('Tab'); console.log('tab to', await p.evaluate(() => document.activeElement.getAttribute('aria-label') ?? document.activeElement.id)); await p.keyboard.press('Tab')
    const z = p.getByRole('combobox', { name: 'Time zone' }); await z.click(); await settle(p, 300); await z.fill('pst'); await settle(p, 200); console.log((await p.getByRole('listbox').ariaSnapshot()).slice(0, 400)); await p.keyboard.press('Enter'); await settle(p, 400); console.log(await log(), await z.inputValue())
    for (let i = 0; i < 25; i++) { await z.click(); await p.keyboard.press('Escape'); await c.click(); await p.keyboard.press('Escape') } await settle(p, 500); ok('none open', (await p.getByRole('listbox').count()) === 0); console.log(await c.inputValue(), await z.inputValue(), await log())
    await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 300); console.log(await out())
    await p.getByRole('button', { name: 'Clear' }).first().click(); await settle(p, 300); console.log(await log(), await c.inputValue(), await p.evaluate(() => document.activeElement.role)); await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 300); console.log('reset', await log(), await c.inputValue(), await z.inputValue()); await p.done()
    const f = await open('two/Settings', { width: 390, height: 700, nogl: true, touch: true }); const k = f.getByRole('combobox', { name: 'Country' }); await k.tap(); await settle(f, 500); await f.getByRole('option', { name: 'Türkiye' }).or(f.getByRole('option', { name: 'Turkey' })).first().tap(); await settle(f, 500); console.log(await f.textContent('[data-log]'), await k.inputValue()); await f.done()
  }
  if (S.includes('price')) {
    const p = await open('two/Price', { width: 1000, height: 900, nogl: true }), out = () => p.textContent('[data-out]')
    const s = p.getByRole('slider', { name: /Bitcoin/ }); await s.focus(); for (const k of ['ArrowRight', 'ArrowLeft', 'Home', 'PageDown', 'End', 'ArrowRight']) { await p.keyboard.press(k); await settle(p, 120); console.log(k, await out(), await s.getAttribute('aria-valuetext')) } await p.keyboard.press('Escape'); await settle(p, 200); ok('put away', (await out()) === 'null', await out())
    const b = await s.boundingBox(); for (let i = 0; i < 50; i++) { await p.mouse.move(b.x + 20 + (i * 37) % (b.width - 40), b.y + 60) } await settle(p, 300); console.log(await out())
    for (const r of ['Week', 'Quarter', 'Month', 'Week']) { await p.getByRole('radio', { name: r }).or(p.getByRole('tab', { name: r })).first().click(); await settle(p, 500); await p.mouse.move(b.x + b.width - 60, b.y + 90); await settle(p, 200); console.log(r, await out(), await p.textContent('h1 + p')) }
    await p.setViewportSize({ width: 500, height: 900 }); await settle(p, 500); ok('no wider', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done()
    const f = await open('two/Price', { width: 390, height: 700, nogl: true, touch: true }); const q = f.getByRole('slider', { name: /Bitcoin/ }); await q.tap({ position: { x: 200, y: 80 } }); await settle(f, 300); console.log('tap', await f.textContent('[data-out]')); await f.touchscreen.tap(200, 30); await settle(f, 300); console.log('else', await f.textContent('[data-out]')); await f.done()
  }
}
