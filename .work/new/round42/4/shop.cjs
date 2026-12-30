const out = __dirname + '/pic/'; require('fs').mkdirSync(out, { recursive: true })
const S = (process.env.S ?? 'mouse').split(',')
const text = (p, s) => p.locator(s).first().innerText()
module.exports = async ({ open, ok, settle }) => {
  if (S.includes('mouse')) {
    const p = await open('shop/Shop', { nogl: true, width: 1280, height: 860, quiet: true, wait: 1700 })
    const cart = p.getByRole('region', { name: 'Cart' })
    const plus = cart.getByRole('button', { name: /increase|increment|\+/i })
    
    console.log((await cart.getByRole('button').all()).length, await cart.locator('button').evaluateAll((b) => b.map((x) => x.getAttribute('aria-label') + '|' + x.innerText)))
    const inc = cart.getByRole('button', { name: 'Increase' }).first(); const T = async () => (await cart.innerText()).replace(/(\n\d)(?=\n)/g, '').replace(/\n/g, ' | ')
    for (let i = 0; i < 4; i++) await inc.click({ delay: 20 })
    await settle(p, 300); console.log('after 4+', await cart.locator('input').first().inputValue(), await T())
    await settle(p, 1600); console.log('settled', await cart.locator('input').first().inputValue(), (await p.evaluate(() => window.log)).join('; '))
    // remove fails then works
    const bin = cart.getByRole('button', { name: 'Remove Enamel mug' }); await bin.click(); await settle(p, 1500); ok('row still there after failure', await bin.isVisible()); await bin.click(); await settle(p, 2000)
    console.log('focus', await p.evaluate(() => document.activeElement?.outerHTML.slice(0, 160))); console.log(await T())
    await p.getByRole('button', { name: 'Add Camp stove' }).click(); await settle(p, 1200); console.log(await T())
    await cart.getByRole('button', { name: /apply/i }).click(); await settle(p, 1600); console.log(await T())
    await cart.getByRole('button', { name: 'Check out' }).click(); await settle(p, 1700); console.log('failed pay:', await T())
    await cart.locator('button').last().click(); await settle(p, 1700); console.log('paid:', (await T()).slice(-60)); await settle(p, 2500); console.log('empty:', await T())
    await p.evaluate(() => scrollTo(0, 500)); await settle(p, 500); await p.screenshot({ path: out + 'mouse.png' })
    const hd = await p.evaluate(() => { const h = document.querySelector('header[data-small]'); return h && h.firstElementChild.getBoundingClientRect().toJSON() }); console.log('bar', JSON.stringify(hd))
    const f = p.getByRole('button', { name: 'Follow', exact: true }); await f.click(); await settle(p, 1200); console.log('follow', await f.getAttribute('aria-pressed'), await f.innerText())
    await p.mouse.wheel(0, 3000); await settle(p, 500); await p.getByRole('button', { name: /Language/ }).click(); await settle(p, 700); await p.getByRole('menuitemradio', { name: /Deutsch/ }).click(); await settle(p, 1300); console.log('lang', await p.getByRole('button', { name: /Language/ }).innerText())
    await p.evaluate(() => scrollTo(0, 0)); await settle(p, 500); await p.screenshot({ path: out + 'de.png' })
    await p.getByRole('radio', { name: 'Dark' }).first().click(); await settle(p, 400); console.log(await p.evaluate(() => document.documentElement.className + document.documentElement.dataset.theme)); await p.getByRole('button', { name: 'Switch to light' }).click(); await settle(p, 400); console.log('checked', await p.evaluate(() => [...document.querySelectorAll('[role=radio]')].map((e) => e.getAttribute('aria-label') + e.getAttribute('aria-checked') + e.checked)))
    console.log(p.errs.join('\n').slice(0, 1500)); await p.done()
  }
  if (S.includes('pic')) for (const [theme, width, touch] of [process.env.P.split(',').map((v, i) => i === 1 ? +v : v)]) {
    const p = await open('shop/Shop', { theme, width, height: 860, touch, quiet: true, wait: 2500, timeout: 40000 }); const n = `${out}${theme}${width}`
    await p.screenshot({ path: n + 'a.png' }); await p.evaluate(() => scrollTo(0, 420)); await settle(p, 1200); await p.screenshot({ path: n + 'b.png' })
    await p.getByRole('button', { name: /^Cart/ }).click(); await settle(p, 1800); await p.screenshot({ path: n + 'c.png' }); await p.keyboard.press('Escape'); await settle(p, 900); await p.evaluate(() => scrollTo(0, 1e5)); await settle(p, 1200); await p.screenshot({ path: n + 'd.png' }); await p.done()
  }
}
