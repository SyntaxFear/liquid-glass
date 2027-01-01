module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'arc3'), { step } = L
  const p = await open('archive/App', { nogl: true, width: 390, height: 780, touch: true, wait: 1300 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  const c = await p.context().newCDPSession(p), T = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  const drag = async (x, y, X, Y, n = 8, hold = 0) => { await T('touchStart', x, y); for (let i = 1; i <= n; i++) { await T('touchMove', x + (X - x) * i / n, y + (Y - y) * i / n); await settle(p, 16) } if (hold) await settle(p, hold); await T('touchEnd') }
  await step(p, 'there', 300); await drag(150, 600, 150, 200); await step(p, 'flicked', 1200)
  await p.getByRole('button', { name: /^(Foghorn|Lullaby|Market|A mill)/ }).nth(2).tap(); await step(p, 'sheet', 1200)
  const e = await p.getByRole('group', { name: 'Equalizer' }).boundingBox(); await drag(e.x + e.width * .08, e.y + e.height * .5, e.x + e.width * .08, e.y + e.height * .2); await drag(e.x + e.width * .4, e.y + e.height * .5, e.x + e.width * .4, e.y + e.height * .8); await step(p, 'eq', 400)
  const f = await p.getByRole('group', { name: 'Filter' }).boundingBox(); await drag(f.x + f.width * .5, f.y + f.height * .6, f.x + f.width * .9, f.y + f.height * .3); await step(p, 'pad', 400)
  await p.locator('[data-slot=scroll-area-viewport]').last().evaluate((e) => e.scrollTo(0, 999)); await step(p, 'foot', 300); await b('Keep').tap(); await step(p, 'kept', 1200)
  await b(/menu/i).first().tap(); await step(p, 'menu', 900); await p.getByRole('link', { name: 'Activity' }).last().tap(); await step(p, 'feed', 1200); await p.evaluate(() => { someone(); someone() }); await step(p, 'new', 600); await b(/new/).first().tap(); await step(p, 'brought', 700)
  await b(/menu/i).first().tap(); await settle(p, 900); await p.getByRole('link', { name: 'Collectors' }).last().tap(); await step(p, 'people', 1200); await b('Follow Ana Beridze').tap(); await step(p, 'follow ana', 700); await b('Follow Ana Beridze').tap(); await step(p, 'unfollow ana', 700)
  await p.evaluate(() => scrollTo(0, 500)); await b('Follow Kwame Mensah').tap(); await step(p, 'kw', 1200); await p.setViewportSize({ width: 780, height: 390 }); await step(p, 'turned', 700)
  L.sheet(8, 330); await p.done() }
