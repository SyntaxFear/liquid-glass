module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'rtl'), { step } = L
  for (const o of [{ dir: 'rtl', lang: 'ar' }, { lang: 'de', big: true }]) {
  const p = await open('hut/App', { nogl: true, width: 360, height: 740, wait: 1500, ...o }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), bar = (n) => p.evaluate((i) => document.querySelectorAll('[role=tablist] [role=tab]')[i].click(), n)
  if (o.big) { await p.addStyleTag({ content: 'html{font-size:32px}' }); await settle(p, 500) }
  await step(p, 'sky'); await p.evaluate(() => scrollTo(0, 9999)); await step(p, 'foot'); await b(/^Hut: /).click(); await step(p, 'huts'); await p.keyboard.press('Escape'); await settle(p, 400)
  await bar(1); await settle(p, 400); await b('The map').click(); await settle(p, 900); await b('Magnify').focus(); await p.keyboard.press('Enter'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await step(p, 'lens left'); await p.keyboard.press('Escape'); ok('the dialog stays', await p.getByRole('dialog').count() > 0); await p.keyboard.press('Escape'); await settle(p, 700); await p.evaluate(() => scrollTo(0, 700)); await step(p, 'read'); await b('Back to top').focus(); await p.keyboard.press('Enter'); await step(p, 'top by key', 1400); await bar(2); await step(p, 'stay', 1200); await p.done() }
  L.sheet(7, 380) }
