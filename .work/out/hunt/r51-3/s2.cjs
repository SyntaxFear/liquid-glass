const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('shop/Shop', { nogl: true, width: 1280, height: 860, wait: 1200 }), L = console.log
  const k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 120) } }
  const b = (name) => p.getByRole('button', { name, exact: true })
  // by keys alone
  const cas = p.getByRole('button', { name: /What for/ }); await cas.focus(); await k('Enter'); await settle(p, 500); L(await F(p)); await k('ArrowRight'); await settle(p, 300); L(await F(p)); await k('ArrowRight'); await settle(p, 800); L('failed', await F(p)); await k('Tab', 'Tab'); L('tab', await F(p))
  await b('Retry').focus(); await k('Enter'); await settle(p, 900); const f = await F(p); L('retried by key', f); ok('after Retry the focus is in the row that was asked for, or in its list', /Blankets|Wool/.test(f), f)
  await k('Escape'); await settle(p, 500); L('esc', await F(p), await said(p))
  // the word cloud and the reviews
  const c = p.getByRole('slider', { name: /Words of the reviews/ }); await c.scrollIntoViewIfNeeded(); await c.focus(); await settle(p, 300); L('cloud', await said(p), await p.getByTestId('count').innerText()); await k('ArrowRight'); await settle(p, 400); L(await said(p), await p.getByTestId('count').innerText(), await c.getAttribute('aria-valuetext')); await shot(p, 's2a')
  await k('Tab'); L('tab off', await F(p), await said(p), await p.getByTestId('count').innerText()); await shot(p, 's2b')
  // read more of a testimonial, then sort
  const more = b('Read more'); L('more', await more.count()); await more.first().focus(); await k('Enter'); await settle(p, 500); L(await F(p)); await p.getByRole('button', { name: /First/ }).or(p.getByRole('combobox', { name: /First/ })).first().click(); await settle(p, 400); await p.getByRole('option', { name: 'The worst' }).click(); await settle(p, 500); L('sorted', await p.getByRole('figure').allInnerTexts()); await shot(p, 's2c')
  await p.evaluate(() => (document.documentElement.dataset.theme = 'dark')); await settle(p, 400)
  // cookies from the foot, leave it with Escape
  await b('Cookies').focus(); await k('Enter'); await settle(p, 700); L('ask', await F(p)); await k('Escape'); await settle(p, 700); L('esc, no answer yet', await F(p), await p.getByRole('dialog').count()); await b('Only necessary').click(); await settle(p, 700); L(await F(p), await p.getByRole('dialog').count()); await b('Cookies').focus(); await k('Enter'); await settle(p, 600); L(await F(p)); await k('Escape'); await settle(p, 600); L(await F(p), await p.getByRole('dialog').count()); await shot(p, 's2d')
  // the bag
  await p.evaluate(() => scrollTo(0, 0)); await b('Put in the bag').focus(); await k('Enter', 'Enter'); await settle(p, 300); const bag = p.getByRole('button', { name: /^Bag/ }); await bag.focus(); await k('Enter'); await settle(p, 900); L('sheet', await F(p)); await b('Order').click(); await settle(p, 400); L('too early', await F(p), await p.getByRole('dialog').getByText('Choose a country.').count()); await p.keyboard.type('jap'); await settle(p, 300); await k('Enter'); await settle(p, 400); L(await said(p), await p.getByTestId('total').innerText(), await p.getByText('Choose a country.').count()); await b('Order').click(); await settle(p, 1000); L('refused', await F(p), await p.getByText('Not to Japan this week.').count(), await p.getByText('Arrives|for the post').count()); await shot(p, 's2e')
  await p.getByRole('combobox', { name: 'Send it to' }).fill('uk'); await settle(p, 300); await k('Tab'); await settle(p, 300); L(await said(p), await p.getByTestId('total').innerText(), await p.getByText('Not to Japan this week.').count())
  const h = p.getByRole('button', { name: /Hold to empty/ }); await h.focus(); await p.keyboard.down('Enter'); await settle(p, 1500); L('held', await F(p), await p.getByTestId('empty').count()); await p.keyboard.up('Enter'); await settle(p, 400); L(await F(p), await p.getByText('The bag is empty').count()); await shot(p, 's2f'); await b('Undo').click(); await settle(p, 500); L('undone', await F(p), await p.getByTestId('total').innerText(), await p.getByRole('combobox', { name: 'Send it to' }).inputValue(), await p.getByRole('dialog').count()); await b('Order').click(); await settle(p, 1100); L(await said(p), await p.getByTestId('done').innerText(), await F(p)); await k('Escape'); await settle(p, 700); L('shut', await F(p)); await shot(p, 's2g')
  await p.done()
}
