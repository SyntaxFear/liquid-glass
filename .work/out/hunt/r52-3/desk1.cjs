const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('desk/Desk', { nogl: true, width: 1280, height: 860, wait: 1200 }), L = console.log
  const b = (n) => p.getByRole('button', { name: n }), k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 130) } }
  const side = (n) => p.getByRole('button', { name: n, exact: true }).first()
  const T = () => p.locator('table').first().innerText().then((s) => s.replace(/\s+/g, ' ').slice(0, 600))
  await shot(p, 'e1'); L(await T())
  // drag the first bar two days on
  const bar = await p.evaluate(() => { const t = [...document.querySelectorAll('svg rect, [data-task], [data-glass-gantt] *')].slice(0, 6).map((e) => e.outerHTML.slice(0, 120)); return t }); L(bar)
  const g = await p.getByRole('slider', { name: 'Jobs' }).or(p.getByLabel('Jobs')).first().boundingBox(); L(g)
  await p.getByRole('button', { name: /New job/ }).click(); await settle(p, 700); L(await F(p)); await b('Put on the plan').click(); await settle(p, 400); L('empty', await F(p)); await p.getByLabel('Bicycle').fill('Gazelle'); await p.getByRole('combobox', { name: 'What to do' }).or(b('What to do')).first().click(); await settle(p, 400); await p.getByRole('option', { name: 'wheel' }).click(); await settle(p, 400); await b('Put on the plan').click(); await settle(p, 1000); await shot(p, 'e2'); L('known', await F(p)); await p.getByLabel('Bicycle').fill('Batavus'); await k('Enter'); await settle(p, 1600); await shot(p, 'e3'); L(await F(p), await T())
  await b('Batavus, wheel').click(); await settle(p, 500); L(await F(p)); await b('Work out').click(); await settle(p, 800); L(await F(p)); await shot(p, 'e4'); await p.keyboard.type('45*1.5+12'); await k('Enter'); await settle(p, 400); L(await said(p), await p.getByTestId('tape').innerText(), await p.locator('input').first().inputValue()); await shot(p, 'e5'); await k('Escape'); await settle(p, 600); L(await F(p)); await p.mouse.move(600, 600); await p.mouse.wheel(0, 300); await settle(p, 600); await shot(p, 'e6')
  await b('Delete').last().click(); await settle(p, 900); L('deleted', await F(p), await p.evaluate(() => scrollY), await T()); await b('Undo').last().click(); await settle(p, 700); L('undo', await T(), await F(p)); await shot(p, 'e7')
  await side('Parts').click(); await settle(p, 600); const row = (n) => p.getByRole('row', { name: new RegExp(n) })
  await p.getByRole('checkbox', { name: /Brakes/ }).click(); await settle(p, 500); L(await said(p)); await shot(p, 'e8'); await p.getByText('Wheels', { exact: true }).click(); await settle(p, 900); await p.getByText('Chains', { exact: true }).click(); await settle(p, 900); L(await said(p), await T()); await shot(p, 'e9'); await p.getByText('Chains', { exact: true }).click(); await settle(p, 900); await p.getByRole('checkbox', { name: /Tyre/ }).click(); await p.getByRole('checkbox', { name: /Wheels/ }).click(); await settle(p, 600); L(await said(p)); await shot(p, 'e10')
  await b('Remove Brake cable').click(); await settle(p, 700); L('from the cart', await F(p), await p.getByRole('checkbox', { name: /Brakes/ }).getAttribute('aria-checked'), await T()); await p.evaluate(() => stock()); await settle(p, 500); L(await T()); await b('Check out').click(); await settle(p, 300); await shot(p, 'e11'); await settle(p, 1200); L(await said(p), await F(p)); await shot(p, 'e12'); await b('Untick').click(); await settle(p, 900); await shot(p, 'e13')
  await p.done()
}
