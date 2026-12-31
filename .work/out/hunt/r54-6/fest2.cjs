const H = require('./h.cjs')
module.exports = async (x) => { const { p, press, step, L, get, M, keys, log } = await H.start(x, 'fest/App', process.env.TOUCH ? 'b' : 'a'), { settle } = x
  const top = () => p.evaluate(() => scrollTo(0, 0)), to = (y) => p.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y)
  await press('button', 'Accept all'); await press('radio', 'Shop', { t: 1200 }); await step('shop')
  await press('button', /^Add to cart Shirt/, { t: 1000 }); await step('shirt'); await press('button', /Cup$/, { t: 1000 , nth: 1 }); await step('cup fails'); await press('button', /to cart Cup|added Cup/i, { t: 1100 }); await step('cup again')
  await press('button', /^Apply/, { t: 1000 }); await step('vote first'); await to(200); await settle(p, 700); await step('scrolled'); await press('button', 'Size'); await step('size in the bar'); await press('option', 'Large'); await step('large')
  await press('button', 'Bands', { t: 900 }); await step('back: where?'); await press('button', 'Vote'); await press('radio', 'Shop', { t: 900 }); await press('button', /^Apply/, { t: 1400 }); await step('taken'); await top(); await settle(p, 500); await step('prices')
  await press('button', /^Cart/, { t: 1000 }); await step('cart'); await press('button', 'Remove Shirt'); await step('removed'); await press('button', 'Go on'); await step('shut')
  const add = /^Add.* Poster/; await press('button', add, { t: 1300 }); await press('button', add, { t: 1500 }); await step('sold out'); 
  await press('button', 'Cookies'); await step('cookies again'); await press('button', /Close/); await press('button', 'Forget me', { t: 1000 }); await step('forgotten')
  await p.done() }
