module.exports = async ({ open, ok, settle }) => {
  const g = (p, k) => p.evaluate((k) => window[k] ?? [], k), only = process.env.ONLY
  if (!only || /rec/.test(only)) {
    const p = await open('a/RecList', { nogl: true, height: 900 }), f = (n) => p.getByRole('button', { name: new RegExp(`Action ${n}`) }).first()
    const text = (n) => p.locator('li', { hasText: `Action ${n}` }).innerText()
    await f(1).click(); await p.keyboard.press('Control+j'); await settle(p, 150); await f(1).click(); await p.keyboard.press('Control+j'); await settle(p, 150)
    ok('the same twice is told once', (await g(p, 'told')).join() === 'a1=mod+j', (await g(p, 'told')).join())
    await f(1).click(); await p.keyboard.press('Backspace'); await f(1).click(); await p.keyboard.press('Control+j'); await settle(p, 150)
    ok('taken out and once more', (await g(p, 'told')).join() === 'a1=mod+j,a1=,a1=mod+j', (await g(p, 'told')).join())
    await f(2).dblclick(); await settle(p, 200); console.log('double click:', JSON.stringify(await text(2)), (await g(p, 'rec')).slice(-3).join())
    await p.keyboard.press('Escape'); await f(4).click(); await p.evaluate(() => window.sort()); await settle(p, 200); await p.keyboard.press('Control+l'); await settle(p, 200)
    if (process.env.PROD) ok('sorted while it listens: its own', (await g(p, 'told')).at(-1) === 'a4=mod+l', (await g(p, 'told')).join() + (await g(p, 'rec')).slice(-2).join())
    await f(5).click(); await p.evaluate(() => window.drop('a5')); await settle(p, 300); const r = await g(p, 'rec'); ok('taken away while it listens: the page hears that it ends', r.at(-1) === 'a5false', r.slice(-2).join())
    ok('and the page has its keys', !(await p.evaluate(() => { const e = new KeyboardEvent('keydown', { key: 'q', ctrlKey: true, cancelable: true, bubbles: true }); document.body.dispatchEvent(e); return e.defaultPrevented })))
    await f(7).click(); await p.keyboard.press('Control+j'); await settle(p, 300); ok('taken by another', /Taken/.test(await text(7)), await text(7)); await p.keyboard.press('Control+u'); await settle(p, 200); ok('then another', (await g(p, 'told')).at(-1) === 'a7=mod+u')
    await p.evaluate(() => window.q('Action 7')); await settle(p, 200); await p.evaluate(() => window.q('')); await settle(p, 200); ok('filtered and back', /U/.test(await text(7)), await text(7))
    await p.done()
  }
  if (!only || /head/.test(only)) {
    const p = await open('a/Head', { nogl: true, height: 600 }); const small = () => p.evaluate(() => [...document.querySelectorAll('header')].map((h) => h.hasAttribute('data-small') + ':' + Math.round(h.firstElementChild.getBoundingClientRect().top)).join())
    const out = []; for (const y of [800, 0, 900, 0]) { await p.evaluate((y) => scrollTo(0, y), y); await settle(p, 350); out.push(await small()) } ok('there, back, there, back', out.join(' ') === 'true:8,false:16,true:8,false:16'.replace(/,/g, ' '), out.join(' '))
    await p.evaluate(() => scrollTo(0, 900)); await settle(p, 300); await p.evaluate(() => window.go('Order 20417')); await settle(p, 400); console.log('other header while scrolled', await small()); await p.evaluate(() => window.go('list')); await settle(p, 400); ok('back to it', /true:8/.test(await small()), await small())
    await p.getByText('open sheet').click(); await settle(p, 900); await p.evaluate(() => { const b = [...document.querySelectorAll('[role=dialog] *')].find((e) => e.scrollHeight > e.clientHeight + 200 && /auto|scroll/.test(getComputedStyle(e).overflowY)); b.scrollTop = 500 }); await settle(p, 500); console.log('sheet', await small()); await p.screenshot({ path: __dirname + '/head.png' }); await p.done()
  }
  if (!only || /cart/.test(only)) {
    const p = await open('a/Cart', { nogl: true, height: 900 }); const names = () => p.evaluate(() => [...document.querySelectorAll('li')].filter((l) => l.getBoundingClientRect().height > 30).map((l) => l.innerText.split('\n')[0]).join())
    const bin = () => p.locator('li [data-glass-item-more]').first()
    await bin().click(); await settle(p, 90); await p.getByText('undo').click(); await settle(p, 900); ok('undone while it folds', (await names()).startsWith('Enamel mug,Reading'), await names()); ok('as high as the others', await p.evaluate(() => { const l = [...document.querySelectorAll('li')]; return l.length === 3 && l.every((x) => x.getBoundingClientRect().height > 60 && getComputedStyle(x).opacity === '1') }), await p.evaluate(() => [...document.querySelectorAll('li')].map((x) => x.getBoundingClientRect().height + ':' + x.inert).join()))
    await bin().click(); await settle(p, 900); await p.getByText('undo').click(); await settle(p, 900); await bin().dblclick(); await settle(p, 900); console.log('double click on the bin', (await g(p, 'gone')).join(), await names())
    await p.getByText('undo').click(); await settle(p, 800); const plus = p.getByRole('button', { name: /increase|more|add/i }).first(); await plus.click(); await plus.click(); await plus.click(); await settle(p, 300); console.log((await g(p, 'qty')).join(), await p.evaluate(() => window.items[0].quantity))
    await p.evaluate(() => (window.empties = true)); const pay = () => p.getByRole('button', { name: /Check out|Ordered|One moment/ }); await pay().dblclick(); await settle(p, 1800); ok('paid once', (await g(p, 'paid')).length === 1); console.log('emptied', (await p.evaluate(() => document.querySelector('[role=region]').innerText)).replace(/\n/g, '|'))
    await p.getByText('undo').click(); await settle(p, 1200); const t = await pay().innerText(); ok('filled again it can be paid', /Check out/.test(t), t); await p.evaluate(() => (window.empties = false)); await pay().click(); await settle(p, 900); console.log('after pay', await pay().innerText()); await settle(p, 3000); console.log('and later', await pay().innerText()); await pay().click(); await settle(p, 700); ok('paid again', (await g(p, 'paid')).length === 3, `${(await g(p, 'paid')).length}`)
    for (const [lang, o] of [['de', { locale: 'de-DE', currency: 'EUR' }], ['ja', { locale: 'ja-JP', currency: 'JPY' }], ['ar', { locale: 'ar-EG', currency: 'EGP' }]]) { await p.evaluate(([o, l]) => { document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'; window.lang(o); window.set((a) => a.map((x) => ({ ...x, price: 1234567.5, title: 'Kaffeebohnenmahlwerk ' + x.id }))) }, [o, lang]); await settle(p, 900); await p.screenshot({ path: `${__dirname}/cart-${lang}.png`, clip: { x: lang === 'ar' ? 580 : 0, y: 0, width: 420, height: 620 } }) }
    await p.done()
  }
}
