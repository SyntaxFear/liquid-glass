
module.exports = async ({ open, ok, settle }) => {
  const want = (process.env.S ?? 'Free,Fonts,Theme,Few,NoOne,Head').split(','), O = { nogl: true, width: 900, height: 900 }
  const shot = (p, n) => p.screenshot({ path: `/tmp/r32-3/u-${n}.png` })
  if (want.includes('Free')) {
    const p = await open('part/Free', O); await settle(p, 500)
    const data = () => p.evaluate(() => { window.sent = null; document.querySelector('[type=submit]').click(); return JSON.stringify(window.sent) })
    const first = await data(); console.log('first', first)
    await p.getByRole('button', { name: 'Turn' }).first().click(); await p.getByRole('button', { name: 'Wi' }).click()
    await p.getByRole('slider', { name: 'Heat' }).focus(); await p.keyboard.press('ArrowRight')
    await p.getByRole('combobox', { name: 'Font' }).click(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 400)
    await p.locator('input[autocomplete=cc-number]').fill('5555555555554444'); await p.getByRole('textbox', { name: 'Code', exact: true }).fill('two')
    await p.locator('[role=slider]').last().focus(); await p.keyboard.press('ArrowRight'); await settle(p, 500)
    console.log('then', await data()); console.log('log', JSON.stringify(await p.evaluate(() => window.log.map(([k, v]) => [k, typeof v === 'object' && v ? v.number : v]))))
    await shot(p, 'free')
    await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 600)
    const back = await data(); console.log('reset', back); ok('reset gives the first', back === first); await shot(p, 'reset'); await p.done()
  }
  if (want.includes('Fonts')) {
    const p = await open('part/Fonts', O); await settle(p, 400); await shot(p, 'fonts')
    await p.getByRole('combobox', { name: 'Odd' }).click(); await settle(p, 500); await shot(p, 'fonts2'); await p.keyboard.press('Escape'); await settle(p, 300)
    await p.getByRole('combobox', { name: 'None' }).click(); await settle(p, 500); await shot(p, 'fonts3'); await p.done()
  }
  if (want.includes('Theme')) {
    const p = await open('part/Theme', O), says = () => p.evaluate(() => document.querySelector('#bay')?.dataset.theme)
    await p.getByRole('radio', { name: 'Dark' }).click(); await settle(p, 300); ok('dark', (await says()) === 'dark')
    await p.getByRole('button', { name: 'Show' }).click(); await settle(p, 200); await p.getByRole('button', { name: 'Show' }).click(); await settle(p, 400)
    ok('dark still, as it comes back', (await says()) === 'dark', await says()); await p.done()
  }
  if (want.includes('Few')) { const p = await open('part/Few', O); await settle(p, 400); await p.getByRole('button', { name: 'All' }).click(); await settle(p, 500); console.log('few', await p.evaluate(() => document.querySelector('main').innerText)); await shot(p, 'few'); await p.done() }
  if (want.includes('NoOne')) { const p = await open('part/NoOne', O); await settle(p, 400); await shot(p, 'noone'); await p.done() }
  if (want.includes('Head')) for (const s of ['HeadPage', 'HeadOwn', 'HeadArea', 'HeadSheet']) {
    const p = await open('part/' + s, O); await settle(p, 900)
    const go = (y) => p.evaluate((y) => { let b = document.querySelector('[data-long]').parentElement; while (b && !(b.scrollHeight > b.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(b).overflowY))) b = b.parentElement; (b ?? document.scrollingElement).scrollTop = y }, y)
    const small = () => p.evaluate(() => document.querySelector('header').hasAttribute('data-small'))
    ok(s + ' at first large', !(await small())); await go(400); await settle(p, 600); ok(s + ' small', await small())
    const at = await p.evaluate(() => { const r = [...document.querySelectorAll('header a')][0].getBoundingClientRect(); return [r.x | 0, r.y | 0] }); console.log(s, at)
    await shot(p, s); await go(0); await settle(p, 500); ok(s + ' large again', !(await small())); await p.done()
  }
}
