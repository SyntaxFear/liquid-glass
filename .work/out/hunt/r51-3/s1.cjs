const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('shop/Shop', { nogl: true, width: 1280, height: 860, wait: 1500 }), L = console.log
  const b = (name) => p.getByRole('button', { name, exact: true })
  await shot(p, 's1a')
  L('first', await F(p)); await p.keyboard.press('Tab'); L('tab', await F(p))
  await b('Choose').first().click(); await settle(p, 700); L('cookie choose', await F(p), await p.getByRole('dialog').first().ariaSnapshot()); await shot(p, 's1b')
  await p.keyboard.press('Space'); await settle(p, 200); await b('Save choice').click(); await settle(p, 900)
  L('map', await p.getByTestId('map').count(), 'focus', await F(p))
  // cascader: late, fails, retry
  const cas = p.getByRole('button', { name: /What for/ }); await cas.click(); await settle(p, 500)
  await p.getByRole('option', { name: 'For the house' }).click(); await settle(p, 300); await p.getByRole('option', { name: 'Blankets' }).click(); await settle(p, 900); await shot(p, 's1c'); L(await said(p))
  await b('Retry').click(); await settle(p, 900); L('after retry', await F(p), JSON.stringify(await p.getByRole('option').allInnerTexts())); await p.keyboard.press('ArrowDown'); L(await F(p)); await p.getByRole('option', { name: 'Cotton' }).click(); await settle(p, 900)
  L('cas', await said(p), await cas.innerText(), 'open', await p.getByRole('option').count(), await F(p)); await shot(p, 's1d')
  await p.keyboard.press('Escape'); await settle(p, 500); L('esc', await F(p))
  await p.getByRole('button', { name: /Lake blanket/ }).click(); await settle(p, 400); L(await p.locator('h1').innerText())
  // clear the cascader
  await b('Clear').first().click(); await settle(p, 500); L('cleared', await said(p), await F(p), await p.getByRole('button', { name: /blanket|scarf|cushion/ }).count())
  // magnifier: put down, change colour, write a name in font
  await p.mouse.move(700, 400); await settle(p, 400); await p.mouse.click(700, 400); await settle(p, 500); await shot(p, 's1e')
  await p.getByRole('radio', { name: 'Rust' }).click(); await settle(p, 600)
  await p.getByRole('textbox', { name: 'Sew a name on it' }).fill('Mina'); const f = p.getByRole('combobox', { name: 'Letters' }); await f.click(); await settle(p, 500); await p.keyboard.type('geor'); await settle(p, 300); await p.keyboard.press('Enter'); await settle(p, 500); await p.mouse.move(5, 500); await settle(p, 400); L('font', await said(p), await p.getByTestId('sewn').first().getAttribute('style'), await b('Magnify').getAttribute('aria-pressed')); await shot(p, 's1f')
  await b('Put in the bag').click(); await settle(p, 800); L('toast', await p.getByText('In your bag').count()); await b('Undo').click(); await settle(p, 500); L('bag', await p.getByRole('button', { name: /^Bag/ }).innerText()); await b('Put in the bag').click(); await settle(p, 300); await p.getByRole('radio', { name: 'Night' }).click(); await b('Put in the bag').click(); await settle(p, 500)
  L('bag', await p.getByRole('button', { name: /^Bag/ }).innerText())
  await p.done()
}
