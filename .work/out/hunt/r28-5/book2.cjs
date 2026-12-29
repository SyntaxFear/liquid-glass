module.exports = async ({ open, ok, settle }) => {
  const shot = (p, n, full) => p.screenshot({ path: `${__dirname}/${n}.png`, fullPage: !!full })
  const L = (p) => p.evaluate(() => { const l = JSON.stringify(window.log ?? []); window.log = []; return l })
  const F = (p) => p.evaluate(() => { const e = document.activeElement; return (e.getAttribute('aria-label') || e.innerText || e.tagName).slice(0, 60).replace(/\n/g, '|') })
  const only = process.env.ONLY
  if (only === 'touch') {
    const p = await open('book2/Book', { nogl: true, width: 390, height: 844, touch: true, wait: 1500 }); await shot(p, 't0')
    await p.getByRole('button', { name: 'Choose' }).tap(); await settle(p, 500); await p.getByRole('switch', { name: 'Statistics' }).tap(); await p.getByRole('button', { name: 'Save choice' }).tap(); await settle(p, 500)
    await p.getByRole('button', { name: 'Hull' }).tap(); await settle(p, 500); await shot(p, 't1'); await p.getByRole('button', { name: 'Done' }).tap(); await settle(p, 400)
    await p.getByRole('button', { name: 'Weather' }).tap(); await settle(p, 500); await shot(p, 't2'); await p.keyboard.press('Escape'); await settle(p, 300)
    const f = p.getByRole('button', { name: /^From/ }); await f.scrollIntoViewIfNeeded(); await f.tap(); await settle(p, 700); await shot(p, 't3')
    await p.getByRole('option', { name: 'Portugal' }).tap(); await settle(p, 150); await p.getByRole('option', { name: 'Georgia' }).tap(); await settle(p, 200); await p.getByRole('option', { name: 'Portugal' }).tap(); await settle(p, 900); await p.getByRole('option', { name: 'Lisbon' }).tap(); await settle(p, 900); await shot(p, 't4'); await p.getByRole('option', { name: 'Alcântara' }).tap(); await settle(p, 1400)
    console.log(await L(p), (await f.innerText()).replace(/\n/g, '')); await shot(p, 't5', true)
    const t = p.locator('[data-slot-time]:not(:disabled)'); await t.nth(0).scrollIntoViewIfNeeded(); await t.nth(0).tap(); await settle(p, 300); console.log(await p.locator('[data-slot-now]').innerText())
    // pier changed: is the time kept?
    await f.evaluate((e) => e.scrollIntoView({ block: 'center' })); await f.tap(); await settle(p, 900); await shot(p, 't6'); await p.getByRole('option', { name: 'Belém' }).tap(); await settle(p, 200); console.log('while', await p.evaluate(() => document.querySelector('input[name=slot]').value)); await settle(p, 900); console.log('after', await p.evaluate(() => document.querySelector('input[name=slot]').value), await L(p)); console.log('wide', await p.evaluate(() => document.documentElement.scrollWidth)); await p.done()
  }
  if (only === 'keys') {
    const p = await open('book2/Book', { nogl: true, width: 1280, height: 900, wait: 1500 }); const way = []
    for (let i = 0; i < 28; i++) { await p.keyboard.press('Tab'); way.push(await F(p)) } console.log(way.join(' > '))
    await p.getByRole('button', { name: /^From/ }).focus(); await p.keyboard.press('Enter'); await settle(p, 600); console.log('open at', await F(p)); await p.keyboard.press('ArrowLeft'); await settle(p, 100); console.log(await F(p)); await p.keyboard.press('ArrowLeft'); await settle(p, 100); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 900); console.log('in', await F(p)); await p.keyboard.press('Enter'); await settle(p, 900); console.log('in', await F(p)); await p.keyboard.press('Enter'); await settle(p, 1200); console.log('chosen', await F(p), await L(p))
    // duration by keys
    const w = p.getByRole('listbox', { name: /hours|How long/i }).first(); await w.focus(); await p.keyboard.press('ArrowDown'); await settle(p, 500); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown'); await settle(p, 1300); console.log('h1', await p.locator('h1').innerText(), 'f', await F(p))
    await p.locator('[role=gridcell]:not([aria-disabled=true]):not(:disabled)').filter({ hasText: /^(6|7|8|9)/ }).first().click(); await settle(p, 300); await p.locator('[data-slot-time][tabindex="0"]').focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 200); console.log('slot', await p.locator('[data-slot-now]').innerText(), await F(p))
    await p.keyboard.press('Tab'); console.log('tab', await F(p)); await p.keyboard.press('Enter'); await settle(p, 500); console.log('sent: ', await F(p)); await p.keyboard.type('Bo'); await p.keyboard.press('Enter'); await settle(p, 700); console.log('sign', await F(p)); await p.keyboard.press('Enter'); await settle(p, 100); await p.keyboard.press('Tab'); console.log(await F(p)); await settle(p, 1300); console.log('after sign', await F(p)); await p.keyboard.press('Enter'); await settle(p, 1500); console.log('receipt', await F(p), await L(p)); await p.keyboard.press('Escape'); await settle(p, 500); console.log(await F(p)); await p.done()
  }
  if (only === 'glass') for (const theme of [process.env.THEME]) {
    const p = await open('book2/Book', { theme, width: 1280, height: 900, wait: 3500, timeout: 40000 }); await p.getByRole('button', { name: 'Hull' }).click(); await settle(p, 1500); await shot(p, 'g1-' + theme); await p.keyboard.press('Escape'); await p.evaluate(() => document.querySelector('#book').scrollIntoView()); await settle(p, 1500); await p.locator('[data-slot-time]:not(:disabled)').first().click(); await settle(p, 800); await shot(p, 'g2-' + theme); await p.done()
  }
}
