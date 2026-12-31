const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('shop/Shop', { nogl: true, width: 390, height: 844, touch: true, wait: 1200 }), L = console.log
  const b = (name) => p.getByRole('button', { name, exact: true })
  const cdp = await p.context().newCDPSession(p), T = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y }] })
  await shot(p, 's4a'); L('wide', await p.evaluate(() => document.documentElement.scrollWidth))
  await b('Choose').first().tap(); await settle(p, 600); await p.getByRole('switch', { name: 'Maps' }).tap(); await settle(p, 200); await b('Save choice').tap(); await settle(p, 700); L('map', await p.getByTestId('map').count())
  await p.getByRole('button', { name: /What for/ }).tap(); await settle(p, 600); await p.getByRole('option', { name: 'For the house' }).tap(); await settle(p, 400); await p.getByRole('option', { name: 'Blankets' }).tap(); await settle(p, 900); await shot(p, 's4b'); await b('Retry').tap(); await settle(p, 900); await shot(p, 's4c'); await p.getByRole('option', { name: 'Wool' }).tap(); await settle(p, 800); L(await said(p)); await shot(p, 's4d')
  // the lens by a finger that rests, moves, lets go; a tap puts it down
  const m = await b('Magnify').boundingBox(); await T('touchStart', m.x + 100, m.y + 120); await settle(p, 700); await T('touchMove', m.x + 160, m.y + 130); await settle(p, 300); await shot(p, 's4e'); await T('touchEnd'); await settle(p, 500)
  await b('Magnify').tap(); await settle(p, 500); L('put down', await b('Magnify').getAttribute('aria-pressed')); await p.getByRole('radio', { name: 'Night' }).tap(); await settle(p, 700); await shot(p, 's4f'); L('still', await b('Magnify').getAttribute('aria-pressed'))
  await p.getByRole('textbox', { name: 'Sew a name on it' }).tap(); await p.keyboard.type('Mina'); const f = p.getByRole('combobox', { name: 'Letters' }); await f.tap(); await settle(p, 700); await shot(p, 's4g'); await p.getByRole('option', { name: 'Courier New' }).scrollIntoViewIfNeeded(); await p.getByRole('option', { name: 'Courier New' }).tap(); await settle(p, 700); L(await said(p), await f.inputValue()); await b('Magnify').tap(); await settle(p, 500); L(await b('Magnify').getAttribute('aria-pressed'))
  await b('Put in the bag').tap(); await settle(p, 600)
  // a word by a tap, the reviews, back
  const c = p.getByRole('slider', { name: /Words of the reviews/ }); await c.scrollIntoViewIfNeeded(); await settle(p, 300); await p.getByText('soft', { exact: true }).last().tap({ force: true }).catch((e) => L(e.message.slice(0, 200))); await settle(p, 600); L(await said(p), await p.getByTestId('count').innerText()); await shot(p, 's4h')
  await p.getByRole('button', { name: /First/ }).or(p.getByRole('combobox', { name: /First/ })).first().tap(); await settle(p, 500); await p.getByRole('option', { name: 'The worst' }).tap(); await settle(p, 600); L('word after the select', await said(p), await p.getByTestId('count').innerText()); await shot(p, 's4i')
  const more = b('Read more'); if (await more.count()) { await more.first().tap(); await settle(p, 500); L('less', await b('Show less').count()) }
  await p.evaluate(() => (document.documentElement.dataset.theme = 'dark'))
  await p.getByRole('button', { name: /^Bag/ }).tap(); await settle(p, 900); await p.getByRole('combobox', { name: 'Send it to' }).tap(); await settle(p, 700); await shot(p, 's4j'); await p.getByRole('option', { name: 'Georgia' }).tap(); await settle(p, 600); L(await said(p), await p.getByTestId('total').innerText())
  const h = await p.getByRole('button', { name: /Hold to empty/ }).boundingBox(); await T('touchStart', h.x + 40, h.y + 14); await settle(p, 500); await T('touchEnd'); await settle(p, 500); L('too soon', await p.getByTestId('empty').count()); await T('touchStart', h.x + 40, h.y + 14); await settle(p, 1500); await T('touchEnd'); await settle(p, 700); L('held', await p.getByTestId('empty').count()); await shot(p, 's4k'); await b('Undo').tap(); await settle(p, 500); await b('Order').tap(); await settle(p, 1200); L(await said(p), await p.getByTestId('done').innerText()); await shot(p, 's4l')
  await p.done()
}
